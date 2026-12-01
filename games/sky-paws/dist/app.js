'use strict';
const $=id=>document.getElementById(id);
const radio=new Radio();
const field=$('field'),ctx=field.getContext('2d',{alpha:false}),dialog=$('dialog'),content=$('dialogContent');
const preferredPlane=saved('plane',saved('weapon',0));
let selectedPlane=Number.isInteger(preferredPlane)&&PLANES[preferredPlane]?preferredPlane:0;
let briefStage=0,banking=false,shopping=false;
const burst=$('burst');
const record=saved('record',{});const best=STAGES.map((_,i)=>Number(record?.[i])||0);
let flight=null,paused=false,modal='',last=0,accumulator=0,noticeUntil=0,drag=null,checkpoint=null,hudSignature='';
function action(label,id,primary=false){return '<button type="button" data-action="'+id+'" class="action'+(primary?' red':'')+'">'+label+'</button>'}
function showDialog(kind,html,title,closable=true){
  modal=kind;content.innerHTML=html;dialog.setAttribute('aria-label',title);$('close').hidden=!closable;
  if(!dialog.open)dialog.showModal();
  const first=content.querySelector('[data-action]');(first||$('close')).focus({preventScroll:true})
}
function hideDialog(){if(dialog.open)dialog.close();modal=''}
function playSoundButton(){
  const muted=radio.muted;$('sound').classList.toggle('muted',muted);$('sound').setAttribute('aria-label',muted?'开启音效':'关闭音效');$('soundLabel').textContent=muted?'音效关':'音效开'
}
function renderCards(){
  $('progress').textContent=best.filter(s=>s>0).length+' / 5';
  $('routeCards').innerHTML=STAGES.map((s,i)=>'<button class="route" data-stage="'+i+'" aria-label="第'+(i+1)+'关 '+s.name+'，首领'+s.boss+'"><div class="route-top"><canvas aria-hidden="true"></canvas><span class="stage-no">'+(best[i]?'✓ ':'')+'AREA '+pad(i+1)+'</span></div><div class="route-info"><b class="route-title">'+s.name+'</b><span class="route-sub">首领 · '+s.boss+'</span><span aria-hidden="true" class="route-arrow">↗</span></div></button>').join('');
  $('routeCards').querySelectorAll('canvas').forEach((cv,i)=>drawCard(cv,i))
}
function planeChoices(compact=false){
  return PLANES.map((plane,i)=>{
    const checked=i===selectedPlane?' checked':'';
    return '<label class="plane-choice"><input type="radio" name="plane" value="'+i+'"'+checked+'><span class="airframe"><canvas data-portrait="'+i+'" aria-hidden="true"></canvas><span class="plane-caption"><b>'+plane.name+'</b><small>'+WEAPONS[plane.weapon].name+'</small></span>'+(compact?'':'<i aria-hidden="true" class="select-mark">✓</i>')+'</span></label>'
  }).join('')
}
function paintPlanes(root){
  root.querySelectorAll('[data-portrait]').forEach(cv=>planePortrait(cv,Number(cv.dataset.portrait)))
}
function planeBrief(){
  const plane=PLANES[selectedPlane],stats=fleet.planes[selectedPlane];
  return WEAPONS[plane.weapon].note+'　耐久 '+(3+stats.hull)+' 格 · 主炮 '+MODS.gun.value(stats.gun)
}
function stageBrief(i){
  if(flight||banking||shopping)return;
  briefStage=i;const s=STAGES[i];
  showDialog('brief','<canvas class="brief-image" id="modalArt" aria-hidden="true"></canvas><div class="dialog-body"><div class="eyebrow">AREA '+pad(i+1)+' / '+s.en+'</div><h2>'+s.name+'</h2><p>'+s.mobNames+'组成'+s.waves+'。沿途留意'+s.terrain+'。</p><h3>'+s.boss+' · '+s.attack+'</h3><p>'+s.hint+'</p>'+(best[i]?'<p>航区最高分　'+number(best[i])+'</p>':'')+'<fieldset class="preflight"><legend>出击战机</legend><div class="fleet-cards compact">'+planeChoices(true)+'</div><p id="planeNote">'+planeBrief()+'</p></fieldset><div class="dialog-actions">'+action('起飞 ▶','start-'+i,true)+action('机库改装','hangar')+'</div></div>',s.name);
  drawCard($('modalArt'),i);paintPlanes(content);
  garageRecord().then(()=>{if(modal==='brief')$('planeNote').textContent=planeBrief()}).catch(()=>{if(modal==='brief')$('planeNote').textContent='暂时无法读取机库存档'})
}
function selectPlane(e){
  if(flight||shopping||e.target.name!=='plane')return;
  selectedPlane=Number(e.target.value);save('plane',selectedPlane);
  if(modal==='brief'){
    $('planeNote').textContent=planeBrief();
    const matching=$('fleetCards').querySelector('input[value="'+selectedPlane+'"]');if(matching)matching.checked=true
  }
  syncBench()
}
function syncBench(){
  if($('hangar').hidden)return;
  const plane=PLANES[selectedPlane],stats=fleet.planes[selectedPlane];
  $('wallet').textContent=number(fleet.parts);
  $('benchPlane').textContent=plane.name+' · '+plane.frame;
  $('modList').innerHTML=Object.entries(MODS).map(([key,mod])=>{
    const level=stats[key],cost=mod.cost[level],full=cost===undefined,missing=cost-fleet.parts;
    const price=full?'已满级':missing>0?'还差 '+missing+' 零件':'改装';
    return '<article class="mod-card"><div><h3>'+mod.name+'</h3><small>'+level+' / '+mod.cost.length+' 级</small></div><p>'+mod.value(level)+(full?'':' <i>→</i> <strong>'+mod.value(level+1)+'</strong>')+'</p><div class="mod-base"><span>'+(full?'':'需要 '+cost+' 零件')+'</span><button type="button" data-mod="'+key+'" data-level="'+level+'" '+(full||missing>0||shopping?'disabled':'')+'>'+price+'</button></div></article>'
  }).join('')
}
async function openHangar(stage=0){
  if(flight||banking||shopping)return;
  briefStage=stage;hideDialog();$('lobby').hidden=true;$('hangar').hidden=false;
  $('lobbyNav').classList.remove('active');$('hangarNav').classList.add('active');$('garageMessage').textContent='';
  $('fleetCards').innerHTML=planeChoices();paintPlanes($('fleetCards'));syncBench();window.scrollTo(0,0);
  try{await garageRecord();syncBench()}catch{$('garageMessage').textContent='暂时无法读取机库存档'}
}
function showLobby(){
  hideDialog();$('hangar').hidden=true;$('sortie').hidden=true;$('lobby').hidden=false;
  $('hangarNav').classList.remove('active');$('lobbyNav').classList.add('active');document.body.classList.remove('flying');
  renderCards();$('launch').focus({preventScroll:true});window.scrollTo(0,0)
}
async function installMod(e){
  const bn=e.target.closest('button[data-mod]');if(!bn||shopping||flight)return;
  shopping=true;const id=selectedPlane,key=bn.dataset.mod,level=Number(bn.dataset.level);
  $('fleetCards').closest('fieldset').disabled=true;syncBench();
  try{$('garageMessage').textContent=await purchaseMod(id,key,level)}
  catch{$('garageMessage').textContent='改装未保存，请重试'}
  finally{shopping=false;$('fleetCards').closest('fieldset').disabled=false;syncBench()}
}
function guide(){
  if(banking||shopping||modal==='bank-error')return;
  if(flight)freeze();
  const controls='<h3>驾驶</h3><p><kbd>WASD</kbd> 或方向键移动，也可按住战场拖动。机身中央亮点是受击位置，飞机自动开火。</p>';
  const weapons='<h3>机载武器</h3>'+WEAPONS.map(w=>'<div class="guide-row"><i class="weapon-disc" style="--wc:'+w.color+'">'+w.mark+'</i><div><strong>'+w.name+'</strong><p>'+w.note+'</p></div></div>').join('')+'<p>红翼一号固定携带激光，青隼双尾携带追踪导弹，蜜蜂短翼携带散弹。新出击从武器一级开始，连续闯关保留局内火力。</p>';
  const items='<h3>空投补给</h3><p class="guide-icons"><canvas id="shieldIcon" aria-hidden="true"></canvas>护盾抵挡一次伤害。</p><p class="guide-icons"><canvas id="powerIcon" aria-hidden="true"></canvas>火力增强升级本机专属武器，最高三级。</p>';
  showDialog('guide','<div class="dialog-body"><div class="eyebrow">PILOT HANDBOOK</div><h2>飞行手册</h2>'+controls+weapons+items+'<h3>机库改装</h3><p>初始有 20 个零件。每击落 3 架赚 1 个，通关另奖 12–24 个，迫降与主动返航也会结算击落所得。机体每级多一格耐久，主炮每级提高 8% 伤害。改装随当前战机永久保存。</p><h3>航路障碍</h3><p>顶部警示箭头标出障碍入场位置。条纹气球、浮岩和齿轮会挡住火力，绕开它们。带红灯的浮雷可以击破，靠近后它会闪灯倒数并射出一圈星弹。</p><h3>星爆大招</h3><p>满能量时按 <kbd>Space</kbd> 或点击战场右下角亮金色的闪电圆环，清除敌弹并重创首领。击落小怪和持续飞行都能充能。按 <kbd>Esc</kbd> 暂停。</p><div class="dialog-actions">'+action(flight?'返回飞行':$('hangar').hidden?'返回大厅':'返回机库','close',true)+'</div></div>','飞行手册');
  for(const [id,kind] of [['shieldIcon','shield'],['powerIcon','power']]){const cv=$(id);cv.width=cv.height=60;const c=cv.getContext('2d');c.translate(30,30);c.scale(1.7,1.7);pickupArt(c,kind,0)}
}
function syncStage(){
  const s=STAGES[flight.stage];$('flightStage').textContent=s.name;$('flightNum').textContent='AREA '+pad(flight.stage+1)+' / 05';
  $('flightBoss').textContent=s.boss+' · '+s.attack;$('flightHint').textContent=s.hint;drawCard($('briefArt'),flight.stage);
  $('waveBadge').textContent=pad(flight.stage+1)+' · 进入航区';$('bossName').textContent=s.boss;
  hudSignature='';$('notice').classList.remove('show');noticeUntil=0;
  checkpoint={score:flight.score,power:flight.power,hp:flight.hp,shield:flight.shield,energy:flight.energy,hits:flight.hits,time:flight.time};
  syncHud()
}
async function start(stage){
  if(flight||banking||shopping)return;
  banking=true;radio.unlock();
  try{await garageRecord()}catch{if($('planeNote'))$('planeNote').textContent='机库存档读取失败，请重试';return}finally{banking=false}
  hideDialog();$('hangar').hidden=true;$('hangarNav').classList.remove('active');flight=new Flight(stage,radio,flightEvent,selectedPlane,fleet.planes[selectedPlane]);paused=false;drag=null;
  $('lobby').hidden=true;$('sortie').hidden=false;document.body.classList.add('flying');$('lobbyNav').classList.remove('active');window.scrollTo(0,0);
  syncStage();resume()
}
function freeze(){paused=true;drag=null;accumulator=0;if(flight){flight.keys.clear();flight.aim=null}}
function resume(){hideDialog();paused=false;last=performance.now();accumulator=0;field.focus({preventScroll:true})}
function pause(){
  if(!flight||modal||['clear','lost'].includes(flight.phase))return;
  freeze();showDialog('pause','<div class="dialog-body"><div class="eyebrow">FLIGHT PAUSED</div><h2>飞行暂停</h2><p>第 '+pad(flight.stage+1)+' 航区 · '+STAGES[flight.stage].name+'</p><div class="dialog-actions">'+action('继续飞行 ▶','resume',true)+action('返回大厅','lobby')+'</div></div>','飞行暂停')
}
function bankAttempt(cleared){
  const attempt=flight;
  if(!attempt.payout){
    const amount=partsEarned(attempt,cleared);
    attempt.payout=amount?garageRecord(record=>{record.parts+=amount;return amount}).catch(error=>{attempt.payout=null;throw error}):Promise.resolve(0)
  }
  return attempt.payout
}
async function leave(toHangar=false){
  if(banking||shopping)return;
  const stage=flight?.stage??0;
  if(flight){
    freeze();banking=true;
    try{await bankAttempt(flight.phase==='clear')}
    catch{showDialog('bank-error','<div class="dialog-body"><h2>零件尚未入库</h2><p>存档写入失败，可以重试本次结算。</p><div class="dialog-actions">'+action('重试结算','lobby',true)+'</div></div>','写入失败',false);return}
    finally{banking=false}
  }
  flight=null;drag=null;paused=false;showLobby();
  if(toHangar)openHangar(stage)
}
async function flightEvent(type,msg){
  if(type==='notice'&&flight){$('notice').textContent=msg;$('notice').classList.add('show');noticeUntil=flight.time+1.7;return}
  if(type==='wave'){$('waveBadge').textContent='航区 '+pad(flight.stage+1)+'  ·  第 '+msg+' / 5 波';return}
  if(type==='clear'||type==='lost'){
    if(banking)return;
    freeze();syncHud();banking=true;
    const s=STAGES[flight.stage],gain=flight.score-flight.roundScore,plane=PLANES[flight.planeId];
    const cleared=type==='clear',end=flight.stage===4,all=flight.startStage===0&&end;
    let earned;
    try{earned=await bankAttempt(cleared)}
    catch{showDialog('bank-error','<div class="dialog-body"><h2>零件尚未入库</h2><p>存档写入失败，请重试本次结算。</p><div class="dialog-actions">'+action('重试结算','settle',true)+'</div></div>','写入失败',false);return}
    finally{banking=false}
    const title=cleared?(end?(all?'五关全线通关！':'终点抵达！'):'航区已收复！'):'紧急迫降';
    if(cleared){best[flight.stage]=Math.max(best[flight.stage],gain);save('record',best)}
    const description=cleared?'你击败了'+s.boss+'。'+(end?plane.name+'安全返航。':'地勤小队修复一格耐久，准备飞往下一站。'):plane.name+'的耐久已耗尽，可以重试本关或回机库改装。';
    const primary=cleared?(end?action('返回大厅','lobby',true):action('前往下一关 ▶','next',true)):action('重试本关 ↻','retry',true);
    const secondary=cleared&&end?action('重新出击','prepare'):cleared?action('返回大厅','lobby'):action('回机库改装','debrief-hangar');
    showDialog(type,'<div class="dialog-body"><div class="eyebrow">AREA '+pad(flight.stage+1)+' / '+s.en+'</div><h2>'+title+'</h2><p>'+description+'</p><h3>本关 '+number(gain)+' 分</h3><p>本次飞行总分 '+number(flight.score)+'　·　击落小怪 '+flight.stageKills+' 架</p><p class="payout">零件 +'+earned+'　<span>余额 '+number(fleet.parts)+'</span></p><div class="dialog-actions">'+primary+secondary+'</div></div>',title,false)
  }
}
function ratherLeave(){
  if(banking||shopping)return;
  if(!flight){showLobby();return}
  if(flight.phase==='clear'||flight.phase==='lost'){leave();return}
  freeze();showDialog('leave','<div class="dialog-body"><h2>结束本次飞行？</h2><p>本航区击落所得 '+partsEarned(flight,false)+' 个零件将带回机库。</p><div class="dialog-actions">'+action('继续飞行','resume',true)+action('返回大厅','lobby')+'</div></div>','结束本次飞行')
}
function dismiss(){
  if(banking||modal==='bank-error'||modal==='clear'||modal==='lost')return;
  if(flight)resume();else hideDialog()
}
function syncHud(){
  if(!flight)return;const f=flight,energy=Math.floor(f.energy);
  const nearOrb=f.player.x>FW-84&&f.player.y>FH-84;
  const sig=[f.score,f.hp,f.weapon,f.power,f.shield,energy,nearOrb,f.phase,Math.ceil(f.boss?.hp||0)].join('-');if(sig===hudSignature)return;hudSignature=sig;
  $('score').textContent=String(f.score).padStart(6,'0');$('hp').textContent='♥'.repeat(f.hp)+'♡'.repeat(f.maxHp-f.hp);$('hp').setAttribute('aria-label','机身耐久 '+f.hp+' / '+f.maxHp);
  $('power').textContent='Lv.'+f.power;$('shield').textContent=f.shield?'已就绪':'未装备';
  $('sortiePlane').textContent=PLANES[f.planeId].name;$('gun').textContent=WEAPONS[f.weapon].name;
  const ready=energy===100;
  burst.style.setProperty('--charge',energy+'%');burst.classList.toggle('ready',ready);burst.classList.toggle('near-player',nearOrb);
  burst.setAttribute('aria-disabled',String(!ready));
  const label=ready?'星爆已就绪，点击或按空格释放':'星爆充能 '+energy+'%';
  burst.setAttribute('aria-label',label);burst.title=label;
  const show=!!f.boss&&!f.boss.dead;$('bossMeter').hidden=!show;$('waveBadge').hidden=show;if(show)$('bossFill').style.width=clamp(f.boss.hp/f.boss.max*100,0,100)+'%'
}
async function doAction(cmd){
  if(banking||shopping)return;
  if(cmd==='prepare'){await leave();if(!flight)stageBrief(0);return}
  if(cmd==='settle'&&flight){flightEvent(flight.phase);return}
  if(cmd==='debrief-hangar'){leave(true);return}
  if(cmd==='hangar'){openHangar(briefStage);return}
  if(cmd.startsWith('start-')){start(Number(cmd.slice(6)));return}
  if(cmd==='close'){dismiss();return}
  if(cmd==='lobby'){leave();return}
  if(cmd==='resume'){resume();return}
  if(cmd==='next'&&flight?.phase==='clear'&&flight.stage<4){
    flight.hp=Math.min(flight.maxHp,flight.hp+1);flight.enter(flight.stage+1);syncStage();resume();return
  }
  if(cmd==='retry'&&flight?.phase==='lost'){
    Object.assign(flight,checkpoint);flight.enter(flight.stage);syncStage();resume()
  }
}
$('launch').onclick=()=>stageBrief(0);$('guideNav').onclick=$('midGuide').onclick=$('guideFoot').onclick=guide;
$('brand').onclick=$('lobbyNav').onclick=ratherLeave;$('close').onclick=dismiss;
$('sound').onclick=()=>{radio.muted=!radio.muted;save('muted',radio.muted);radio.unlock();radio.tone('pickup');playSoundButton()};
$('pause').onclick=pause;
function releaseBurst(){if(flight&&!paused&&flight.energy>=100){flight.ultimate();syncHud()}}
burst.onclick=releaseBurst;
burst.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'){e.preventDefault();releaseBurst()}
});
content.addEventListener('change',selectPlane);
$('fleetCards').addEventListener('change',selectPlane);$('modList').addEventListener('click',installMod);
$('hangarNav').onclick=()=>openHangar();$('hangarFly').onclick=()=>stageBrief(briefStage);
window.addEventListener('focus',()=>{if(!$('hangar').hidden)garageRecord().then(syncBench).catch(()=>{})});
$('routeCards').addEventListener('click',e=>{const b=e.target.closest('[data-stage]');if(b)stageBrief(Number(b.dataset.stage))});
content.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(b){e.preventDefault();doAction(b.dataset.action)}});
$('dialogShell').onsubmit=e=>e.preventDefault();dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dismiss()});
function boardPoint(e){
  const r=field.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*FW,y:(e.clientY-r.top)/r.height*FH}
}
field.addEventListener('pointerdown',e=>{
  if(!flight||paused||drag)return;e.preventDefault();radio.unlock();field.focus({preventScroll:true});field.setPointerCapture(e.pointerId);
  const pt=boardPoint(e);drag={id:e.pointerId,x:pt.x,y:pt.y,px:flight.player.x,py:flight.player.y};flight.aim=null
});
field.addEventListener('pointermove',e=>{
  if(!flight||paused||drag?.id!==e.pointerId)return;const pt=boardPoint(e);
  flight.aim={x:clamp(drag.px+pt.x-drag.x,14,FW-14),y:clamp(drag.py+pt.y-drag.y,38,FH-24)}
});
function release(e){if(drag?.id===e.pointerId)drag=null}
field.addEventListener('pointerup',release);field.addEventListener('pointercancel',release);field.addEventListener('lostpointercapture',release);
const moveKeys=new Set(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyW','KeyA','KeyS','KeyD']);
window.addEventListener('keydown',e=>{
  if(!flight||dialog.open||paused||e.metaKey||e.altKey||e.ctrlKey)return;
  if(moveKeys.has(e.code)){e.preventDefault();flight.keys.add(e.code);return}
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)releaseBurst();return}
  if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();pause()}
});
window.addEventListener('keyup',e=>flight?.keys.delete(e.code));
window.addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
function frame(now){
  const elapsed=Math.min(.12,Math.max(0,(now-last)/1000));last=now;
  if(flight&&!paused){
    accumulator+=elapsed;
    while(accumulator>=1/60&&!paused){accumulator-=1/60;flight.step(1/60)}
    if(flight.time>noticeUntil)$('notice').classList.remove('show');
    syncHud();ctx.setTransform(field.width/FW,0,0,field.height/FH,0,0);renderFlight(ctx,flight)
  }
  requestAnimationFrame(frame)
}
drawMark($('mark'));renderCards();playSoundButton();requestAnimationFrame(frame);
