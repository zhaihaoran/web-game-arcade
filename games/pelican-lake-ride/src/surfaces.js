import * as T from 'three';
import {Water} from 'three/examples/jsm/objects/Water.js';

const TAU=Math.PI*2;
function seeded(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
function texture(canvas, color=true){
  const map=new T.CanvasTexture(canvas);
  if(color)map.colorSpace=T.SRGBColorSpace;
  map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;
  return map;
}
function noiseGrid(size,r){
  const grid=Float32Array.from({length:size*size},()=>r());
  return (u,v)=>{
    const x=u*size,y=v*size,i=Math.floor(x),j=Math.floor(y);
    const s=x-i,t=y-j,a=s*s*(3-2*s),b=t*t*(3-2*t);
    const at=(x,y)=>grid[((y%size+size)%size)*size+(x%size+size)%size];
    return (at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b;
  };
}
export function groundMaterials(){
  function make(kind,base,seed){
    const r=seeded(seed),size=512,canvas=document.createElement('canvas');
    canvas.width=canvas.height=size;
    const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(size,size);
    const broad=noiseGrid(5,r),fine=noiseGrid(31,r);
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const u=x/size,v=y/size,macro=broad(u,v)-.5,micro=fine(u,v)-.5;
      let delta=macro*10+micro*7+(r()-.5)*19;
      if(kind==='meadow')delta=macro*28+micro*12+(r()-.5)*12;
      const j=(y*size+x)*4;
      for(let k=0;k<3;k++)pixels.data[j+k]=base[k]+delta*(1-k*.10);
      pixels.data[j+3]=255;
    }
    ctx.putImageData(pixels,0,0);
    if(kind==='asphalt'||kind==='shore'){
      for(let i=0;i<(kind==='asphalt'?11000:6200);i++){
        const bright=r()>.50;ctx.fillStyle=bright?'rgba(224,212,180,.29)':'rgba(55,54,45,.27)';
        const x=r()*size,y=r()*size,w=.4+r()*(kind==='shore'?2.8:1.35);
        ctx.fillRect(x,y,w,w*(.45+r()*.53));
      }
    }
    const map=texture(canvas);
    return new T.MeshStandardMaterial({color:'#ffffff',map,bumpMap:map,bumpScale:kind==='asphalt'?.010:.023,
      roughness:kind==='asphalt'?.9:1,side:T.DoubleSide});
  }
  return {road:make('asphalt',[122,119,107],321),meadow:make('meadow',[159,161,101],947),shore:make('shore',[193,169,125],379)};
}

export function lakeSurface(geometry){
  // Water's mirror camera expects its local XY plane to face up in world space.
  const normalCanvas=document.createElement('canvas');normalCanvas.width=normalCanvas.height=256;
  const ctx=normalCanvas.getContext('2d'),pixels=ctx.createImageData(256,256);
  const waves=[[3,7,.39,.8],[2,11,.25,2.7],[-4,15,.15,1.9],[7,19,.10,.4],[11,31,.07,1.1]];
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
    let dx=0,dy=0;
    for(const [i,j,a,phase] of waves){
      const n=Math.cos(TAU*(x*i+y*j)/256+phase+.6*Math.sin(TAU*(x-y)/256));
      dx+=a*n*i/j;dy+=a*n;
    }
    const len=Math.hypot(dx,dy,1),k=4*(y*256+x);pixels.data[k]=128+127*dx/len;
    pixels.data[k+1]=128+127*dy/len;pixels.data[k+2]=128+127/len;pixels.data[k+3]=255;
  }
  ctx.putImageData(pixels,0,0);
  const water=new Water(geometry,{textureWidth:512,textureHeight:384,waterNormals:texture(normalCanvas,false),
    sunColor:'#ffe6ac',waterColor:'#105270',distortionScale:0.83,side:T.DoubleSide,fog:true});
  water.rotation.x=-Math.PI/2;water.position.y=-1.05;water.material.uniforms.size.value=4.65;
  const mat=water.material;
  mat.transparent=true;mat.forceSinglePass=true;mat.depthWrite=false;water.renderOrder=1;
  mat.uniforms.shallowColor={value:new T.Color('#277d7b')};
  mat.vertexShader='attribute float shoreDistance; varying float shoreMeters;\n'+mat.vertexShader
    .replace('worldPosition = mirrorCoord.xyzw;', 'worldPosition = mirrorCoord.xyzw; shoreMeters=shoreDistance;');
  mat.fragmentShader='uniform vec3 shallowColor; varying float shoreMeters;\n'+mat.fragmentShader
    .replace('vec3( 1.5, 1.0, 1.5 )','vec3( 0.78, 1.0, 0.78 )')
    .replace('float rf0 = 0.3;', `float basin=smoothstep(3.0,33.0,shoreMeters);
      vec3 pigment=mix(shallowColor,waterColor,basin);`)
    .replace('rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 )','0.10 + 0.36 * pow(1.0 - theta, 4.0)')
    .replace('vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight',
      'pigment * 0.20 + reflectionSample * vec3(.35,.53,.64) + sunColor * specularLight * .51')
    .replace('vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;',
      'vec3 scatter = (.72+.28*theta)*pigment;')
    .replace('sunColor * diffuseLight * 0.3','pigment * diffuseLight * 0.28')
    .replace('vec4( outgoingLight, alpha )','vec4(outgoingLight, mix(0.26+0.11*(1.0-theta),1.0,basin))');
  const reflect=water.onBeforeRender;let last=-Infinity,lastLook=new T.Quaternion(),lastEye=new T.Vector3();
  water.onBeforeRender=function(renderer,scene,camera){
    const now=performance.now();
    if(now-last>78||lastLook.angleTo(camera.quaternion)>.025||lastEye.distanceToSquared(camera.position)>.06){
      reflect.call(this,renderer,scene,camera);lastLook.copy(camera.quaternion);lastEye.copy(camera.position);last=now;
    }
  };
  return water;
}

// Spruce boughs have drooping ends and uneven tips, including a dark underside.
export function spruceTier(seed,coarse=false){
  const r=seeded(seed),branches=coarse?6:9,points=branches*2;
  const pos=[],idx=[],tints=[],lengths=Array.from({length:points},(_,i)=>(i%2?.60:.98)*(.88+.19*r()));
  for(let j=0;j<5;j++)for(let i=0;i<points;i++){
    const a=i/points*TAU+.075*(j-2),reach=lengths[i]*[.055,.37,.76,1,.075][j];
    const height=[.53,.19,-.17,-.40,-.34][j]-(j===3&&i%2===0?.16:0);
    pos.push(Math.cos(a)*reach,height,Math.sin(a)*reach);
    const k=[1.12,1.06,.94,.81,.68][j]*(.94+.07*r());tints.push(k,k,k);
    if(j<4){const n=j*points+i,b=j*points+(i+1)%points;idx.push(n,b,n+points,b,b+points,n+points);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(tints,3));g.setIndex(idx);g.computeVertexNormals();return g;
}

export function cloudTexture(){
  const r=seeded(223),grids=[4,9,19,41,83].map(k=>noiseGrid(k,r)),size=384;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d'),img=ctx.createImageData(size,size);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    let value=0;for(let i=0;i<grids.length;i++)value+=grids[i](x/size,y/size)*[.51,.25,.14,.07,.03][i];
    const k=4*(y*size+x);img.data[k]=img.data[k+1]=img.data[k+2]=value*255;img.data[k+3]=255;
  }
  ctx.putImageData(img,0,0);return texture(canvas,false);
}

export function meadowTuft(seed){
  const r=seeded(seed),vertices=[],colors=[];
  for(let i=0;i<6;i++){
    const angle=r()*TAU,h=.10+.17*r(),width=.008+.013*r(),x=(r()-.5)*.17,z=(r()-.5)*.17;
    const dx=Math.cos(angle),dz=Math.sin(angle),bend=.05+r()*.10;
    const p0=[x-width*dz,0,z+width*dx],p1=[x+width*dz,0,z-width*dx];
    const a=[x+dx*bend*.26-width*dz*.55,h*.61,z+dz*bend*.26+width*dx*.55];
    const b=[x+dx*bend*.26+width*dz*.55,h*.61,z+dz*bend*.26-width*dx*.55];
    const tip=[x+dx*bend,h,z+dz*bend];
    for(const p of [p0,p1,a,a,p1,b,a,b,tip]){vertices.push(...p);const t=p[1]/h;colors.push(.72+t*.48,.77+t*.37,.72+t*.23);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
}

export function alpineFlower(){
  const vertices=[],colors=[];
  function triangle(a,b,c,tint){vertices.push(...a,...b,...c);for(let i=0;i<3;i++)colors.push(...tint);}
  for(let i=0;i<6;i++){
    const a=i/6*TAU,dx=Math.cos(a),dz=Math.sin(a);
    const root=[dx*.08,.02,dz*.08],tip=[dx*.93,.22,dz*.93];
    const l=[dx*.55-dz*.24,.26,dz*.55+dx*.24],r=[dx*.55+dz*.24,.26,dz*.55-dx*.24];
    triangle(root,l,tip,[1,.99,.92]);triangle(root,tip,r,[.88,.94,.91]);
    triangle([0,.19,0],[dx*.23,.10,dz*.23],[Math.cos(a+TAU/6)*.23,.10,Math.sin(a+TAU/6)*.23],[1,.65,.12]);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
}

// Build a shared tree mesh once. Each instance carries a complete branching
// silhouette, so the crowns also read correctly in the lake reflection.
export function autumnTree(seed,coarse){
  const r=seeded(seed),vertices=[],colors=[],unit=new T.Vector3(0,1,0);
  function piece(geometry,matrix,pigment,variation){
    const g=geometry.index?geometry.toNonIndexed():geometry,attr=g.attributes.position;
    const p=new T.Vector3(),c=new T.Color(pigment);
    for(let i=0;i<attr.count;i+=3){const shade=1+(r()-.5)*variation;
      for(let j=0;j<3;j++){p.fromBufferAttribute(attr,i+j).applyMatrix4(matrix);vertices.push(...p.toArray());
        const k=shade*(.82+.23*Math.min(1,p.y));colors.push(c.r*k,c.g*k,c.b*k);}
    }
  }
  const stem=(a,b,lo,hi)=>{
    const delta=b.clone().sub(a),m=new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(unit,delta.clone().normalize()),new T.Vector3(1,1,1));
    piece(new T.CylinderGeometry(hi,lo,delta.length(),7),m,'#806a4c',.07);
  };
  const root=new T.Vector3(),fork=new T.Vector3(.023,.43,-.01);
  stem(root,fork,.035,.025);stem(fork,new T.Vector3(-.035,.91,.025),.028,.008);
  const cluster=new T.IcosahedronGeometry(1,coarse?0:1);
  const palette=['#c29647','#d8a747','#e1b353','#ecc365','#d29e46'];
  for(let i=0;i<11;i++){
    const a=i*2.4+r()*.43,level=i/11,spread=.205*(1-level*.66);
    const p=new T.Vector3(Math.cos(a)*spread,.50+.41*level+(r()-.5)*.07,Math.sin(a)*spread);
    if(i%2===0)stem(fork.clone().addScaledVector(unit,level*.29),p,.013,.004);
    const rad=.164+r()*.044;
    piece(cluster,new T.Matrix4().compose(p,new T.Quaternion().setFromEuler(new T.Euler(.19,a,.18)),new T.Vector3(rad,rad*(1.08+.3*r()),rad*.90)),palette[i%5],.13);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
}
