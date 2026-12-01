import * as T from 'three';
import {buildSectionModel} from './section-model.js';
import {setupMotionView} from './motion-view.js';
import {makeCallouts} from './callouts.js';

export function setupInspector(renderer,returnStage,onReturn){
 const el=id=>document.getElementById(id),dialog=el('inspection'),stage=el('section-stage'),list=el('part-index');
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,4,-4,.1,60);
 scene.add(new T.HemisphereLight(0xfff8de,0xb1b5ad,1.9));
 const light=new T.DirectionalLight(0xfff4df,2.1);light.position.set(3,9,5);scene.add(light);
 const fill=new T.DirectionalLight(0xf3fbff,.95);fill.position.set(-4,3,5);scene.add(fill);
 const ground=new T.Mesh(new T.PlaneGeometry(80,80),new T.ShadowMaterial({opacity:.11}));
 ground.rotation.x=-Math.PI/2;ground.position.y=-.16;ground.receiveShadow=true;scene.add(ground);
 light.castShadow=true;light.shadow.mapSize.set(1024,1024);Object.assign(light.shadow.camera,{left:-8,right:8,bottom:-8,top:8});light.shadow.normalBias=.035;
 const cache=new WeakMap(),pointers=new Map(),vector=new T.Vector3(),matrix=new T.Matrix4();
 let pinSet,model,mode='cut',selected='08',focused=false,azimuth=1.31,elevation=.31,zoom=1,amount=.82,target=.82,frame=0,last=0,size=[0,0];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let vehicle,vehicleId,vehicleName,record;
 const motion=setupMotionView(invalidate,k=>{azimuth=k?1.55:-1.55;elevation=.18;zoom=1;invalidate()});
 const subject=new T.Group();scene.add(subject);subject.add(motion.road);
 const pins=makeCallouts(el('section-pins'),select);
 function invalidate(){if(!frame&&dialog.open&&!document.hidden)frame=requestAnimationFrame(render)}
 function select(num){
  const part=model.parts[mode].find(p=>p.num===num);if(!part)return;
  selected=num;model.highlight(num);el('wheel-inspect').hidden=num!=='02'&&num!=='03';
  const next=focused?part:model.parts[mode];
  if(pinSet!==next){pins.set(focused?[part]:model.parts[mode]);pinSet=next}
  pins.select(num);
  if(focused){azimuth=num==='09'?2.42:1.37;elevation=.31}
  el('part-focus').textContent=focused?'返回全车':'部件特写';el('part-focus').setAttribute('aria-pressed',String(focused));
  for(const b of list.children)b.setAttribute('aria-pressed',String(b.dataset.num===num));
  el('part-number').textContent=num;el('part-name').textContent=part.title;el('part-description').textContent=part.body;invalidate();
 }
 function setMode(next,num){
  mode=next;focused=false;
  const running=mode==='motion';motion.road.visible=running;dialog.classList.toggle('motion-mode',running);
  el('motion-tools').hidden=!running;el('motion-panel').hidden=!running;el('section-pins').hidden=running;
  for(const b of dialog.querySelectorAll('[data-section]'))b.setAttribute('aria-pressed',String(b.dataset.section===mode));
  el('spread-row').hidden=mode!=='exploded';el('section-key').hidden=mode!=='cut';
  if(mode==='exploded'){target=+el('spread').value/100;amount=reduced.matches?target:0}
  if(running){motion.init(vehicle,vehicleId,vehicleName,record,true);invalidate();return}
  const parts=model.parts[mode];list.replaceChildren();
  for(const p of parts){
   const b=document.createElement('button'),n=document.createElement('span');n.textContent=p.num;
   b.type='button';b.dataset.num=p.num;b.append(n,document.createTextNode(p.title));b.onclick=()=>select(p.num);list.append(b);
  }
  select(parts.some(p=>p.num===num)?num:parts[0].num);
 }
 function home(){
  if(mode==='motion'){azimuth=motion.side?1.55:-1.55;elevation=.18;zoom=1;invalidate();return}
  if(focused){focused=false;select(selected)}
  azimuth=mode==='exploded'?1.84:1.32;elevation=mode==='exploded'?.44:.30;zoom=1;invalidate();
 }
 function open(machine,id,name,next='cut',num,replay){
  vehicle=machine;vehicleId=id;vehicleName=name;record=replay;
  let nextModel=cache.get(machine);
  if(!nextModel){nextModel=buildSectionModel(machine,id);cache.set(machine,nextModel)}
  if(model)subject.remove(model.root);model=nextModel;subject.add(model.root);
  el('section-vehicle').textContent=name;
  dialog.showModal();stage.prepend(renderer.domElement);size=[0,0];last=0;
  setMode(next,num);home();invalidate();
 }
 function render(now){
  frame=0;if(!dialog.open||document.hidden)return;
  const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
  if(w!==size[0]||h!==size[1]){renderer.setSize(w,h,false);size=[w,h]}
  if(mode==='exploded'){
   const dt=last?Math.min(.09,(now-last)/1000):1/60;
   amount=reduced.matches?target:T.MathUtils.damp(amount,target,11,dt);
   if(Math.abs(amount-target)<.002)amount=target;
  }
  model.pose(mode,amount);
  if(mode==='motion')motion.draw(last?Math.min(.12,(now-last)/1000):0,model);
  last=now;
  camera.position.set(20*Math.cos(azimuth)*Math.cos(elevation),20*Math.sin(elevation),20*Math.sin(azimuth)*Math.cos(elevation));
  camera.lookAt(0,0,0);camera.updateMatrixWorld();
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
  model.root.traverseVisible(o=>{
   if(!o.isMesh)return;
   const geom=o.isInstancedMesh?o:o.geometry;if(!geom.boundingBox)geom.computeBoundingBox();
   const {min,max}=geom.boundingBox;matrix.multiplyMatrices(camera.matrixWorldInverse,o.matrixWorld);
   for(const x of [min.x,max.x])for(const y of [min.y,max.y])for(const z of [min.z,max.z]){
    vector.set(x,y,z).applyMatrix4(matrix);x0=Math.min(x0,vector.x);x1=Math.max(x1,vector.x);y0=Math.min(y0,vector.y);y1=Math.max(y1,vector.y);
   }
  });
  const ratio=w/h,half=Math.max((x1-x0)/(ratio*(w>610?1.53:1.63)),(y1-y0)/(mode==='exploded'?1.74:1.56))/zoom;
  let cx=(x0+x1)/2,cy=(y0+y1)/2,span=half;
  if(mode==='motion'){
   vector.set(0,.90,0).applyMatrix4(camera.matrixWorldInverse);cx=vector.x;cy=vector.y;
   span=Math.max(1.48,(vehicle.tracks[0].group.scale.x*3.6)/ratio)/zoom;
  }
  if(focused){
   const part=model.parts[mode].find(p=>p.num===selected);
   vector.copy(part.p).applyMatrix4(part.node.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
   cx=vector.x;cy=vector.y;span=Math.min(half,Math.max(.76,1.32/ratio)/zoom);
  }
  camera.left=cx-span*ratio;camera.right=cx+span*ratio;camera.bottom=cy-span;camera.top=cy+span;camera.updateProjectionMatrix();
  if(renderer.isPaper)renderer.drawModel(camera,subject);else renderer.render(scene,camera);
  if(mode!=='motion')pins.draw(camera,w,h,true);
  if(mode==='motion'&&motion.playing)invalidate();
  if(mode==='exploded'&&amount!==target)invalidate();
 }
 function changeZoom(factor){zoom=T.MathUtils.clamp(zoom*factor,.65,2.4);invalidate()}
 const distance=()=>{const [a,b]=pointers.values();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0};
 stage.addEventListener('pointerdown',e=>{
  if(e.target.closest('button')||e.button!==0)return;
  stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 });
 stage.addEventListener('pointermove',e=>{
  const old=pointers.get(e.pointerId);if(!old)return;
  const before=distance(),dx=e.clientX-old.x,dy=e.clientY-old.y;old.x=e.clientX;old.y=e.clientY;
  if(pointers.size===2){if(before>0)changeZoom(distance()/before);return}
  azimuth+=dx*.009;elevation=T.MathUtils.clamp(elevation+dy*.008,-.32,1.47);invalidate();
 });
 stage.addEventListener('lostpointercapture',e=>pointers.delete(e.pointerId));
 stage.addEventListener('wheel',e=>{e.preventDefault();changeZoom(Math.exp(-e.deltaY*.0014))},{passive:false});
 stage.addEventListener('keydown',e=>{
  const deltas={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]};
  if(!deltas[e.key])return;e.preventDefault();const [dx,dy]=deltas[e.key];azimuth+=dx;elevation=T.MathUtils.clamp(elevation+dy,-.32,1.47);invalidate();
 });
 el('part-focus').onclick=()=>{focused=!focused;zoom=1;select(selected);if(!focused)home()};
 el('wheel-inspect').onclick=()=>{setMode('motion');home()};
 el('section-home').onclick=home;el('section-in').onclick=()=>changeZoom(1.18);el('section-out').onclick=()=>changeZoom(1/1.18);
 for(const b of dialog.querySelectorAll('[data-section]'))b.onclick=()=>{if(mode!==b.dataset.section){setMode(b.dataset.section,selected);home()}};
 el('spread').oninput=e=>{target=+e.target.value/100;el('spread-value').textContent=e.target.value+'%';invalidate()};
 el('section-close').onclick=()=>dialog.close();
 dialog.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'&&!e.repeat){e.preventDefault();e.stopPropagation();if(mode==='exploded')dialog.close();else{setMode('exploded',selected);home()}}});
 dialog.addEventListener('close',()=>{
  cancelAnimationFrame(frame);frame=0;pointers.clear();returnStage.prepend(renderer.domElement);onReturn();
 });
 document.addEventListener('visibilitychange',()=>{if(dialog.open){last=0;if(document.hidden){cancelAnimationFrame(frame);frame=0}else invalidate()}});
 new ResizeObserver(invalidate).observe(stage);
 return {open,get active(){return dialog.open}};
}
