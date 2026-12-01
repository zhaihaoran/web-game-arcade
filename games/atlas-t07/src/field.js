import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const matCache=new Map();
function paint(color){if(!matCache.has(color))matCache.set(color,new T.MeshStandardMaterial({color,roughness:.82}));return matCache.get(color)}
function part(parent,geo,col,x,y,z){const m=new T.Mesh(geo,paint(col));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
function box(p,x,y,z,w,h,d,c){return part(p,new T.BoxGeometry(w,h,d),c,x,y,z)}
function cyl(p,x,y,z,rt,rb,h,c,sides=16){return part(p,new T.CylinderGeometry(rt,rb,h,sides),c,x,y,z)}
function brace(p,a,b,r,c){const v=new T.Vector3(...a),u=new T.Vector3(...b),dir=u.clone().sub(v);const o=cyl(p,0,0,0,r,r,dir.length(),c,6);o.position.copy(v).add(u).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return o}
function mergeParts(group){
 const parts=[];
 for(const mesh of [...group.children]){
  if(!mesh.isMesh)continue;mesh.updateMatrix();const g=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();g.applyMatrix4(mesh.matrix);g.deleteAttribute('uv');
  const colors=new Float32Array(g.attributes.position.count*3);for(let i=0;i<colors.length;i+=3)mesh.material.color.toArray(colors,i);
  g.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(g);mesh.geometry.dispose();group.remove(mesh);
 }
 if(!parts.length)return;const combined=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.86}));combined.castShadow=combined.receiveShadow=true;group.add(combined);parts.forEach(p=>p.dispose());
}
function cabin(p,kind){
 const wall=kind==='dune'?0xc0a884:kind==='basalt'?0x959e99:0xb7b7a2,trim=0x596659;
 box(p,0,-.17,0,3.4,1.12,2.63,0x919587);box(p,0,1.17,0,3.15,1.76,2.34,wall);
 for(let i=0;i<15;i++)for(const s of [-1,1])box(p,-1.50+i*.214,1.15,s*1.186,.032,1.67,.032,0xa0a392);
 for(const z of [-1.23,1.23]){box(p,0,1.80,z,3.20,.12,.06,trim);box(p,0,.54,z,3.23,.15,.055,trim)}
 box(p,0,2.085,0,3.52,.15,2.68,trim);
 for(let i=0;i<17;i++)box(p,-1.64+i*.202,2.18,0,.06,.038,2.57,0x919983);
 for(const x of [-.72,.72]){box(p,x,1.27,-1.23,.75,.62,.075,trim);box(p,x,1.28,-1.277,.62,.44,.025,0x496264);box(p,x,1.28,-1.298,.032,.44,.018,wall);box(p,x,.93,-1.28,.85,.075,.15,trim)}
 box(p,1.596,1.10,.11,.07,1.51,.78,trim);box(p,1.64,1.45,.11,.05,.37,.60,0x4e6563);box(p,1.70,.40,.10,.52,.17,.95,0xa7a99a);
 box(p,-.75,2.38,.35,.75,.35,.73,wall);for(let i=0;i<6;i++)box(p,-.99+i*.10,2.57,.35,.032,.026,.60,trim);
 cyl(p,1.24,2.82,.80,.029,.034,1.42,trim);cyl(p,1.24,3.55,.80,.057,.057,.10,0xd58048);
}
function tower(p){
 const col=0x74806b;for(const x of [-.64,.64])for(const z of [-.64,.64]){box(p,x,1.25,z,.10,2.5,.10,col);box(p,x,.10,z,.32,.20,.32,0xaaa996)}
 for(const z of [-.64,.64]){brace(p,[-.64,.25,z],[.64,2.2,z],.033,col);brace(p,[.64,.25,z],[-.64,2.2,z],.033,col)}
 box(p,0,2.39,0,1.86,.16,1.84,0x596556);cyl(p,0,2.94,0,.7,.72,.99,0xc1bda4,24);
 cyl(p,0,3.49,0,.23,.72,.16,col,24);cyl(p,0,2.57,0,.74,.74,.08,col,24);
 for(let i=0;i<9;i++)box(p,.87,.24+i*.255,0,.036,.042,.39,col);for(const z of [-.22,.22])box(p,.87,1.31,z,.05,2.56,.047,col);
}
function crate(p,x,z,size){box(p,x,size*.5,z,size,size,size*.82,0xa59a7b);for(const a of [-.32,.32]){box(p,x+a*size,size*.51,z,size*.065,size*1.03,size*.85,0x646e5b)}}
function targetStand(land,root,x,z,index){
 const base=new T.Group();base.position.set(x,land.he(x,z),z);root.add(base);
 // Face the centre of the field. Paint the marker on both faces.
 base.rotation.y=Math.atan2(-x,-z);box(base,0,.12,0,1.19,.22,.78,0x777e6c);
 for(const side of [-1,1]){box(base,side*.32,.88,0,.09,1.5,.12,0x5c6859);brace(base,[side*.33,.20,-.33],[side*.33,.96,0],.038,0x707864)}
 const pivot=new T.Group();pivot.position.y=1.37;base.add(pivot);
 for(const s of [-1,1])for(const [r,d,c] of [[.68,0,0x4a5347],[.60,.040,0xdeb77e],[.47,.061,0xc87842],[.34,.079,0xf0e4bc],[.20,.097,0xbf6738],[.085,.115,0xf1dfa9]]){
   const disk=cyl(pivot,0,.41,s*d,r,r,.035,c,32);disk.rotation.x=Math.PI/2;
 }
 mergeParts(pivot);mergeParts(base);
 const center=new T.Vector3(x,base.position.y+1.78,z);
 return {x,z,index,center,pivot,down:0};
}
export function makeField(land,type){
 const group=new T.Group(),obstacles=[],buildings=[],targets=[];
 const placements=type==='dune'?[[-7,12,0],[19,-11,1],[-22,-13,0],[9,23,0]]:type==='basalt'?[[-5,11,1],[17,-13,0],[-21,-12,0],[12,24,0]]:[[-5,12,0],[18,-10,1],[-21,-13,0],[10,24,1]];
 placements.forEach(([x,z,style],i)=>{
  const o=new T.Group();o.position.set(x,land.he(x,z)-.06,z);o.rotation.y=.4+i*.83;
  style?tower(o):cabin(o,type);if(!style){crate(o,-2.08,.85,.64);crate(o,-2.57,.45,.42)}
  mergeParts(o);group.add(o);const r=style?1.25:2.3;obstacles.push({x,z,r});buildings.push({x,z,r,height:style?3.58:2.45,base:o.position.y,object:o})
 });
 const coords=[[7,.30],[15,-5],[5,13],[-14,2],[-8,-15],[20,15],[-21,17]];coords.forEach(([x,z],i)=>{const t=targetStand(land,group,x,z,i+1);targets.push(t);obstacles.push({x,z,r:.82})});
 land.stones.push(...obstacles);
 function update(dt){
  let moving=false;
  for(const t of targets){
   t.down=Math.max(0,t.down-dt);
   const pose=t.down>.55?-1.40:0;
   const next=T.MathUtils.damp(t.pivot.rotation.x,pose,10,dt);
   t.pivot.rotation.x=Math.abs(next-pose)<.001?pose:next;
   if(t.down>0||t.pivot.rotation.x!==pose)moving=true;
  }
  return moving;
 }
 return {group,targets,buildings,obstacles,update,dispose(){group.traverse(o=>{o.geometry?.dispose();if(o.material?.vertexColors)o.material.dispose()})}};
}
export function makeHorizon(){
 const group=new T.Group();for(let k=0;k<2;k++){const pts=[],indices=[],n=112;
  for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=k?68:88,height=(k?2:5)+Math.sin(a*7+.6)*2+Math.sin(a*17+1.1)*1.5+Math.sin(a*31)*.6;
   pts.push(r*Math.cos(a),-9,r*Math.sin(a),r*Math.cos(a),height,r*Math.sin(a));
   if(i)indices.push(2*i-2,2*i,2*i-1,2*i,2*i+1,2*i-1)
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(indices);group.add(new T.Mesh(g,new T.MeshBasicMaterial({color:k?0xb7b7a1:0xc9c8b6,side:T.DoubleSide,fog:false})))
 }return group;
}
