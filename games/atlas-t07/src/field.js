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
function modelTarget(land,root,x,z,index,kind){
 const base=new T.Group();base.position.set(x,land.he(x,z),z);root.add(base);
 const ink=0x3c4846,wood=0xba986a,orange=0xde783f,cream=0xf2d59d;
 box(base,0,.10,0,2.70,.20,2.30,0x817b65);
 for(const side of [-1,1]){
  box(base,side*1.16,.21,0,.16,.09,2.12,orange);
  box(base,0,.21,side*.99,2.36,.09,.13,cream);
 }
 mergeParts(base);
 const parts=[];
 function loose(px,py,pz,end,spin){
  const group=new T.Group();base.add(group);group.position.set(px,py,pz);
  parts.push({group,origin:group.position.clone(),end:new T.Vector3(...end),spin:new T.Vector3(...spin)});
  return group;
 }
 if(kind==='wheel'){
  for(const side of [-1,1]){
   const strut=loose(0,.79,side*.52,[.45,.22,side*1.15],[side*.95,.3,1.35]);
   box(strut,0,0,0,.22,1.25,.18,wood);mergeParts(strut);
  }
  const wheel=loose(0,1.73,0,[1.55,.39,.65],[.25,.15,Math.PI*.5]);
  const tread=part(wheel,new T.TorusGeometry(.72,.30,10,24),ink,0,0,0);tread.rotation.y=Math.PI/2;
  for(const sign of [-1,1]){
   for(const [off,r,c] of [[.06,.56,0x88968c],[.16,.40,orange],[.21,.23,cream],[.24,.11,ink]]){
    cyl(wheel,sign*off,0,0,r,r,.12,c,20).rotation.z=Math.PI/2;
   }
  }
  for(let i=0;i<20;i++){
   const a=i*Math.PI/10;
   box(wheel,0,Math.cos(a)*.97,Math.sin(a)*.97,.43,.095,.19,i%5?0x4e5550:cream).rotation.x=a;
  }
  mergeParts(wheel);
 }else{
  const hull=loose(0,1.23,0,[.25,.46,.35],[.24,.28,.16]);
  box(hull,0,0,0,1.85,.67,2.92,0x8c9a8b);box(hull,-.95,.04,0,.05,.25,2.70,cream);
  for(const side of [-1,1]){
   const tread=loose(.04,.67,side*1.34,[side*.45,.23,side*1.88],[side*1.42,side*.24,.28]);
   box(tread,0,0,0,2.12,.59,.31,ink);
   for(let j=-1;j<2;j++)cyl(tread,j*.62,.015,side*.16,.23,.23,.11,wood,12).rotation.x=Math.PI/2;
   mergeParts(tread);
  }
  const top=loose(0,1.99,0,[1.2,.45,-.85],[-.4,1.14,.78]);
  box(top,0,0,0,1.06,.84,1.61,0x677c71);box(top,-.56,.02,0,.055,.72,1.48,orange);
  for(const [x,r,c] of [[-.61,.36,cream],[-.66,.24,ink],[-.71,.11,orange]])cyl(top,x,.02,0,r,r,.05,c,24).rotation.z=Math.PI/2;
  box(top,.61,.16,.24,.65,.16,.18,wood);box(top,0,.47,0,.62,.11,.80,cream);
  mergeParts(hull);mergeParts(top);
 }
 const bounds=new T.Box3().setFromObject(base);
 return {kind,index,x,z,center:bounds.getCenter(new T.Vector3()),bounds,parts,broken:false,age:0,down:0};
}

function ruinModel(b){
 const root=new T.Group(),width=b.hx??b.r*.78,depth=b.hz??b.r*.69;
 root.position.set(b.x,b.object.position.y,b.z);
 box(root,0,.085,0,width*1.97,.17,depth*1.96,0x797367);
 // Low jagged remnants and mixed fragments make the original footprint legible.
 for(let i=0;i<27;i++){
  const a=(i+1)*2.39996,ring=.29+.64*((i*7%13)/12);
  const xx=Math.cos(a)*width*ring,zz=Math.sin(a)*depth*ring;
  const w=.28+width*(i%4+1)*.13,h=.12+(i%5)*.064,d=.20+depth*(i%3+1)*.16;
  const stone=box(root,xx,h*.55,zz,w,h,d,[0x977961,0xb6a28a,0x777a70,0xc4aa86][i%4]);
  stone.rotation.set(.13*Math.sin(a),a,.20*Math.cos(a));
 }
 for(let i=0;i<4;i++){
  const xx=(i-1.5)*width*.43,h=.38+(i%3)*.19;
  box(root,xx,h/2,-depth*.80,width*.43,h,.20,0xb49c7c).rotation.z=(i%2-.5)*.13;
 }
 mergeParts(root);return root;
}

function cityBlock(group,buildings,obstacles,x,z,index){
 const facades=[0xc79e7f,0xb4b7a1,0xc9b99b,0xa6b9b0],awnings=[0x9c5841,0x57756e,0xb98c52,0x697e89];
 const style=index%4, floors=[2,3,2,4][style],w=[6.0,5.6,6.45,5.05][style],d=[5.3,6.1,4.7,5.4][style],height=.48+floors*1.50;
 const house=new T.Group(),wall=facades[style],trim=0xe2d7bc,glass=0x526b69;
 house.position.set(x,0,z);group.add(house);
 box(house,0,.14,0,w+.40,.28,d+.40,0x858c7e);
 box(house,0,height/2+.22,0,w,height,d,wall);
 for(const side of [-1,1]){
  for(let f=0;f<floors;f++){
   const y=1.12+f*1.50;
   for(let col=-1;col<=1;col++){
    const xx=col*w*.31;
    if(f===0&&col===0){
     box(house,xx,.95,side*(d/2+.045),.98,1.37,.09,0x546960);
     box(house,xx,1.14,side*(d/2+.10),.73,.68,.04,glass);
    }else{
     box(house,xx,y,side*(d/2+.035),1.01,.87,.07,trim);
     box(house,xx,y,side*(d/2+.085),.83,.69,.04,glass);
     box(house,xx,y,side*(d/2+.12),.045,.70,.035,trim);
    }
   }
   for(const zz of [-d*.26,d*.26]){
    box(house,side*(w/2+.035),y,zz,.07,.85,.96,trim);
    box(house,side*(w/2+.08),y,zz,.035,.68,.76,glass);
   }
  }
  if(style===0||style===3){
   // Recessed shop windows, striped canvas and a narrow fascia facing the street.
   for(const xx of [-w*.30,w*.30]){
    box(house,xx,.99,side*(d/2+.10),1.34,1.10,.09,trim);
    box(house,xx,.99,side*(d/2+.16),1.19,.96,.038,glass);
    box(house,xx,1.23,side*(d/2+.19),1.20,.04,.025,trim);
   }
  }else if(style===1){
   for(const xx of [-w*.31,w*.31]){
    box(house,xx,2.20,side*(d/2+.18),1.28,.10,.50,trim);
    box(house,xx,2.55,side*(d/2+.42),1.29,.06,.07,0x596d63);
    for(const off of [-.55,-.18,.18,.55])box(house,xx+off,2.40,side*(d/2+.42),.034,.32,.035,0x596d63);
   }
  }
  const awning=box(house,0,1.98,side*(d*.5+.24),w*.86,.10,.48,awnings[style]);awning.rotation.x=side*.16;
  box(house,0,1.89,side*(d*.5+.46),w*.86,.14,.055,awnings[style]);
  if(style===0){for(let k=-3;k<=3;k++){
   const stripe=box(house,k*w*.108,2.033,side*(d*.5+.24),w*.052,.02,.46,trim);stripe.rotation.x=side*.16;
   box(house,k*w*.108,1.89,side*(d*.5+.50),w*.052,.14,.018,trim);
  }}
  if(style===2){
   box(house,0,height+.02,side*(d*.5+.09),w+.08,.19,.17,trim);
   const dial=cyl(house,0,height-.40,side*(d*.5+.11),.34,.34,.10,trim,24);dial.rotation.x=Math.PI/2;
   box(house,.045,height-.39,side*(d*.5+.17),.14,.035,.025,glass);
   box(house,0,height-.32,side*(d*.5+.17),.032,.18,.025,glass);
  }
 }
 box(house,0,height+.25,0,w+.24,.17,d+.24,trim);
 box(house,0,height+.36,0,w-.2,.12,d-.20,0x80877a);
 box(house,-w*.23,height+.62,d*.16,.98,.45,.78,0xa2a293);
 if(style===1||style===3){
  cyl(house,w*.20,height+.67,-d*.18,.42,.42,.58,0x92998c);
  cyl(house,w*.20,height+.99,-d*.18,.22,.48,.12,0x737c71);
 }
 if(x===-8&&z===-8){
  const y=height+.42;
  box(house,0,y+1.30,.65,1.72,2.6,1.55,0xcab79d);
  box(house,0,y+2.59,.65,1.92,.18,1.76,trim);
  const roof=cyl(house,0,y+3.25,.65,.08,1.38,1.22,0x688477,4);roof.rotation.y=Math.PI/4;
  for(const sign of [-1,1]){
   const faceZ=.65+sign*.805;
   for(const [r,off,col] of [[.68,0,0x586e61],[.59,.04,0xece0bd]]){
    const dial=cyl(house,0,y+1.60,faceZ+sign*off,r,r,.06,col,32);dial.rotation.x=Math.PI/2;
   }
   for(let i=0;i<12;i++){const a=i*Math.PI/6;const tick=box(house,Math.sin(a)*.49,y+1.60+Math.cos(a)*.49,faceZ+sign*.09,.035,.083,.032,0x536659);tick.rotation.z=-a}
   box(house,.12,y+1.62,faceZ+sign*.12,.28,.044,.027,glass);box(house,-.035,y+1.78,faceZ+sign*.12,.042,.37,.027,glass).rotation.z=.18;
  }
 }
 mergeParts(house);
 const bounds=new T.Box3().setFromObject(house);
 const block={landmark:x===-8&&z===-8,x,z,hx:w/2+.16,hz:d/2+.30,r:Math.hypot(w,d)/2,height:bounds.max.y,object:house,bounds};
 buildings.push(block);obstacles.push(block);
 // Keep small street furniture separate from the building's collision volume.
 const lamp=new T.Group();lamp.position.set(x+w*.5+.55,0,z+d*.26);group.add(lamp);
 cyl(lamp,0,1.26,0,.047,.064,2.52,0x596c60,8);
 box(lamp,.18,2.52,0,.44,.08,.09,0x596c60);box(lamp,.38,2.48,0,.31,.11,.20,0xe5d6a9);
 if(style===0||style===2){
  const zz=-d*.65;
  box(lamp,-.3,.12,zz,.95,.24,1.1,0x979483);
  cyl(lamp,-.3,.72,zz,.085,.10,1.02,0x746a52,8);
  const crown=part(lamp,new T.IcosahedronGeometry(.67,1),style===2?0x82937c:0x879575,-.30,1.59,zz);
  crown.scale.set(.86,1.30,.90);
 }
 mergeParts(lamp);
}
function civicSquare(group,buildings,obstacles){
 const monument=new T.Group();monument.position.set(8,0,8);group.add(monument);
 cyl(monument,0,.12,0,1.52,1.62,.22,0xa89c80,16);
 cyl(monument,0,.26,0,1.34,1.40,.16,0xd9ccb0,16);
 cyl(monument,0,.35,0,1.18,1.18,.05,0x769f9b,24);
 cyl(monument,0,.89,0,.22,.34,1.10,0xb6a984,8);
 cyl(monument,0,1.50,0,.70,.20,.25,0xd2c6a7,16);
 cyl(monument,0,1.82,0,.09,.15,.46,0x779c91,12);
 mergeParts(monument);
 const fountain={landmark:true,x:8,z:8,r:1.60,height:2.05,object:monument};buildings.push(fountain);obstacles.push(fountain);
 for(const dx of [-3.35,3.35]){
  const bench=new T.Group();bench.position.set(8+dx,0,8);group.add(bench);
  for(const dz of [-.64,.64])box(bench,0,.26,dz,.34,.50,.15,0x657668);
  for(const xx of [-.18,0,.18])box(bench,xx,.51,0,.14,.085,1.79,0xa0815e);
  box(bench,Math.sign(dx)*.25,.76,0,.08,.32,1.80,0xa0815e);mergeParts(bench);obstacles.push({x:8+dx,z:8,r:.83});
 }
}
export function makeField(land,type){
 const group=new T.Group(),obstacles=[],buildings=[],targets=[];
 if(type==='city'){
  let i=0;for(const x of [-24,-8,8,24])for(const z of [-24,-8,8,24]){
   const style=(i+++(x+24)/16)%4;
   if(x===8&&z===8)civicSquare(group,buildings,obstacles);else cityBlock(group,buildings,obstacles,x,z,style);
  }
 }
 const placements=type==='city'?[[5,-31,0]]:type==='dune'?[[-7,12,0],[19,-11,1],[-22,-13,0],[9,23,0]]:type==='basalt'?[[-5,11,1],[17,-13,0],[-21,-12,0],[12,24,0]]:[[-5,12,0],[18,-10,1],[-21,-13,0],[10,24,1]];
 placements.forEach(([x,z,style],i)=>{
  const o=new T.Group();o.position.set(x,land.he(x,z)-.06,z);o.rotation.y=.4+i*.83;
  style?tower(o):cabin(o,type);if(!style){crate(o,-2.08,.85,.64);crate(o,-2.57,.45,.42)}
  if(type==='city')o.scale.y=1.65;mergeParts(o);group.add(o);const r=style?1.25:2.3;const b={x,z,r,height:style?3.58:2.45,base:o.position.y,object:o};obstacles.push(b);buildings.push(b)
 });
 const coords=type==='city'?[[12,.2],[-15,11],[18,-4],[-3,-20],[3,18],[30,19],[-24,3]]:[[7,.30],[15,-5],[5,13],[-14,2],[-8,-15],[20,15],[-21,17]];
 if(type==='city')coords.push([-15,-31],[-7,-31]);
 coords.forEach(([x,z],i)=>{
  const kind=i===7||i===4?'wheel':i===8||i===5?'tank':null;
  const t=kind?modelTarget(land,group,x,z,i+1,kind):targetStand(land,group,x,z,i+1);
  t.obstacle={x,z,r:kind==='tank'?1.41:kind==='wheel'?1.05:.82};targets.push(t);obstacles.push(t.obstacle);
 });
 for(const b of buildings)b.bounds??=new T.Box3().setFromObject(b.object);
 land.stones.push(...obstacles);
 let revision=0;
 function removeObstacle(o){
  for(const list of [obstacles,land.stones]){const index=list.indexOf(o);if(index!==-1)list.splice(index,1)}
  revision++;
 }
 function breakBuilding(b){
  if(b.landmark||b.broken)return false;
  b.broken=true;b.age=0;b.startScale=b.object.scale.y;b.ruin=ruinModel(b);group.add(b.ruin);removeObstacle(b);
  return true;
 }
 function hitTarget(t){
  if(t.broken||t.down>0)return false;
  if(t.kind){t.broken=true;removeObstacle(t.obstacle)}else t.down=3.8;
  return true;
 }
 function update(dt){
  let moving=false;
  for(const b of buildings){
   if(!b.broken||!b.object.visible)continue;
   b.age+=dt;const f=Math.min(1,b.age/.58);
   b.object.scale.y=b.startScale*(1-.98*f*f);b.object.rotation.z=.11*f;b.object.visible=f<1;moving=true;
  }
  for(const t of targets){
   if(t.kind){
    if(!t.broken||t.age>=1.05)continue;
    t.age+=dt;const f=Math.min(1,t.age/1.05),ease=1-(1-f)**2;
    for(const piece of t.parts){
     piece.group.position.lerpVectors(piece.origin,piece.end,ease);
     piece.group.position.y+=Math.sin(f*Math.PI)*.92;
     piece.group.rotation.set(piece.spin.x*ease,piece.spin.y*ease,piece.spin.z*ease);
    }
    moving=true;continue;
   }
   t.down=Math.max(0,t.down-dt);
   const pose=t.down>.55?-1.40:0;
   const next=T.MathUtils.damp(t.pivot.rotation.x,pose,10,dt);
   t.pivot.rotation.x=Math.abs(next-pose)<.001?pose:next;
   if(t.down>0||t.pivot.rotation.x!==pose)moving=true;
  }
  return moving;
 }
 return {group,targets,buildings,obstacles,update,hitTarget,breakBuilding,get revision(){return revision},dispose(){group.traverse(o=>{o.geometry?.dispose();if(o.material?.vertexColors)o.material.dispose()})}};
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
