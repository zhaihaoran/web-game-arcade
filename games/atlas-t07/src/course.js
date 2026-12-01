import * as T from 'three';
import {packRoute,readRoute,thinTrace,ghostAt} from './route-code.js';
import {vehicles} from './garage.js';

const names={ridge:'丘陵',dune:'沙丘',basalt:'砾原',city:'城市'},key='fieldworks.course.v1';
const el=id=>document.getElementById(id);
const clock=t=>{const ticks=Math.round(t*10);return Math.floor(ticks/600)+':'+(ticks%600/10).toFixed(1).padStart(4,'0')};
const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function readSaved(){try{return readRoute(localStorage.getItem(key))}catch{return null}}
export function setupCourse(scene,getModel,actions){
 const dialog=el('course-book'),map=el('course-map'),ctx=map.getContext('2d');
 const ghostMaterial=new T.MeshBasicMaterial({color:0x57c8bb,transparent:true,opacity:.26,depthWrite:false});
 const ghostRoot=new T.Group();scene.add(ghostRoot);ghostRoot.visible=false;
 let ghostModel=null,index=1,elapsed=0,trace=[],ghostIndex=0,nextSample=0,active=false,finished=false,lastDelta=null;
 let course=null,preview=null,ghostPose=null,previousTerrain=null,dragCursor={x:0,z:0};
 function save(){
  if(course.points.length<2){try{localStorage.removeItem(key)}catch{};return}
  try{localStorage.setItem(key,packRoute(course))}catch{}
 }
 function newCourse(terrain){return {terrain,model:actions.model(),points:[],samples:[]}}
 function setGhost(id){
  ghostRoot.traverse(o=>{if(o.isInstancedMesh)o.dispose()});
  ghostRoot.clear();ghostModel=id;const copy=getModel(id).root.clone(true);
  copy.traverse(o=>{if(o.isMesh){o.material=ghostMaterial;o.castShadow=o.receiveShadow=false;if(o.userData.fineTrackDetails)o.visible=false}else if(o.isLine||o.isSprite)o.visible=false});
  ghostRoot.add(copy);
 }
 function draw(){
  if(!dialog.open||!preview)return;
  const size=map.width,px=v=>(v/68+.5)*size;
  ctx.fillStyle='#d8dfca';ctx.fillRect(0,0,size,size);
  const side=preview.span/68*size;ctx.drawImage(preview.chart,(size-side)/2,(size-side)/2,side,side);
  for(const b of preview.buildings){const w=(b.hx??b.r*.7)*size/68,h=(b.hz??b.r*.65)*size/68;ctx.fillStyle='#839384';ctx.fillRect(px(b.x)-w,px(b.z)-h,2*w,2*h)}
  const path=(data,color,width,dashes=[])=>{
   if(!data.length)return;ctx.beginPath();data.forEach((p,i)=>i?ctx.lineTo(px(p.x),px(p.z)):ctx.moveTo(px(p.x),px(p.z)));
   ctx.lineWidth=width;ctx.lineJoin='round';ctx.strokeStyle=color;ctx.setLineDash(dashes);ctx.stroke();ctx.setLineDash([]);
  };
  path(course.points,'#975729',3,[8,6]);path(course.samples,'#217b77',3.5);
  for(const [i,p] of course.points.entries()){
   ctx.beginPath();ctx.arc(px(p.x),px(p.z),12,0,2*Math.PI);ctx.fillStyle=i===0?'#335a48':'#b65d32';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff7de';ctx.stroke();
   ctx.fillStyle='#fff8e6';ctx.font='bold 14px monospace';ctx.textAlign='center';ctx.fillText(i===0?'S':String(i),px(p.x),px(p.z)+5);
  }
  if(document.activeElement===map){const x=px(dragCursor.x),y=px(dragCursor.z);ctx.strokeStyle='#274637';ctx.lineWidth=2;ctx.strokeRect(x-7,y-7,14,14)}
 }
 function refresh(){
  if(!course)return;
  const n=course.points.length,samples=course.samples;
  el('course-terrain').textContent=names[course.terrain];el('course-count').textContent=n+' / 8 点';
  el('course-points').textContent=n?'起点'+(n>1?' → '+Array.from({length:n-1},(_,i)=>i===n-2?'终点':String(i+1)).join(' → '):''):'尚未落点';
  el('course-result').textContent=samples.length?'影子车 · '+vehicles.find(v=>v.id===course.model).name+' · '+clock(samples.at(-1).t):'完成一次驾驶即可留下影子车';
  if(lastDelta!==null)el('course-result').textContent+=' · 本次'+(lastDelta<=0?'快 ':'慢 ')+Math.abs(lastDelta).toFixed(1)+' 秒';
  el('course-undo').disabled=!n||active;el('course-new').disabled=active;
  el('course-start').disabled=n<2;el('course-start').textContent=active?'继续驾驶':finished?'再跑一次':'发车';
  el('course-share').disabled=n<2;el('course-abort').hidden=!active;el('course-driver').disabled=active;
  el('course-hud').hidden=!active;el('course-ghost-key').hidden=!active||!samples.length;
  if(active){el('course-next').textContent='检查点 '+index+' / '+(n-1);el('course-clock').textContent=clock(elapsed)}
  draw();
 }
 function open(code){
  let note='';
  if(typeof code==='string'){
   const imported=readRoute(code);
   if(imported){if(active){stop();actions.park()}course=imported;finished=false;lastDelta=null;note=imported.samples.length?'已载入朋友的路线和影子车。':'已载入分享的路线。'}
   else note='此链接的路线数据无法读取，可重新绘制。';
  }
  if(!course)course=readSaved()||newCourse(actions.terrain());
  if(!active&&previousTerrain!==actions.terrain()&&!course.points.length)course=newCourse(actions.terrain());
  previousTerrain=actions.terrain();preview=actions.preview(course.terrain);
  el('course-message').textContent=note||(active?'计时已暂停。':finished?'已到终点，驾驶记录已保存。':'依次点击地图添加起点和检查点，最后一点是终点。');
  el('course-url').hidden=true;dialog.showModal();actions.invalidate();refresh();
 }
 function edited(){course.samples=[];course.model=actions.model();finished=false;lastDelta=null;el('course-url').hidden=true;save();refresh()}
 function addPoint(p){
  if(active)return;
  if(course.points.length===8){el('course-message').textContent='已放满 8 个点，可撤销最后一点。';return}
  const within=v=>Math.max(-32,Math.min(32,Math.round(v*2)/2));
  const wanted={x:within(p.x),z:within(p.z)},prev=course.points.at(-1);
  const snapped=preview.snap(prev||preview.start,wanted),q={x:within(snapped.x),z:within(snapped.z)};
  if(prev&&gap(prev,q)<2.5){el('course-message').textContent='相邻两点至少相隔 2.5 米。';return}
  course.points.push(q);el('course-message').textContent=gap(wanted,q)>.5?'已将标记移到附近可通行路面。':'已标记，可继续落点。';edited();
 }
 map.onclick=e=>{const r=map.getBoundingClientRect();addPoint({x:((e.clientX-r.left)/r.width-.5)*68,z:((e.clientY-r.top)/r.height-.5)*68})};
 map.onfocus=map.onblur=draw;
 map.onkeydown=e=>{
  const deltas={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]};
  if(deltas[e.key]){e.preventDefault();const [x,z]=deltas[e.key];dragCursor={x:T.MathUtils.clamp(dragCursor.x+x,-32,32),z:T.MathUtils.clamp(dragCursor.z+z,-32,32)};draw()}
  if(e.key==='Enter'||e.key===' '){e.preventDefault();addPoint(dragCursor)}
 };
 function stop(){
  active=false;ghostRoot.visible=false;ghostPose=null;el('course-hud').hidden=true;
 }
 function start(){
  if(active){dialog.close();return}
  if(course.points.length<2)return;
  let prev=preview.start;
  for(const v of course.points){
   if(gap(preview.snap(prev,v),v)>.8){el('course-message').textContent='此路线有标记位于障碍物内，请撤销该点后重画。';return}
   prev=v;
  }
  const [first,second]=course.points,heading=Math.atan2(second.z-first.z,second.x-first.x);
  actions.prepare(course.terrain);actions.place({...first,a:heading});active=true;finished=false;lastDelta=null;
  index=1;elapsed=0;nextSample=.4;ghostIndex=0;trace=[{...first,a:heading,t:0}];
  if(course.samples.length){if(ghostModel!==course.model)setGhost(course.model);ghostRoot.visible=true;drawGhost(0)}
  dialog.close();actions.navigate(second,el('course-driver').value);refresh();
 }
 function drawGhost(t){
  const samples=course.samples;if(!samples.length)return;
  while(ghostIndex<samples.length-2&&samples[ghostIndex+1].t<t)ghostIndex++;
  const pos=ghostAt(samples[ghostIndex],samples[ghostIndex+1],t);ghostPose=pos;
  const h=actions.height,c=Math.cos(pos.a),s=Math.sin(pos.a);
  const pitch=Math.atan2(h(pos.x+c,pos.z+s)-h(pos.x-c,pos.z-s),2);
  const roll=Math.atan2(h(pos.x+s,pos.z-c)-h(pos.x-s,pos.z+c),2);
  ghostRoot.position.set(pos.x,h(pos.x,pos.z)+.06,pos.z);ghostRoot.rotation.set(roll,-pos.a,pitch,'YZX');
 }
 function tick(dt,p){
  if(!active||!dt)return;elapsed+=dt;drawGhost(elapsed);
  if(elapsed>=nextSample){trace.push({t:elapsed,x:p.x,z:p.z,a:p.a});nextSample=elapsed+.4;if(trace.length>=1100){let tolerance=.20;while(trace.length>800){trace=thinTrace(trace,tolerance);tolerance*=1.6}}}
  el('course-clock').textContent=clock(elapsed);
  if(gap(p,course.points[index])>1.15)return;
  if(index<course.points.length-1){index++;actions.navigate(course.points[index]);refresh();return}
  if(elapsed-trace.at(-1).t<.16&&trace.length>1)trace.pop();trace.push({x:p.x,z:p.z,a:p.a,t:elapsed});
  lastDelta=course.samples.length?elapsed-course.samples.at(-1).t:null;
  course.samples=readRoute(packRoute({...course,samples:trace})).samples;course.model=actions.model();
  stop();finished=true;save();actions.park();open();
 }
 el('course-enter').onclick=()=>open();el('course-close').onclick=()=>dialog.close();
 el('course-start').onclick=start;el('course-abort').onclick=()=>{stop();actions.park();openMessage('本次计时已结束，路线仍保存在图上。')};
 function openMessage(s){el('course-message').textContent=s;refresh()}
 el('course-menu').onclick=()=>open();el('course-new').onclick=()=>{course=newCourse(actions.terrain());preview=actions.preview(course.terrain);edited();openMessage('点击地图放下新路线的起点。')};
 el('course-undo').onclick=()=>{course.points.pop();edited();openMessage('已撤销最后一点。')};
 el('course-share').onclick=async()=>{
  const url=new URL(location.href);url.hash='course='+packRoute(course);
  const input=el('course-url');input.value=url.href;input.hidden=false;input.select();
  try{await navigator.clipboard.writeText(url.href);el('course-message').textContent='挑战链接已复制。'}catch{el('course-message').textContent='已选中挑战链接，可直接复制。'}
 };
 dialog.addEventListener('close',actions.invalidate);
 return {open,stop,tick,get modal(){return dialog.open},get active(){return active},get goal(){return active?course.points[index]:null},get ghost(){return ghostPose},get ghostRoot(){return ghostRoot}};
}
