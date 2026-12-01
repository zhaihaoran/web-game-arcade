// The street, the driving recorder and the bench demonstration share one bump profile.
export const bump={x:0,z:1.13,rx:1.25,rz:.91,height:.36};
export function bumpHeight(x,z){
 const u=(x-bump.x)/bump.rx,v=(z-bump.z)/bump.rz;
 return Math.abs(u)<1&&Math.abs(v)<1?bump.height*(1-u*u)**2*(1-v*v)**2:0;
}
export function wheelPose(machine,pose,height){
 const ca=Math.cos(pose.a),sa=Math.sin(pose.a);
 const ground=(x,z)=>height(pose.x+ca*x-sa*z,pose.z+sa*x+ca*z);
 const pitch=Math.atan2((ground(1.8,-1)+ground(1.8,1)-ground(-1.8,-1)-ground(-1.8,1))*.5,3.6);
 const roll=-Math.atan2((ground(-1.5,1.18)+ground(1.5,1.18)-ground(-1.5,-1.18)-ground(1.5,-1.18))*.5,2.36);
 const base=(ground(-1.6,-1)+ground(1.6,-1)+ground(-1.6,1)+ground(1.6,1)+2*ground(0,0))/6;
 const offsets=machine.tracks.map(tr=>tr.xs.map(x=>{
  const z=tr.side*tr.offset;
  return Math.max(-.20,Math.min(.20,ground(x,z)-base-x*Math.sin(pitch)+z*Math.sin(roll)));
 }));
 return {base,pitch,roll,offsets};
}
function movingTrack(frame,k){return Math.max(...frame.offsets[k].map(Math.abs))}
export function makeRecorder(){
 let lead=[],frames=[],end=0,clock=0,next=0,touchTime=0,peak=0,side=1;
 function reset(){lead=[];frames=[];end=clock=next=touchTime=peak=0}
 function sample(dt,machine,id,name,pose,data){
  if(!dt||Math.abs(pose.speed)<.06)return;
  clock+=dt;if(clock<next)return;const interval=next?clock-next+.045:dt;next=clock+.045;
  const f={t:clock,x:pose.x,z:pose.z,a:pose.a,base:data.base,pitch:data.pitch,roll:data.roll,offsets:data.offsets,travel:machine.tracks.map(tr=>tr.travel),speed:pose.speed};
  const ca=Math.cos(pose.a),sa=Math.sin(pose.a);
  const touching=machine.tracks.map(tr=>tr.xs.some(x=>{
   const z=tr.side*tr.offset;
   return bumpHeight(pose.x+x*ca-z*sa,pose.z+x*sa+z*ca)>.032;
  }));
  if(touching.some(Boolean)){
   if(!frames.length){frames=lead.slice();touchTime=0;peak=0}
   touchTime+=interval;end=clock;
   for(let k=0;k<2;k++)if(touching[k]&&movingTrack(f,k)>peak){side=k;peak=movingTrack(f,k)}
  }
  lead.push(f);while(lead.length&&lead[0].t<clock-.60)lead.shift();
  if(!frames.length)return;
  frames.push(f);
  if(frames.length>=400||clock-end>.48){
   const clip=frames;frames=[];lead=[];
   if(peak<.055||touchTime<.20||clip.length<5)return;
   const start=clip[0].t,origin=clip[0].travel;
   return {id,name,side,frames:clip.map(s=>({...s,t:s.t-start,travel:s.travel.map((v,i)=>v-origin[i])}))};
  }
 }
 return {sample,reset};
}
export function benchClip(machine,id,name){
 const frames=[];
 for(let i=0;i<=120;i++){
  const t=i/20,x=-4.6+t*1.53,body=wheelPose(machine,{x,z:0,a:0},bumpHeight);
  frames.push({t,x,z:0,a:0,base:body.base,offsets:body.offsets,pitch:body.pitch,roll:body.roll,travel:[x+4.6,x+4.6],speed:1.53});
 }
 return {id,name,side:1,frames};
}
export function interpolateClip(frames,t){
 let lo=0,hi=frames.length-1;
 while(lo+1<hi){const mid=(lo+hi)>>1;if(frames[mid].t<=t)lo=mid;else hi=mid}
 const a=frames[lo],b=frames[hi],f=Math.min(1,Math.max(0,(t-a.t)/(b.t-a.t||1)));
 const mix=(x,y)=>x+(y-x)*f;
 return {x:mix(a.x,b.x),z:mix(a.z,b.z),a:a.a+Math.atan2(Math.sin(b.a-a.a),Math.cos(b.a-a.a))*f,base:mix(a.base,b.base),offsets:a.offsets.map((side,k)=>side.map((v,i)=>mix(v,b.offsets[k][i]))),travel:a.travel.map((v,k)=>mix(v,b.travel[k])),pitch:mix(a.pitch,b.pitch),roll:mix(a.roll,b.roll),speed:mix(a.speed,b.speed)};
}
