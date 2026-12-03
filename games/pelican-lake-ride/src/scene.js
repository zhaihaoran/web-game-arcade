import * as T from 'three';
import {createDaylight} from './daylight.js';
import {createLakeLife} from './lake-life.js';
import {createEncounters} from './encounters.js';
import {createRider} from './character.js';
import {buildWorld} from './world.js';
const v=(x,y,z)=>new T.Vector3(x,y,z),tau=Math.PI*2,clamp=T.MathUtils.clamp;
export function createScene(stage,course){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.065,6800),host=document.getElementById('viewport');
 scene.fog=new T.FogExp2('#f5d9b7',.00042);
 let gpu;
 try{gpu=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});}
 catch{return null;}
 gpu.shadowMap.enabled=true;gpu.shadowMap.type=T.PCFSoftShadowMap;
 gpu.setPixelRatio(Math.min(devicePixelRatio,1.8));gpu.setClearColor(0,0);
 gpu.toneMapping=T.ACESFilmicToneMapping;gpu.toneMappingExposure=1.06;
 gpu.outputColorSpace=T.SRGBColorSpace;host.append(gpu.domElement);
 const hemi=new T.HemisphereLight('#fff8e4','#c6c1a8',2.02);scene.add(hemi);
 const sun=new T.DirectionalLight('#fff1dc',2.35);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00024;sun.shadow.normalBias=.018;
 Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:65});sun.shadow.camera.updateProjectionMatrix();scene.add(sun,sun.target);
 const fill=new T.DirectionalLight('#c8e2e0',.42);fill.position.set(-6,5,8);scene.add(fill);
 const world=buildWorld(scene,course),rider=createRider();scene.add(rider.root);
 const blob=document.createElement('canvas');blob.width=blob.height=128;const ctx=blob.getContext('2d'),grad=ctx.createRadialGradient(64,64,1,64,64,63);grad.addColorStop(0,'rgba(48,42,24,.44)');grad.addColorStop(.48,'rgba(55,44,29,.26)');grad.addColorStop(1,'rgba(49,45,35,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
 const shadow=new T.Mesh(new T.PlaneGeometry(.94,2.28),new T.MeshBasicMaterial({map:new T.CanvasTexture(blob),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.012;rider.root.add(shadow);
 // The sky has a stable world direction just like the mountains and lake.
 const sky=new T.Mesh(new T.SphereGeometry(6100,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{lightDir:{value:v(-.84,.31,-.34).normalize()}},vertexShader:'varying vec3 worldDir;void main(){worldDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:`varying vec3 worldDir;uniform vec3 lightDir;void main(){vec3 dir=normalize(worldDir);float h=smoothstep(-.04,.72,dir.y);vec3 c=mix(vec3(1.,.85,.63),vec3(.48,.77,.83),h);float d=distance(dir,lightDir);c=mix(c,vec3(1.,.88,.58),.33*exp(-d*8.));c=mix(c,vec3(1.,.966,.80),1.-smoothstep(.045,.048,d));gl_FragColor=vec4(c,1.);}`}));
 sky.frustumCulled=false;sky.renderOrder=-4;scene.add(sky);
 const daylight=createDaylight({scene,sky,world,rider,hemi,sun,fill,host});
 const lakeLife=createLakeLife(scene,world);
 const events=createEncounters(scene,world);
 let yaw=.20,polar=.115,dist=5.65,panning=v(0,0,0),custom=false,wide=false,dirty=true,width=1,height=1,heading=0,anchored=false,lastDraw=-1000;
 let watching=false,byWater=true;
 const watchButton=document.getElementById('watchBtn');
 const pointers=new Map();let gesture=null;
 function watchLabel(){
   watchButton.setAttribute('aria-pressed',String(watching));
   watchButton.querySelector('span').textContent=watching?'回到骑行':byWater?'观湖':'观景';
 }
 function toggleWatch(){
   if(watching){reset();return;}
   watching=true;wide=false;custom=false;yaw=byWater?1.16:-.80;polar=.27;dist=8.6;
   panning.set(0,0,0);dirty=true;watchLabel();cameraLabel();
 }
 function reset(){watching=false;watchLabel();yaw=.20;polar=.115;dist=5.65;panning.set(0,0,0);custom=false;wide=false;dirty=true;cameraLabel();}
 function cameraLabel(){document.querySelector('#cameraBtn span').textContent=custom||watching?'复位镜头':wide?'全景视角':'跟随视角';}
 function toggleCamera(){if(custom||watching){reset();return;}wide=!wide;yaw=wide?.82:.20;polar=wide?.28:.115;dist=wide?9.7:5.65;dirty=true;cameraLabel();}
 function pan(dx,dy){const right=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,0),up=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,1);panning.addScaledVector(right,dx*dist/height*.79).addScaledVector(up,dy*dist/height*.79);panning.clampLength(0,6);}
 function readGesture(){const pts=[...pointers.values()];if(pts.length===1)return{x:pts[0].x,y:pts[0].y,mode:pts[0].pan?'pan':'orbit'};
 if(pts.length===2)return{x:(pts[0].x+pts[1].x)/2,y:(pts[0].y+pts[1].y)/2,len:Math.max(2,Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y)),mode:'pinch'};return null;}
 stage.addEventListener('contextmenu',e=>{if(!e.target.closest('button'))e.preventDefault();});
 stage.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button>2)return;e.preventDefault();stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button!==0||e.shiftKey});gesture=readGesture();stage.classList.add('dragging');});
 stage.addEventListener('pointermove',e=>{const p=pointers.get(e.pointerId);if(!p)return;p.x=e.clientX;p.y=e.clientY;const next=readGesture();if(!gesture||!next||next.mode!==gesture.mode){gesture=next;return;}
 const dx=next.x-gesture.x,dy=next.y-gesture.y;if(next.mode==='orbit'){yaw+=dx*.0068;polar=clamp(polar+dy*.005,.025,1.48);}else{pan(dx,dy);if(next.mode==='pinch')dist=clamp(dist*gesture.len/next.len,1.35,23);}
 custom=true;dirty=true;cameraLabel();gesture=next;});
 function up(e){pointers.delete(e.pointerId);gesture=readGesture();if(!pointers.size)stage.classList.remove('dragging');}
 stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);stage.addEventListener('lostpointercapture',up);
 stage.addEventListener('wheel',e=>{if(e.target.closest('button'))return;e.preventDefault();dist=clamp(dist*Math.exp(clamp(e.deltaY,-120,120)*.0019),1.35,23);custom=true;dirty=true;cameraLabel();},{passive:false});
 stage.addEventListener('dblclick',e=>{if(!e.target.closest('button'))reset();});
 function resize(){const rect=host.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);camera.aspect=width/height;camera.fov=width<height?54:47;camera.updateProjectionMatrix();gpu.setSize(width,height,false);dirty=true;}
 const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);resize();
 function draw(s,now,force=false){
 if(!dirty&&!force&&(s.paused||s.finished))return;if(!dirty&&!force&&now-lastDraw<(1000/50))return;
 lastDraw=now;dirty=false;const p=world.point(s.distance,s.lane),ahead=world.point(s.distance+1.5,s.lane);const angle=Math.atan2(ahead.x-p.x,ahead.z-p.z);
 if(!anchored){heading=angle;anchored=true;}const dt=s.paused?0:.22;heading+=Math.atan2(Math.sin(angle-heading),Math.cos(angle-heading))*dt;
 rider.root.position.copy(p);rider.root.position.y+=.012;rider.root.rotation.order='YXZ';rider.root.rotation.y=angle+s.lean*.20;rider.root.rotation.x=-Math.atan2(ahead.y-p.y,Math.hypot(ahead.x-p.x,ahead.z-p.z));rider.update(s);world.tick(s.time,s.distance);
 const habitat=lakeLife(s);
 if(byWater!==!!habitat){byWater=!!habitat;watchLabel();if(watching&&!custom)yaw=byWater?1.16:-.80;}
 const vista=watching&&!habitat?world.overlook(s.distance):null;
 const aim=watching?(habitat?.focus??vista.focus).clone():world.point(s.distance,s.lane-clamp(s.lane*.57,width<height?-.49:-1,width<height?.49:1)).add(v(0,1.38,0));aim.add(panning);
 const a=(watching?(habitat?.root.rotation.y??vista.heading):heading)-yaw;const radius=dist*(vista?vista.distance/8.6:1)*(watching?clamp(.98*height/width,1,2.6):width/height<.9?1.23:1);
 const elevation=watching&&habitat&&!habitat.swans?Math.min(1.48,polar+.34):polar;
 camera.position.set(aim.x-Math.sin(a)*Math.cos(elevation)*radius,Math.max(watching?(habitat?world.water.position.y+.22:aim.y-1):p.y+.12,aim.y+Math.sin(elevation)*radius),aim.z-Math.cos(a)*Math.cos(elevation)*radius);
 camera.lookAt(aim);camera.updateMatrixWorld();sun.position.copy(p).add(v(9,18,-8));sun.target.position.copy(p);sky.position.copy(camera.position);
 daylight(s,p,camera);events(s,camera.position);
 gpu.render(scene,camera);
 }
 return{draw,reset,toggleCamera,toggleWatch,relocate(){reset();anchored=false;}};
}
