import * as T from 'three';
import {fireballFrames} from './fireball.js';

// Stylized range effects use a straight-moving light pulse and reactive painted targets.
const UP=new T.Vector3(0,1,0);
const unit=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,depthWrite:opacity===1});
const shellPaint=new T.MeshStandardMaterial({color:0xc5964c,metalness:.32,roughness:.49}),darkPaint=unit(0x664a2f),rimPaint=unit(0xf3d389);
function caseModel(){
 const g=new T.Group(),shell=new T.Mesh(new T.CylinderGeometry(.071,.089,.27,12,1,true),shellPaint);g.add(shell);
 const base=new T.Mesh(new T.CylinderGeometry(.094,.094,.034,12),shellPaint);base.position.y=-.14;g.add(base);
 const hole=new T.Mesh(new T.CylinderGeometry(.057,.057,.013,12),darkPaint);hole.position.y=.126;g.add(hole);
 const rim=new T.Mesh(new T.TorusGeometry(.064,.009,5,14),rimPaint);rim.rotation.x=Math.PI/2;rim.position.y=.135;g.add(rim);
 return g;
}
function plumeTexture(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=96;
 const ctx=canvas.getContext('2d');
 for(let i=0;i<12;i++){
  const a=i*2.40,offset=i?10+(i%4)*3:0,x=48+Math.cos(a)*offset,y=48+Math.sin(a)*offset,r=19+(i%3)*4;
  const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,255,255,.78)');g.addColorStop(.52,'rgba(255,255,255,.46)');g.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
 }
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;return texture;
}

export function makeEffects(scene,machine,notice){
 const group=new T.Group();scene.add(group);
 const orbGeo=new T.SphereGeometry(.11,10,8),trailGeo=new T.CylinderGeometry(.042,.005,.80,7),sparkGeo=new T.OctahedronGeometry(1),flameGeo=new T.ConeGeometry(1,1,7);
 const ringGeo=new T.RingGeometry(.77,1,36),smokeMap=plumeTexture(),solidCase=caseModel();
 const bead=unit(0xffe9a5),bright=unit(0xf6ad55),pulses=[],cases=[],particles=[];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const flash=new T.PointLight(0xffba68,0,12,1.4),chipGeo=new T.DodecahedronGeometry(1,0);
 group.add(flash);let flames=null,lightTime=0,lightPower=0,latest=null;
 function illuminate(pos,power){
  if(reduced.matches)return;
  flash.position.copy(pos);flash.position.y+=.38;lightTime=.32;lightPower=power;flash.intensity=power;
 }
 let t=9,ejected=true,count=0,hits=0,resolved=false;
 function cloud(pos,v,color,size,growth,life,alpha,hot=false){
  const mat=new T.SpriteMaterial({map:smokeMap,color,transparent:true,opacity:alpha,depthWrite:false,rotation:Math.random()*6.28,
   blending:hot?T.AdditiveBlending:T.NormalBlending});
  const o=new T.Sprite(mat);o.position.copy(pos);o.scale.setScalar(size);group.add(o);
  particles.push({o,v,life,size,growth,alpha,age:0});
 }
 function flare(pos,axis,length,width,color,life){
  const o=new T.Mesh(flameGeo,unit(color,.98));
  o.quaternion.setFromUnitVectors(UP,axis);o.position.copy(pos).addScaledVector(axis,length*.45);o.scale.set(width,length,width);group.add(o);
  particles.push({o,v:axis.clone().multiplyScalar(.8),age:0,life,alpha:.98});
 }
 function sparks(pos,axis,amount,spread){
  const tangent=new T.Vector3(),rot=new T.Quaternion().setFromUnitVectors(UP,axis);
  for(let i=0;i<(reduced.matches?Math.ceil(amount*.45):amount);i++){
   const a=i*2.4+Math.random()*.38,rad=(.4+Math.random())*spread;
   tangent.set(Math.cos(a)*rad,1.5+Math.random()*3,Math.sin(a)*rad).applyQuaternion(rot);
   const o=new T.Mesh(sparkGeo,unit(i%2?0xffb14b:0xffe7a1,.95));
   o.position.copy(pos);o.scale.set(.035,.14+Math.random()*.17,.035);o.quaternion.setFromUnitVectors(UP,tangent.clone().normalize());group.add(o);
   particles.push({o,v:tangent.clone(),age:0,life:.27+Math.random()*.27,gravity:4,alpha:.95});
  }
 }
 function fragments(pos,palette,amount){
  for(let i=0;i<(reduced.matches?Math.ceil(amount/2):amount);i++){
   const angle=i*2.4+Math.random()*.4,rad=1.2+Math.random()*2.2;
   const o=new T.Mesh(chipGeo,new T.MeshStandardMaterial({color:palette[i%palette.length],roughness:.92,flatShading:true,transparent:true}));
   const size=.09+Math.random()*.15;o.scale.set(size*1.45,size*.62,size);
   o.position.copy(pos);o.rotation.set(angle,angle*.7,.4);group.add(o);
   particles.push({o,v:new T.Vector3(Math.cos(angle)*rad,2+Math.random()*3.1,Math.sin(angle)*rad),
    spin:new T.Vector3(2+i%4,1+i%3,3-i%5),gravity:7.8,life:1.6+Math.random()*.75,age:0,alpha:1,chip:true});
  }
 }
 function muzzle(start,axis){
  const center=start.clone().addScaledVector(axis,.27);
  illuminate(center,7);const turn=new T.Quaternion().setFromUnitVectors(UP,axis);
  for(let i=0;i<5;i++){
   const a=i*Math.PI*.4,dir=new T.Vector3(Math.cos(a)*.45,1,Math.sin(a)*.45).normalize().applyQuaternion(turn);
   flare(start,dir,.58+i*.08,.16,0xff9236,.15);
  }
  flare(start,axis,1.38,.20,0xffe8a4,.12);
  cloud(center,axis.clone().multiplyScalar(2.4),0xff983d,1.20,5,.18,.96);
  cloud(center,axis.clone().multiplyScalar(3.5),0xffe69c,.90,2,.13,1,true);
  sparks(center,axis,14,2.05);
  for(let i=0;i<(reduced.matches?3:6);i++){
   const v=axis.clone().multiplyScalar(.7+i*.38);v.y+=.45+Math.random()*.35;v.z+=Math.random()*.52-.26;
   cloud(center,v,i%2?0x80867e:0xa9a798,.56+i*.05,1.54,1.0+i*.12,.67);
  }
 }
 function impact(q,land){
  const at=q.orb.position,ground=q.kind==='ground',normal=ground?
   new T.Vector3(land.he(at.x-.15,at.z)-land.he(at.x+.15,at.z),.30,land.he(at.x,at.z-.15)-land.he(at.x,at.z+.15)).normalize():
   q.axis.clone().negate();
  const pos=at.clone().addScaledVector(normal,.08);
  illuminate(pos,16);
  flames??=fireballFrames();
  const core=new T.Sprite(new T.SpriteMaterial({map:flames[0],color:0xffffff,transparent:true,depthWrite:false,rotation:Math.random()*2}));
  core.renderOrder=2;core.position.copy(pos);core.scale.setScalar(.65);group.add(core);
  particles.push({o:core,v:new T.Vector3(0,.84,0),size:.65,growth:6.6,life:.67,alpha:1,age:0,fireball:true});
  fragments(pos,ground?[0x836448,0xb4976a,0x68543e]:q.kind==='building'?[0xc59e7b,0x8a7a66,0xaa8a71]:[0x665f50,0xd08b55,0x59685d],ground?15:21);
  const fan=new T.Quaternion().setFromUnitVectors(UP,normal);
  for(let i=0;i<(reduced.matches?4:8);i++){
   const a=i*2.4,dir=new T.Vector3(Math.cos(a)*.8,.67+(i%2)*.35,Math.sin(a)*.8).normalize().applyQuaternion(fan);
   const lobe=pos.clone().addScaledVector(dir,.17);
   flare(lobe,dir,.72+(i%3)*.30,.20,0xf6a340,.18);
   cloud(lobe,dir.clone().multiplyScalar(1.45),i%2?0xffad42:0xe77329,1.65,3.7,.52,.97);
  }
  cloud(pos,new T.Vector3(0,.8,0),0xf39a3b,1.85,6.1,.42,.98);
  cloud(pos,new T.Vector3(0,.64,0),0xffe3a5,.88,4,.19,1,true);
  sparks(pos,normal,ground?19:14,3.8);
  // Dust travels out along the floor while the darker central plume keeps rising.
  const foot=pos.clone();foot.y=land.he(pos.x,pos.z)+.27;
  for(let i=0;i<(reduced.matches?5:12);i++){
   const a=i*2.4,v=new T.Vector3(Math.cos(a)*3.0,.24,Math.sin(a)*3.0);
   cloud(foot,v,ground?0xad8c67:0xa99c87,1.01,1.85,1.0+(i%3)*.2,.70);
  }
  for(let i=0;i<(reduced.matches?2:5);i++){
   const at=pos.clone();at.y+=i*.20;
   cloud(at,new T.Vector3(.28+i*.08,1.5+i*.24,.14),i%2?0x696961:0x837f70,.86+i*.13,1.50,2.1+i*.18,.73);
  }
  const total=reduced.matches?5:11;
  for(let i=0;i<total;i++){
   const angle=i/total*Math.PI*2,r=.56+Math.random()*1.40;
   const v=new T.Vector3(Math.cos(angle)*r,.54+Math.random()*1.55,Math.sin(angle)*r);
   cloud(pos,v,i%3===0?0x6a7069:ground?0xb09b7d:0xa2a49b,.67+Math.random()*.44,2.1,1.25+Math.random()*.73,.77);
  }
  if(ground){
   const o=new T.Mesh(ringGeo,unit(0xa99573,.46));o.material.side=T.DoubleSide;
   o.position.copy(at);o.position.y=land.he(at.x,at.z)+.05;o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),normal);group.add(o);
   particles.push({o,v:new T.Vector3(),size:.20,growth:3.6,age:0,life:.59,alpha:.46});
  }
 }
 function groundHit(start,axis,land,max){
  const below=d=>{const x=start.x+d*axis.x,z=start.z+d*axis.z;return Math.abs(x)<=land.extent&&Math.abs(z)<=land.extent&&start.y+d*axis.y<=land.he(x,z)+.025};
  for(let far=.28;far<=max+.28;far+=.28){
   let hi=Math.min(max,far);if(!below(hi))continue;
   let lo=Math.max(0,hi-.28);for(let i=0;i<5;i++){const mid=(hi+lo)/2;if(below(mid))hi=mid;else lo=mid}return hi;
  }
  return Infinity;
 }
 function cast(field,land,start=machine.mouth.getWorldPosition(new T.Vector3()),axis=new T.Vector3(1,0,0).transformDirection(machine.mouth.matrixWorld)){
  const ray=new T.Ray(start,axis);
  const floor=groundHit(start,axis,land,43),pt=new T.Vector3();let dist=Math.min(43,floor),kind=Number.isFinite(floor)?'ground':'miss',hit;
  for(const b of field.buildings)if(!b.broken&&ray.intersectBox(b.bounds,pt)){const d=pt.distanceTo(start);if(d<dist){dist=d;kind='building';hit=b}}
  for(const tar of field.targets)if(!tar.broken&&tar.down===0&&(tar.bounds?ray.intersectBox(tar.bounds,pt):ray.intersectSphere(new T.Sphere(tar.center,.72),pt))){
   const d=pt.distanceTo(start);if(d<dist){dist=d;kind='target';hit=tar}
  }
  return {start,axis,dist,kind,hit,revision:field.revision+land.revision};
 }
 function fire(field,land){
  if(t<.62)return false;
  const shot=cast(field,land),orb=new T.Mesh(orbGeo,bead),trail=new T.Mesh(trailGeo,bright);
  orb.position.copy(shot.start);trail.position.copy(shot.start);trail.quaternion.setFromUnitVectors(UP,shot.axis);
  group.add(orb,trail);pulses.push({...shot,orb,trail,d:0,number:++count});
  t=0;ejected=false;resolved=false;muzzle(shot.start,shot.axis);notice('发射',count,hits);return true;
 }
 function eject(){
  const o=solidCase.clone();o.position.copy(machine.ejection.getWorldPosition(new T.Vector3()));group.add(o);
  const velocity=new T.Vector3(-.72,1.8,-2.65).applyQuaternion(machine.turret.getWorldQuaternion(new T.Quaternion()));
  cases.push({o,v:velocity,age:0,bounce:0});if(!resolved)notice('已抛壳',count,hits);
 }
 function update(dt,field,land){
  if(latest){latest.age+=dt;if(latest.age>2.6)latest=null}
  lightTime=Math.max(0,lightTime-dt);flash.intensity=lightPower*(lightTime/.32)**2;
  t+=dt;const recoil=t<.07?t/.07:t<.42?Math.pow(1-(t-.07)/.35,2):0;
  machine.slide.position.x=-Math.min(.34,machine.mouth.position.x*.22)*recoil;
  machine.portLid.rotation.x=t>.10&&t<.49?Math.sin((t-.10)/.39*Math.PI)*1.60:0;
  if(!ejected&&t>=.19){eject();ejected=true}
  for(let i=pulses.length-1;i>=0;i--){
   const q=pulses[i];
   if(q.revision!==field.revision+land.revision)Object.assign(q,cast(field,land,q.start,q.axis));
   q.d=Math.min(q.dist,q.d+dt*23);q.orb.position.copy(q.start).addScaledVector(q.axis,q.d);q.trail.position.copy(q.orb.position).addScaledVector(q.axis,-.4);
   if(q.d<q.dist)continue;
   if(q.number===count)resolved=true;
   let label='飞出试验区';
   if(q.kind!=='miss'){
    impact(q,land);
    if(q.kind==='ground'){
     land.crater(q.orb.position.x,q.orb.position.z);label='地面 · 形成弹坑';
    }else if(q.kind==='building'){
     label=field.breakBuilding(q.hit)?'建筑倒塌':'命中地标';
    }else if(field.hitTarget(q.hit)){
     hits++;label=q.hit.kind==='wheel'?'车轮靶击毁':q.hit.kind==='tank'?'坦克模型靶击毁':'圆靶命中';
    }
    latest={age:0,at:q.orb.position.clone(),axis:q.axis.clone(),label,kind:q.kind};
   }
   notice(label,count,hits);
   group.remove(q.orb,q.trail);pulses.splice(i,1);
  }
  for(let i=cases.length-1;i>=0;i--){
   const c=cases[i];c.age+=dt;if(c.bounce<2){c.v.y-=dt*5.6;c.o.position.addScaledVector(c.v,dt);c.o.rotation.x+=dt*8;c.o.rotation.z+=dt*5;
    const floor=land.he(c.o.position.x,c.o.position.z)+.08;if(c.o.position.y<floor){c.o.position.y=floor;c.v.y=Math.abs(c.v.y)*.24;c.v.x*=.45;c.v.z*=.45;c.bounce++;if(c.bounce===2)c.o.rotation.z=Math.PI/2}}
   if(c.age>4){c.o.scale.setScalar(Math.max(0,1-(c.age-4)*2));if(c.age>4.5){group.remove(c.o);cases.splice(i,1)}}
  }
  for(let i=particles.length-1;i>=0;i--){
   const q=particles[i];q.age+=dt;
   if(q.age>=q.life){group.remove(q.o);q.o.material.dispose();particles.splice(i,1);continue}
   if(q.gravity)q.v.y-=q.gravity*dt;
   q.o.position.addScaledVector(q.v,dt);
   if(q.chip){
    const floor=land.he(q.o.position.x,q.o.position.z)+.075;
    if(q.o.position.y<=floor){q.o.position.y=floor;q.v.set(0,0,0);q.gravity=0}
    else{q.o.rotation.x+=q.spin.x*dt;q.o.rotation.y+=q.spin.y*dt;q.o.rotation.z+=q.spin.z*dt}
   }
   q.o.material.opacity=q.alpha*(q.chip?Math.min(1,(q.life-q.age)*2):1-q.age/q.life);
   if(q.fireball){
    q.o.material.map=flames[Math.min(flames.length-1,Math.floor(q.age/q.life*flames.length))];
    q.o.material.opacity=Math.min(1,(q.life-q.age)*4);
   }
   if(q.size)q.o.scale.setScalar(q.size+q.age*q.growth);
  }
 }
 function clear(){
  for(const p of pulses)group.remove(p.orb,p.trail);for(const c of cases)group.remove(c.o);
  for(const p of particles){group.remove(p.o);p.o.material.dispose()}
  latest=null;flash.intensity=lightTime=0;pulses.length=cases.length=particles.length=0;ejected=true;t=9;machine.slide.position.x=machine.portLid.rotation.x=0;
 }
 return {fire,update,clear,group,useMachine(next){clear();machine=next},get impact(){return latest},get active(){return !!latest||t<.62||pulses.length>0||cases.length>0||particles.length>0},get lastCase(){return cases.at(-1)?.o},get recoil(){return t<.30?Math.max(0,1-t/.30):0},get age(){return t}};
}
