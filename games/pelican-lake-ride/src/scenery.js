import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {spruceTier} from './surfaces.js';

const v=(x,y,z)=>new T.Vector3(x,y,z),tau=2*Math.PI;
const box=new T.BoxGeometry(1,1,1),ball=new T.IcosahedronGeometry(1,1),stone=new T.IcosahedronGeometry(1,0);
const cylinder=(top,bottom,height,sides=10)=>new T.CylinderGeometry(top,bottom,height,sides);
const cone=(radius,height,sides=10)=>new T.ConeGeometry(radius,height,sides);
const up=v(0,1,0),white='#f6ebd5';
function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}

// Bake the coloured components of a landmark into one mesh, shared by all its instances.
function model(build){
  const pieces=[];
  function piece(shape,tone,pos=[0,0,0],scale=[1,1,1],rotation=[0,0,0]){
    const g=shape.index?shape.toNonIndexed():shape.clone(),c=new T.Color(tone);
    const q=rotation.isQuaternion?rotation:new T.Quaternion().setFromEuler(new T.Euler(...rotation));
    g.applyMatrix4(new T.Matrix4().compose(v(...pos),q,v(...scale)));
    const colors=[],count=g.attributes.position.count,original=g.attributes.color;
    for(let i=0;i<count;i++)colors.push(c.r*(original?.getX(i)??1),c.g*(original?.getY(i)??1),c.b*(original?.getZ(i)??1));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.deleteAttribute('uv');
    if(!g.attributes.normal)g.computeVertexNormals();pieces.push(g);
  }
  function beam(a,b,r,tone){
    const from=v(...a),to=v(...b),delta=to.clone().sub(from);
    piece(cylinder(r,r,delta.length(),7),tone,from.lerp(to,.5).toArray(),[1,1,1],new T.Quaternion().setFromUnitVectors(up,delta.normalize()));
  }
  build(piece,beam);
  const out=mergeGeometries(pieces);pieces.forEach(g=>g.dispose());return out;
}
function harborHouse(tone){
  return model((put,beam)=>{
    put(box,tone,[0,1.68,0],[4.9,3.36,5.4]);
    const gable=new T.Shape();gable.moveTo(-2.46,0);gable.lineTo(2.46,0);gable.lineTo(0,1.02);gable.closePath();
    put(new T.ExtrudeGeometry(gable,{depth:5.4,bevelEnabled:false}),tone,[0,3.32,-2.7]);
    for(let s of [-1,1]){
      put(box,'#98523c',[s*1.36,3.78,0],[3.09,.19,5.95],[0,0,-s*.37]);
      for(let j=-1;j<=1;j++)put(box,white,[s*2.48,1.8,j*1.64],[.10,1.22,1.03]);
      for(let j=-1;j<=1;j++)put(box,'#476c70',[s*2.54,1.84,j*1.64],[.045,.93,.78]);
    }
    put(box,'#624f3e',[0,1.04,-2.73],[1.1,2.08,.08]);
    put(box,'#e9c585',[0,2.46,-3.13],[3.0,.13,1.05],[-.14,0,0]);
    for(const x of [-1.28,1.28])beam([x,0,-3.55],[x,2.32,-3.55],.065,'#956b4b');
    put(box,'#b97e5a',[-1.5,4.31,1.52],[.56,1.35,.6]);
  });
}
function lighthouse(){
  return model((put,beam)=>{
    put(cylinder(2.4,2.7,.65,18),'#9a9183',[0,.32,0]);
    const bands=['#efe2bf','#b6533e','#f6e8c8','#b6533e','#efe2bf'];
    bands.forEach((c,i)=>put(cylinder(2.02-(i+1)*.19,2.02-i*.19,1.70,22),c,[0,1.50+i*1.70,0]));
    put(box,'#496061',[0,1.31,-1.95],[.79,1.90,.18]);
    for(let i=0;i<3;i++)put(box,'#3f5b5f',[0,3.25+i*2.13,-1.70+i*.22],[.40,.67,.15]);
    put(cylinder(1.74,1.48,.31,20),'#5f6961',[0,9.14,0]);put(cylinder(.99,.99,1.34,12),'#efce83',[0,10.0,0]);
    for(let i=0;i<12;i++){const a=i*tau/12,b=(i+1)*tau/12;
      beam([1.52*Math.cos(a),9.27,1.52*Math.sin(a)],[1.52*Math.cos(a),9.99,1.52*Math.sin(a)],.045,'#4c615d');
      beam([1.52*Math.cos(a),9.99,1.52*Math.sin(a)],[1.52*Math.cos(b),9.99,1.52*Math.sin(b)],.034,'#4c615d');
      if(i%2===0)beam([Math.cos(a),9.35,Math.sin(a)],[Math.cos(a),10.72,Math.sin(a)],.065,'#4b5755');
    }
    put(cone(1.51,1.18,16),'#915341',[0,11.26,0]);beam([0,11.8,0],[0,12.68,0],.045,'#444f4c');
  });
}
function jetty(){
  return model((put,beam)=>{
    for(let i=0;i<19;i++)put(box,i%3?'#ab845d':'#bd9972',[0,.97,i*.36-3.24],[2.35,.16,.335]);
    for(const x of [-.94,.94])for(const z of [-3.06,0,3.06]){
      put(cylinder(.12,.18,4.5,8),'#846d53',[x,-.42,z]);put(cylinder(.15,.15,.15,8),'#ded2ac',[x,1.80,z]);
    }
    beam([-.94,1.55,-3.06],[-.94,1.55,3.06],.045,'#c9b98e');
    put(box,'#98744c',[.43,1.39,2.13],[.82,.71,.73]);put(box,'#d0a879',[.43,1.49,2.13],[.85,.07,.76]);
  });
}
function windmill(){
  return model(put=>{
    put(cylinder(1.75,2.76,7.4,12),'#cfaf80',[0,3.69,0]);put(cylinder(1.82,2.07,.30,12),'#926c4d',[0,5.93,0]);
    put(cone(2.4,2.3,12),'#8b4d3d',[0,8.4,0]);
    put(box,'#6f533c',[0,1.12,-2.51],[1.05,2.24,.27]);put(box,'#526d67',[0,4.55,-2.03],[.60,.85,.19]);
  });
}
function millSails(){
  return model((put,beam)=>{
    for(let i=0;i<4;i++){
      const a=i*tau/4,pt=(x,y)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),0];
      beam(pt(0,.13),pt(0,4.86),.076,'#79583b');
      put(box,'#eee0ba',pt(.34,3.18),[.66,3.1,.075],[0,0,a]);
      for(let j=0;j<6;j++)beam(pt(-.05,1.7+j*.57),pt(.72,1.7+j*.57),.032,'#9b7b52');
    }
    put(ball,'#a87341',[0,0,0],[.33,.33,.27]);
  });
}
function redwood(seed){
  const rng=random(seed);
  return model((put,beam)=>{
    put(cylinder(.37,.93,12,12),'#92563d',[0,6,0]);put(cylinder(.12,.43,7,10),'#86563f',[0,15.15,0]);
    for(let i=0;i<9;i++){const a=i*tau/9,x=Math.cos(a),z=Math.sin(a);beam([x*1.29,.035,z*1.29],[x*.48,3.1,z*.48],.20,'#83513c');}
    for(let i=0;i<20;i++){
      const h=6.7+i*.51,a=i*2.4+rng()*.46,rad=(1-i/23)*(2.5+rng()*.75),x=Math.cos(a)*rad,z=Math.sin(a)*rad;
      beam([0,h-.86,0],[x*.93,h,z*.93],.10,'#7c563d');
      put(spruceTier(seed+i,true),['#345849','#42654d','#4e7156'][i%3],[x*.57,h+.43,z*.57],[rad*1.07+.51,2.1+rng()*1.3,rad*1.03+.53],[.08,a,0]);
    }
    put(cone(1.55,4.4,9),'#55755a',[0,17.3,0]);
  });
}
function lookout(){
  return model((put,beam)=>{
    for(const x of [-1.75,1.75])for(const z of [-1.43,1.43])beam([x,-3,z],[x,4.35,z],.13,'#81684b');
    put(box,'#b09066',[0,2.08,0],[4.36,.23,3.8]);
    for(const x of [-1.92,1.92])put(box,'#ad8962',[x,2.77,0],[.11,1.20,3.36]);
    put(box,'#ab8359',[0,2.81,1.59],[3.9,1.3,.13]);
    for(const s of [-1,1])put(box,'#657557',[s*1.22,4.67,0],[2.72,.21,4.42],[0,0,-s*.27]);
    for(const x of [-.60,.60])beam([x,0,-3.65],[x,2.12,-1.66],.075,'#98724e');
    for(let i=0;i<7;i++)put(box,'#bb9970',[0,.24+i*.27,-3.46+i*.25],[1.32,.08,.28]);
  });
}
function ridge(seed,snow){
  const rng=random(seed),rings=[0,.27,.48,.67,.84,1],sides=11,verts=[],tints=[];
  const profile=Array.from({length:sides},()=>.78+rng()*.40),ph=rng()*4;
  const nodes=rings.map((t,j)=>profile.map((p,i)=>{
    const ang=tau*i/sides+ph+.07*j,rad=(1-t)**.72*p*(1+.07*Math.cos(i*2-j));
    return [Math.cos(ang)*rad+.21*t,t+(j&&j<5?(rng()-.5)*.065:0),Math.sin(ang)*rad+.12*t];
  }));
  function tri(a,b,c,j,i){
    const rock=snow?['#7d8588','#919094','#a3a3a3','#dddeda','#faf6ec']:['#965a48','#b07156','#c38663','#a0614f','#d29871'];
    const pigment=new T.Color(rock[j]).multiplyScalar(.88+.16*rng()+.05*Math.cos(i));
    for(const p of [a,b,c]){verts.push(...p);tints.push(pigment.r,pigment.g,pigment.b);}
  }
  for(let j=0;j<5;j++)for(let i=0;i<sides;i++){const k=(i+1)%sides;tri(nodes[j][i],nodes[j+1][i],nodes[j][k],j,i);if(j<4)tri(nodes[j][k],nodes[j+1][i],nodes[j+1][k],j,i);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(tints,3));g.computeVertexNormals();return g;
}
function rockArch(){
  const sections=22,sides=9,pts=[],tints=[],idx=[];
  for(let j=0;j<=sections;j++){
    const t=j/sections,a=Math.PI*t,h=Math.sin(a),span=11.5,thick=2.12+.43*Math.cos(t*17)+1.0*(1-h);
    for(let i=0;i<sides;i++){
      const b=tau*i/sides,k=thick*(1+.12*Math.sin(i*12+j*1.9));
      const x=(span+k*Math.cos(b))*Math.cos(a),y=-4+(17+k*Math.cos(b))*h,z=(3.25+.6*Math.sin(a*3))*Math.sin(b)+.52*Math.sin(a*2);
      pts.push(x,y,z);const c=new T.Color(['#a3604d','#b97858','#c88965','#b27554'][Math.abs(Math.floor((y+5)*.79))%4]);tints.push(c.r,c.g,c.b);
      if(j<sections){const n=j*sides+i,m=j*sides+(i+1)%sides;idx.push(n,n+sides,m,m,n+sides,m+sides);}
    }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(tints,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
function cliff(seed){
  const rng=random(seed);return model(put=>{
    for(let j=0;j<7;j++){const w=8.8-j*.43;
      put(cylinder(w,w*(1.01+rng()*.06),2.05,8),['#737d7d','#8b8f86','#a09d90','#818b87'][j%4],
        [j*.15,1.2+j*1.64,.36*Math.sin(j)],[.62,1,1],[0,.22,0]);
    }
    put(ball,'#849478',[.79,11.75,.12],[3.8,.84,5.9]);
  });
}
function waterfall(){
  const points=[],colors=[],idx=[],rows=20,cols=10;
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const t=j/rows,s=i/cols;
    points.push(-3.66-.94*t-1.33*Math.sin(t*Math.PI/2),11.24*(1-t), (s-.5)*(2.65+t*.87)+.13*Math.sin(s*15+t*2));
    const c=new T.Color(['#9ac5c5','#c7e1d6','#ecf0de','#a8d0ce','#c4dcce'][i%5]);colors.push(c.r,c.g,c.b);
    if(i<cols&&j<rows){const n=j*(cols+1)+i;idx.push(n,n+1,n+cols+1,n+1,n+cols+2,n+cols+1);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);g.computeVertexNormals();return g;
}

export function buildScenery(scene,{point,course,instance,tree,foundation}){
  const rng=random(781),rotors=[],cascades=[],views=[],district=id=>course.districts.find(z=>z.id===id);
  const paint=new T.MeshStandardMaterial({color:'#ffffff',vertexColors:true,side:T.DoubleSide,roughness:.85});
  function pose(m,u){
    const p=point(m,u),q=point(m+.6,u);return {p,yaw:Math.atan2(q.x-p.x,q.z-p.z)};
  }
  function place(id,shape,m,u,scale=[1,1,1],angle=0,yOffset=0,fixedY){
    const {p,yaw}=pose(m,u);p.y=(fixedY??p.y)+yOffset;
    instance(id,shape,'#ffffff',p,v(...scale),yaw+angle,true);
  }
  function viewpoint(m,u,height,distance){
    const {p,yaw}=pose(m,u);p.y+=height;
    views.push({m,id:course.districtAt(m).id,focus:p,heading:yaw,distance});
  }
  const houses=['#bd795b','#708e81','#c79c65'].map(harborHouse),tower=lighthouse(),dock=jetty();
  const harbor=district('harbor').at;
  for(const offset of [39,445,796]){
    const m=harbor+offset;
    place('harbor lighthouse',tower,m,-8.3,offset===445?[.65,.69,.65]:[.91,.94,.91]);
    place('harbor jetty',dock,m+12,course.bankWidth(m+12)-4,[1,1,1.55],Math.PI/2,0,-1.13);
  }
  for(let m=harbor+22,i=0;m<910;m+=44+(i%4)*9,i++){
    place('boathouse '+i%3,houses[i%3],m,10.6+(i%3)*3.3,[1,1,1],.16*Math.sin(i));
    if(i%2===0)place('harbor jetty',dock,m+10,course.bankWidth(m+10)-3,[1,1,1.18],Math.PI/2,0,-1.13);
  }

  const mill=windmill(),sails=millSails(),fields=district('fields').at;
  for(const [offset,u,size] of [[44,-10,1],[227,20,1.19],[436,17,.86],[650,-10,1],[880,27,1.18],[1080,15,.92]]){
    const m=fields+offset,angle=.34,{p,yaw}=pose(m,u),root=new T.Group();
    viewpoint(m,u,4.3,16);place('stone windmill',mill,m,u,[size,size,size],angle);
    root.position.copy(p);root.rotation.y=yaw+angle;root.scale.setScalar(size);scene.add(root);
    const rotor=new T.Mesh(sails,paint);rotor.position.set(0,6.54,-2.38);root.add(rotor);rotors.push({root,rotor,m});
  }
  const flowerHead=model(put=>{
    for(const [x,y,z] of [[0,.37,0],[-.14,.27,.04],[.13,.31,.05],[.03,.23,-.14]]){
      put(cylinder(.011,.016,y,5),'#62764d',[x,y/2,z]);put(ball,white,[x,y,z],[.10,.15,.10]);
    }
  });
  const rowPaint=['#a483b5','#d5a2b2','#ddb65e','#b989aa','#c4a6c6'];
  for(let patch=0;patch<12;patch++){
    const start=fields+12+patch*96;
    for(let row=0;row<11;row++){
      const pigment=rowPaint[(Math.floor(row/2)+patch)%rowPaint.length];
      for(let j=0;j<25;j++){
        const m=start+j*2.73,u=7.4+row*1.63+.40*Math.sin(j*.24+row*.22),{p,yaw}=pose(m,u);
        instance('flower ridge '+pigment,ball,pigment,p.clone().add(v(0,.12,0)),v(.58,.24,1.7),yaw);
        if(row<5){const size=.8+rng()*.55;instance('flower spikes '+pigment,flowerHead,pigment,p.clone().add(v(0,.19,0)),v(size,size,size),yaw+j);}
      }
    }
  }

  const redwoods=[redwood(17),redwood(39),redwood(71)],forest=district('forest').at;
  const fern=model(put=>{
    for(let i=0;i<8;i++){const a=i*tau/8;for(let j=1;j<=4;j++){const t=j/4;
      put(ball,'#73945f',[Math.sin(a)*t*.53,Math.sin(t*2.1)*.45,Math.cos(a)*t*.53],[.08,.045,.17],[.23,a,0]);
    }}
  });
  for(let m=forest+8,i=0;m<district('falls').at-10;m+=6+rng()*4.8,i++){
    if(i%12===0)viewpoint(m,2.8,4.8,18);
    for(const s of [-1,1]){
      const u=s*(8+rng()*3.2),size=.78+rng()*.57;
      place('redwood '+i%3,redwoods[i%3],m+rng()*3,u,[size,size,size],rng()*tau,-.15);
      if(s>0)place('redwood '+(i+1)%3,redwoods[(i+1)%3],m+4,17+rng()*21,[1.3,1.30,1.3],rng()*tau);
      place('forest fern',fern,m+1,s*(5+rng()*2),[1.3,1.20,1.3],rng()*tau);
    }
  }

  const bluff=[cliff(47),cliff(78)],curtain=waterfall(),falls=district('falls').at;
  const poolShape=model(put=>{put(ball,'#689e9b',[0,-.12,0],[3.65,.41,5.77]);for(let i=0;i<14;i++){
    const a=i*tau/14;put(stone,'#969d90',[3.5*Math.cos(a),.08,5.47*Math.sin(a)],[.42+i%3*.18,.29,.60],[0,a,0]);
  }});
  const streak=new T.CapsuleGeometry(.05,.87,2,5),foam=new T.MeshStandardMaterial({color:'#deeee6',emissive:'#bdd5cb',emissiveIntensity:.13});
  for(let site=0;site<9;site++){
    const m=falls+56+site*144,sz=1.12+.19*Math.sin(site+.6),side=site%3===1?1:-1,u=side*(17.4+site%3),turn=side<0?Math.PI:0;
    viewpoint(m,u-side*4,5.2,18);
    for(let i=-3;i<=3;i++)place('canyon bluff '+(i&1),bluff[i&1],m+i*9,u+side*2.4*Math.abs(i),[1,sz*(1-.08*Math.abs(i)),1],turn,-.46);
    const {p,yaw}=pose(m,u),root=new T.Group();root.position.copy(p);root.rotation.y=yaw+turn;root.scale.setScalar(sz);scene.add(root);
    root.add(new T.Mesh(curtain,paint));const pool=new T.Mesh(poolShape,paint);pool.position.set(-6.20,0,0);root.add(pool);
    const drops=new T.InstancedMesh(streak,foam,18);drops.frustumCulled=false;root.add(drops);
    cascades.push({m,root,drops});
  }

  const summit=district('summit').at,snowPines=[spruceTier(58,true),spruceTier(97,true)],peaks=[ridge(245,true),ridge(186,true),ridge(95,true)];
  for(let i=0;i<35;i++){
    const m=summit+26+i*40,rad=23+rng()*48,h=30+rng()*84;
    const u=rad*1.6+38,p=point(m,u),foot=foundation(p.x,p.z,rad);
    if(foot===null)continue;
    if(i%3===0)viewpoint(m,rad*.6+19,8,44);
    place('snow peak '+i%3,peaks[i%3],m,u,[rad,h+p.y-foot,rad*.86],rng()*tau,0,foot);
  }
  for(let m=summit+12,i=0;m<district('marsh').at-55;m+=12+rng()*12,i++){
    for(const s of [-1,1]){
      const u=s*(7+rng()*6),p=point(m,u),h=3.4+rng()*4.8;
      tree(p,h,1,i*.19);
      for(let j=0;j<3;j++)instance('snowy pine crown '+j,snowPines[j%2],'#e4e8dd',p.clone().add(v(0,h*(.396+j*.222),0)),
        v(h*(.27-j*.061),h*(.53-j*.075),h*(.27-j*.061)),i*.19+j*.44);
    }
  }
  const pole=model(put=>{for(let i=0;i<5;i++)put(cylinder(.036,.045,.37,6),i%2?white:'#c85745',[0,.20+.37*i,0]);});
  for(let m=summit+9;m<district('marsh').at-20;m+=24)for(const s of [-1,1])place('snow stakes',pole,m,s*4.97);

  const hide=lookout(),wet=district('marsh').at,reed=model(put=>{
    for(let i=0;i<8;i++){const a=i*2.4,x=.44*Math.cos(a),z=.4*Math.sin(a),h=1.43+(i%4)*.18;
      put(cylinder(.010,.018,h,5),'#899260',[x,h/2-.2,z]);
      put(ball,'#876a49',[x,h-.27,z],[.036,.145,.036]);
      put(ball,'#899b59',[x*.86,.49,z*.86],[.047,.57,.072],[.20*Math.sin(a),a,.34*Math.cos(a)]);
    }
  });
  const lily=model(put=>{for(let i=0;i<9;i++){const a=i*2.4,r=.2+.17*i;
    put(new T.CylinderGeometry(.25,.25,.013,10,1,false,.2,5.75),'#719466',[r*Math.cos(a),0,r*Math.sin(a)],[1,1,.81],[0,a,0]);
    if(i%3===0)put(ball,'#e3b0ad',[r*Math.cos(a),.10,r*Math.sin(a)],[.095,.107,.095]);
  }});
  for(let i=0;i<9;i++){const m=wet+46+i*143,u=course.bankWidth(m);
    place('bird hide',hide,m,u-.3,[1.17,1.10,1.17],.36,0,-.89);
    place('marsh boardwalk',dock,m-5,u+.7,[.88,1,1.42],Math.PI/2,0,-.94);
  }
  for(let i=0;i<470;i++){
    const m=wet+rng()*(district('mesa').at-wet-8),depth=i%3===0?29+rng()*10:2.1+rng()*3.1;
    place('marsh reeds',reed,m,course.bankWidth(m)-depth,[1.15,1+rng()*.45,1.16],rng()*tau,0,-1.22);
    if(i%3===0)place('water lilies',lily,m+2,course.bankWidth(m)-4-rng()*4,[1,1,1],rng()*tau,0,-1.021);
  }
  const arch=rockArch(),buttes=[ridge(72,false),ridge(87,false),ridge(198,false)],mesa=district('mesa').at;
  for(const off of [55,463,931]){place('sandstone arch',arch,mesa+off,0,[1,1+.08*Math.sin(off),1]);viewpoint(mesa+off,0,5.3,20);}
  for(let i=0;i<83;i++){
    const m=mesa+12+i*15,side=i%4===0?-1:1,rad=3.2+rng()*9;
    const u=side*(side<0?19+rad:14+rad+rng()*41);
    const p=point(m,u),foot=foundation(p.x,p.z,rad);
    if(foot!==null)place('sandstone tower '+i%3,buttes[i%3],m,u,[rad,rad*(1.7+rng()*2)+p.y-foot,rad*.89],rng()*tau,0,foot);
  }

  const finish=model((put,beam)=>{
    const timber='#78563f';
    for(const x of [-3.1,3.1]){beam([x,-1,0],[x,4.8,0],.17,timber);beam([x,3.45,0],[x*.66,4.45,0],.098,timber);}
    put(box,timber,[0,4.52,0],[6.87,.36,.34]);
    for(let i=0;i<14;i++)for(let j=0;j<2;j++)put(box,(i+j)%2?'#45564b':'#f7edd3',[-2.73+i*.42,4.09+j*.18,-.051],[.42,.18,.08]);
  });place('finish gate',finish,course.length-.8,0);
  const transform=new T.Object3D(),near=(m,at,r)=>Math.abs(m-at)<r;
  function view(m){
    const id=course.districtAt(m).id;
    let target=null,d=Infinity;
    for(const place of views){const range=Math.abs(place.m-m-12);if(place.id===id&&range<d){target=place;d=range;}}
    if(target)return target;
    const {p,yaw}=pose(m+8,0);p.y+=1.2;return {focus:p,heading:yaw,distance:13};
  }
  function tick(t,m){
    for(const {root,rotor,m:at} of rotors){root.visible=near(m,at,620);if(root.visible)rotor.rotation.z=t*.58+at*.012;}
    for(const {root,drops,m:at} of cascades){
      root.visible=near(m,at,510);if(!root.visible)continue;
      for(let i=0;i<drops.count;i++){const f=(t*(.55+(i%3)*.055)+i*.618)%1;
        transform.position.set(-3.70-.94*f-1.33*Math.sin(f*Math.PI/2),11.24*(1-f),Math.sin(i*17.2)*1.39);
        transform.scale.set(1,.55+.50*Math.sin(f*Math.PI),1);transform.updateMatrix();drops.setMatrixAt(i,transform.matrix);
      }
      drops.instanceMatrix.needsUpdate=true;
    }
  }
  return {tick,view};
}
