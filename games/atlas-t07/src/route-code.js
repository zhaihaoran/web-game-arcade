export const terrains=['ridge','dune','basalt','city'];
const models=['atlas','ft','sherman','type59','abrams'];
const angle=x=>Math.atan2(Math.sin(x),Math.cos(x));

export function ghostAt(a,b,t){
 const f=Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t||1)));
 return {x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f,a:angle(a.a+angle(b.a-a.a)*f)};
}
// Preserve the timing of stops and turns as well as the shape of the trace.
export function thinTrace(samples,tolerance=.14){
 if(samples.length<3)return samples.slice();
 const keep=new Set([0,samples.length-1]),pending=[[0,samples.length-1]];
 while(pending.length){
  const [start,end]=pending.pop(),a=samples[start],b=samples[end];let worst=tolerance,index=-1;
  for(let i=start+1;i<end;i++){
   const v=samples[i],estimate=ghostAt(a,b,v.t);
   const error=Math.hypot(v.x-estimate.x,v.z-estimate.z)+Math.abs(angle(v.a-estimate.a))*.9;
   if(error>worst){worst=error;index=i}
  }
  if(index!==-1){keep.add(index);pending.push([start,index],[index,end])}
 }
 return Array.from(keep).sort((a,b)=>a-b).map(i=>samples[i]);
}
export function packRoute({terrain,points,model='atlas',samples=[]}){
 let tol=.13,frames=thinTrace(samples,tol);
 while(frames.length>300){tol*=1.6;frames=thinTrace(samples,tol)}
 const raw=new Uint8Array(4+points.length*2+frames.length*8),v=new DataView(raw.buffer);
 raw.set([1,terrains.indexOf(terrain),models.indexOf(model),points.length]);let k=4;
 for(const p of points){v.setInt8(k++,Math.round(p.x*2));v.setInt8(k++,Math.round(p.z*2))}
 for(const f of frames){
  const tick=Math.round(f.t*10);raw[k++]=tick>>>16;raw[k++]=tick>>>8;raw[k++]=tick;
  v.setInt16(k,Math.round(f.x*20));k+=2;v.setInt16(k,Math.round(f.z*20));k+=2;
  raw[k++]=Math.round((angle(f.a)+Math.PI)/(2*Math.PI)*255);
 }
 return btoa(String.fromCharCode(...raw)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}
export function readRoute(code){
 if(typeof code!=='string'||code.length>3300||!(/^[A-Za-z0-9_-]+$/).test(code))return null;
 try{
  const raw=Uint8Array.from(atob(code.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0)),v=new DataView(raw.buffer);
  const [version,terrain,model,n]=raw;let k=4;
  if(version!==1||!terrains[terrain]||!models[model]||n<2||n>8||raw.length<4+n*2||(raw.length-4-n*2)%8)return null;
  const points=[],samples=[];
  for(let i=0;i<n;i++){
   const p={x:v.getInt8(k++)/2,z:v.getInt8(k++)/2};
   if(Math.max(Math.abs(p.x),Math.abs(p.z))>32||i&&Math.hypot(p.x-points[i-1].x,p.z-points[i-1].z)<2.5)return null;points.push(p);
  }
  while(k<raw.length){
   const t=((raw[k]<<16)+(raw[k+1]<<8)+raw[k+2])/10;k+=3;
   const x=v.getInt16(k)/20,z=v.getInt16(k+2)/20,a=raw[k+4]/255*2*Math.PI-Math.PI;k+=5;
   if(Math.max(Math.abs(x),Math.abs(z))>32.1||(!samples.length?t!==0:t<=samples.at(-1).t))return null;
   samples.push({t,x,z,a});
  }
  if(samples.length===1||samples.length>300)return null;
  return {terrain:terrains[terrain],model:models[model],points,samples};
 }catch{return null}
}
