import * as T from 'three';
import {setupCommandBar} from './command-bar.js';
import {drawOverview,makeCornerMap} from './overview.js';
import {displayFleet,setupComparison} from './comparison.js';
import {setupNight} from './night.js';
import {setupCourse} from './course.js';
import {setupSurvey,mapGaps} from './survey.js';
import {makeRecorder,wheelPose} from './suspension.js';
import {setupGarage} from './garage.js';
import {setupInspector} from './inspector.js';
import {makeCallouts} from './callouts.js';
import {exteriorParts} from './parts.js';
import {buildMachine} from './machine.js';
import {makeLand,buildNavigation,plotRoute,obstacleDistance,LIMIT} from './land.js';
import {makeField,makeHorizon} from './field.js';
import {setupImpactView} from './impact-view.js';
import {makeEffects} from './effects.js';
import {makePaperRenderer} from './paper-renderer.js';

const el=id=>document.getElementById(id),stage=el('stage'),map=el('map'),profile=el('profile');
const scene=new T.Scene(),drawingCamera=new T.OrthographicCamera(-6,6,5,-5,.1,115),seatCamera=new T.PerspectiveCamera(67,1,.045,180);
let camera=drawingCamera;
let frameId=0,previousFrame=null,needsRefresh=true;
const loading=el('loading-view');
function scheduleFrame(){
 if(!frameId&&!document.hidden)frameId=requestAnimationFrame(frame);
}
function invalidate(){
 needsRefresh=true;scheduleFrame();
}
let renderer;
try {
  renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.setClearColor(0xeeeade,0);
} catch { renderer=makePaperRenderer(); }
stage.appendChild(renderer.domElement);
const impactView=setupImpactView(renderer);
scene.fog=new T.Fog(0xeeeade,25.5,44);
const ambient=new T.HemisphereLight(0xfffcf0,0x93968b,1.8);scene.add(ambient);
const sun=new T.DirectionalLight(0xfffaef,2.0);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:48});sun.shadow.normalBias=.025;sun.shadow.bias=-.00022;scene.add(sun,sun.target);
const recorder=makeRecorder(),clips=new Map();
let modelId='atlas',machine=buildMachine(Boolean(renderer.isPaper));
const fleet=new Map([['atlas',machine]]);scene.add(machine.root);
const horizon=makeHorizon();horizon.visible=false;scene.add(horizon);
let field,navigation,barrelDeg=3,turretDeg=0;
const effects=makeEffects(scene,machine,(message,count,hits)=>{
 el('shot-count').textContent='发射 '+count+' · 中靶 '+hits;el('shot-notice').textContent=message;
});
function fire(){if(field&&effects.fire(field,land))invalidate()}
function setAim(yaw,elevation){invalidate();turretDeg=Math.round(yaw>=-180&&yaw<=180?yaw:((yaw+180)%360+360)%360-180);barrelDeg=T.MathUtils.clamp(Math.round(elevation),-12,30);
 el('angle').value=barrelDeg;el('traverse').value=turretDeg;el('angle-out').textContent=(barrelDeg>0?'+':'')+barrelDeg+'°';el('traverse-out').textContent=(turretDeg>0?'+':'')+turretDeg+'°';el('visor-angle').textContent=el('angle-out').textContent;
 machine.boom.rotation.z=T.MathUtils.degToRad(barrelDeg);machine.turret.rotation.y=-T.MathUtils.degToRad(turretDeg);machine.root.updateMatrixWorld(true);
}
let land,terrain='ridge',drive='auto',paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
let p={x:-8,z:1.6,a:-.09,speed:0,turn:0,pitch:0,roll:0},odo=0,sim=0,target,route=[],cursor=1,wpNumber=0,goalIndex=-1;
const goals=[{x:21,z:-4},{x:20,z:-23},{x:-8,z:-22},{x:-23,z:2},{x:-9,z:24},{x:23,z:17}];
const nodes=new T.Group();scene.add(nodes);let routeMesh;
const flag=new T.Group();const post=new T.Mesh(new T.CylinderGeometry(.025,.032,1.47,7),new T.MeshStandardMaterial({color:0x51583f}));post.position.y=.72;flag.add(post);
const flagShape=new T.Shape();flagShape.moveTo(0,0);flagShape.lineTo(.70,-.17);flagShape.lineTo(0,-.37);flagShape.closePath();
const pennant=new T.Mesh(new T.ShapeGeometry(flagShape),new T.MeshBasicMaterial({color:0xc55d2c,side:T.DoubleSide}));pennant.position.y=1.45;flag.add(pennant);nodes.add(flag);
const routeMaterial=new T.LineDashedMaterial({color:0xbc602c,dashSize:.34,gapSize:.22,transparent:true,opacity:.83});
const tracksGroup=new T.Group();scene.add(tracksGroup);const prints=[[],[]];let lastPrint;
const trackMaterial=new T.LineBasicMaterial({color:0x656746,transparent:true,opacity:.35});
const traces=prints.map(()=>{const o=new T.Line(new T.BufferGeometry(),trackMaterial);tracksGroup.add(o);return o});
const controls={az:-1.05,el:.46,zoom:1,view:'iso'};
const drivingScreen=el('driving-screen'),drawing=stage.closest('.drawing'),drawingHome=drawing.parentNode,drawingNext=drawing.nextElementSibling;
const overviewInk=el('overview-ink'),terrainNames={ridge:'丘陵',dune:'沙丘',basalt:'砾原',city:'城市'};
const cornerMap=makeCornerMap(el('corner-map'));
let previousDrivingView='iso';
const commands=setupCommandBar(drawing.querySelector('.command-bar'),()=>{keys.clear();lastMap=-1;invalidate()});
let screenScroll=null;
const keys=new Set(),pressedPointers=new Map(),frameSize={w:1,h:1,span:8};let pinchDistance=0,dragged=false,lastTap={t:0,x:0,y:0},lastUI=0,lastMap=0;
const clamp=T.MathUtils.clamp,wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
const active=(selector,key,value)=>document.querySelectorAll(selector).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===value)));
const touchCapable=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
const modes={iso:[-1.05,.46],side:[-Math.PI/2,.12],top:[-Math.PI/2,1.56]};
function setView(view){
 invalidate();
 const seat=view==='seat',overview=view==='overview';
 if(overview&&controls.view!=='overview')previousDrivingView=controls.view;
 controls.view=view;camera=seat?seatCamera:drawingCamera;
 drawing.classList.toggle('in-seat',seat);drawing.classList.toggle('in-overview',overview);
 horizon.visible=seat;el('cockpit').hidden=!seat;overviewInk.hidden=el('overview-title').hidden=!overview;syncDriveControls();
 if(modes[view])[controls.az,controls.el]=modes[view];
 active('[data-view]','view',view);el('view-code').textContent={iso:'等轴',side:'侧视',top:'俯视',seat:'第一人称',orbit:'自由环绕',overview:'全局视角'}[view];
 el('view-hint').textContent=overview?'点击场地设置航点':seat?(touchCapable?'拖动调整方向和俯仰 · 点按钮开炮':'拖动旋转炮塔和调整俯仰 · F 开炮'):touchCapable?'单指旋转 · 双指缩放 · 双击地面设定航点':'拖动旋转 · 滚轮缩放 · 双击地面设定航点';
 scene.fog.near=overview?110:seat?26:25.5;scene.fog.far=overview?150:seat?85:44;
}
function syncDriveControls(){
 document.querySelector('.touchpad').hidden=!(touchCapable&&drive==='manual');
 el('quick-fire').hidden=!(touchCapable&&(drive==='manual'||controls.view==='seat')&&controls.view!=='overview');
 el('drive-state').textContent=drive==='auto'?'自动巡航':'手动驾驶';
}
function syncScreen(){
 const expanded=drivingScreen.open,button=el('expand-drive');
 button.setAttribute('aria-expanded',String(expanded));button.setAttribute('aria-label',expanded?'退出放大驾驶':'放大驾驶');button.title=button.getAttribute('aria-label');
 button.querySelector('use').setAttribute('href',expanded?'#icon-contract':'#icon-expand');
 document.documentElement.classList.toggle('drive-expanded',expanded);
 syncDriveControls();resize();
}
el('expand-drive').onclick=()=>{
 if(drivingScreen.open){drivingScreen.close();return}
 screenScroll={left:window.scrollX,top:window.scrollY};
 drivingScreen.append(drawing);drivingScreen.showModal();syncScreen();stage.focus({preventScroll:true});
};
drivingScreen.addEventListener('close',()=>{
 drawingHome.insertBefore(drawing,drawingNext);keys.clear();pressedPointers.clear();
 syncScreen();el('expand-drive').focus({preventScroll:true});
 if(screenScroll)window.scrollTo(screenScroll.left,screenScroll.top);
 screenScroll=null;
});

function setDrive(mode){invalidate();drive=mode;keys.clear();active('[data-drive]','drive',mode);syncDriveControls();if(mode==='auto'&&target)setTarget(target,false)}
function setPause(value){invalidate();paused=value;el('pause').querySelector('use').setAttribute('href',value?'#icon-play':'#icon-pause');el('pause').querySelector('span').textContent=value?'继续':'暂停';el('pause').setAttribute('aria-pressed',String(value));syncDriveControls()}
function setTarget(t,advance=true){
 invalidate();
 const requested={x:clamp(t.x,-LIMIT,LIMIT),z:clamp(t.z,-LIMIT,LIMIT)};
 if(advance)wpNumber++;
 route=plotRoute(navigation,p,requested);target=route.at(-1);cursor=Math.min(1,route.length-1);
 const pts=[];for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],n=Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)/.33));for(let j=0;j<=n;j++){const f=j/n,x=T.MathUtils.lerp(a.x,b.x,f),z=T.MathUtils.lerp(a.z,b.z,f);pts.push(new T.Vector3(x,land.he(x,z)+.055,z))}}
 if(routeMesh){nodes.remove(routeMesh);routeMesh.geometry.dispose()}
 if(pts.length>1){routeMesh=new T.Line(new T.BufferGeometry().setFromPoints(pts),routeMaterial);routeMesh.computeLineDistances();nodes.add(routeMesh)}else routeMesh=null;
 flag.position.set(target.x,land.he(target.x,target.z),target.z);el('wp').textContent='WP-'+String(wpNumber).padStart(2,'0');lastMap=-1;
}
const streets=[{x:25,z:0},{x:32,z:16},{x:0,z:16},{x:0,z:-16},{x:-24,z:-16},{x:-16,z:12}];
function next(){if(course.active||night.active){setTarget(course.goal||night.goal);return}if(survey.running){setTarget(survey.goal());return}const points=terrain==='city'?streets:goals;goalIndex=(goalIndex+1)%points.length;setTarget(points[goalIndex])}
let noticeTimer;
function choosePoint(t){drive='auto';keys.clear();active('[data-drive]','drive',drive);syncDriveControls();setTarget(t);setPause(false);
 const notice=el('nav-notice');clearTimeout(noticeTimer);
 notice.hidden=Math.hypot(t.x-target.x,t.z-target.z)<.02;
 if(!notice.hidden)noticeTimer=setTimeout(()=>{notice.hidden=true},3200);
}
function setTerrain(mode){
 if(mode!==terrain){survey.leave();night.leave();course.stop();recorder.reset()}
 if(land){effects.clear();scene.remove(field.group);field.dispose();scene.remove(land.group);land.dispose()}
 const previousTerrain=terrain;terrain=mode;el('terrain-name').textContent=terrainNames[mode];land=makeLand(mode);scene.add(land.group);field=makeField(land,mode);scene.add(field.group);navigation=buildNavigation(land,field.obstacles);active('[data-terrain]','terrain',mode);land.setContours(el('layer-contour').checked);prints.forEach(arr=>arr.length=0);lastPrint=null;
 traces.forEach(l=>{l.geometry.dispose();l.geometry=new T.BufferGeometry()});
 if(field.obstacles.some(o=>obstacleDistance(o,p.x,p.z)<2.8)){
  p.x=-8;p.z=1.6;p.a=-.09;p.speed=p.turn=0;
 }
 if(previousTerrain==='city'||mode==='city'){goalIndex=-1;next()}else if(target)setTarget(target,false);else next();
 el('restore-field').disabled=true;lastMap=-1;el('shot-notice').textContent='已就绪';invalidate();
}
function coordinate(localX,localZ){return {x:p.x+Math.cos(p.a)*localX-Math.sin(p.a)*localZ,z:p.z+Math.sin(p.a)*localX+Math.cos(p.a)*localZ}}
function heightAt(localX,localZ){const q=coordinate(localX,localZ);return land.he(q.x,q.z)}
function motion(dt){
 if(!dt)return;
 let speed=0,turn=0;
 if(drive==='auto'){
   const remaining=Math.hypot(target.x-p.x,target.z-p.z);
   if(remaining<.76&&!survey.running&&!course.active&&!night.active)next();
   while(cursor<route.length-1&&Math.hypot(route[cursor].x-p.x,route[cursor].z-p.z)<1.12)cursor++;
   const aim=route[cursor]||target,error=wrap(Math.atan2(aim.z-p.z,aim.x-p.x)-p.a);
   turn=clamp(error*2.35,-1.12,1.12);speed=1.42*Math.max(0,Math.cos(error))*(1-Math.min(.35,Math.abs(p.pitch)*.7));if(Math.abs(error)>1.2)speed=0;
   if(survey.running||night.active){speed=Math.min(speed,Math.max(0,remaining-.35)*1.5);if(remaining<.55)turn=0}
   if(night.active&&remaining<.75){
    const mark=night.goal;speed=0;turn=clamp(wrap(Math.atan2(mark.sz-p.z,mark.sx-p.x)-p.a)*2.6,-1,1);
   }
 }else{
   speed=(Number(keys.has('w'))-Number(keys.has('s')))*2.3;
   turn=(Number(keys.has('d'))-Number(keys.has('a')))*1.12;
 }
 p.speed=T.MathUtils.damp(p.speed,speed,5,dt);p.turn=T.MathUtils.damp(p.turn,turn,7,dt);if(Math.abs(p.speed)<.003)p.speed=0;
 p.a=wrap(p.a+p.turn*dt);const ox=p.x,oz=p.z;
 p.x=clamp(p.x+p.speed*Math.cos(p.a)*dt,-LIMIT,LIMIT);p.z=clamp(p.z+p.speed*Math.sin(p.a)*dt,-LIMIT,LIMIT);if(field.obstacles.some(o=>obstacleDistance(o,p.x,p.z)<(o.hx?1.72:.68)&&obstacleDistance(o,p.x,p.z)<obstacleDistance(o,ox,oz))){p.x=ox;p.z=oz;p.speed=0}
 odo+=Math.hypot(p.x-ox,p.z-oz);
 if((Math.abs(p.x)===LIMIT||Math.abs(p.z)===LIMIT)&&Math.hypot(p.x-ox,p.z-oz)<.0001)p.speed=0;
 sim+=dt;
}
function chassis(dt){
 const sample=wheelPose(machine,p,land.he),{base,pitch,roll}=sample;p.pitch=pitch;p.roll=roll;
 machine.root.position.set(p.x,base+.015,p.z);machine.root.rotation.set(roll,-p.a,pitch,'YZX');machine.turret.rotation.y=-T.MathUtils.degToRad(turretDeg);machine.boom.rotation.z=T.MathUtils.degToRad(barrelDeg);
 machine.tracks.forEach((tr,k)=>tr.update(dt,p.speed-tr.side*p.turn*tr.offset,sample.offsets[k]));
 let clip;
 if(terrain==='city'&&dt){clip=recorder.sample(dt,machine,modelId,el('model-title').textContent,p,sample);if(clip){clips.set(modelId,clip);el('recent-motion').hidden=survey.running}}
 survey.update(dt,p,clip);night.update(dt,p);course.tick(dt,p);
 machine.root.updateMatrixWorld(true);
 if(!lastPrint||Math.hypot(p.x-lastPrint.x,p.z-lastPrint.z)>.25){
   lastPrint={x:p.x,z:p.z};for(let i=0;i<2;i++){
     const tr=machine.tracks[i],q=coordinate(-2.3*tr.group.scale.x,tr.side*tr.offset);prints[i].push(new T.Vector3(q.x,land.he(q.x,q.z)+.024,q.z));if(prints[i].length>160)prints[i].shift();
     traces[i].geometry.dispose();traces[i].geometry=new T.BufferGeometry().setFromPoints(prints[i])
   }
 }
 sun.position.set(p.x-5,base+12,p.z-7);sun.target.position.set(p.x,base,p.z);sun.target.updateMatrixWorld();
}
const sight=new T.Ray(),sightEnd=new T.Vector3(),sightHit=new T.Vector3();
function revealCityVehicle(){
 if(terrain!=='city')return;
 sightEnd.copy(machine.root.position);sightEnd.y+=1.15;sight.origin.copy(camera.position);sight.direction.subVectors(sightEnd,sight.origin);
 const distance=sight.direction.length();sight.direction.normalize();
 for(const b of field.buildings){
  const mat=b.object.children[0].material;
  const fade=camera!==seatCamera&&controls.view!=='overview'&&sight.intersectBox(b.bounds,sightHit)&&sightHit.distanceTo(sight.origin)<distance;
  if(Boolean(fade)!==mat.transparent){mat.transparent=Boolean(fade);mat.depthWrite=!fade;mat.opacity=fade?.19:1;mat.needsUpdate=true}
 }
}
function resize(){
 if(inspector.active||compare.active)return;
 const w=stage.clientWidth,h=stage.clientHeight;if(w<1||h<1)return;frameSize.w=w;frameSize.h=h;renderer.setSize(w,h,false);invalidate();
}
new ResizeObserver(resize).observe(stage);
function cameraUpdate(){
 if(camera===seatCamera){
   const eye=machine.turret.localToWorld(machine.eye.clone());
   const forward=new T.Vector3(1,0,0).transformDirection(machine.boom.matrixWorld);
   seatCamera.position.copy(eye).addScaledVector(forward,-effects.recoil*.07);seatCamera.up.set(0,1,0);
   const look=seatCamera.position.clone().addScaledVector(forward,25);look.y-=.9;
   seatCamera.lookAt(look);seatCamera.fov=67/Math.sqrt(controls.zoom);seatCamera.aspect=frameSize.w/frameSize.h;seatCamera.updateProjectionMatrix();seatCamera.updateMatrixWorld();
   const cursor=machine.mouth.getWorldPosition(new T.Vector3()).addScaledVector(forward,20).project(seatCamera),reticle=document.querySelector('.visor-center');
   reticle.style.left=(50+cursor.x*50)+'%';reticle.style.top=(50-cursor.y*50)+'%';
   el('visor-heading').textContent=String(Math.round((90+p.a*180/Math.PI+turretDeg+360)%360)%360).padStart(3,'0')+'°';return;
 }
 const {w,h}=frameSize,overview=controls.view==='overview';
 const span=overview?(land.span+6)*Math.max(1,h/w):Math.max(7.15,12.4/(w/h))/controls.zoom;frameSize.span=span;
 camera.left=-span*w/h/2;camera.right=-camera.left;camera.top=span/2;camera.bottom=-span/2;
 if(overview){
  camera.up.set(0,0,-1);camera.position.set(0,78,0);camera.lookAt(0,0,0);
 }else{
  camera.up.set(0,1,0);
  const a=controls.az+p.a,focus=coordinate(.47,0),y=machine.root.position.y+(w<550?1.32:1.35),distance=24;
  camera.position.set(focus.x+Math.cos(a)*Math.cos(controls.el)*distance,y+Math.sin(controls.el)*distance,focus.z+Math.sin(a)*Math.cos(controls.el)*distance);
  camera.lookAt(focus.x,y,focus.z);
 }
 camera.updateProjectionMatrix();camera.updateMatrixWorld();
 const north3=new T.Vector3(0,0,-1).applyQuaternion(camera.quaternion.clone().invert());
 const compassAngle=Math.atan2(north3.x,north3.y)*180/Math.PI;el('needle').setAttribute('transform','rotate('+compassAngle+' 24 24)');
 const max=w<550?32:61,metres=overview?10:max*span/h>=2?2:max*span/h>=1?1:.5;
 el('scale-ruler').style.width=(metres*h/span)+'px';el('scale-text').textContent=metres+' m';
}
const inspector=setupInspector(renderer,stage,()=>{previousFrame=null;keys.clear();resize();invalidate()});
function openSection(mode='cut',num,record){
 keys.clear();pressedPointers.clear();previousFrame=null;commands.close();
 const clip=record||clips.get(modelId)||(survey.record?.id===modelId?survey.record:null);
 const id=record?.id||modelId;
 if(!fleet.has(id))fleet.set(id,buildMachine(Boolean(renderer.isPaper),id));
 inspector.open(fleet.get(id),id,record?.name||el('model-title').textContent,mode,num,clip);
}
function drawScene(view,force){
 if(renderer.isPaper)renderer.draw(scene,view,machine,land,{p,route,cursor,target,showRoute:nodes.visible,showContours:el('layer-contour').checked,field,effects,night,overview:view===drawingCamera&&controls.view==='overview',ghost:course.ghostRoot,force});
 else renderer.render(scene,view);
}
function photograph(index){
 const w=600,h=360,angle=-Math.PI/2+Math.max(0,index)*Math.PI*2/3;
 const portrait=index<0,view=new T.PerspectiveCamera(portrait?66:T.MathUtils.radToDeg(2*Math.atan(Math.tan(Math.PI/3)*h/w)),w/h,.06,160);
 view.position.set(p.x,land.he(p.x,p.z)+2.38,p.z);
 if(portrait)view.lookAt(-8,4.9,-7.3);else view.lookAt(p.x+Math.cos(angle)*22,2.10,p.z+Math.sin(angle)*22);
 view.updateMatrixWorld();
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d'),hidden=[machine.root,nodes,tracksGroup,effects.group],was=hidden.map(o=>o.visible),wasHorizon=horizon.visible;
 const walls=field.buildings.map(b=>b.object.children[0].material),faded=walls.filter(m=>m.transparent);
 const fog=[scene.fog.near,scene.fog.far];
 try{
  hidden.forEach(o=>o.visible=false);horizon.visible=true;faded.forEach(m=>{m.transparent=false;m.opacity=1;m.depthWrite=true;m.needsUpdate=true});
  scene.fog.near=28;scene.fog.far=85;renderer.setSize(w,h,false);drawScene(view,true);
  ctx.fillStyle=night.enabled?'#192d22':'#cfdcd3';ctx.fillRect(0,0,w,h);if(night.enabled)ctx.filter=getComputedStyle(renderer.domElement).filter;ctx.drawImage(renderer.domElement,0,0,w,h);
  return canvas.toDataURL('image/jpeg',.84);
 }finally{
  hidden.forEach((o,i)=>o.visible=was[i]);horizon.visible=wasHorizon;faded.forEach(m=>{m.transparent=true;m.opacity=.19;m.depthWrite=false;m.needsUpdate=true});
  [scene.fog.near,scene.fog.far]=fog;renderer.setSize(frameSize.w,frameSize.h,false);drawScene(camera,true);invalidate();
 }
}
function navigate(t,mode){
 if(mode){drive=mode;keys.clear()}active('[data-drive]','drive',drive);syncDriveControls();setTarget(t);setPause(false);
}
function place(pose){
 recorder.reset();Object.assign(p,pose,{speed:0,turn:0});lastPrint=null;prints.forEach(a=>a.length=0);
 effects.clear();chassis(0);cameraUpdate();invalidate();
}
function restoreStage(){previousFrame=null;keys.clear();resize();invalidate()}
const displayModel=displayFleet(Boolean(renderer.isPaper));
const compare=setupComparison(renderer,displayModel,restoreStage);
let priorNightView=null;
const night=setupNight(scene,sun,ambient,()=>({field,land,horizon,city:terrain==='city'}),{
 enterView:()=>{if(!priorNightView)priorNightView={...controls,yaw:turretDeg,tilt:barrelDeg};controls.zoom=1;setView('seat');setAim(0,3)},
 exitView:()=>{
  if(!priorNightView)return;
  const v=priorNightView;priorNightView=null;controls.zoom=v.zoom;
  setView(v.view==='orbit'?'iso':v.view);
  if(v.view==='orbit'){Object.assign(controls,{view:v.view,az:v.az,el:v.el});active('[data-view]','view','orbit');el('view-code').textContent='自由环绕'}
  setAim(v.yaw,v.tilt);
 },
 prepare:()=>{survey.leave();course.stop();if(terrain!=='city')setTerrain('city')},
 navigate,place,invalidate,park:()=>setPause(true),free:()=>{next();setPause(false)}
});
const previews=new Map();
function coursePreview(type){
 if(previews.has(type))return previews.get(type);
 const live=type===terrain&&!field.revision&&!land.revision;
 const ground=live?land:makeLand(type),props=live?field:makeField(ground,type);
 const nav=live?navigation:buildNavigation(ground,props.obstacles);
 let chart=ground.charts.chart;
 if(live){const copy=document.createElement('canvas');copy.width=chart.width;copy.height=chart.height;copy.getContext('2d').drawImage(chart,0,0);chart=copy}
 const grid={cells:nav.cells,obstacles:nav.obstacles.map(({x,z,hx,hz,r})=>({x,z,hx,hz,r}))};
 const result={chart,span:ground.span,start:{x:-8,z:0},buildings:props.buildings.map(({x,z,r,hx,hz})=>({x,z,r,hx,hz})),
  snap:(a,b)=>plotRoute(grid,a,b).at(-1)};
 previews.set(type,result);if(!live){props.dispose();ground.dispose()}return result;
}
const course=setupCourse(scene,displayModel,{
 prepare:type=>{survey.leave();night.leave();if(type!==terrain||field.revision||land.revision)setTerrain(type)},
 place,navigate,park:()=>setPause(true),invalidate,preview:coursePreview,model:()=>modelId,terrain:()=>terrain,height:(x,z)=>land.he(x,z)
});
const survey=setupSurvey({
 navigate,place:pose=>{night.leave();course.stop();if(terrain!=='city')setTerrain('city');place(pose)},
 park:()=>setPause(true),freeDrive:()=>{next();setPause(false)},modelName:()=>el('model-title').textContent,driveMode:()=>drive,inCity:()=>terrain==='city',photograph,replay:clip=>openSection('motion',null,clip),
 onDialog:()=>{keys.clear();pressedPointers.clear();previousFrame=null;invalidate()}
});
el('recent-motion').onclick=()=>{const record=clips.get(modelId);if(record)openSection('motion',null,record)};
const callouts=makeCallouts(el('annotations'),num=>openSection('outside',num));
callouts.set(exteriorParts(machine,modelId));
const garage=setupGarage(id=>{
 if(!fleet.has(id))fleet.set(id,buildMachine(Boolean(renderer.isPaper),id));
 recorder.reset();scene.remove(machine.root);machine=fleet.get(id);modelId=id;el('recent-motion').hidden=!clips.has(id)||survey.running;effects.useMachine(machine);scene.add(machine.root);
 callouts.set(exteriorParts(machine,id));
 setAim(turretDeg,barrelDeg);chassis(0);cameraUpdate();el('shot-notice').textContent='已就绪';
},invalidate,id=>compare.open(id),()=>course.active);
garage.addEventListener('close',()=>keys.clear());
function annotations(){
 const show=el('layer-parts').checked&&camera!==seatCamera&&controls.view!=='overview';el('annotations').hidden=!show;
 if(show)callouts.draw(camera,frameSize.w,frameSize.h,false);
}
el('open-section').onclick=()=>openSection();
el('open-compare').onclick=()=>compare.open();
function canvasSize(canvas){
 const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),dpr=Math.min(devicePixelRatio||1,2);
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
 const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);return {ctx,w,h};
}
let mapRect={};
function drawMap(){
 if(!map.clientWidth)return;
 const {ctx,w,h}=canvasSize(map),units=Math.max(.17,(Math.abs(p.x-target.x)+14)/w,(Math.abs(p.z-target.z)+14)/h),ww=w*units,hh=h*units;
 const cx=(p.x+target.x)/2,cz=(p.z+target.z)/2;
 mapRect={ww,hh,cx,cz};ctx.imageSmoothingQuality='high';ctx.fillStyle='#dedfcf';ctx.fillRect(0,0,w,h);
 const src=el('layer-contour').checked?land.charts.chart:land.charts.plain;
 const full=land.span/units;ctx.drawImage(src,(w-full)/2-cx/units,(h-full)/2-cz/units,full,full);
 const x=v=>w*.5+(v-cx)/units,y=v=>h*.5+(v-cz)/units;
 for(const b of field.buildings){
  const hw=b.hx?b.hx/units:3,hh=b.hz?b.hz/units:2.5;
  ctx.fillStyle=b.broken?'#a99b84':b.hx?'#899388':'#65715e';ctx.fillRect(x(b.x)-hw,y(b.z)-hh,2*hw,2*hh);
 }
 for(const t of field.targets){ctx.beginPath();ctx.arc(x(t.x),y(t.z),2.6,0,Math.PI*2);ctx.strokeStyle=t.down||t.broken?'#91947f':'#a7512f';ctx.lineWidth=1.1;ctx.stroke()}
 if(survey.running){
  mapGaps(ctx,x,y,survey.step);
  ctx.beginPath();for(const [i,pt] of survey.trace.entries()){if(i)ctx.lineTo(x(pt[0]),y(pt[1]));else ctx.moveTo(x(pt[0]),y(pt[1]))}
  ctx.strokeStyle='#497b71';ctx.lineWidth=2;ctx.stroke();
  for(const [i,s] of survey.stops.entries()){
   const mx=x(s.mapX??s.x),my=y(s.z);ctx.fillStyle=i<survey.step?'#54806a':'#a86139';ctx.beginPath();ctx.arc(mx,my,5.5,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#fff7dc';ctx.textAlign='center';ctx.font='8px monospace';ctx.fillText(String(i+1),mx,my+2.5);ctx.textAlign='start';
  }
 }
 if(course.ghost){const q=course.ghost;ctx.beginPath();ctx.arc(x(q.x),y(q.z),6,0,Math.PI*2);ctx.strokeStyle='#168d85';ctx.lineWidth=2.4;ctx.stroke()}
 if(el('layer-route').checked){ctx.beginPath();ctx.moveTo(x(p.x),y(p.z));for(let i=cursor;i<route.length;i++)ctx.lineTo(x(route[i].x),y(route[i].z));ctx.setLineDash([3,2]);ctx.lineWidth=1.5;ctx.strokeStyle='#b55628';ctx.stroke();ctx.setLineDash([]);
 ctx.save();ctx.translate(x(target.x),y(target.z));ctx.rotate(Math.PI/4);ctx.fillStyle='#c46330';ctx.fillRect(-3,-3,6,6);ctx.restore()}
 ctx.save();ctx.translate(x(p.x),y(p.z));ctx.rotate(p.a);ctx.fillStyle='#324d3b';ctx.strokeStyle='#f9f6e9';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(7,0);ctx.lineTo(-4,4);ctx.lineTo(-2,0);ctx.lineTo(-4,-4);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 document.querySelector('.map-scale').style.width=(10/units)+'px';
}
function drawEjection(){
 const watch=el('eject-watch');watch.hidden=effects.age>1.58;if(watch.hidden)return;
 const {ctx,w,h}=canvasSize(el('eject-drawing')),scale=w/3.3;
 ctx.fillStyle='#ece9da';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#d2d3c2';ctx.lineWidth=.7;ctx.beginPath();
 for(let x=0;x<w;x+=w/8){ctx.moveTo(x,0);ctx.lineTo(x,h)}for(let y=0;y<h;y+=h/4){ctx.moveTo(0,y);ctx.lineTo(w,y)}ctx.stroke();
 const x=w*.14,y=h*.63;ctx.fillStyle='#81896d';ctx.beginPath();ctx.moveTo(0,h*.20);ctx.lineTo(x+7,h*.35);ctx.lineTo(x+7,h*.78);ctx.lineTo(0,h);ctx.fill();
 ctx.fillStyle='#343f38';ctx.fillRect(x-5,y-5,12,10);
 ctx.save();ctx.translate(x-4,y-6);ctx.rotate(-machine.portLid.rotation.x);ctx.fillStyle='#8b9582';ctx.fillRect(0,0,12,3);ctx.restore();
 if(effects.lastCase){const local=machine.turret.worldToLocal(effects.lastCase.getWorldPosition(new T.Vector3())).sub(machine.ejection.position);
  const ex=x-local.z*scale,ey=y-local.y*scale;ctx.save();ctx.translate(ex,ey);ctx.rotate(effects.lastCase.rotation.z+.3);
  const gradient=ctx.createLinearGradient(-3,0,4,0);gradient.addColorStop(0,'#7a5534');gradient.addColorStop(.38,'#dcbb77');gradient.addColorStop(.7,'#c79c55');gradient.addColorStop(1,'#946d3d');ctx.fillStyle=gradient;
  ctx.fillRect(-3.2,-5.8,6.4,11.6);ctx.fillRect(-3.8,4.4,7.6,2);ctx.fillStyle='#67533a';ctx.beginPath();ctx.ellipse(0,-5.8,3.2,1.1,0,0,Math.PI*2);ctx.fill();ctx.restore()}
}
function drawProfile(){
 if(!profile.clientWidth)return;
 const {ctx,w,h}=canvasSize(profile);ctx.clearRect(0,0,w,h);ctx.strokeStyle='#c7cab8';ctx.lineWidth=.7;ctx.beginPath();
 for(let i=0;i<=5;i++){ctx.moveTo(i*w/5,0);ctx.lineTo(i*w/5,h)}for(let j=1;j<=3;j++){ctx.moveTo(0,j*h/4);ctx.lineTo(w,j*h/4)}ctx.stroke();
 const ys=Array.from({length:73},(_,i)=>h*(.52-heightAt(i/72*20,0)/5.2*.88));ctx.beginPath();ys.forEach((v,i)=>i?ctx.lineTo(w*i/72,v):ctx.moveTo(0,v));ctx.strokeStyle='#8a5e36';ctx.lineWidth=1.5;ctx.stroke();ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();ctx.fillStyle='#a4935c35';ctx.fill();ctx.beginPath();ctx.arc(2,ys[0],2.7,0,Math.PI*2);ctx.fillStyle='#b45529';ctx.fill();
}
function telemetry(){
 const deg=180/Math.PI,clock=Math.floor(sim);el('speed').textContent=(Math.abs(paused?0:p.speed)*3.6).toFixed(1);el('odo').textContent=odo.toFixed(1);el('heading').textContent=String(Math.round((90+p.a*deg+360)%360)%360).padStart(3,'0');
 el('clock').textContent=String(Math.floor(clock/60)).padStart(2,'0')+':'+String(clock%60).padStart(2,'0');el('pitch').textContent=(p.pitch*deg).toFixed(1);
 el('distance').textContent=Math.hypot(target.x-p.x,target.z-p.z).toFixed(1)+' m';drawProfile();
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));
document.querySelectorAll('[data-drive]').forEach(b=>b.onclick=()=>setDrive(b.dataset.drive));
document.querySelectorAll('[data-terrain]').forEach(b=>b.onclick=()=>{if(b.dataset.terrain!==terrain)setTerrain(b.dataset.terrain)});
el('corner-map').onclick=()=>{setView('overview');el('overview-back').focus({preventScroll:true})};
el('overview-back').onclick=()=>{setView(previousDrivingView);el('corner-map').focus({preventScroll:true})};
el('recenter').onclick=()=>{controls.zoom=1;setView('iso')};el('pause').onclick=()=>setPause(!paused);el('next').onclick=next;
el('layer-panel').addEventListener('change',invalidate);
el('layer-route').onchange=e=>{nodes.visible=e.target.checked;lastMap=-1};el('layer-contour').onchange=e=>{land.setContours(e.target.checked);lastMap=-1};
el('angle').oninput=e=>setAim(turretDeg,+e.target.value);
el('traverse').oninput=e=>setAim(+e.target.value,barrelDeg);
el('fire').onclick=el('quick-fire').onclick=fire;
function enterRange(){
 survey.leave();night.leave();course.stop();setTerrain('city');place({x:-26,z:-31,a:0});
 setDrive('manual');setView('seat');setAim(0,0);setPause(true);commands.close();
 el('shot-notice').textContent='布景靶场已就绪';stage.focus({preventScroll:true});
}
el('range-enter').onclick=enterRange;
el('restore-field').onclick=()=>{setTerrain(terrain);el('shot-notice').textContent='当前布景已复原'};
const guide=el('guide');guide.addEventListener('close',invalidate);el('help').onclick=()=>guide.showModal();el('close-guide').onclick=()=>guide.close();guide.onclick=e=>{if(e.target===guide){const r=guide.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guide.close()}};
map.onclick=e=>{const r=map.getBoundingClientRect(),t={x:mapRect.cx+((e.clientX-r.left)/r.width-.5)*mapRect.ww,z:mapRect.cz+((e.clientY-r.top)/r.height-.5)*mapRect.hh};choosePoint(t)};
const raycaster=new T.Raycaster();function groundPick(clientX,clientY){const r=stage.getBoundingClientRect();raycaster.setFromCamera(new T.Vector2((clientX-r.left)/r.width*2-1,1-(clientY-r.top)/r.height*2),camera);const hit=raycaster.intersectObject(land.ground,false)[0];if(hit&&(controls.view!=='overview'||Math.max(Math.abs(hit.point.x),Math.abs(hit.point.z))<=LIMIT))choosePoint(hit.point)}
function pinch(){const [a,b]=pressedPointers.values();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0}
stage.onpointerdown=e=>{if(e.button!==0)return;stage.focus({preventScroll:true});if(!pressedPointers.size){dragged=false;controls.dragYaw=turretDeg;controls.dragPitch=barrelDeg}pressedPointers.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY});stage.setPointerCapture(e.pointerId);if(pressedPointers.size===2){pinchDistance=pinch();dragged=true}};
stage.onpointermove=e=>{
 const prev=pressedPointers.get(e.pointerId);if(!prev)return;
 const dx=e.clientX-prev.x,dy=e.clientY-prev.y;prev.x=e.clientX;prev.y=e.clientY;
 if(controls.view==='overview'){if(Math.hypot(prev.x-prev.sx,prev.y-prev.sy)>4)dragged=true;return}
 if(pressedPointers.size===2){invalidate();const now=pinch();if(pinchDistance>0)controls.zoom=clamp(controls.zoom*now/pinchDistance,.55,1.85);pinchDistance=now;return}
 if(Math.hypot(prev.x-prev.sx,prev.y-prev.sy)>3)dragged=true;if(!dragged)return;
 if(camera===seatCamera){
   controls.dragYaw=(controls.dragYaw??turretDeg)+dx*.34;controls.dragPitch=(controls.dragPitch??barrelDeg)-dy*.20;
   controls.dragPitch=clamp(controls.dragPitch,-12,30);setAim(controls.dragYaw,controls.dragPitch);return;
 }
 invalidate();controls.az+=dx*.009;controls.el=clamp(controls.el+dy*.007,.10,1.56);controls.view='orbit';active('[data-view]','view','orbit');el('view-code').textContent='自由环绕'
};
stage.onpointerup=e=>{if(!pressedPointers.has(e.pointerId))return;pressedPointers.delete(e.pointerId);if(!dragged){if(controls.view==='overview'){groundPick(e.clientX,e.clientY);return}const t=performance.now();if(camera!==seatCamera&&t-lastTap.t<340&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<18){groundPick(e.clientX,e.clientY);lastTap.t=0}else lastTap={t,x:e.clientX,y:e.clientY}}};
stage.onpointercancel=e=>pressedPointers.delete(e.pointerId);
stage.addEventListener('wheel',e=>{if(controls.view==='overview')return;invalidate();e.preventDefault();controls.zoom=clamp(controls.zoom*Math.exp(-e.deltaY*.0014),.55,1.85)},{passive:false});
const keyMap={w:'w',s:'s',a:'a',d:'d',arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'};
function beginDrive(k){if(drive!=='manual')setDrive('manual');if(paused)setPause(false);keys.add(k)}
window.addEventListener('keydown',e=>{
 if(commands.isOpen||survey.dialogOpen||night.modal||course.modal||compare.active||inspector.active||garage.open||guide.open||e.metaKey||e.ctrlKey||e.altKey||e.target.matches('textarea,select'))return;
 if(e.target.matches('input')&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Home','End'].includes(e.key))return;
 const k=e.key.toLowerCase();
 if(k==='f'){e.preventDefault();if(!e.repeat)fire();return}
 if(['i','k','j','l'].includes(k)){e.preventDefault();setAim(turretDeg+(k==='l'?3:k==='j'?-3:0),barrelDeg+(k==='i'?1:k==='k'?-1:0));return}
 if(keyMap[k]){e.preventDefault();beginDrive(keyMap[k]);return}
 if(e.repeat)return;if(k===' '){if(e.target.closest('button'))return;e.preventDefault();setPause(!paused)}
 else if(k==='e')openSection('exploded');else if(k==='n')next();else if(k==='?')guide.showModal();else if(['1','2','3','4','5'].includes(k))setView(['iso','side','top','seat','overview'][Number(k)-1]);
});
window.addEventListener('keyup',e=>{if(keyMap[e.key.toLowerCase()])keys.delete(keyMap[e.key.toLowerCase()])});window.addEventListener('blur',()=>keys.clear());
document.querySelectorAll('[data-key]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);beginDrive(b.dataset.key)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.key)});
if(touchCapable)el('view-hint').textContent='单指旋转 · 双指缩放 · 双击地面设定航点';
document.addEventListener('visibilitychange',()=>{
 previousFrame=null;
 if(document.hidden){cancelAnimationFrame(frameId);frameId=0;keys.clear();pressedPointers.clear()}
 else invalidate();
});
setTerrain(terrain);setPause(paused);setAim(0,3);resize();
function frame(now){
 frameId=0;
 if(document.hidden||guide.open||garage.open||compare.active||night.modal||course.modal||inspector.active||survey.dialogOpen){previousFrame=null;return}
 const frameDt=previousFrame===null?0:clamp((now-previousFrame)/1000,0,.08);
 const refresh=needsRefresh,dt=paused?0:frameDt;
 needsRefresh=false;previousFrame=now;
 night.tickClock(dt);
 const revision=field.revision+land.revision;
 motion(dt);chassis(dt);effects.update(frameDt,field,land);
 if(revision!==field.revision+land.revision){
  el('restore-field').disabled=false;navigation=buildNavigation(land,field.obstacles);setTarget(target,false);
 }
 const targetsMoving=field.update(frameDt);cameraUpdate();revealCityVehicle();
 const animating=!paused||effects.active||targetsMoving;
 impactView.draw(effects.impact,now,scene,machine,field,land,effects,night,course.ghostRoot);
 drawScene(camera,refresh||!animating);
 if(!loading.hidden){
  loading.hidden=true;stage.setAttribute('aria-busy','false');el('system-status').textContent='系统在线';
  requestAnimationFrame(openLinkedView);
 }
 if(controls.view==='overview')drawOverview(overviewInk,frameSize.span,p,target,route,cursor,nodes.visible,course.ghost);
 annotations();drawEjection();
 if(refresh||now-lastUI>100){telemetry();lastUI=now}
 if(refresh||lastMap<0||now-lastMap>100){
  drawMap();
  if(controls.view!=='overview')cornerMap.draw(land,field,el('layer-contour').checked,p,target,route,cursor,nodes.visible,course.ghost);
  lastMap=now;
 }
 if(animating)scheduleFrame();else previousFrame=null;
}

function openLinkedView(){
 const hash=location.hash,views={'#range':enterRange,'#nightvision':()=>night.setMode('night',false),'#overview':()=>setView('overview'),'#compare':()=>compare.open(),'#night':night.open,'#course':()=>course.open(),
  '#survey':survey.showBook,'#suspension':()=>openSection('motion'),'#cutaway':()=>openSection()};
 const open=hash.startsWith('#course=')?()=>course.open(hash.slice(8)):views[hash];
 if(!open)return;
 commands.close();
 for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
 requestAnimationFrame(open);
}
window.addEventListener('hashchange',openLinkedView);
