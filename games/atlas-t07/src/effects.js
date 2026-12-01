import * as T from 'three';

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
export function makeEffects(scene,machine,notice){
 const group=new T.Group();scene.add(group);
 const orbGeo=new T.SphereGeometry(.11,10,8),smokeGeo=new T.IcosahedronGeometry(1,0),solidCase=caseModel();
 const flash=new T.Group(),core=new T.Mesh(new T.OctahedronGeometry(1),unit(0xffe6a5)),halo=new T.Mesh(new T.OctahedronGeometry(1),unit(0xf3a549,.48));
 core.scale.set(.60,.17,.17);halo.scale.set(.89,.29,.26);flash.add(core,halo);flash.visible=false;group.add(flash);
 const bead=unit(0xffd582),bright=unit(0xd89747),pulses=[],cases=[],puffs=[];
 let t=9,ejected=false,count=0,hits=0;
 function burst(pos,color,amount,size=1){
  for(let i=0;i<amount;i++){const m=new T.Mesh(smokeGeo,unit(color,.53)),a=i/amount*2*Math.PI;group.add(m);m.position.copy(pos);const life=.38+Math.random()*.34;puffs.push({m,v:new T.Vector3(Math.cos(a)*(.2+Math.random()),.45+Math.random(),Math.sin(a)*(.2+Math.random())).multiplyScalar(size),age:0,life,size:(.08+Math.random()*.1)*size})}
 }
 function dropItem(item){group.remove(item)}
 function groundHit(pos,dir,land,max){
  for(let d=.7;d<=max;d+=.32){const x=pos.x+d*dir.x,z=pos.z+d*dir.z;if(pos.y+d*dir.y<=land.he(x,z)+.06)return d}return max;
 }
 function cast(field,land){
  const start=machine.mouth.getWorldPosition(new T.Vector3()),axis=new T.Vector3(1,0,0).transformDirection(machine.mouth.matrixWorld),ray=new T.Ray(start,axis);
  let dist=groundHit(start,axis,land,43),hit=null;const pt=new T.Vector3();
  for(const b of field.buildings){const bounds=new T.Box3().setFromObject(b.object);if(ray.intersectBox(bounds,pt)){const d=pt.distanceTo(start);if(d<dist){dist=d;hit=null}}}
  for(const tar of field.targets){if(tar.down>.18)continue;const sphere=new T.Sphere(tar.center,.72);if(ray.intersectSphere(sphere,pt)){const d=pt.distanceTo(start);if(d<dist){dist=d;hit=tar}}}
  return {start,axis,dist,hit};
 }
 function fire(field,land){
  if(t<.62)return false;
  const shot=cast(field,land),orb=new T.Mesh(orbGeo,bead);orb.position.copy(shot.start);group.add(orb);
  const trail=new T.Mesh(new T.CylinderGeometry(.037,.005,.9,7),bright);trail.quaternion.setFromUnitVectors(UP,shot.axis);group.add(trail);pulses.push({...shot,orb,trail,d:0});
  flash.position.copy(shot.start).addScaledVector(shot.axis,.31);flash.quaternion.copy(machine.mouth.getWorldQuaternion(new T.Quaternion()));flash.visible=true;
  t=0;ejected=false;count++;burst(shot.start,0xcdc5a8,4,.8);notice('发射',count,hits);return true;
 }
 function eject(){
  const o=solidCase.clone();o.position.copy(machine.ejection.getWorldPosition(new T.Vector3()));group.add(o);
  const velocity=new T.Vector3(-.72,1.8,-2.65).applyQuaternion(machine.turret.getWorldQuaternion(new T.Quaternion()));
  cases.push({o,v:velocity,age:0,bounce:0});notice('已抛壳',count,hits);
 }
 function update(dt,field,land){
  t+=dt;
  const recoil=t<.07?t/.07:t<.42?Math.pow(1-(t-.07)/.35,2):0;
  machine.slide.position.x=-.34*recoil;
  machine.portLid.rotation.x=t>.10&&t<.49?Math.sin((t-.10)/.39*Math.PI)*1.60:0;
  if(!ejected&&t>=.19&&t<1){eject();ejected=true}
  flash.visible=t<.105;if(flash.visible)flash.scale.setScalar(Math.max(.12,1-t/.12));
  for(let i=pulses.length-1;i>=0;i--){
   const q=pulses[i];q.d=Math.min(q.dist,q.d+dt*23);q.orb.position.copy(q.start).addScaledVector(q.axis,q.d);q.trail.position.copy(q.orb.position).addScaledVector(q.axis,-.4);
   if(q.d>=q.dist){if(q.hit&&q.hit.down===0){q.hit.down=3.8;hits++;notice('命中靶标 '+String(q.hit.index).padStart(2,'0'),count,hits)}
    burst(q.orb.position,q.hit?0xe8ab67:0xc3baa0,q.hit?11:6,1.28);dropItem(q.orb);dropItem(q.trail);q.trail.geometry.dispose();pulses.splice(i,1)}
  }
  for(let i=cases.length-1;i>=0;i--){
   const c=cases[i];c.age+=dt;if(c.bounce<2){c.v.y-=dt*5.6;c.o.position.addScaledVector(c.v,dt);c.o.rotation.x+=dt*8;c.o.rotation.z+=dt*5;
    const floor=land.he(c.o.position.x,c.o.position.z)+.08;if(c.o.position.y<floor){c.o.position.y=floor;c.v.y=Math.abs(c.v.y)*.24;c.v.x*=.45;c.v.z*=.45;c.bounce++;if(c.bounce===2)c.o.rotation.z=Math.PI/2}}
   if(c.age>4){c.o.scale.setScalar(Math.max(0,1-(c.age-4)*2));if(c.age>4.5){dropItem(c.o);cases.splice(i,1)}}
  }
  for(let i=puffs.length-1;i>=0;i--){const q=puffs[i];q.age+=dt;q.m.position.addScaledVector(q.v,dt);q.m.scale.setScalar(q.size*(.4+q.age*2.4));q.m.material.opacity=.48*(1-q.age/q.life);if(q.age>=q.life){dropItem(q.m);q.m.material.dispose();puffs.splice(i,1)}}
 }
 function clear(){
  for(const p of pulses){dropItem(p.orb);dropItem(p.trail);p.trail.geometry.dispose()}for(const c of cases)dropItem(c.o);for(const s of puffs){dropItem(s.m);s.m.material.dispose()}
  pulses.length=cases.length=puffs.length=0;flash.visible=false;ejected=true;t=9;
 }
 return {fire,update,clear,group,get active(){return t<.62||pulses.length>0||cases.length>0||puffs.length>0},get lastCase(){return cases.at(-1)?.o},get recoil(){return t<.30?Math.max(0,1-t/.30):0},get age(){return t}};
}
