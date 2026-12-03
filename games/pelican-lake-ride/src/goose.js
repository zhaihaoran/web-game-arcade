import * as T from 'three';
import {plumage,sculptSurface} from './plumage.js';

const v=(x,y,z)=>new T.Vector3(x,y,z);
const partMaterial=new T.MeshStandardMaterial({color:'#ffffff',vertexColors:true,roughness:.90,side:T.DoubleSide});
const solidCache=new Map();
function solid(c){
  if(!solidCache.has(c))solidCache.set(c,new T.MeshStandardMaterial({color:c,roughness:.78,side:T.DoubleSide}));
  return solidCache.get(c);
}
const sphere=new T.SphereGeometry(1,18,12);
function bead(g,center,scale,c){
  const o=new T.Mesh(sphere,solid(c));o.position.set(...center);o.scale.set(...scale);g.add(o);return o;
}
const mix=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t);

function cheekPatch(parent,skin,side){
  // Trace the ivory cheek marking on the head itself, including the turn
  // under the chin. Its rim stays flush when seen from below.
  const pos=[],idx=[],radialSteps=4,count=28;
  for(let r=0;r<=radialSteps;r++)for(let i=0;i<count;i++){
    const a=i/count*2*Math.PI,ratio=r/radialSteps;
    const t=.802+ratio*(.070*Math.cos(a)+.009*Math.sin(a));
    const local=-.18+ratio*(.64*Math.sin(a)-.13*Math.cos(a));
    const angle=side===1?local:Math.PI-local;
    const p=skin.point(t,angle);
    p.x+=Math.cos(angle)*.0014;p.y+=Math.sin(angle)*.0014;pos.push(...p.toArray());
    if(r<radialSteps){const n=r*count+i,b=r*count+(i+1)%count;
      if(side===1)idx.push(n,b,n+count,b,b+count,n+count);else idx.push(n,n+count,b,b,n+count,b+count);}
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
  parent.add(new T.Mesh(geo,solid('#f5eedc')));
}

function makeWing(){
  const shoulder=new T.Group(),wrist=new T.Group();shoulder.add(wrist);wrist.position.set(.49,.098,-.020);
  sculptSurface(shoulder,[
    [-.043,.004,.016,.046,.065],[.055,.038,.020,.076,.153],[.21,.069,.044,.061,.173],
    [.37,.087,.038,.043,.144],[.49,.099,.006,.035,.103],[.555,.104,-.021,.009,.036]
  ],'x',partMaterial,(_,a)=>mix('#7f715d','#b29d7d',.4+.38*Math.cos(a)));
  const inner=[],outer=[];
  function vane(array,start,curve,tip,width,pigment,end,quill=.33){
    array.push({start,curve,tip,width,pigment,end,quill,across:[1,0,.20],up:[0,1,0],asymmetry:.22});
  }
  // Secondaries overlap along the forearm and form a scalloped trailing edge.
  for(let j=0;j<9;j++){
    const t=j/8;
    vane(inner,[.075+t*.41,.042+t*.053,.08-t*.066],
      [.085+t*.48,.034+t*.094,-.11-t*.035],[.104+t*.53,-.020+t*.12,-.27-t*.071],
      .050,'#aa987a',j%2?'#665f53':'#746957');
  }
  for(let row=0;row<2;row++)for(let j=0;j<8;j++){
    const t=j/7,x=.066+t*.395;
    vane(inner,[x,.064+t*.061+row*.016,.12-row*.062],
      [x+.035,.11+t*.045,-.025-row*.049],[x+.056,.064+t*.071,-.126-row*.079],
      .045,row?'#9f8a6f':'#b4a082',row?'#b8a88b':'#c3ae8c',.22);
  }
  // The outer hand pivots at the wrist and opens into a fan of long primaries.
  sculptSurface(wrist,[[0,0,.008,.03,.083],[.088,.019,-.009,.03,.10],
    [.228,.029,-.047,.019,.083],[.36,.027,-.091,.003,.019]],'x',solid('#82745e'));
  for(let j=0;j<9;j++){
    const t=j/8,x=.012+t*.235;
    vane(outer,[x,.012+t*.024,.012-t*.041],
      [x+.061+t*.103,.025+t*.069,-.08-t*.092],
      [.108+t*.487,-.033+t*.153,-.343+.126*t+.044*Math.sin(Math.PI*t)],
      .049-t*.015,j>4?'#796e5e':'#8c7e69',j%2?'#454741':'#535249',.27);
  }
  for(let j=0;j<6;j++){
    const t=j/5;
    vane(outer,[.005+t*.176,.029,.055-t*.04],[.057+t*.21,.065,-.031-t*.05],
      [.092+t*.29,.024+t*.046,-.17-t*.015],.039,'#a08f74','#8a7c66',.20);
  }
  plumage(shoulder,inner);plumage(wrist,outer);
  return {shoulder,wrist};
}

function makeGoose(){
  const g=new T.Group();
  const skin=sculptSurface(g,[
    [0,.015,-.43,.009,.013],[0,.015,-.35,.090,.081],[0,.021,-.23,.163,.129],
    [0,.044,-.035,.183,.151],[0,.066,.112,.157,.137],[0,.090,.195,.111,.101],
    [0,.112,.264,.074,.075],[0,.122,.347,.056,.058],[0,.141,.433,.051,.052],
    [0,.177,.514,.059,.062],[0,.196,.575,.081,.085],[0,.205,.638,.082,.075],
    [0,.193,.689,.060,.049],[0,.185,.719,.025,.021]
  ],'z',partMaterial,(t,a)=>{
    const back=T.MathUtils.smoothstep(Math.sin(a),-.68,.73);
    const chest=mix('#f1e7d1','#9c896e',back).lerp(new T.Color('#f2e8d2'),.45*Math.exp(-((t-.37)**2)/.005));
    return chest.lerp(mix('#303731','#4d4c41',Math.max(0,Math.sin(a))*.69),T.MathUtils.smoothstep(t,.413,.478));
  });
  sculptSurface(g,[[0,.191,.667,.049,.027],[0,.186,.70,.055,.027],[0,.176,.751,.048,.022],
    [0,.170,.790,.029,.015],[0,.168,.804,.004,.007]],'z',solid('#44463c'));
  for(const side of [-1,1]){
    cheekPatch(g,skin,side);
    const eye=skin.point(.840,side===1?.32:Math.PI-.32);
    bead(g,[eye.x+side*.002,eye.y,eye.z],[.012,.015,.015],'#8f7856');
    bead(g,[eye.x+side*.008,eye.y,eye.z+.003],[.011,.012,.012],'#212821');
    bead(g,[eye.x+side*.015,eye.y+.004,eye.z+.006],[.0038,.0038,.0038],'#fff8e3');
    bead(g,[side*.037,.202,.730],[.005,.002,.012],'#282d29');
  }
  const feathers=[];
  for(let i=-4;i<=4;i++){
    const t=i/4;
    feathers.push({start:[t*.051,.032,-.288],curve:[t*.101,.034,-.414],tip:[t*.111,.047,-.536+.066*Math.abs(t)],
      width:.027,across:[1,0,0],up:[0,1,0],pigment:'#8f8875',end:'#4d5048'});
  }
  for(const side of [-1,1])for(let j=0;j<6;j++){
    const t=j/5;
    feathers.push({start:[side*.075,.138,.05-.11*t],curve:[side*(.166-.026*t),.144,-.09-.13*t],
      tip:[side*(.14-.024*t),.076+.048*t,-.23-.116*t],width:.038,across:[side*.53,.83,0],up:[side,.68,0],
      pigment:'#b7a084',end:'#95866f',quill:.17});
  }
  plumage(g,feathers);
  const right=makeWing(),left=right.shoulder.clone();g.add(right.shoulder,left);
  right.shoulder.position.set(.070,.042,.042);left.position.set(-.070,.042,.042);left.scale.x=-1;
  right.shoulder.name='starboard wing';left.name='port wing';right.wrist.name='flight wrist';left.children[0].name='flight wrist';
  return g;
}

export function createFlock(parent,count){
  const prototype=makeGoose();
  return Array.from({length:count},(_,i)=>{
    const bird=i?prototype.clone():prototype;
    parent.add(bird);
    const wings=['port wing','starboard wing'].map(name=>bird.getObjectByName(name));
    const wrists=wings.map(w=>w.getObjectByName('flight wrist'));
    const detail=[];
    bird.traverse(mesh=>{if(mesh.geometry?.userData.distantGeometry)detail.push({mesh,near:mesh.geometry,far:mesh.geometry.userData.distantGeometry});});
    let detailed=true;
    return {bird,pose(time,lift,cameraPosition){
      const d2=bird.position.distanceToSquared(cameraPosition);
      const useFull=detailed?d2<21*21:d2<17*17;
      if(useFull!==detailed){for(const part of detail)part.mesh.geometry=useFull?part.near:part.far;detailed=useFull;}
      const phase=time*(6.6+i*.07)+i*1.43;
      const active=T.MathUtils.smoothstep(lift,0,.14);
      const glide=T.MathUtils.smoothstep(Math.sin(time*.65+i*.64),.32,.86)*T.MathUtils.smoothstep(lift,.68,.95);
      const amplitude=active*(1-glide*.82);
      for(let k=0;k<2;k++){
        const side=k===0?-1:1;
        wings[k].rotation.order='YZX';
        wings[k].rotation.y=side*(.97*(1-active)+.11+.045*Math.cos(phase)*amplitude);
        wings[k].rotation.z=side*(.10+amplitude*(.19+.66*Math.sin(phase)));
        wrists[k].rotation.y=.20*(1-active)+.12*amplitude*(1+Math.cos(phase));
        wrists[k].rotation.z=-.07+.36*Math.sin(phase-.85)*amplitude;
      }
      bird.rotation.x=-.10*(1-lift)*active+.035*Math.cos(phase)*amplitude;
      bird.rotation.z=.07*Math.sin(time*1.12+i)*active;
    }};
  });
}
