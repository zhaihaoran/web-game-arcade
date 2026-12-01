import * as T from 'three';
import {vehicles} from './garage.js';
import {buildMachine} from './machine.js';

// Display models keep a neutral pose independent of the moving vehicle.
export function displayFleet(lite){
 const cache=new Map();
 return id=>{
  if(!cache.has(id)){
   const model=buildMachine(lite,id);
   for(const track of model.tracks)track.update(0,0,track.xs.map(()=>0));
   model.root.updateMatrixWorld(true);cache.set(id,model);
  }
  return cache.get(id);
 };
}

export function setupComparison(renderer,getModel,restore){
 const el=id=>document.getElementById(id),dialog=el('comparison'),canvases=[el('compare-left'),el('compare-right')];
 const selects=[el('compare-a'),el('compare-b')],scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,4,-4,.1,60);
 scene.add(new T.HemisphereLight(0xfffae7,0x899b93,2));
 const light=new T.DirectionalLight(0xfff6df,2.3);light.position.set(-4,7,5);scene.add(light);
 let ids=['ft','abrams'],az=1.14,elev=.31,frame=0,drag;
 const views={iso:[1.14,.31],side:[Math.PI/2,.015],top:[Math.PI/2,Math.PI/2-.001]};
 function invalidate(){if(dialog.open&&!frame)frame=requestAnimationFrame(draw)}
 function draw(){
  frame=0;if(!dialog.open)return;
  for(const [i,canvas] of canvases.entries()){
   const w=Math.round(canvas.clientWidth),h=Math.round(canvas.clientHeight);if(w<1||h<1)continue;
   const span=Math.max(4.6,9*h/w)/Number(el('compare-zoom').value),root=getModel(ids[i]).root;
   camera.left=-span*w/h/2;camera.right=-camera.left;camera.top=span/2;camera.bottom=-span/2;
   camera.position.set(.3+15*Math.cos(az)*Math.cos(elev),1.16+15*Math.sin(elev),15*Math.sin(az)*Math.cos(elev));
   camera.lookAt(.3,1.16,0);camera.updateProjectionMatrix();camera.updateMatrixWorld();
   renderer.setSize(w,h,false);scene.add(root);
   if(renderer.isPaper)renderer.drawModel(camera,root);else renderer.render(scene,camera);
   const input=renderer.domElement;
   if(canvas.width!==input.width||canvas.height!==input.height){canvas.width=input.width;canvas.height=input.height}
   const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(input,0,0);scene.remove(root);
  }
 }
 function sync(){
  ids.forEach((id,i)=>{
   const v=vehicles.find(entry=>entry.id===id);selects[i].value=id;
   const model=getModel(id);el('compare-detail-'+i).textContent=[v.origin,v.era,'每侧 '+model.tracks[0].xs.length+' 个负重轮'].join(' · ');
   canvases[i].setAttribute('aria-label',v.name+' 同步三维视图');
  });invalidate();
 }
 function preset(name){
  [az,elev]=views[name];for(const b of dialog.querySelectorAll('[data-compare-view]'))b.setAttribute('aria-pressed',String(b.dataset.compareView===name));
  invalidate();
 }
 for(const [i,select] of selects.entries()){
  for(const v of vehicles)select.add(new Option(v.name,v.id));
  select.onchange=()=>{const id=select.value;if(id===ids[1-i])ids[1-i]=ids[i];ids[i]=id;sync()};
 }
 for(const btn of dialog.querySelectorAll('[data-compare-view]'))btn.onclick=()=>preset(btn.dataset.compareView);
 for(const canvas of canvases){
  canvas.onpointerdown=e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   az-=(e.clientX-drag.x)*.01;elev=T.MathUtils.clamp(elev+(e.clientY-drag.y)*.009,.015,1.569);
   drag.x=e.clientX;drag.y=e.clientY;
   for(const b of dialog.querySelectorAll('[data-compare-view]'))b.setAttribute('aria-pressed','false');
   invalidate();
  };
  canvas.onlostpointercapture=()=>drag=null;
 }
 el('compare-zoom').oninput=invalidate;el('compare-close').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{cancelAnimationFrame(frame);frame=0;restore()});
 new ResizeObserver(invalidate).observe(canvases[0]);
 function open(id){if(id){ids[0]=id;if(ids[1]===id)ids[1]=id==='ft'?'abrams':'ft'}dialog.showModal();sync();preset('iso')}
 return {open,get active(){return dialog.open}};
}
