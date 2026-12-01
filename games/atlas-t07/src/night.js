import * as T from 'three';

const beacons=[
 {name:'拱桥',clue:'沿北街向东，在十字路口寻找拱桥图案。',x:-16,z:-16,sx:-11.9,sz:-14.35},
 {name:'月牙',clue:'沿钟楼西街向南，寻找路边的月牙。',x:-16,z:0,sx:-17.65,sz:4.2},
 {name:'风车',clue:'向东回到中央路口，找到最后一块风车牌。',x:0,z:0,sx:4.3,sz:1.65}
];
function drawEmblem(g,i){
 g.save();g.strokeStyle=g.fillStyle='#f3ce8d';g.lineWidth=5;g.lineCap='round';g.lineJoin='round';g.beginPath();
 if(i===0){
  g.moveTo(-42,7);g.quadraticCurveTo(0,-35,42,7);g.moveTo(-42,13);g.lineTo(-29,13);
  g.bezierCurveTo(-18,-16,18,-16,29,13);g.lineTo(42,13);
  for(const x of [-34,-17,0,17,34]){const y=-15+21*x*x/(42*42);g.moveTo(x,y);g.lineTo(x,y-8)}
  for(const x of [-29,-8,13]){g.moveTo(x,26);g.quadraticCurveTo(x+5,21,x+11,26)}
 }else if(i===1){
  g.moveTo(15,-31);g.bezierCurveTo(-35,-33,-33,32,9,32);g.quadraticCurveTo(27,32,34,17);g.bezierCurveTo(1,25,-11,-9,15,-31);g.closePath();
  g.moveTo(34,-22);g.lineTo(34,-8);g.moveTo(27,-15);g.lineTo(41,-15);
 }else{
  g.moveTo(-11,12);g.lineTo(-15,33);g.lineTo(14,33);g.lineTo(9,12);g.stroke();
  for(let j=0;j<4;j++){g.save();g.rotate(j*Math.PI/2+.45);g.beginPath();g.moveTo(0,-3);g.lineTo(0,-35);g.lineTo(11,-33);g.lineTo(9,-11);g.closePath();g.stroke();g.restore()}
  g.beginPath();g.arc(0,0,3,0,Math.PI*2);
 }
 g.stroke();g.restore();
}
const origin={x:-28,z:-16,a:0},logKey='fieldworks.night.stamps.v1';
const el=id=>document.getElementById(id);

function glowTexture(){
 const c=document.createElement('canvas');c.width=c.height=96;
 const g=c.getContext('2d'),r=g.createRadialGradient(48,48,1,48,48,48);
 r.addColorStop(0,'#fff');r.addColorStop(.36,'rgba(255,255,255,.56)');r.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=r;g.fillRect(0,0,96,96);return new T.CanvasTexture(c);
}
function plaqueTexture(i){
 const c=document.createElement('canvas');c.width=192;c.height=208;const g=c.getContext('2d');
 g.fillStyle='#244447';g.fillRect(0,0,192,208);g.strokeStyle=g.fillStyle='#f5d394';g.lineWidth=6;g.strokeRect(8,8,176,192);
 g.save();g.translate(96,86);g.scale(1.54,1.54);drawEmblem(g,i);g.restore();g.textAlign='center';g.font='bold 30px sans-serif';g.fillText(beacons[i].name,96,175);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex;
}

export function setupNight(scene,sun,ambient,landscape,actions){
 const dialog=el('night-book'),world=new T.Group(),lights=[],placards=[],shopLights=[];
 const texture=glowTexture(),plane=new T.PlaneGeometry(1,1);world.visible=false;scene.add(world);
 function pool(parent,x,z,width,length,color,opacity){
  const mat=new T.MeshBasicMaterial({map:texture,color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-2});
  const o=new T.Mesh(plane,mat);o.rotation.x=-Math.PI/2;o.position.set(x,.048,z);o.scale.set(width,length,1);parent.add(o);return o;
 }
 const signs=new T.Group();world.add(signs);
 const headlights=new T.Group();world.add(headlights);
 pool(headlights,5.2,0,9,3.9,0xffdeb1,.7);
 const lamp=new T.SpotLight(0xffe6b9,54,15,.46,.68,1.2);lamp.position.set(1.85,1.04,0);lamp.target.position.set(9,0,0);headlights.add(lamp,lamp.target);
 const lensGeo=new T.SphereGeometry(.11,8,5),lensMat=new T.MeshBasicMaterial({color:0xffebbd});
 for(const z of [-.68,.68]){const bulb=new T.Mesh(lensGeo,lensMat);bulb.position.set(1.97,1.05,z);headlights.add(bulb)}
 for(const [i,b] of beacons.entries()){
  const sign=new T.Group();sign.position.set(b.sx,0,b.sz);sign.rotation.y=Math.atan2(b.x-b.sx,b.z-b.sz);signs.add(sign);
  const stem=new T.Mesh(new T.BoxGeometry(.085,1.45,.085),new T.MeshStandardMaterial({color:0x76878a}));stem.position.y=.72;sign.add(stem);
  const material=new T.MeshBasicMaterial({map:plaqueTexture(i),color:0x334744,side:T.DoubleSide});
  const plate=new T.Mesh(plane,material);plate.position.y=1.62;plate.scale.set(.91,1,1);sign.add(plate);placards.push(plate);
 }
 let cityLights=null,fieldRef=null,lastPose=origin;
 function installLights(field){
  if(fieldRef===field)return;fieldRef=field;
  if(cityLights){
   world.remove(cityLights);
   cityLights.traverse(o=>{if(o.isMesh){o.material.dispose();if(o.geometry!==plane)o.geometry.dispose()}});
  }
  cityLights=new T.Group();world.add(cityLights);lights.length=shopLights.length=0;
  for(const b of field.buildings.filter(b=>b.hx)){
   const w=(b.hx-.16)*2,d=(b.hz-.30)*2,x=b.x+w*.5+.93,z=b.z+d*.26;
   const bulb=new T.Mesh(new T.BoxGeometry(.32,.13,.22),new T.MeshBasicMaterial({color:0xffdfa1}));bulb.position.set(x,2.43,z);cityLights.add(bulb);
   const reflection=pool(cityLights,x+.3,z,2.2,6.4,0xffc480,.58);
   lights.push({x,z,bulb,reflection});
   for(const sign of [-1,1]){
    const window=new T.Mesh(plane,new T.MeshBasicMaterial({color:0xffc686,transparent:true,opacity:.72,side:T.DoubleSide}));
    window.position.set(b.x-w*.31,1.08,b.z+sign*(d/2+.23));window.scale.set(.72,.48,1);cityLights.add(window);
    const streak=pool(cityLights,window.position.x,window.position.z+sign*1.3,.82,3.7,0xe8a76b,.44);shopLights.push({window,streak,building:b});
   }
  }
 }
 let patrol=false,phase=0,setting='auto',litField=null;
 try{const saved=localStorage.getItem('fieldworks.lighting.v1');if(['day','night'].includes(saved))setting=saved}catch{}
 let enabled=false,head=false,running=false,step=0,elapsed=0,ready=false,complete=false;
 try{complete=localStorage.getItem(logKey)==='complete'}catch{}
 const moonlight=new T.Color(0x99b7e4),sky=new T.Color(0x172c3c),dusk=new T.Color(0x9c8180),hemiDay=ambient.color.clone(),groundDay=ambient.groundColor.clone(),sunDay=sun.color.clone();
 function updateBook(){
  el('night-stamps').replaceChildren(...beacons.map((b,i)=>{
   const li=document.createElement('li'),icon=document.createElement('canvas'),name=document.createElement('span');
   const marked=running?i<step:complete;icon.width=112;icon.height=85;icon.setAttribute('aria-hidden','true');const ink=icon.getContext('2d');ink.translate(56,42);drawEmblem(ink,i);name.textContent=b.name;li.dataset.marked=String(marked);li.append(icon,name);return li;
  }));
  el('night-status').textContent=running?beacons[step].clue:complete?'三枚夜巡印记已收齐。':'点亮车灯，在旧城的三块反光牌上收集印记。';
  el('night-start').textContent=running?'继续寻标':complete?'再巡一次':'开始寻标';
 }
 function hud(){
  el('night-hud').hidden=!patrol;el('night-end').hidden=!enabled;
  el('night-lamp').setAttribute('aria-pressed',String(head));el('night-lamp').textContent=head?'关闭车灯':'打开车灯';
  el('night-read').hidden=!running||!ready;el('night-read').disabled=!ready;
  el('night-hint').textContent=running?(step+1)+'/3 · '+beacons[step].name+'牌'+(ready?' · 已照亮':''):complete?'夜巡完成':'旧城夜景';
 }
 function toggleLamp(value){head=value;headlights.visible=head;update(0,lastPose);hud();actions.invalidate()}
 function setDark(value){
  const {land,field,horizon,city}=landscape();
  if(!land||enabled===value&&(!value||litField===field))return;
  enabled=value;litField=value?field:null;world.visible=value;
  document.querySelector('.drawing').classList.toggle('after-dark',value);
  el('vision-state').setAttribute('aria-pressed',String(value));
  el('vision-state').title=value?'关闭夜视，返回白天':'开启夜视，进入夜晚';
  if(value){
   signs.visible=city;
   if(city)installLights(field);
   if(cityLights)cityLights.visible=city;
   if(!patrol)head=false;headlights.visible=head;
   if(city)land.ground.material.roughness=.31;
   horizon.children.forEach((mesh,i)=>mesh.material.color.setHex(i?0x263c46:0x354958));
   scene.background=dusk.clone();elapsed=patrol?0:4;update(0,lastPose);
  }else{
   scene.background=null;scene.fog.color.setHex(0xeeeade);sun.intensity=2;sun.color.copy(sunDay);
   ambient.intensity=1.8;ambient.color.copy(hemiDay);ambient.groundColor.copy(groundDay);
   land.ground.material.roughness=1;horizon.children.forEach((mesh,i)=>mesh.material.color.setHex(i?0xb7b7a1:0xc9c8b6));
  }
  hud();actions.invalidate();
 }
 function leave(){
  const wasPatrol=patrol;patrol=running=ready=false;
  setDark(false);hud();if(wasPatrol)actions.exitView();
 }
 function tickClock(dt){
  if(!patrol)phase=(phase+dt)%100;
  setDark(patrol||setting==='night'||(setting==='auto'&&phase>=55));
 }
 function syncMode(){
  el('light-mode').value=setting;
  el('light-caption').textContent={auto:'自动',day:'白天',night:'夜晚'}[setting];
 }
 function setMode(value,remember=true){
  if(!['auto','day','night'].includes(value))return;
  setting=value;syncMode();
  if(remember)try{localStorage.setItem('fieldworks.lighting.v1',value)}catch{}
  if(patrol&&value!=='night'){leave();actions.free()}
  tickClock(0);actions.invalidate();
 }
 function begin(mission){
  if(running&&mission){dialog.close();return}
  actions.prepare();patrol=true;running=mission;step=0;ready=false;setDark(true);
  dialog.close();toggleLamp(false);
  actions.enterView();actions.place(origin);actions.navigate(mission?beacons[0]:{x:8,z:-16},'auto');update(0,origin);updateBook();hud();
 }
 function update(dt,p){
  if(!enabled)return;
  lastPose=p;elapsed+=dt;const f=Math.min(1,elapsed/4);
  scene.background.copy(dusk).lerp(sky,f);scene.fog.color.copy(scene.background);
  ambient.intensity=1.15-.40*f;ambient.color.setHex(0xb6c9eb);ambient.groundColor.setHex(0x52697d);
  sun.color.setHex(0xf0c5a9).lerp(moonlight,f);sun.intensity=.95-.57*f;
  lights.forEach(({bulb,reflection},i)=>{const on=f>=i/(lights.length+2);bulb.visible=reflection.visible=on});
  shopLights.forEach(({window,streak,building},i)=>{window.visible=streak.visible=!building.broken&&f>=(i%9)/12});
  headlights.position.set(p.x,landscape().land.he(p.x,p.z)+.022,p.z);headlights.rotation.y=-p.a;
  let canRead=false;
  for(const [i,b] of beacons.entries()){
   const dx=b.sx-p.x,dz=b.sz-p.z,dist=Math.hypot(dx,dz);
   const lit=head&&dist>.15&&dist<9&&(dx*Math.cos(p.a)+dz*Math.sin(p.a))/dist>.81;
   placards[i].material.color.setHex(lit?0xffeed1:0x344a50);
   if(running&&i===step&&lit&&Math.hypot(b.x-p.x,b.z-p.z)<2.7)canRead=true;
  }
  if(ready!==canRead){ready=canRead;hud()}
 }
 function stamp(){
  if(!ready||!running)return;ready=false;step++;
  if(step===beacons.length){
   running=false;complete=true;try{localStorage.setItem(logKey,'complete')}catch{}
   actions.park();open();
  }else actions.navigate(beacons[step]);
  hud();updateBook();
 }
 function open(){updateBook();dialog.showModal();actions.invalidate()}
 function paper(ctx,camera,w,h,p){
  if(!enabled)return;
  ctx.fillStyle='rgba(12,29,54,'+(.38+.18*Math.min(1,elapsed/4))+')';ctx.fillRect(0,0,w,h);
  const project=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(camera);return v.z>-1&&v.z<1?[(v.x+1)*w/2,(1-v.y)*h/2]:null};
  const glow=(pt,r,alpha)=>{if(!pt||r<.1)return;const g=ctx.createRadialGradient(...pt,0,...pt,r);g.addColorStop(0,'rgba(255,213,140,'+alpha+')');g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(pt[0]-r,pt[1]-r,2*r,2*r)};
  if(landscape().city)for(const {x,z,bulb} of lights)if(bulb.visible&&Math.hypot(x-p.x,z-p.z)<22)glow(project(x,2.46,z),10,.8);
  if(head)glow(project(p.x+5*Math.cos(p.a),.15,p.z+5*Math.sin(p.a)),Math.max(20,h*.12),.48);
  if(running){const b=beacons[step],pt=project(b.sx,1.6,b.sz);if(pt&&Math.hypot(b.sx-p.x,b.sz-p.z)<12){ctx.save();ctx.translate(...pt);const top=project(b.sx,2.12,b.sz),scale=Math.max(.11,Math.min(.65,top?Math.abs(top[1]-pt[1])/48:.16));ctx.scale(scale,scale);ctx.fillStyle=ready?'#29423f':'#303d42';ctx.fillRect(-49,-46,98,92);ctx.globalAlpha=ready?1:.32;drawEmblem(ctx,step);ctx.restore()}}
 }
 el('night-enter').onclick=open;el('night-close').onclick=()=>dialog.close();el('night-start').onclick=()=>begin(true);
 el('night-roam').onclick=()=>begin(false);el('night-lamp').onclick=()=>toggleLamp(!head);el('night-read').onclick=stamp;
 el('vision-state').onclick=()=>setMode(enabled?'day':'night');
 syncMode();el('light-mode').onchange=e=>setMode(e.target.value);
 el('night-end').onclick=()=>setMode('day');dialog.addEventListener('close',actions.invalidate);
 return {open,leave,update,paper,setMode,tickClock,get group(){return world},get enabled(){return enabled},get active(){return running},get modal(){return dialog.open},get goal(){return running?beacons[step]:null}};
}
