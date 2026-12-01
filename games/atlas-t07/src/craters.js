import * as T from 'three';

export function makeCraterSurface(extent,segments,baseHeight){
 const width=segments+1,spacing=extent*2/segments,offset=new Float32Array(width*width);
 let revision=0;
 function height(x,z){
  const base=baseHeight(x,z);
  if(!revision||Math.abs(x)>extent||Math.abs(z)>extent)return base;
  const gx=(x+extent)/spacing,gz=(z+extent)/spacing,i=Math.min(segments-1,Math.floor(gx)),j=Math.min(segments-1,Math.floor(gz));
  const k=j*width+i,fx=gx-i,fz=gz-j;
  return base+(1-fz)*T.MathUtils.lerp(offset[k],offset[k+1],fx)+fz*T.MathUtils.lerp(offset[k+width],offset[k+width+1],fx);
 }
 function dent(x,z,geometry,overlays,charts){
  const radius=1.92,pos=geometry.attributes.position;
  if(!geometry.attributes.color){
   geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(pos.count*3).fill(1),3));
  }
  const colors=geometry.attributes.color;
  const from=v=>Math.max(0,Math.floor((v-radius+extent)/spacing));
  const to=v=>Math.min(segments,Math.ceil((v+radius+extent)/spacing));
  for(let j=from(z);j<=to(z);j++)for(let i=from(x);i<=to(x);i++){
   const k=j*width+i,wx=pos.getX(k),wz=pos.getZ(k),dx=wx-x,dz=wz-z;
   const r=Math.hypot(dx,dz)/radius;if(r>=1)continue;
   const bowl=Math.max(0,1-(r/.77)**2);
   const lip=Math.max(0,1-Math.abs(r-.78)/.22);
   offset[k]=T.MathUtils.clamp(offset[k]-.87*bowl*bowl+.23*lip*(.9+.1*Math.sin(3*dx+5*dz)),-1.42,.42);
   pos.setY(k,baseHeight(wx,wz)+offset[k]);
   const dark=Math.max(0,1-r*r);
   colors.setXYZ(k,Math.min(colors.getX(k),1-.59*dark),Math.min(colors.getY(k),1-.71*dark),Math.min(colors.getZ(k),1-.79*dark));
  }
  revision++;pos.needsUpdate=colors.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
  for(const line of overlays){
   const a=line.geometry.attributes.position;
   for(let k=0;k<a.count;k++){
    const wx=a.getX(k),wz=a.getZ(k);if(Math.abs(wx-x)<radius+spacing&&Math.abs(wz-z)<radius+spacing)a.setY(k,height(wx,wz)+.02);
   }
   a.needsUpdate=true;
  }
  for(const canvas of charts){
   const g=canvas.getContext('2d'),scale=canvas.width/(extent*2),cx=(x+extent)*scale,cy=(z+extent)*scale,r=radius*scale;
   const wash=g.createRadialGradient(cx-r*.1,cy-r*.1,0,cx,cy,r);
   wash.addColorStop(0,'rgba(58,45,36,.84)');wash.addColorStop(.53,'rgba(94,71,51,.75)');
   wash.addColorStop(.75,'rgba(185,153,108,.79)');wash.addColorStop(1,'rgba(154,124,84,0)');
   g.fillStyle=wash;g.fillRect(cx-r,cy-r,2*r,2*r);
  }
 }
 return {height,dent,get revision(){return revision}};
}
