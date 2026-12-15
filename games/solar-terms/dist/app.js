'use strict';
const $ = query => document.querySelector(query);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const progress = $('.progress');
let touring=false, period=14000;
const wash = new ScrollWash($('#painting'));
const animation = new Landscape($('#air'), $('#painting'));
const music = new Soundtrack();
let active = -1, elapsed = 0, playing = !reduced.matches, flight = null;
let ready=false, queued=0, raf=0, last=0, drag=null;

// Each piece of writing keeps its previous layer until the new one has taken
// its place. A glyph shared by two terms (e.g. 立春 → 立夏) stays on the paper.
class Lettering {
  constructor(node,kind='words') {
    this.node=node;
    this.kind=kind;
    this.layers=[];
  }
  change(text,delay,span,dir) {
    this.delay=delay;
    this.span=span;
    this.dir=dir;
    for(const l of this.layers){
      if(l.value!==text && l.weight<.005)l.el.remove();
    }
    this.layers=this.layers.filter(l=>l.el.parentNode);
    let selected=this.layers.find(l=>l.value===text);
    if(!selected) {
      const el=document.createElement('span');
      if(this.kind==='motif'){
        el.className='motif';
        el.style.setProperty('--y',Number(text)*100/3+'%');
      } else {
        el.innerHTML=text;
      }
      this.node.append(el);
      selected={el,value:text,weight:0,offset:1,reveal:this.kind==='ink'?0:1,cut:0};
      this.layers.push(selected);
    }
    this.goal=selected;
    for (const l of this.layers) {
      l.el.setAttribute('aria-hidden',l!==selected);
      l.begin=l.weight;
      l.origin=l.offset;
      l.startInk=l.reveal;
      l.startCut=l.cut;
    }
    this.done=this.layers.length===1 && selected.weight===1;
    this.lastT=-1;
    this.draw(0);
  }
  draw(p) {
    if(this.done)return;
    const t=clamp((p-this.delay)/this.span);
    if(t===this.lastT)return;
    this.lastT=t;
    for(const l of this.layers){
      const arriving=l===this.goal;
      const style=l.el.style;
      const ink=this.kind==='ink', icon=this.kind==='motif', seal=this.kind==='seal';
      const u=(ink||icon) ? (arriving?ramp(.05,.84,t):ramp(0,.66,t)) : ramp(.08,.91,t);
      l.offset=mix(l.origin,arriving?0:-1,u);
      l.weight=mix(l.begin,arriving?1:0,u);
      if(ink) {
        // The top of the next character is written as the previous ink recedes.
        l.reveal=arriving?mix(l.startInk,1,ramp(.14,.90,t)):l.startInk;
        l.cut=mix(l.startCut,arriving?0:1,ramp(.015,.76,t));
        const end=l.reveal*136;
        const start=l.cut*136;
        style.maskImage=(end>=136 && !start)?'':
          'linear-gradient(163deg,transparent '+(start-36)+'%,#000 '+start+'%,#000 '+(end-36)+'%,transparent '+end+'%)';
        style.opacity=ramp(0,.46,l.weight);
        style.transform='translateX('+(l.offset*this.dir*2.1)+'%)';
      } else if(icon){
        style.translate=(l.offset*this.dir*20)+'% '+(10*Math.abs(l.offset))+'%';
        style.rotate=(l.offset*this.dir*12)+'deg';
        style.opacity=arriving&&t===1?'':l.weight;
      } else if(seal){
        style.opacity=ramp(.31,.88,l.weight);
        style.transform='scale('+(1+.18*l.offset)+')';
      } else {
        // These slots clip their edges. The baselines stay one line apart.
        style.opacity=ramp(.03,.72,l.weight);
        style.transform='translateY('+(l.offset*this.dir*103)+'%)';
      }
    }
  }
  settle() {
    for(const l of this.layers) if(l!==this.goal) l.el.remove();
    this.layers=[this.goal];
    this.done=true;
  }
}

const seasonButtons = seasons.map((season,i)=>{
  const btn=document.createElement('button');
  btn.textContent=season;
  btn.setAttribute('aria-label',season+'季');
  btn.onclick=()=>select(i*6);
  $('#seasons').append(btn);
  return btn;
});
$('#seasons').insertAdjacentHTML('beforeend','<svg class="seal-ring" aria-hidden="true"><use href="#ring"/></svg>');
const sealRing=$('.seal-ring');
function locateSeason(i){
  const btn=seasonButtons[i];
  const width=btn.offsetWidth*1.04;
  sealRing.style.width=sealRing.style.height=width+'px';
  sealRing.style.transform='translate3d('+(btn.offsetLeft-.02*btn.offsetWidth)+'px,0,0) rotate('+(i*36)+'deg)';
}
const choices = Array.from({length:6}, (_,i) => {
  const btn = document.createElement('button');
  btn.className = 'term';
  btn.innerHTML='<span class="swatch" aria-hidden="true"></span><i class="node"></i><span class="label"></span>';
  btn.style.setProperty('--x',i*20+'%');
  btn.onclick=()=>select(Math.floor(Math.max(0,active)/6)*6+i);
  $('#terms').append(btn);
  return {
    btn,
    art:new Lettering(btn.querySelector('.swatch'),'motif'),
    name:new Lettering(btn.querySelector('.label'))
  };
});
const bead=document.createElement('i');
bead.className='bead';
bead.setAttribute('aria-hidden','true');
$('#terms').append(bead);
const dateLine=new Lettering($('time'));
const title=Array.from(document.querySelectorAll('h1 .glyph'),el=>new Lettering(el,'ink'));
const stamp=new Lettering($('#stamp'),'seal');
const verses=new Lettering($('#phenology'));
const counter=new Lettering($('#index'));
const allText=[dateLine,...title,stamp,verses,counter,...choices.flatMap(c=>[c.art,c.name])];

function caption(item,dir,instant) {
  const {season,name,year,date,signs,i}=item;
  locateSeason(season);
  bead.style.transform='translateX('+((i%6)*100)+'%)';
  seasonButtons.forEach((b,j)=>b.setAttribute('aria-current',season===j));
  choices.forEach(({btn,art,name:label},j)=>{
    const wait=.055+.046*(dir>0?5-j:j);
    const term=terms[season*6+j];
    btn.setAttribute('aria-current',i===term.i);
    btn.setAttribute('aria-label',term.name);
    art.change(season,wait,.47,dir);
    label.change(term.name,wait+.10,.26,dir);
  });
  const [m,d]=date.split('-').map(Number);
  $('time').dateTime=year+'-'+date;
  dateLine.change('<b>'+year+'</b> 年 <b>'+m+'</b> 月 <b>'+d+'</b> 日',.14,.30,dir);
  $('h1').setAttribute('aria-label',name);
  title.forEach((slot,j)=>slot.change(name[j],.10+.115*j,.55,dir));
  stamp.change(item.stamp,.30,.41,dir);
  const small=signs.join('').length>13;
  verses.change('<span class="'+(small?'long':'regular')+'">'+signs.join('<em>·</em>')+'</span>',.25,.34,dir);
  $('#phenology').setAttribute('aria-label',name+'三候，'+signs.join('，'));
  counter.change(String(i+1).padStart(2,'0'),.01,.32,dir);
  if(instant)for (const part of allText){part.draw(1);part.settle()}
}

function select(index,options={}) {
  index=(index+terms.length)%terms.length;
  if(!ready){queued=index;return}
  if(index===active && !options.restore)return;
  if(drag?.dir&&!options.controlled)drag=null;
  const old=terms[active], item=terms[index];
  const dir=options.dir||((index-active+24)%24>12?-1:1);
  const instant=!old||reduced.matches||options.restore;
  const fast=flight&&flight.p<.64;
  const cross=old?.season!==item.season;
  const duration=options.resume?820:fast?1210:(cross?2250:1770);
  active=index;
  elapsed=options.elapsed||0;
  progress.style.strokeDashoffset=1-elapsed/period;
  wash.start(item,dir,instant);
  caption(item,dir,instant);
  animation.setTerm(item,!instant,dir,options.keepAir);
  flight=instant?null:{p:0,duration,dir,manual:!playing,controlled:!!options.controlled};
  if(!options.controlled&&!options.keepAir)music.setTerm(item);
  if(!flight)animation.draw(0,1);
  schedule();
}

function schedule(){
  if(!ready || raf || document.hidden)return;
  if(!playing && !flight?.manual && !flight?.controlled) return;
  last=performance.now();
  raf=requestAnimationFrame(frame);
}
function frame(now) {
  raf=0;
  const dt=Math.max(0,Math.min(67,now-last));
  last=now;
  if (!flight?.controlled && playing) elapsed+=dt;
  if(elapsed>=period){
    select(touring?(Math.floor(active/6)+1)*6:active+1,{dir:1});
    return;
  }
  if(flight){
    const f=flight;
    if(f.controlled) {
      f.p=Math.min(.999,mix(f.p,f.target||0,1-Math.exp(-dt/38)));
    } else if(f.release){
      const r=f.release;
      r.t+=dt;
      const x=clamp(r.t/r.duration);
      f.p=mix(r.from,r.to,r.to?1-(1-x)**2:ease(x));
      if(x===1 && !r.to) {
        // A cancelled gesture returns to the original birds and water. When
        // it interrupted an earlier wash, finish that landscape from here.
        select(r.previous,{restore:!r.interrupted,resume:r.interrupted,keepAir:true,elapsed:r.elapsed});
        return;
      }
    } else f.p=Math.min(1,f.p+dt/f.duration);
    const p=f.p;
    wash.draw(p);
    for(const part of allText)part.draw(p);
    if(p>=1&&!f.controlled){
      for(const part of allText)part.settle();
      flight=null;
    }
  }
  progress.style.strokeDashoffset=1-elapsed/period;
  animation.draw(dt/1000,flight?flight.p:1);
  if(playing)music.tick();
  if(playing || flight?.manual || flight?.controlled)raf=requestAnimationFrame(frame);
}

function sync(){
  cancelAnimationFrame(raf);raf=0;
  schedule();
  music.playing(playing&&!document.hidden);
  $('#play').classList.toggle('playing',playing);
  $('#play').setAttribute('aria-label',playing?'暂停':'播放');
  $('#play').title=(playing?'暂停':'播放')+'（空格）';
  $('#caption').setAttribute('aria-live',playing?'off':'polite');
}
function toggle(){
  playing=!playing;
  if(flight)flight.manual=false;
  sync();
}
$('#tour').onclick=()=>{
  if(!ready)return;
  touring=!touring;
  const btn=$('#tour');
  btn.setAttribute('aria-pressed',touring);
  btn.title=touring?'回到逐节气播放':'切换到四季连播';
  const duration=touring?5500:14000;
  elapsed*=duration/period;
  period=duration;
  if(touring){
    playing=true;
    select((Math.floor(active/6)+1)*6,{dir:1});
  }
  sync();
};
$('#play').onclick=toggle;
$('#next').onclick=()=>select(active+1,{dir:1});
$('#previous').onclick=()=>select(active-1,{dir:-1});
document.addEventListener('visibilitychange',sync);
reduced.addEventListener('change',()=>{
  if(reduced.matches) {playing=false;select(active,{restore:true,elapsed});sync()}
});
window.addEventListener('resize',()=>{
  if(ready)locateSeason(terms[active].season);
  wash.resize();
  animation.resize();
});
window.addEventListener('keydown', e=>{
  if(e.metaKey||e.altKey||e.ctrlKey) return;
  if(e.key==='ArrowRight')select(active+1,{dir:1});
  else if(e.key==='ArrowLeft')select(active-1,{dir:-1});
  else if(e.key===' '&&!e.target.closest('button'))toggle();
  else return;
  e.preventDefault();
});

// Drag the wash itself. Slow drags can turn back before committing.
const scrollElement=$('#scroll');
scrollElement.addEventListener('pointerdown',e=>{
  if(!ready||!e.isPrimary||e.button!==0||e.target.closest('button'))return;
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,t:e.timeStamp,previous:active,elapsed};
  scrollElement.setPointerCapture(e.pointerId);
});
scrollElement.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
  if(!drag.dir && Math.abs(dx)>12 && Math.abs(dx)>1.42*Math.abs(dy)) {
    drag.dir=Math.sign(dx);
    drag.previous=active;
    drag.elapsed=elapsed;
    drag.interrupted=!!flight;
    if(!reduced.matches)select(drag.previous+drag.dir,{dir:drag.dir,controlled:true});
  }
  if(drag.dir&&flight?.controlled)flight.target=clamp((dx*drag.dir-10)/(innerWidth*.57));
});
function endDrag(e) {
  if(!drag||drag.id!==e.pointerId)return;
  const {x,y,dir,t,previous,interrupted,elapsed:priorElapsed}=drag;
  drag=null;
  const distance=(x-e.clientX)*dir;
  const up=e.type==='pointerup';
  if(!dir){
    if(playing&&up&&Math.hypot(x-e.clientX,y-e.clientY)<8)animation.touch(x,y);
    return;
  }
  const commit=up&&(distance>Math.min(105,innerWidth*.19)||(distance>35&&distance/(e.timeStamp-t)>.21));
  if(reduced.matches){if(commit)select(previous+dir,{dir});return}
  if(!flight?.controlled)return;
  flight.controlled=false;
  flight.manual=true;
  const p=flight.p;
  flight.release={previous,interrupted,elapsed:priorElapsed,from:p,to:commit?1:0,t:0,
    duration:commit?Math.max(280,1160*(1-p)):240+470*p};
  if(commit)music.setTerm(terms[active]);
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])scrollElement.addEventListener(type,endDrag);

$('#sound').onclick = async () => {
  const btn = $('#sound');
  try{
    await music.toggle();
    if (music.on && !playing) toggle();
    btn.setAttribute('aria-pressed',music.on);
    btn.title = music.on?'关闭乐声':'开启乐声';
  }catch{
    btn.title='当前浏览器无法播放乐声';
  }
  btn.setAttribute('aria-label',btn.title);
};
function syncFullscreen(){
  const full=!!(document.fullscreenElement || document.webkitFullscreenElement);
  const btn=$('#full');
  btn.classList.toggle('full',full);
  btn.title=full?'退出全屏':'全屏观赏';
  btn.setAttribute('aria-label',btn.title);
}
const root = document.documentElement;
if (!document.fullscreenEnabled && !document.webkitFullscreenEnabled) $('#full').hidden=true;
$('#full').onclick = async () => {
  try {
    if(document.fullscreenElement || document.webkitFullscreenElement) await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
    else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root);
  } catch { $('#full').title='当前浏览器无法全屏' }
};
document.addEventListener('fullscreenchange',syncFullscreen);
document.addEventListener('webkitfullscreenchange',syncFullscreen);

async function startScroll(){
  await Promise.all([document.fonts.load('100px Ink','立春'),document.fonts.load('500 20px Song','东风解冻'),document.fonts.ready,...wash.images.map(img=>img.decode().catch(()=>{}))]);
  ready=true;
  select(queued);
  sync();
  wash.prepare();
}
startScroll();
