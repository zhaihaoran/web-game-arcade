import * as T from 'three';

import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

function paintTexture(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(256,256);let seed=137;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  for(let i=0;i<pixels.data.length;i+=4){const value=230+random()*25;pixels.data.set([value,value,value-2,255],i)}
  ctx.putImageData(pixels,0,0);
  for(let i=0;i<350;i++){const x=random()*256,y=random()*256;ctx.fillStyle=i%4?'#685f4930':'#f8f0d76a';ctx.fillRect(x,y,.6+random()*4,.5+random())}
  const texture=new T.CanvasTexture(canvas);texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;return texture;
}
const paint=paintTexture();let liteBuild=false;
function batchRigidParts(group) {
  const meshes = new Map(), lines = [];
  for (const obj of [...group.children]) {
    if (obj.isGroup) { batchRigidParts(obj); continue; }
    if (!obj.isMesh || obj.isInstancedMesh || obj.userData.articulated || obj.material.map) continue;
    obj.updateMatrix();
    for (const child of obj.children) {
      if (child.isLineSegments) lines.push(child.geometry.clone().applyMatrix4(obj.matrix));
    }
    const geo = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
    geo.applyMatrix4(obj.matrix);
    // All paint on the rigid plates is vertex-coloured in the same draw call.
    const positions=geo.attributes.position,normals=geo.attributes.normal;
    const uv=new Float32Array(positions.count*2);
    for(let i=0;i<positions.count;i++){const nx=Math.abs(normals.getX(i)),ny=Math.abs(normals.getY(i)),nz=Math.abs(normals.getZ(i));
      uv[i*2]=(nx>ny&&nx>nz?positions.getZ(i):positions.getX(i))*1.2;uv[i*2+1]=(ny>nz&&ny>nx?positions.getZ(i):positions.getY(i))*1.2}
    geo.setAttribute('uv',new T.BufferAttribute(uv,2));
    const colors = new Float32Array(geo.attributes.position.count * 3);
    for (let i=0;i<colors.length;i+=3) obj.material.color.toArray(colors,i);
    geo.setAttribute('color',new T.BufferAttribute(colors,3));
    const key = obj.material.side;
    if (!meshes.has(key)) meshes.set(key,[]);
    meshes.get(key).push(geo);
    group.remove(obj);
  }
  for(const [side,parts] of meshes){
    const merged = new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,side,map:paint,roughness:.72,metalness:.14}));
    merged.castShadow=merged.receiveShadow=true;group.add(merged);
    parts.forEach(g=>g.dispose());
  }
  if(lines.length){group.add(new T.LineSegments(mergeGeometries(lines),new T.LineBasicMaterial({color:0x343c32,transparent:true,opacity:.49})));lines.forEach(g=>g.dispose())}
}
const ink=0x343c32, olive=0x818766, pale=0xb6b8a0, edge=0x47513e, dark=0x4e5a47, rubber=0x323936, iron=0x666e5d, orange=0xd3743b, cream=0xe1ddc7;
const materials=new Map(), geometries=new Map();
function material(color){if(!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,roughness:.86,metalness:.08}));return materials.get(color)}
function cached(key,make){if(!geometries.has(key)) geometries.set(key,make());return geometries.get(key)}
function mesh(parent,g,color,x=0,y=0,z=0,outline=false){
  const object=new T.Mesh(g,material(color)); object.position.set(x,y,z);object.castShadow=true;object.receiveShadow=true;parent.add(object);
  if(outline){const lines=new T.LineSegments(cached('edge'+g.uuid,()=>new T.EdgesGeometry(g,25)),new T.LineBasicMaterial({color:ink,transparent:true,opacity:.49}));object.add(lines)}
  return object;
}
function box(p,x,y,z,w,h,d,c,e=false){return mesh(p,cached([w,h,d].join('/'),()=>!liteBuild&&Math.min(w,h,d)>.035?new RoundedBoxGeometry(w,h,d,1,Math.min(.043,w*.12,h*.14,d*.12)):new T.BoxGeometry(w,h,d)),c,x,y,z,e)}
function cyl(p,x,y,z,r1,r2,h,c,axis='y',n=16){const o=mesh(p,cached([r1,r2,h,n].join(':'),()=>new T.CylinderGeometry(r1,r2,h,n)),c,x,y,z);if(axis==='x')o.rotation.z=-Math.PI/2;if(axis==='z')o.rotation.x=Math.PI/2;return o}
function rod(p,a,b,r,c){const v=new T.Vector3(...a),w=new T.Vector3(...b),delta=w.clone().sub(v);const o=cyl(p,0,0,0,r,r,delta.length(),c,'y',8);o.position.copy(v).add(w).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return o}
function rings(p,levels,c){
  const n=levels[0].length,vertices=[],idx=[];
  for(const ring of levels)for(const pt of ring)vertices.push(...pt);
  for(let r=0;r<levels.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=r*n+i,b=r*n+j;idx.push(a,b,b+n,a,b+n,a+n)}
  for(let i=1;i<n-1;i++){idx.push(0,i+1,i);const k=(levels.length-1)*n;idx.push(k,k+i,k+i+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(idx);
  const flat=g.toNonIndexed();flat.computeVertexNormals();const m=mesh(p,flat,c,0,0,0,true);m.material=material(c).clone();m.material.side=T.DoubleSide;return m;
}
// Bevel the corners independently on each hull and turret plate.
function plate(front,rear,width,y,cut){return [[front-cut,y,-width],[rear+cut,y,-width],[rear,y,-width+cut],[rear,y,width-cut],[rear+cut,y,width],[front-cut,y,width],[front,y,width-cut],[front,y,-width+cut]]}
function label(p,text,x,y,z,scale,side){
  const c=document.createElement('canvas');c.width=384;c.height=112;const ctx=c.getContext('2d');ctx.fillStyle='#e8e7cf';ctx.font='bold 78px monospace';ctx.fillText(text,4,83);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  const o=new T.Mesh(new T.PlaneGeometry(scale,scale*112/384),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));o.position.set(x,y,z);if(side<0)o.rotation.y=Math.PI;p.add(o);return o;
}
function stamp(p,pts,c){for(let i=1;i<pts.length;i++)rod(p,pts[i-1],pts[i],.023,c)}
function pipe(p,points,r,c){
 const curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
 return mesh(p,new T.TubeGeometry(curve,Math.max(8,points.length*3),r,6,false),c);
}
function hoop(p,x,y,z,r,t,c,axis='z'){
 const ring=mesh(p,cached(['hoop',r,t].join('/'),()=>new T.TorusGeometry(r,t,6,32)),c,x,y,z);
 if(axis==='x')ring.rotation.y=Math.PI/2;if(axis==='y')ring.rotation.x=Math.PI/2;return ring;
}
function makeTrack(root,side){
 const z=side*1.22,g=new T.Group();root.add(g);g.position.z=z;
 const wheels=[],xs=[-1.91,-1.15,-.39,.39,1.15,1.91],suspension=[];
 function wheel(x,y,r,drive=false){
   const group=new T.Group();group.position.set(x,y,0);g.add(group);
   cyl(group,0,0,0,r,r,.35,rubber,'z',24);
   cyl(group,0,0,side*.19,r*.85,r*.85,.06,dark,'z',20);
   cyl(group,0,0,side*.23,r*.66,r*.66,.055,olive,'z',20);
   cyl(group,0,0,side*.272,r*.29,r*.34,.07,iron,'z',12);
   for(let i=0;i<(drive?9:6);i++){const a=i*2*Math.PI/(drive?9:6);cyl(group,Math.cos(a)*r*.51,Math.sin(a)*r*.51,side*.268,drive?.058:.029,drive?.058:.029,.014,drive?rubber:cream,'z',6)}
   hoop(group,0,0,side*.236,r*.78,.013,0xa2a38a);
   hoop(group,0,0,side*.281,r*.31,.016,ink);
   cyl(group,0,0,side*.302,r*.16,r*.22,.051,0x8e947d,'z',8);
   for(let i=0;i<(drive?14:6);i++){
    const a=2*Math.PI*i/(drive?14:6);
    if(drive){const tooth=box(group,r*.95*Math.cos(a),r*.95*Math.sin(a),0,r*.22,r*.22,.29,iron);tooth.rotation.z=a}
    else{const rMid=r*.46,spoke=box(group,rMid*Math.cos(a),rMid*Math.sin(a),side*.255,r*.31,.035,.035,0x9ca187);spoke.rotation.z=a;
      const b=a+.51;cyl(group,r*.46*Math.cos(b),r*.46*Math.sin(b),side*.263,.043,.043,.014,dark,'z',10)}
   }
   batchRigidParts(group);
   return group;
 }
 function duplicates(first,positions){
  return positions.map((x,i)=>{
   const wheel=i?first.clone():first;
   wheel.position.x=x;if(i)g.add(wheel);return wheel;
  });
 }
 wheels.push(...duplicates(wheel(xs[0],.51,.43),xs));
 const sprockets=duplicates(wheel(-2.52,.84,.37,true),[-2.52,2.52]);
 for(let i=0;i<xs.length;i++)suspension.push(rod(g,[xs[i]-.27,.96,-side*.04],[xs[i],.51,-side*.04],.075,iron));
 suspension.forEach(arm=>arm.userData.articulated=true);
 const count=80,links=new T.InstancedMesh(new T.BoxGeometry(.152,.12,.52),material(rubber),count);
 const shoe=new T.Group();
 box(shoe,0,-.04,0,.118,.06,.34,0x393d38);
 for(const sign of [-1,1]){
   const lip=box(shoe,0,-.06,sign*.165,.038,.043,.19,0x91917e);lip.rotation.y=sign*.27;
   cyl(shoe,.042,.013,sign*.250,.043,.043,.046,0x777d70,'z',8);
   cyl(shoe,.042,.013,sign*.279,.021,.021,.014,0xaaa792,'z',6);
 }
 batchRigidParts(shoe);const part=shoe.children.find(o=>o.isMesh);
 const pads=new T.InstancedMesh(part.geometry,part.material,count);
 box(g,-.05,1.075,0,4.75,.10,.23,ink);
 for(const x of [-1.45,-.48,.48,1.45])cyl(g,x,.99,side*.04,.13,.13,.27,iron,'z',18);
 links.castShadow=true;links.receiveShadow=true;g.add(links,pads);
 const ghost=new T.Object3D();let phase=0;
 function update(dt,travel,offsets){
   const nodes=[];function point(x,y){nodes.push(new T.Vector2(x,y))}
   point(-2.52-.39,.84);point(-2.80,.52);point(xs[0],.09+offsets[0]);
   for(let j=1;j<xs.length;j++)point(xs[j],.09+offsets[j]);
   point(2.80,.52);point(2.91,.84);point(2.86,1.06);point(2.69,1.20);point(2.49,1.24);point(1.20,1.18);point(0,1.16);point(-1.2,1.18);point(-2.52,1.24);point(-2.75,1.15);point(-2.88,1.02);nodes.push(nodes[0]);
   const lengths=[0];for(let i=1;i<nodes.length;i++)lengths.push(lengths[i-1]+nodes[i].distanceTo(nodes[i-1]));
   const total=lengths.at(-1);phase=(phase-travel*dt+total)%total;
   for(let i=0;i<count;i++){
     const d=(phase+i*total/count)%total;let j=1;while(lengths[j]<d)j++;const a=nodes[j-1],b=nodes[j],f=(d-lengths[j-1])/(lengths[j]-lengths[j-1]);
     const ang=Math.atan2(b.y-a.y,b.x-a.x),x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f;
     ghost.position.set(x,y,0);ghost.rotation.set(0,0,ang);ghost.updateMatrix();links.setMatrixAt(i,ghost.matrix);
     ghost.position.set(x+Math.sin(ang)*.050,y-Math.cos(ang)*.050,0);ghost.updateMatrix();pads.setMatrixAt(i,ghost.matrix)
   }
   links.instanceMatrix.needsUpdate=pads.instanceMatrix.needsUpdate=true;
   wheels.forEach((w,i)=>{w.position.y=.51+offsets[i];w.rotation.z-=travel*dt/.43;suspension[i].position.y=.735+offsets[i]/2});
   sprockets.forEach(w=>w.rotation.z-=travel*dt/.37);
 }
 return {group:g,xs,side,update};
}
export function buildMachine(lite=false){
 liteBuild=lite;
 const root=new T.Group();
 const tracks=[makeTrack(root,-1),makeTrack(root,1)];
 rings(root,[plate(2.62,-2.38,.91,.64,.27),plate(2.91,-2.67,1.12,1.28,.19),plate(2.25,-2.49,1.06,1.68,.24)],olive);
 for(const side of [-1,1]){
  box(root,-.06,1.35,side*1.24,5.30,.13,.58,dark,true);
  for(const [i,x] of [-1.92,-1.17,-.42,.33,1.08,1.83].entries()){
    box(root,x,1.46,side*1.27,.71,.11,.51,i%3===1?pale:olive,true);
    box(root,x,1.30,side*1.52,.71,.25,.08,i<2?dark:olive,true);
    for(const dx of [-.24,.24])cyl(root,x+dx,1.36,side*1.57,.024,.024,.021,cream,'z',6);
  }
  for(const x of [2.55,-2.44]){
   const flap=box(root,x,1.16,side*1.24,.37,.10,.56,dark,true);flap.rotation.z=x>0?-.30:.30;
  }
  for(const x of [1.68,-2.11]){box(root,x,1.68,side*.88,.21,.16,.17,dark);box(root,x+.11,1.69,side*.88,.018,.105,.125,cream)}
  for(const x of [-1.83,-1.40]){box(root,x,1.74,side*1.16,.37,.38,.44,pale,true);box(root,x,1.95,side*1.16,.41,.06,.48,dark,true);box(root,x,1.74,side*1.40,.06,.24,.025,iron)}
 }
 // Fender hinges, tow eyes, protected lamps and bundled recovery cable.
 for(const s of [-1,1]){
  for(const [i,x] of [-1.89,-1.16,-.42,.33,1.08,1.84].entries()){
   box(root,x,1.528,s*1.26,.59,.022,.36,i%2?0x838972:0x9a9f82);
   for(const z of [1.14,1.37])cyl(root,x-.23,1.546,s*z,.027,.027,.024,iron,'y',6);
   for(const dx of [-.17,.17]){box(root,x+dx,1.42,s*1.565,.09,.10,.035,iron);cyl(root,x+dx,1.46,s*1.585,.028,.028,.10,pale,'x',8)}
  }
  hoop(root,2.67,1.30,s*.76,.107,.034,0x555a4c,'x');
  pipe(root,[[2.45,1.54,s*.70],[2.14,1.70,s*.69],[1.71,1.73,s*.80],[1.48,1.73,s*.87]],.024,0x5c6151);
  cyl(root,2.14,1.72,s*.90,.13,.14,.18,ink,'x',20);cyl(root,2.241,1.72,s*.90,.096,.102,.035,0xe2cc8c,'x',20);
  hoop(root,2.26,1.72,s*.90,.106,.015,iron,'x');
  pipe(root,[[2.17,1.62,s*1.03],[2.22,1.86,s*1.02],[2.22,1.91,s*.88],[2.22,1.84,s*.78],[2.16,1.64,s*.78]],.018,dark);
  pipe(root,[[-2.37,1.57,s*1.47],[-1.84,1.59,s*1.53],[-.94,1.62,s*1.51],[.12,1.63,s*1.49],[.83,1.60,s*1.48]],.034,0x585f52);
  for(const x of [-1.73,-.72,.42])box(root,x,1.61,s*1.51,.062,.095,.086,0xa9a78f);
  for(const x of [2.19,2.37,2.55])cyl(root,x,1.61-(x-2.19)*.62,s*.96,.035,.035,.032,0xb1b29d,'y',6);
 }
 // A worn recognition stripe follows the glacis and the service covers.
 for(const s of [-1,1]){
  const cheek=box(root,2.43,1.57,s*.60,.92,.054,.35,0x92977a,true);cheek.rotation.z=-.53;
  const band=box(root,2.45,1.597,s*.59,.72,.017,.082,0xd9cdb0);band.rotation.z=-.53;
  for(const x of [2.22,2.56]){const catchPlate=box(root,x,1.64-(x-2.22)*.55,s*.67,.10,.037,.12,iron);catchPlate.rotation.z=-.5}
  const skirt=label(root,'FIELDWORKS',.40,1.32,s*1.57,.68,s);skirt.position.z+=s*.008;
 }
 box(root,1.53,1.76,.64,.40,.20,.32,dark,true);box(root,1.74,1.80,.64,.03,.065,.23,0x577779);
 const deck=box(root,2.20,1.58,0,.76,.052,1.57,0x949a7e,true);deck.rotation.z=-.47;
 const frontMark=label(root,'FW  /  07',2.48,1.56,-.07,.83,1);frontMark.rotation.set(-Math.PI/2+.47,0,-Math.PI/2,'ZXY');
 for(const z of [-.49,.48]){const panel=box(root,-2.33,1.72,z,.29,.032,.52,ink);for(let i=0;i<6;i++)box(root,-2.45+i*.046,1.75,z,.018,.03,.47,pale)}
 // Rear engine grille and deck fittings.
 box(root,-1.88,1.704,0,1.02,.055,1.32,ink,true);
 for(let i=0;i<12;i++)box(root,-2.32+i*.079,1.755,0,.033,.047,1.22,iron);
 cyl(root,1.80,1.735,-.12,.36,.36,.09,dark);cyl(root,1.80,1.80,-.12,.32,.34,.045,pale);
 for(const s of [-1,1]){
   stamp(root,[[2.25,1.64,s*.69],[2.43,1.56,s*.58],[2.64,1.44,s*.68]],cream);
   cyl(root,-2.45,1.62,s*.77,.15,.15,.46,iron,'z',12);
 }
 const turret=new T.Group();turret.position.set(.16,1.70,0);root.add(turret);
 cyl(turret,0,.06,0,.91,.90,.17,ink,'y',32);
 rings(turret,[plate(1.21,-1.30,.84,.13,.36),plate(1.27,-1.36,1.01,.31,.29),plate(.95,-1.18,.78,.93,.29)],olive);
 // Survey bearings are carried in an armoured rotating turret.
 const boom=new T.Group();boom.position.set(1.04,.54,0);turret.add(boom);
 cyl(turret,1.08,.54,0,.27,.27,.69,iron,'z',30);
 const slide=new T.Group();boom.add(slide);
 box(boom,.05,0,0,.53,.48,.59,dark,true);cyl(slide,.43,0,0,.178,.20,.58,dark,'x',12);
 cyl(slide,1.30,0,0,.103,.155,1.50,pale,'x',12);cyl(slide,2.34,0,0,.079,.104,.82,olive,'x',12);
 for(const [x,r,w,col] of [[.53,.19,.15,iron],[.66,.185,.065,orange],[1.36,.145,.21,dark],[2.65,.114,.22,dark],[2.70,.116,.06,orange],[2.86,.145,.24,iron]])cyl(slide,x,0,0,r,r,w,col,'x',12);
 cyl(slide,2.984,0,0,.106,.106,.012,ink,'x',24);
 hoop(slide,2.991,0,0,.11,.014,0x999e8c,'x');
 for(const x of [.34,.41,.48,.75,1.08,1.50,1.59,2.16,2.32])hoop(slide,x,0,0,x<.54?.183:x<1.6?.14:.103,.012,0x51594a,'x');
 for(const s of [-1,1]){cyl(boom,.05,0,s*.31,.17,.17,.042,olive,'z',24);cyl(boom,.05,0,s*.34,.073,.073,.04,iron,'z',8)}
 const mouth=new T.Object3D();mouth.position.set(3.03,0,0);slide.add(mouth);
 const ejection=new T.Object3D();ejection.position.set(-.71,.83,-1.01);turret.add(ejection);
 const port=new T.Group();port.position.copy(ejection.position);turret.add(port);box(port,0,0,0,.41,.19,.04,ink,true);
 const portLid=new T.Group();portLid.position.y=.10;port.add(portLid);box(portLid,0,-.09,-.035,.44,.19,.055,iron,true);
 for(const s of [-1,1]){
  box(turret,-.24,.53,s*.933,1.09,.26,.09,dark,true);
  for(const offset of [0,.10]){const stripe=box(turret,-.68+offset,.53,s*.983,.046,.225,.015,orange);stripe.rotation.z=-.22}
  box(turret,-.91,.63,s*.90,.40,.25,.15,pale,true);
  for(const u of [-.12,.12])box(turret,-.91+u,.63,s*.982,.029,.24,.027,iron);
  for(const x of [.53,.69,.85])cyl(turret,x,.46,s*.976,.035,.035,.034,cream,'z',6);
  const sign=label(turret,'T-07',-.25,.54,s*.982,.70,s);sign.rotation.z=0;
  for(const x of [-.92,-.65,.44]){const z=s*(.85-(x>.4?.04:0));stamp(turret,[[x,.67,z],[x,.77,z+s*.10],[x+.19,.77,z+s*.10],[x+.19,.67,z]],iron)}
 }
 cyl(turret,-.38,.98,-.29,.44,.47,.10,dark,'y',24);cyl(turret,-.38,1.05,-.29,.395,.40,.09,pale,'y',24);
 for(let i=0;i<8;i++){const a=i*Math.PI/4;cyl(turret,-.38+Math.cos(a)*.34,1.107,-.29+Math.sin(a)*.34,.026,.026,.020,ink,'y',6)}
 stamp(turret,[[-.48,1.10,-.29],[-.48,1.19,-.29],[-.24,1.19,-.29],[-.24,1.10,-.29]],ink);
 cyl(turret,.34,.99,.32,.23,.26,.12,dark);box(turret,.36,1.15,.32,.41,.20,.34,pale,true);box(turret,.573,1.15,.32,.025,.11,.26,0x283a37);
 cyl(turret,-.85,1.03,.39,.13,.16,.17,ink);cyl(turret,-.85,1.18,.39,.11,.12,.18,orange);cyl(turret,-.85,1.28,.39,.09,.115,.036,cream);
 for(const [x,z,h] of [[-.97,-.48,1.19],[-1.07,.53,.82]]){cyl(turret,x,.98,z,.075,.10,.13,dark);rod(turret,[x,1.02,z],[x-.14,1.02+h,z],.012,ink);rod(turret,[x-.134,.98+h,z],[x-.143,1.05+h,z],.019,orange)}
 for(const s of [-1,1]){
  const panel=box(turret,.30,.62,s*.914,.59,.30,.055,0xa2a58a,true);panel.rotation.x=-s*.31;
  for(const x of [.1,.50])cyl(turret,x,.64,s*.95,.031,.031,.025,iron,'z',6);
  const stripe=box(turret,.30,.62,s*.952,.073,.23,.011,0xe0d7b6);stripe.rotation.x=-s*.31;
 }
 box(turret,-.83,.976,.03,.32,.055,.39,iron,true);
 for(let i=0;i<7;i++)box(turret,-.94+i*.036,1.008,.03,.012,.018,.30,ink);
 // Hatch hardware, glass periscopes and raised seams on the turret crown.
 hoop(turret,-.38,1.095,-.29,.387,.016,0x797e69,'y');
 for(const x of [-.52,-.28])cyl(turret,x,1.092,.091,.043,.043,.15,iron,'x',10);
 for(const s of [-1,1]){
  pipe(turret,[[.84,.94,s*.53],[.57,.953,s*.68],[-.38,.956,s*.72],[-.96,.95,s*.62]],.015,0xa4a78b);
  for(let i=0;i<7;i++)cyl(turret,-.84+i*.24,.953,s*.66,.026,.026,.025,iron,'y',6);
  for(let j=0;j<2;j++){const x=.05+j*.32;box(turret,x,.999,s*.58,.21,.13,.12,dark,true);box(turret,x+.11,1.018,s*.58,.017,.065,.095,0x497271)}
 }
 cyl(turret,.59,1.16,.32,.087,.10,.06,ink,'x',20);cyl(turret,.624,1.16,.32,.066,.071,.018,0x497b7b,'x',20);
 cyl(turret,.638,1.182,.338,.016,.018,.008,0xc1d9c9,'x',10);
 for(const z of [-.42,.29]){cyl(turret,-1.37,.73,z,.235,.23,.64,0x9d9171,'z',24);
  for(const dz of [-.21,.18]){cyl(turret,-1.37,.73,z+dz,.246,.244,.059,0x535747,'z',24);box(turret,-1.38,.965,z+dz,.09,.04,.075,iron)}
  for(const r of [.16,.11,.065])hoop(turret,-1.37,.73,z-.322,r,.011,0x7c745e)}
 // Tubular stowage cage across the back.
 for(const h of [.37,.67])stamp(turret,[[-1.17,h,-.71],[-1.63,h,-.71],[-1.63,h,.71],[-1.17,h,.71]],iron);
 for(const z of [-.7,-.24,.24,.7])rod(turret,[-1.63,.37,z],[-1.63,.67,z],.018,iron);
 box(turret,-1.44,.46,0,.27,.29,1.18,dark,true);
 const anchors=[{node:turret,p:new T.Vector3(.36,1.22,.32),cn:'全景观测仪',id:'01'}, {node:tracks[0].group,p:new T.Vector3(-1.14,.61,-.30),cn:'独立悬挂履带',id:'02'}];
 batchRigidParts(root);
 return {root,turret,boom,slide,mouth,ejection,portLid,tracks,anchors};
}
