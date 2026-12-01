import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {exteriorParts} from './parts.js';

const V=(x,y,z)=>new T.Vector3(x,y,z);
const material=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.79,...extra});
const metal=0x536866,porcelain=0xd8d6bf,shadow=0x344744,teal=0x548a83,copper=0xc47848;
function box(g,x,y,z,w,h,d,color){
 const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color}));
 o.position.set(x,y,z);g.add(o);return o;
}
function pad(g,x,y,z,w,h,d,color){
 const o=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.29),new T.MeshBasicMaterial({color}));
 o.position.set(x,y,z);g.add(o);return o;
}
function cylinder(g,x,y,z,r,depth,color,axis='z',sides=16){
 const o=new T.Mesh(new T.CylinderGeometry(r,r,depth,sides),new T.MeshBasicMaterial({color}));
 if(axis==='z')o.rotation.x=Math.PI/2;
 if(axis==='x')o.rotation.z=Math.PI/2;
 o.position.set(x,y,z);g.add(o);return o;
}
function bar(g,a,b,r,color){
 const d=b.clone().sub(a),o=cylinder(g,0,0,0,r,d.length(),color,'y',8);
 o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o;
}
function finish(g){
 const mats=[],parts=[];
 for(const o of [...g.children]){
  o.updateMatrix();const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(o.matrix);geo.deleteAttribute('uv');
  const colors=new Float32Array(geo.attributes.position.count*3);
  for(let i=0;i<colors.length;i+=3)o.material.color.toArray(colors,i);
  geo.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(geo);mats.push(o.material);
  o.geometry.dispose();g.remove(o);
 }
 const m=new T.Mesh(mergeGeometries(parts),material(0xffffff,{vertexColors:true}));
 m.castShadow=m.receiveShadow=true;parts.forEach(p=>p.dispose());mats.forEach(p=>p.dispose());g.add(m);return m;
}
function makeCabin(machine){
 const base=new T.Group(),floorY=.46;
 const hull=machine.root.userData.plateProfile,top=hull.at(-1),xs=top.map(p=>p[0]);
 const halfWidth=Math.max(...top.map(p=>p[2]));
 base.scale.set((Math.max(...xs)-Math.min(...xs))/4.85,(machine.turretY-floorY)/1.22,halfWidth/1.06);
 base.position.set((Math.max(...xs)+Math.min(...xs))/2,floorY,0);
 const list=[];
 function part(num,title,body,origin,anchor,travel,draw){
  const node=new T.Group();node.position.copy(origin);base.add(node);draw(node);
  const mesh=finish(node);list.push({num,title,body,node,p:anchor,origin,travel,mesh});
 }
 part('08','驾驶座椅','皮面靠背和坐垫之间留着一道折缝。侧面能看到座椅下方的两条滑轨。',V(.65,.08,.22),V(-.13,.52,.23),V(.35,.58,1.06),g=>{
  for(const z of [-.22,.22]){
   box(g,0,.04,z,.68,.07,.065,metal);box(g,-.03,.15,z,.41,.21,.055,porcelain);
  }
  pad(g,0,.29,0,.61,.14,.58,0x8f533c);const back=pad(g,-.28,.57,0,.12,.56,.58,0x9f6042);back.rotation.z=.13;
  for(const z of [-.18,0,.18]){box(g,.03,.367,z,.45,.015,.013,0xc88b62);bar(g,V(-.18,.39,z),V(-.246,.77,z),.009,0xc18866)}
  for(const z of [-.33,.33]){bar(g,V(-.12,.19,z),V(-.12,.48,z),.027,metal);box(g,-.05,.50,z,.28,.055,.07,shadow)}
 });
 part('09','仪表台','浅色表盘配有独立指针。旋转到座椅一侧，可以看到仪表面板朝向驾驶位。',V(1.48,.12,.16),V(0,.70,.10),V(.94,.46,.24),g=>{
  for(const z of [-.34,.34])bar(g,V(.24,.03,z),V(-.03,.66,z),.045,metal);
  const panel=new T.Group();panel.position.set(0,.64,0);panel.rotation.z=-.45;
  box(panel,0,0,0,.12,.36,.90,metal);
  for(const [z,r] of [[-.28,.078],[-.065,.116],[.20,.087]]){
   cylinder(panel,-.072,.025,z,r,.035,shadow,'x',24);cylinder(panel,-.096,.025,z,r*.83,.025,0xe7e2c8,'x',24);
   for(let k=0;k<9;k++){
    const a=(-.8+k*.20)*Math.PI,yy=.025+Math.cos(a)*r*.65,zz=z+Math.sin(a)*r*.65;
    const tick=box(panel,-.112,yy,zz,.007,r*.22,.010,k===8?copper:shadow);tick.rotation.x=a;
   }
   cylinder(panel,-.118,.025,z,.012,.014,shadow,'x',10);
   bar(panel,V(-.115,.025,z),V(-.115,.025+r*.51,z+r*.36),.009,copper);
  }
  for(const z of [-.25,-.09,.07,.23])cylinder(panel,-.085,-.115,z,.025,.035,copper,'x',8);
  panel.updateMatrix();for(const o of [...panel.children]){o.applyMatrix4(panel.matrix);g.add(o)}
 });
 part('10','动力模块','青绿色外罩把动力单元标成一个整体，顶面能看到两排散热筋和提环。',V(-1.23,.13,.13),V(.0,.62,.20),V(-.88,.54,.43),g=>{
  box(g,0,.09,0,1.04,.17,.74,shadow);box(g,0,.31,0,.99,.40,.70,teal);
  for(const z of [-.21,.21]){
   box(g,0,.55,z,1.05,.15,.27,0x387b75);
   for(let i=0;i<9;i++)box(g,-.43+i*.106,.65,z,.042,.083,.32,0x98b1a2);
  }
  for(const x of [-.42,.39]){
   for(const z of [-.20,.20])cylinder(g,x,.721,z,.035,.027,0xc3bea6,'y',8);
   bar(g,V(x,.65,-.07),V(x,.79,-.07),.022,copper);bar(g,V(x,.79,-.07),V(x,.79,.07),.022,copper);bar(g,V(x,.79,.07),V(x,.65,.07),.022,copper);
  }
  cylinder(g,.08,.34,.39,.16,.11,metal);cylinder(g,.08,.34,.46,.10,.05,copper);
 });
 part('11','冷却风扇','叶片、外圈和辐条分成三层。转到车侧，可以透过护圈看到扇叶。',V(-1.84,.15,.45),V(0,.36,.13),V(-1.05,.15,1.25),g=>{
  box(g,0,.05,0,.70,.09,.25,metal);const center=V(0,.38,.055);
  const ring=new T.Mesh(new T.TorusGeometry(.31,.038,6,36),new T.MeshBasicMaterial({color:metal}));ring.position.copy(center);g.add(ring);
  for(let i=0;i<7;i++){const a=i*Math.PI*2/7,b=box(g,.17*Math.cos(a),.38+.17*Math.sin(a),.06,.245,.082,.065,0xaa7951);b.rotation.z=a+.40}
  cylinder(g,0,.38,.12,.086,.10,porcelain);
  for(let i=0;i<3;i++){const a=i*Math.PI/3;bar(g,V(-.29*Math.cos(a),.38-.29*Math.sin(a),.15),V(.29*Math.cos(a),.38+.29*Math.sin(a),.15),.012,metal)}
 });
 part('12','检修地板','浅色底板把各个模块连在一起。橙色切边标出模型打开的一侧。',V(0,0,0),V(.0,.09,.69),V(0,0,0),g=>{
  box(g,0,0,0,4.22,.10,1.46,metal);box(g,0,.072,0,4.16,.06,1.43,porcelain);
  box(g,0,.095,.72,4.18,.055,.046,copper);box(g,0,.27,-.69,4.15,.41,.055,0xbac2ae);
  for(let i=0;i<15;i++){const x=-1.93+i*.274;box(g,x,.115,.51,.16,.018,.053,0xa7aa99)}
  for(const z of [-.65,.68]){
   const end=z>0?.15:.49;
   box(g,0,end/2,z,4.28,end,.060,metal);box(g,0,end+.025,z,4.28,.045,.074,z>0?copper:porcelain);
   for(const x of [-1.72,-.82,.18,.96,1.74])box(g,x,end/2,z+.039,.052,end,.036,0xa4af9b);
   for(const sign of [-1,1]){
    bar(g,V(sign*2.05,.095,z),V(sign*2.26,.33,z*.80),.045,copper);
    bar(g,V(sign*2.26,.33,z*.80),V(sign*2.10,.59,z*.60),.035,porcelain);
   }
  }
  for(const x of [-.58,.10]){
   box(g,x,.26,-.12,.055,.32,.96,0xb7c0aa);box(g,x,.44,-.12,.068,.038,.99,copper);
  }
  for(const yy of [.31,.38]){
   bar(g,V(-1.87,yy,-.57),V(.79,yy,-.57),.021,0x94765a);
   for(const x of [-1.65,-.96,-.08,.65])box(g,x,yy,-.55,.044,.09,.047,metal);
  }
  for(const x of [-1.96,-.59,.17,1.89]){box(g,x,.109,0,.025,.02,1.26,metal);cylinder(g,x,.12,.61,.026,.022,shadow,'y',8)}
 });
 part('13','舱内照明','乳白色灯罩由两个小支架托起，背后能看到沿壁延伸的线束。',V(-.05,.16,-.51),V(.02,.75,0),V(-.03,.76,-.32),g=>{
  for(const x of [-.31,.31])box(g,x,.4,0,.05,.80,.058,metal);
  box(g,0,.75,0,.87,.13,.15,shadow);box(g,0,.74,.092,.73,.078,.051,0xffe4a7);
  for(const x of [-.27,.27])box(g,x,.75,.10,.025,.12,.06,copper);
  bar(g,V(-.31,.61,.015),V(-.31,.31,.015),.019,copper);bar(g,V(-.31,.31,.015),V(-.67,.31,.015),.019,copper);
 });
 part('14','随车工具箱','带扣固定着箱盖，顶面留有折叠提手。展开分解图后，可以看到箱子与底板之间的间隔。',V(-.29,.12,.32),V(0,.28,.20),V(.05,.47,1.48),g=>{
  box(g,0,.15,0,.49,.29,.34,0xa38953);box(g,0,.32,0,.52,.065,.37,0xc1a671);
  for(const x of [-.16,.16])box(g,x,.24,.19,.045,.13,.034,metal);
  for(const x of [-.09,.09])box(g,x,.38,0,.03,.07,.035,metal);box(g,0,.41,0,.20,.03,.035,metal);
 });
 return {base,list};
}

// Slice the display mesh once in body coordinates. Both renderers then see the same open surface.
function sectionSkin(source,limit){
 const group=new T.Group(),positions=[],normals=[],colors=[],rim=[];
 const axisNormal=new T.Matrix3(),point=new T.Vector3(),direction=new T.Vector3(),shade=new T.Color();
 const identity=new T.Matrix4(),face=new T.Vector3(),edge=new T.Vector3();
 function visit(o,parentMatrix){
  o.updateMatrix();const matrix=new T.Matrix4().multiplyMatrices(parentMatrix,o.matrix);
  if(o.isMesh&&(!o.material.map||o.material.vertexColors)){
   const {position,normal,color}=o.geometry.attributes,idx=o.geometry.index;
   axisNormal.getNormalMatrix(matrix);
   for(let i=0,n=idx?idx.count:position.count;i<n;i+=3){
    const tri=[];
    for(let k=0;k<3;k++){
     const j=idx?idx.getX(i+k):i+k;
     point.fromBufferAttribute(position,j).applyMatrix4(matrix);
     direction.fromBufferAttribute(normal,j).applyNormalMatrix(axisNormal);
     if(color)shade.fromBufferAttribute(color,j);else shade.copy(o.material.color);
     tri.push([...point.toArray(),...direction.toArray(),...shade.toArray()]);
    }
    const poly=[],cuts=[];
    for(let k=0;k<3;k++){
     const a=tri[k],b=tri[(k+1)%3],inA=a[2]<=limit,inB=b[2]<=limit;
     if(inA)poly.push(a);
     if(inA!==inB){
      const t=(limit-a[2])/(b[2]-a[2]),v=a.map((f,j)=>f+(b[j]-f)*t);
      poly.push(v);cuts.push(v);
     }
    }
    for(let k=1;k+1<poly.length;k++)for(const v of [poly[0],poly[k],poly[k+1]]){
     positions.push(...v.slice(0,3));normals.push(...v.slice(3,6));colors.push(...v.slice(6,9));
    }
    if(cuts.length===2){
     const a=V(...cuts[0].slice(0,3)),b=V(...cuts[1].slice(0,3));
     face.fromArray(cuts[0],3);edge.set(face.x,face.y,0).normalize().multiplyScalar(-.038);
     a.z=b.z=limit+.002;const c=a.clone().add(edge),d=b.clone().add(edge);
     for(const v of [a,b,d,a,d,c])rim.push(...v.toArray());
    }
   }
  }
  if(!o.isLine)for(const child of o.children)visit(child,matrix);
 }
 for(const o of source.children)visit(o,identity);
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const skin=new T.Mesh(geo,material(0xffffff,{vertexColors:true,side:T.DoubleSide}));skin.castShadow=skin.receiveShadow=true;group.add(skin);
 const border=new T.BufferGeometry();border.setAttribute('position',new T.Float32BufferAttribute(rim,3));border.computeVertexNormals();
 group.add(new T.Mesh(border,material(0xd77e45,{side:T.DoubleSide})));return group;
}

export function buildSectionModel(machine,id){
 const root=new T.Group(),body=new T.Group(),tower=new T.Group(),shell=new T.Group(),turretShell=new T.Group();
 root.add(body,tower);body.add(shell);tower.add(turretShell);
 const tracks=machine.tracks.map(t=>{
  const obj=t.group.clone();obj.position.set(0,0,t.side*t.offset);root.add(obj);return obj;
 });
 for(const o of machine.root.children){
  if(o!==machine.turret&&!machine.tracks.some(t=>t.group===o))shell.add(o.clone());
 }
 for(const o of machine.turret.children)if(o!==machine.boom)turretShell.add(o.clone());
 const pipe=machine.boom.clone();pipe.rotation.set(0,0,.035);pipe.children[machine.boom.children.indexOf(machine.slide)].position.x=0;tower.add(pipe);
 const bodyCut=sectionSkin(shell,-.22*machine.tracks[0].offset),towerCut=sectionSkin(turretShell,-.12*machine.tracks[0].offset);
 body.add(bodyCut);tower.add(towerCut);
 const cabin=makeCabin(machine);root.add(cabin.base);
 const animateTracks=tracks.map((copy,i)=>machine.tracks[i].bindCopy(copy));
 const external=exteriorParts(machine,id).map(a=>{
  const node=a.node===machine.turret?tower:a.node===machine.slide?pipe:a.node===machine.tracks[0].group?tracks[1]:body;
  const p=a.p.clone();if(node===tracks[1])p.z=-p.z;
  return {...a,node,p};
 });
 // A small observation desk forms the upper level of the illustrative interior.
 const lookout=new T.Group(),lookoutScale=machine.turret.userData.plateProfile[0];
 const roofWidth=Math.max(...lookoutScale.map(p=>p[2]));
 lookout.scale.setScalar(Math.min(1,roofWidth/.83));tower.add(lookout);
 box(lookout,-.12,.16,.03,.83,.09,.46,metal);
 cylinder(lookout,-.32,.31,.09,.093,.25,metal,'y');
 cylinder(lookout,-.32,.47,.09,.20,.08,0xa46c49,'y',24);
 box(lookout,-.50,.59,.09,.059,.22,.34,0x9c684b);
 box(lookout,.15,.44,-.055,.075,.47,.07,metal);
 const tabletop=box(lookout,.16,.67,.0,.36,.042,.45,0xa9916d);tabletop.rotation.z=.13;
 box(lookout,.15,.699,.04,.25,.011,.31,0xe8dfbf).rotation.z=.13;
 for(let i=0;i<4;i++)box(lookout,.11+i*.035,.71+i*.004,.04,.008,.013,.22,0x939482);
 for(const x of [-.56,.32])bar(lookout,V(x,.15,-.16),V(x,.78,-.16),.025,metal);
 bar(lookout,V(-.56,.78,-.16),V(.32,.78,-.16),.030,copper);
 const lookoutMesh=finish(lookout);
 const station={num:'15',title:'观察台',body:'上层的小坐垫旁有一张记录台。放大后，可以看到纸页、压条和沿台边绕过的扶手。',node:lookout,p:V(.15,.70,.04),mesh:lookoutMesh};
 const sections=[...cabin.list,station],exploded=[external[0],external[2],external[5],...sections.filter(s=>['08','09','10','11','12','14','15'].includes(s.num))];
 const guides=new T.LineSegments(new T.BufferGeometry(),new T.LineDashedMaterial({color:0x947d64,dashSize:.10,gapSize:.09,transparent:true,opacity:.72}));
 const guideLengths=new Float32Array((5+cabin.list.length)*2),guidePoints=new Float32Array((5+cabin.list.length)*6);
 guides.geometry.setAttribute('lineDistance',new T.BufferAttribute(guideLengths,1));guides.geometry.setAttribute('position',new T.BufferAttribute(guidePoints,3));root.add(guides);
 let previousMode,previousAmount;
 function pose(mode,amount){
  if(mode===previousMode&&amount===previousAmount)return;
  if(previousMode==='motion'){root.rotation.set(0,0,0);animateTracks.forEach((apply,i)=>apply(0,machine.tracks[i].xs.map(()=>0)))}
  previousMode=mode;previousAmount=amount;
  const exploded=mode==='exploded',cut=mode==='cut'||mode==='motion',v=exploded?amount:0;
  shell.visible=!cut;bodyCut.visible=cut;turretShell.visible=!cut;towerCut.visible=cut;
  tracks[1].visible=!cut||mode==='motion';cabin.base.visible=mode!=='outside';guides.visible=v>.03;
  body.position.set(-2.40*v,1.95*v,-.72*v);tower.position.set(machine.turret.position.x+2.10*v,machine.turretY+3.85*v,-.20*v);
  lookout.visible=mode!=='outside';lookout.position.set(.08+.44*v,-.72*v,.03+1.02*v);
  tracks.forEach((t,i)=>{t.position.z=machine.tracks[i].side*(machine.tracks[i].offset+1.80*v);t.position.x=(i?.30:-.84)*v});
  let n=0;const line=(a,b)=>{
   a.toArray(guidePoints,n*3);b.toArray(guidePoints,(n+1)*3);guideLengths[n]=0;guideLengths[n+1]=a.distanceTo(b);n+=2;
  };
  line(V(0,.82,0),V(body.position.x,.82+body.position.y,body.position.z));
  line(V(tower.position.x,machine.turretY,0),tower.position);
  line(V(tower.position.x,tower.position.y,0),lookout.position.clone().add(tower.position));
  tracks.forEach((t,i)=>line(V(0,.52,machine.tracks[i].side*machine.tracks[i].offset),V(t.position.x,.52,t.position.z)));
  for(const part of cabin.list){
   part.node.position.copy(part.origin).addScaledVector(part.travel,v);
   const a=part.origin.clone().multiply(cabin.base.scale).add(cabin.base.position);
   const b=part.node.position.clone().multiply(cabin.base.scale).add(cabin.base.position);
   line(a,b);
  }
  guides.geometry.attributes.position.needsUpdate=true;guides.geometry.attributes.lineDistance.needsUpdate=true;guides.geometry.computeBoundingSphere();
  root.updateMatrixWorld(true);
 }
 function highlight(num){
  for(const part of sections)part.mesh.material.emissive.setHex(part.num===num?0x4e361b:0);
 }
 function playback(sample){
  root.rotation.set(sample.roll,0,sample.pitch,'YZX');
  animateTracks.forEach((apply,k)=>apply(sample.travel[k],sample.offsets[k]));root.updateMatrixWorld(true);
 }
 return {root,pose,highlight,playback,parts:{outside:external,cut:sections,exploded}};
}
