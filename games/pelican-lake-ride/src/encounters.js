import * as T from 'three';
import {createFlock} from './goose.js';
import {sampleFlock,FLOCK_TRIGGER,FLIGHT_DURATION} from './flock-route.js';
const v=(x,y,z)=>new T.Vector3(x,y,z),tau=Math.PI*2;
export function createEncounters(scene,world){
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
 const toast=document.getElementById('encounter');
 const locations=[
   {at:195,kind:'geese',name:'港外雁群起飞'},{at:588,kind:'fish',name:'港湾鱼跃'},
   {at:1230,kind:'balloon',name:'花田热气球'},
   {at:6150,kind:'geese',name:'湿地雁群起飞'},{at:6720,kind:'fish',name:'芦湾鱼跃'},
   {at:7010,kind:'geese',name:'归雁掠过浅滩'},{at:7900,kind:'balloon',name:'赤岩热气球'}
 ];
 let lastID='',remaining=0,previous=0,flockID='',takeoff=null;
 return function update(s,cameraPosition){
 const m=s.distance;
 const flock=locations.find(e=>e.kind==='geese'&&m>=e.at-90&&m<e.at+430);
 const active=locations.find(e=>e.kind!=='geese'&&m>=e.at-90&&m<e.at+(e.kind==='balloon'?166:85))??flock;
 const kind=active?.kind,at=active?.at??0,id=String(at),local=m-at;
 const near=(delta,offset)=>world.point(at+delta,offset);
 const groupID=flock?.at??null;if(groupID!==flockID){takeoff=null;flockID=groupID;}
 if(flock&&takeoff===null&&m>=flock.at)takeoff=s.time;
 const flight=takeoff===null?0:s.time-takeoff;
 geese.forEach(({bird,pose},i)=>{
   bird.visible=!!flock&&flight<=FLIGHT_DURATION;
   if(!bird.visible)return;
   const target=sampleFlock(world,flock.at-FLOCK_TRIGGER,flight,i);
   bird.position.copy(target.position);bird.rotation.y=target.heading;
   bird.scale.setScalar(1.04+.045*Math.sin(i*2.13));pose(s.time,target.lift,cameraPosition);
 });
 fish.forEach(({g,ripple},i)=>{
   const visible=kind==='fish'&&local>-60&&local<55;g.visible=ripple.visible=visible;if(!visible)return;
   const a=(s.time*.48+i*.241)%1,u=Math.min(1,a/.70),offset=world.bankWidth(at)-12-i*.76;
   const p=near(i*2+3*u,offset-u),rise=Math.sin(u*Math.PI);
   g.position.set(p.x,-1.12+rise*(1.12+i*.09),p.z);g.rotation.set(-Math.cos(u*Math.PI)*1.04,.64,Math.sin(u*3)*.18);g.visible=a<.70;
   const w=near(3+i*2,offset-1);ripple.position.set(w.x,-1.005,w.z);ripple.scale.setScalar(.23+(a>.60?(a-.60)*5:.2));ripple.material.opacity=a>.6?(1-a)*1.7:0;
 });
 balloon.visible=kind==='balloon';if(balloon.visible){
   const p=near(32+Math.sin(s.time*.055)*3,32);
   balloon.position.set(p.x,p.y+4+T.MathUtils.smoothstep(local,-70,95)*19+Math.sin(s.time*.7)*.42,p.z);balloon.rotation.y=s.time*.1;
 }
 if(active&&local>-16&&local<8&&id!==lastID){toast.textContent=active.name;toast.hidden=false;remaining=4;lastID=id;}
 if(!active){remaining=0;lastID='';}
 remaining-=Math.max(0,s.time-previous);previous=s.time;if(remaining<=0)toast.hidden=true;
 };
}
