import * as T from 'three';
import {createFlock} from './goose.js';
import {sampleFlock,FLOCK_TRIGGER,FLIGHT_DURATION} from './flock-route.js';
const v=(x,y,z)=>new T.Vector3(x,y,z),tau=Math.PI*2;
export function createEncounters(scene,world,L){
 const sphere=new T.SphereGeometry(1,12,9),group=new T.Group();scene.add(group);
 const materials=new Map();function add(g,geom,c,pos,sz){if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,side:T.DoubleSide}));const o=new T.Mesh(geom,materials.get(c));o.position.copy(pos);o.scale.copy(sz);g.add(o);return o;}
 const ball=(g,c,p,s)=>add(g,sphere,c,p,s);
 const geese=createFlock(group,9);
 const fish=[];for(let i=0;i<5;i++){const g=new T.Group();group.add(g);ball(g,'#db8a45',v(0,0,0),v(.13,.21,.40));const tail=add(g,new T.ConeGeometry(.2,.30,3),'#d27441',v(0,0,-.40),v(.46,1,1));tail.rotation.x=Math.PI/2;
 for(const s of [-1,1])ball(g,'#313e36',v(s*.112,.058,.22),v(.019,.03,.03));
 const ripple=new T.Mesh(new T.RingGeometry(.94,1,36),new T.MeshBasicMaterial({color:'#e7e7c0',transparent:true,depthWrite:false,side:T.DoubleSide}));ripple.rotation.x=-Math.PI/2;group.add(ripple);fish.push({g,ripple});}
 const balloon=new T.Group();group.add(balloon);
 const profile=[[.35,0],[.71,.61],[1.73,1.64],[2.46,3.19],[2.53,4.20],[2.18,5.32],[1.32,6.09],[.04,6.35]].map(([x,y])=>new T.Vector2(x,y));
 for(let i=0;i<12;i++)add(balloon,new T.LatheGeometry(profile,3,i*tau/12,tau/12),['#d87649','#f3d59a','#518c78','#f3d59a'][i%4],v(0,1.35,0),v(1,1,1));
 add(balloon,new T.BoxGeometry(1,.67,1),'#a47747',v(0,-.12,0),v(1,1,1));
 for(const s of [-1,1])for(const k of [-1,1])add(balloon,new T.CylinderGeometry(.027,.027,1.52,5),'#746448',v(s*.37,.70,k*.37),v(1,1,1));
 const toast=document.getElementById('encounter'),locations=[{at:30,name:'雁群起飞'},{at:137,name:'浅湾鱼跃'},{at:248,name:'彩球升空'}];let lastID='',remaining=0,previous=0,flockSection=-1,takeoff=null;
 return function update(s,cameraPosition){const section=Math.floor(s.distance/400)*400,local=s.distance-section;
 const progress=(start,range)=>Math.max(0,Math.min(1,(local-start)/range));
 function near(i,m,offset){const at=(section+m)%L;return world.point(at,offset);}
 if(section!==flockSection){flockSection=section;takeoff=null;}
 if(takeoff===null&&local>=FLOCK_TRIGGER)takeoff=s.time;
 const flight=takeoff===null?0:s.time-takeoff;
 geese.forEach(({bird,pose},i)=>{
   bird.visible=flight<=FLIGHT_DURATION;
   if(!bird.visible)return;
   const target=sampleFlock(world,section,flight,i);
   bird.position.copy(target.position);bird.rotation.y=target.heading;
   bird.scale.setScalar(1.04+.045*Math.sin(i*2.13));pose(s.time,target.lift,cameraPosition);
 });
 fish.forEach(({g,ripple},i)=>{const visible=local>108&&local<180;g.visible=ripple.visible=visible;if(!visible)return;const a=((s.time*.48+i*.241)%1),u=Math.min(1,a/.70),p=near(i,138+i*2+3*u,-23.8-i*.76-u),rise=Math.sin(u*Math.PI);
 g.position.set(p.x,-1.12+rise*(1.12+i*.09),p.z);g.rotation.set(-Math.cos(u*Math.PI)*1.04,.64,Math.sin(u*3)*.18);g.visible=a<.70;const w=near(i,141+i*2,-24.8-i*.76);ripple.position.set(w.x,-1.005,w.z);ripple.scale.setScalar(.23+(a>.60?(a-.60)*5:.2));ripple.material.opacity=a>.6?(1-a)*1.7:0;});
 balloon.visible=local>160;const p=near(0,261+Math.sin(s.time*.055)*3,-27);balloon.position.set(p.x,3+progress(190,97)*11+Math.sin(s.time*.7)*.42,p.z);balloon.rotation.y=s.time*.1;
 for(const {at,name} of locations){const id=section+':'+at;if(local>at-16&&local<at+6&&id!==lastID){toast.textContent=name;toast.hidden=false;remaining=4;lastID=id;}}
 remaining-=Math.max(0,s.time-previous);previous=s.time;if(remaining<=0)toast.hidden=true;
 };
}
