import * as T from 'three';
import {makePaperRenderer} from './paper-renderer.js';

export function setupImpactView(renderer){
 const panel=document.getElementById('impact-view'),label=document.getElementById('impact-label');
 const canvas=panel.querySelector('canvas'),ctx=canvas.getContext('2d');
 const camera=new T.OrthographicCamera(-5,5,3,-3,.1,70),viewport=new T.Vector4(),side=new T.Vector3(),focus=new T.Vector3();
 let paper=null,last=null,painted=-1;
 function draw(hit,now,scene,machine,field,land,effects,night,ghost){
  panel.hidden=!hit;if(!hit){last=null;return}
  if(hit!==last){last=hit;painted=-1;label.textContent=hit.label}
  if(painted>=0&&now-painted<(renderer.isPaper?145:55))return;
  painted=now;
  const w=Math.min(canvas.width,renderer.domElement.clientWidth),h=Math.min(canvas.height,renderer.domElement.clientHeight);
  if(w<1||h<1)return;
  focus.copy(hit.at);const floor=land.he(focus.x,focus.z);
  if(hit.kind==='building')focus.y=floor+1.45;
  else if(hit.kind==='ground')focus.y=floor+.50;
  const half=hit.kind==='building'?3.4:2.35;
  camera.top=half;camera.bottom=-half;camera.right=half*w/h;camera.left=-camera.right;
  side.set(hit.axis.z,0,-hit.axis.x);if(side.lengthSq()<.01)side.set(1,0,0);side.normalize();
  camera.position.copy(focus).addScaledVector(hit.axis,-7).addScaledVector(side,4.3);camera.position.y=focus.y+(hit.kind==='ground'?5.8:3.4);
  camera.lookAt(focus);camera.updateProjectionMatrix();camera.updateMatrixWorld();
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if(renderer.isPaper){
   if(!paper){paper=makePaperRenderer();paper.setSize(canvas.width,canvas.height,false)}
   paper.draw(scene,camera,machine,land,{p:{x:focus.x,z:focus.z,a:0},field,effects,night,ghost,force:true,showRoute:false,showContours:false});
   ctx.drawImage(paper.domElement,0,0);return;
  }
  renderer.getViewport(viewport);const updateShadow=renderer.shadowMap.autoUpdate;
  try{
   renderer.shadowMap.autoUpdate=false;renderer.setViewport(0,0,w,h);renderer.setScissor(0,0,w,h);renderer.setScissorTest(true);renderer.render(scene,camera);
   const dpr=renderer.getPixelRatio(),sw=Math.floor(w*dpr),sh=Math.floor(h*dpr);
   ctx.drawImage(renderer.domElement,0,renderer.domElement.height-sh,sw,sh,0,0,canvas.width,canvas.height);
  }finally{
   renderer.setScissorTest(false);renderer.setViewport(viewport);renderer.shadowMap.autoUpdate=updateShadow;
  }
 }
 return {draw};
}
