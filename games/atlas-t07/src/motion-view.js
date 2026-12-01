import * as T from 'three';
import {bump,bumpHeight,benchClip,interpolateClip} from './suspension.js';

function roadSample(){
 const width=bump.rx*2,depth=bump.rz*2;
 const geo=new T.PlaneGeometry(width,depth,24,16);geo.rotateX(-Math.PI/2);
 const pos=geo.attributes.position,colors=[],color=new T.Color();
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i);pos.setY(i,bumpHeight(x+bump.x,z+bump.z)+.009);
  color.setHex(i%25%5===0?0x98856c:0xb4a082);colors.push(color.r,color.g,color.b);
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
 const stone=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide}));stone.receiveShadow=true;
 const group=new T.Group();group.add(stone);
 for(const x of [-1.55,1.55]){
  const stripe=new T.Mesh(new T.BoxGeometry(.10,.018,depth),new T.MeshStandardMaterial({color:0xae7947}));stripe.position.x=x;group.add(stripe);
 }
 return group;
}
export function setupMotionView(invalidate,onSide){
 const road=roadSample();
 const el=id=>document.getElementById(id),timeline=el('motion-time'),playButton=el('motion-play');
 const graph=el('motion-graph'),ctx=graph.getContext('2d');
 let sampleClip,actual,demo,side=1,time=0,playing=false,rate=.5,duration=1,meters=[],graphBase;
 const format=t=>t.toFixed(1)+' s';
 function choose(clip){
  sampleClip=clip;time=0;side=clip.side;duration=clip.frames.at(-1).t;timeline.max=duration;timeline.value=0;
  playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  el('clip-type').textContent=clip===actual?'实车记录':'凸台演示';el('motion-source').value=clip===actual?'record':'demo';
  setSide(side);syncButton();
 }
 function syncButton(){playButton.textContent=playing?'暂停':time>=duration?'重播':'播放';playButton.setAttribute('aria-pressed',String(playing))}
 function setSide(k){
  side=k;onSide(k);for(const b of document.querySelectorAll('[data-wheel-side]'))b.setAttribute('aria-pressed',String(+b.dataset.wheelSide===k));
  el('wheel-readings').replaceChildren();meters=sampleClip.frames[0].offsets[side].map((_,i)=>{
   const o=document.createElement('div'),bar=document.createElement('i'),label=document.createElement('small');
   label.textContent=String(i+1).padStart(2,'0');o.append(bar,label);el('wheel-readings').append(o);return bar;
  });
  graphBase=document.createElement('canvas');graphBase.width=graph.width;graphBase.height=graph.height;
  const g=graphBase.getContext('2d'),w=graph.width,h=graph.height;g.fillStyle='#eeeee2';g.fillRect(0,0,w,h);
  g.strokeStyle='#bdc4af';g.lineWidth=1;g.beginPath();for(let i=0;i<=8;i++){g.moveTo(i*w/8,0);g.lineTo(i*w/8,h)}g.moveTo(0,h-5);g.lineTo(w,h-5);g.stroke();
  g.beginPath();sampleClip.frames.forEach((f,i)=>{const peak=Math.max(...f.offsets[side].map(Math.abs));const x=f.t/duration*w,y=h-5-peak/.20*(h-10);if(i)g.lineTo(x,y);else g.moveTo(x,y)});
  g.strokeStyle='#37685a';g.lineWidth=2;g.stroke();invalidate();
 }
 function init(machine,id,name,record,preferRecord){
  actual=record?.id===id?record:null;demo=benchClip(machine,id,name);
  el('motion-record-option').disabled=!actual;choose(preferRecord&&actual?actual:demo);
 }
 el('motion-source').onchange=e=>choose(e.target.value==='record'&&actual?actual:demo);
 for(const b of document.querySelectorAll('[data-wheel-side]'))b.onclick=()=>setSide(+b.dataset.wheelSide);
 playButton.onclick=()=>{if(time>=duration)time=0;playing=!playing;syncButton();invalidate()};
 timeline.oninput=e=>{time=+e.target.value;playing=false;syncButton();invalidate()};
 el('motion-rate').oninput=e=>{rate=+e.target.value;el('motion-rate-value').textContent=rate+'×';invalidate()};
 function draw(dt,model){
  if(playing){time=Math.min(duration,time+dt*rate);if(time>=duration){playing=false;syncButton()}}
  const pose=interpolateClip(sampleClip.frames,time);model.playback(pose);
  road.visible=Number.isFinite(pose.x)&&Number.isFinite(pose.z);
  if(road.visible){
   const dx=bump.x-pose.x,dz=bump.z-pose.z,ca=Math.cos(pose.a),sa=Math.sin(pose.a);
   road.position.set(dx*ca+dz*sa,-(pose.base||0),dz*ca-dx*sa);road.rotation.y=pose.a;
  }
  const speed=Math.abs(pose.speed)*3.6;el('motion-speed').textContent=speed.toFixed(1)+' km/h';
  el('speed-needle').style.transform='rotate('+(-65+Math.min(1,speed/10)*130)+'deg)';
  timeline.value=time;el('motion-clock').textContent=format(time)+' / '+format(duration);
  ctx.drawImage(graphBase,0,0);ctx.fillStyle='#ad572d';ctx.fillRect(time/duration*(graph.width-3),0,3,graph.height);
  pose.offsets[side].forEach((v,i)=>{meters[i].style.height=(3+Math.abs(v)*110)+'px';meters[i].style.background=v<0?'#63908b':'#b36743'});
 }
 return {init,draw,road,get side(){return side},get playing(){return playing}};
}
