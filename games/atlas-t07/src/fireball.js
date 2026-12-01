import * as T from 'three';

// Paint a short loop of turbulent hot pockets, with softer edges as they cool.
export function fireballFrames(){
 const frames=[],size=112;
 const clamp=v=>Math.max(0,Math.min(1,v));
 function grain(x,y){
  const hash=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)};
  const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
  return T.MathUtils.lerp(T.MathUtils.lerp(hash(i,j),hash(i+1,j),u),T.MathUtils.lerp(hash(i,j+1),hash(i+1,j+1),u),v);
 }
 for(let n=0;n<8;n++){
  const c=document.createElement('canvas');c.width=c.height=size;const ctx=c.getContext('2d'),pixels=ctx.createImageData(size,size),age=n/7;
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
   const x=(i+.5)/size*2-1,y=(j+.5)/size*2-1;
   const coarse=grain(x*4.1+3.5,y*4.1+6.1+age*.92);
   const ridge=grain(x*9.2+coarse*2,y*9.2+age*1.8)+.34*grain(x*22,y*22+age*2);
   const r=Math.hypot(x,y),edge=.72+.40*(coarse-.5)+.11*(ridge-.6)-r;
   const heat=clamp(.43+edge*.94+(ridge-.56)*1.05-age*.65);
   const k=(j*size+i)*4;pixels.data[k]=100+155*clamp(heat*2.55);
   pixels.data[k+1]=42+204*heat**1.47;pixels.data[k+2]=22+158*heat**3.8;
   pixels.data[k+3]=255*clamp(edge*7.5)*clamp(1.12+(ridge-.65)*age-age*.3);
  }
  ctx.putImageData(pixels,0,0);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.userData.fireFrame=true;frames.push(tex);
 }
 return frames;
}
