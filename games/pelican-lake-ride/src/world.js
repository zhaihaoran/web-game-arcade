import * as T from 'three';
import {BAY_SPACING,FIRST_BAY} from './lake-life.js';
import {buildScenery} from './scenery.js';
import {sailboat} from './sailboat.js';
import {groundMaterials,lakeSurface,spruceTier,meadowTuft,alpineFlower,autumnTree} from './surfaces.js';

const v=(x,y,z)=>new T.Vector3(x,y,z),tau=Math.PI*2,mod=(n,m)=>((n%m)+m)%m;
function rand(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
export function buildWorld(scene,course){
 const {track,unit,length:L,elevation:alt,bankWidth,districtAt,districts,waterWidth}=course;
 const ground=groundMaterials();
 const r=rand(398),terrain=new T.Group();scene.add(terrain);
 const material=(c,flat=true)=>new T.MeshStandardMaterial({color:c,flatShading:flat,roughness:1,side:T.DoubleSide});

 const geo=(vertices,indices,colors)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));if(indices)g.setIndex(indices);g.computeVertexNormals();return g;};
 const put=(g,c,group=terrain)=>{const m=new T.Mesh(g,typeof c==='string'?material(c):c);m.receiveShadow=true;group.add(m);return m;};
 const smooth=T.MathUtils.smoothstep;
 // Two bounded bodies of water occupy the harbor and the wetland. Between
 // them the valley floor rises on both sides of the trail.
 function surfaceHeight(m,u,h=alt(m),width=bankWidth(m)){
   const d=Math.abs(u),rise=smooth(d,3.0,88)*(3+4*Math.sin(m*.009))+smooth(d,80,360)*12;
   const land=h-.035+rise;if(u>=-2.75)return d<2.75?h:land;
   const span=waterWidth(m);if(span<.01)return land;
   let shore;
   if(u>=width){const t=(-u-2.75)/(-width-2.75);shore=h-.035+(-.53-h+.035)*Math.pow(t,1.48);}
   else{
     const offshore=width-u,margin=Math.min(offshore,span-offshore);
     shore=margin<0?-.53+(-margin)*.10:-.53-Math.min(margin*.35,4.1);
   }
   return T.MathUtils.lerp(land,shore,smooth(span,0,12)*(1-smooth(width-u-span,2,64)));
 }
 function point(m,u=0){
   const a=track(m),b=track(m+.6),dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz);
   return v((a[0]-90)*unit+dz/n*u,surfaceHeight(m,u),(a[1]-43)*unit-dx/n*u);
 }
 const N=3072,rows=Array.from({length:N+1},(_,i)=>{const m=i*L/N;return{m,width:bankWidth(m),h:alt(m)};});
 const baseMeadow=new T.Color('#9fa165'),pigments=districts.map(z=>new T.Color(z.ground));
 const meadow=ground.meadow;meadow.vertexColors=true;
 function palette(m){
   const k=districts.indexOf(districtAt(m)),next=districts[k+1],color=pigments[k].clone();
   return next?color.lerp(pigments[k+1],smooth(m,next.at-110,next.at)):color;
 }
 const alluvium=new T.MeshStandardMaterial({color:'#ffffff',roughness:1,vertexColors:true,side:T.DoubleSide});
 function strip(left,right,color,regional=false){
   const pts=[],ids=[],uv=[],colors=[];
   for(let i=0;i<=N;i++){
     const row=rows[i];
     const tint=palette(row.m);
     for(const fn of [left,right]){
       const [u,y]=fn(row),p=point(row.m,u);pts.push(p.x,y??p.y,p.z);uv.push(u/4,i*L/N/4);
       if(regional){
         if(color===meadow)colors.push(tint.r/baseMeadow.r,tint.g/baseMeadow.g,tint.b/baseMeadow.b);
         else colors.push(tint.r*.90,tint.g*.91,tint.b*.92);
       }
     }
     if(i<N){const a=i*2,b=a+2;ids.push(a,b,a+1,a+1,b,b+1);}
   }
   const g=geo(pts,ids,regional?colors:null);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return put(g,color);
 }
 const fixed=u=>()=>[u];
 const verge=(side,extra)=>row=>[side*(2.10+extra*(.86+.18*Math.sin(row.m*.088+side))+.12*Math.sin(row.m*.077)+.065*Math.cos(row.m*.21+side)),row.h-.014*extra];
 strip(verge(-1,0),verge(1,0),ground.road);
 strip(verge(-1,.42),verge(-1,0),ground.shore);strip(verge(1,0),verge(1,.42),ground.shore);
 const left=[fixed(-48),fixed(-36),fixed(-24),fixed(-17),fixed(-12),fixed(-8),fixed(-4.3),verge(-1,.42)];
 const right=[verge(1,.42),fixed(4.3),fixed(8),fixed(17),fixed(31),fixed(48)];
 for(const side of [left,right])for(let i=1;i<side.length;i++)strip(side[i-1],side[i],meadow,true);

 // Fit a continuous terrain mesh underneath the road ribbon. Each vertex
 // uses the nearest survey sample, so parallel S bends share one hillside.
 const survey=[],spacing=10,bins=new Map(),cell=140;
 for(let m=-150;m<L+160;m+=spacing){
   const p=point(m),q=point(m+1),angle=Math.atan2(q.x-p.x,q.z-p.z),record={m,x:p.x,z:p.z,nx:Math.cos(angle),nz:-Math.sin(angle)};
   survey.push(record);
   const key=Math.floor(p.x/cell)+','+Math.floor(p.z/cell);if(!bins.has(key))bins.set(key,[]);bins.get(key).push(record);
 }
 function nearest(x,z){
   const ix=Math.floor(x/cell),iz=Math.floor(z/cell);let best=Infinity,record=null;
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(const sample of bins.get((ix+a)+','+(iz+b))||[]){
     const d=(x-sample.x)**2+(z-sample.z)**2;if(d<best){best=d;record=sample;}
   }
   return [record,Math.sqrt(best)];
 }
 function valleyFloor(x,z,near,dist){
   const hills=10+10*Math.sin(x*.009+.4)*Math.cos(z*.007)+9*Math.sin((x+z)*.004);
   if(!near)return hills;
   const u=(x-near.x)*near.nx+(z-near.z)*near.nz;
   const h=surfaceHeight(near.m,u)-.24-1.7*(1-smooth(dist,37,54));
   return T.MathUtils.lerp(h,hills,smooth(dist,115,330));
 }
 function foundation(x,z,radius){
   const [near,dist]=nearest(x,z);if(dist<radius*1.35+11)return null;
   let h=valleyFloor(x,z,near,dist);
   for(let i=0;i<16;i++){
     const a=i*tau/16,sx=x+radius*1.26*Math.cos(a),sz=z+radius*1.26*Math.sin(a);
     h=Math.min(h,valleyFloor(sx,sz,...nearest(sx,sz)));
   }
   return h-3;
 }
 const terrainStep=12,x0=-2120,z0=-1240,nx=352,nz=214;
 for(let zStart=0;zStart<nz;zStart+=32)for(let xStart=0;xStart<nx;xStart+=32){
   const cols=Math.min(32,nx-xStart),nr=Math.min(32,nz-zStart),pts=[],ids=[],colors=[];
   for(let j=0;j<=nr;j++)for(let i=0;i<=cols;i++){
     const x=x0+(xStart+i)*terrainStep,z=z0+(zStart+j)*terrainStep,[near,dist]=nearest(x,z);
     const h=valleyFloor(x,z,near,dist),tint=new T.Color('#9ca382');
     if(near)tint.copy(palette(near.m)).lerp(new T.Color('#9ca382'),smooth(dist,115,330));
     const grain=.97+.032*Math.sin(x*.05+z*.029);tint.multiplyScalar(grain);
     pts.push(x,h,z);colors.push(tint.r,tint.g,tint.b);
     if(i<cols&&j<nr){const n=j*(cols+1)+i;ids.push(n,n+cols+1,n+1,n+1,n+cols+1,n+cols+2);}
   }
   put(geo(pts,ids,colors),alluvium);
 }
 const lakePts=[],lakeIdx=[],bedPts=[],bedTints=[],depths=[],bedUV=[];
 for(const [start,end] of course.waterBodies){
   const segments=Math.ceil((end-start)/4),across=14;
   for(let i=0;i<=segments;i++){
     const m=start+(end-start)*i/segments,span=waterWidth(m),off=bankWidth(m);
     for(let j=0;j<=across;j++){
       const t=j/across,u=off-span*t,p=point(m,u),depth=Math.min(t,1-t)*span,n=depths.length;
       lakePts.push(p.x,-p.z,0);depths.push(depth);bedPts.push(p.x,-1.17-Math.min(3.6,depth*.17),p.z);bedUV.push(p.x/3,p.z/3);
       const tint=new T.Color('#98946e').lerp(new T.Color('#526c63'),smooth(depth,1,22));bedTints.push(tint.r,tint.g,tint.b);
       if(i<segments&&j<across)lakeIdx.push(n,n+1,n+across+1,n+1,n+across+2,n+across+1);
     }
   }
 }
 const bed=geo(bedPts,lakeIdx,bedTints);bed.setAttribute('uv',new T.Float32BufferAttribute(bedUV,2));
 put(bed,new T.MeshStandardMaterial({map:ground.shore.map,vertexColors:true,roughness:1,side:T.DoubleSide}));
 const lakeGeometry=geo(lakePts,lakeIdx);lakeGeometry.setAttribute('shoreDistance',new T.Float32BufferAttribute(depths,1));
 const water=lakeSurface(lakeGeometry);terrain.add(water);
 // A mountain chain surrounds the basin. Each triangle has its own
 // slope-dependent rock or snow colour, for an illustrated faceted skyline.
 const cols=384,tiers=13,ring=[],peaks=[];for(let i=0;i<29;i++){peaks.push({angle:i*tau/29+(r()-.5)*.09,h:145+r()**.72*475,wide:.055+r()*.09});}
 for(let j=0;j<=tiers;j++){const row=[];for(let i=0;i<cols;i++){const t=i*tau/cols,offset=(j%2)*.006,peak=Math.max(...peaks.map(p=>p.h*Math.max(0,1-Math.abs(mod(t-p.angle+Math.PI,tau)-Math.PI)/p.wide)));
 const dist=1960+j*61+(j===0?0:40*Math.sin(t*13+j*.59)+r()*21),grade=(j/tiers)**1.49;
 const elev=j===0?3:14+j*3.7+peak*grade+37*Math.sin(t*11+j*.58)*grade+r()*21*grade;
 row.push(v(Math.cos(t+offset)*dist,elev*1.44,Math.sin(t+offset)*dist));}ring.push(row);}
 const vertices=[],colors=[];
 function mountainTri(a,b,c){
   const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();if(n.y<0)n.negate();
   const face=1+.05*Math.sin((a.x+a.z)*.034);
   for(const p of [a,b,c]){
     const base=new T.Color('#82937d').lerp(new T.Color('#ad9586'),T.MathUtils.smoothstep(p.y,50,142));
     const strata=Math.sin(p.y*.093+p.x*.011+p.z*.006)+.46*Math.sin(p.y*.25+p.z*.018);
     base.multiplyScalar(face*(1+.065*strata));
     const snowline=300+31*Math.sin(p.x*.013)+24*Math.sin(p.z*.017)+(1-n.y)*63;
     base.lerp(new T.Color('#f2e5d6'),T.MathUtils.smoothstep(p.y,snowline-13,snowline+12));
     vertices.push(...p.toArray());colors.push(base.r,base.g,base.b);
   }
 }
 for(let j=0;j<tiers;j++)for(let i=0;i<cols;i++){const n=(i+1)%cols;mountainTri(ring[j][i],ring[j+1][i],ring[j][n]);mountainTri(ring[j][n],ring[j+1][i],ring[j+1][n]);}
 const mountainMat=material('#ffffff');mountainMat.vertexColors=true;put(geo(vertices,null,colors),mountainMat);
 // Billboard-free patches of low-poly flora share geometry across the course.
 const builders=new Map(),q=new T.Quaternion(),matrix=new T.Matrix4();
 function instance(id,g,c,p,scale,turn=0,shadow=false){if(!builders.has(id))builders.set(id,{g,c,items:[],shadow});q.setFromAxisAngle(v(0,1,0),turn);matrix.compose(p,q,scale);builders.get(id).items.push(matrix.clone());}
 const boughs=[spruceTier(57),spruceTier(83),spruceTier(91)],farBoughs=[spruceTier(57,true),spruceTier(83,true),spruceTier(91,true)];
 const aspens=[autumnTree(16,false),autumnTree(72,true)];
 const cyl=new T.CylinderGeometry(.8,1,1,7),rock=new T.IcosahedronGeometry(1,0),cube=new T.BoxGeometry(1,1,1);
 function tree(p,size,type,turn,far=false){
 if(type===2){instance(far?'far aspen':'aspen',aspens[far?1:0],'#ffffff',p,v(size,size,size),turn,true);return;}
 instance('trunk',cyl,'#826746',p.clone().add(v(0,size*.27,0)),v(size*.042,size*.54,size*.042),turn,true);
 for(let j=0;j<3;j++){const rad=size*(.29-j*.064);instance('fir'+type+j+(far?' far':''),(far?farBoughs:boughs)[j],(type?['#416b57','#517961','#678a6a']:['#55745a','#698767','#809976'])[j],p.clone().add(v(0,size*(.36+j*.226),0)),v(rad,size*(.58-j*.078),rad),turn+j*.44,true);}}
 for(let i=0;i<2850;i++){
   const m=r()*L,u=11+r()**.65*147,id=districtAt(m).id;
   if((id==='fields'||id==='marsh'||id==='mesa')&&u<70)continue;
   const p=point(m,u);tree(p,2.4+r()**1.3*(id==='forest'?15:7),r()>.76&&id!=='summit'?2:r()>.5?1:0,r()*tau,u>38);
 }
 // Tree belts on the far bank follow the valley terrain between road bends.
 const groveRand=rand(195);
 for(let grove=0;grove<130;grove++){
   const m=groveRand()*L,offset=-(55+groveRand()*195+waterWidth(m)*.64),origin=point(m,offset);
   for(let j=0;j<10;j++){
     const x=origin.x+(groveRand()-.5)*46,z=origin.z+(groveRand()-.5)*52,[sample,dist]=nearest(x,z);
     if(!sample||dist<36)continue;
     const u=(x-sample.x)*sample.nx+(z-sample.z)*sample.nz,span=waterWidth(sample.m),bank=bankWidth(sample.m);
     if(span>1&&u<bank+1&&u>bank-span-2)continue;
     const y=valleyFloor(x,z,sample,dist);
     tree(v(x,y,z),2.8+groveRand()*6.6,grove%3,groveRand()*tau,true);
   }
 }
 for(let i=0;i<100;i++){const m=r()*L;if(mod(m,L)<49||['fields','summit','marsh','mesa'].includes(districtAt(m).id))continue;const u=-7-r()*1.8,p=point(m,u);tree(p,1.5+r()*3.6,r()>.85?2:1,r()*tau);}
 // Place two trees to frame the first view without obstructing the route.
 for(const [m,u,h] of [[17,8.7,6.9],[34,10,5.8],[41,-7.9,3.6],[72,-7,4.9]])tree(point(m,u),h,1,m*.31);
 // Short timber rails trace the curve and leave open views across the water.
 for(let m=0;m<L;m+=3.2){if(m%176>62||!['harbor','falls','summit','marsh'].includes(districtAt(m).id))continue;const p=point(m,-3.27),n=point(m+3.2,-3.27),heading=Math.atan2(n.x-p.x,n.z-p.z),mid=p.clone().lerp(n,.5);
 instance('rail post',cube,'#937653',p.clone().add(v(0,.30,0)),v(.12,.72,.12),heading,true);
 for(const h of [.26,.55])instance('rail',cube,'#b99868',mid.clone().add(v(0,h,0)),v(.066,.079,p.distanceTo(n)+.04),heading,true);}
 for(let m=0;m<L;m+=40){if(!['falls','summit'].includes(districtAt(m).id))continue;for(const s of [-1,1]){const p=point(m,2.97*s);instance('marker',cube,'#f4dfae',p.clone().add(v(0,.38,0)),v(.105,.76,.12));instance('marker band',cube,'#d0894c',p.clone().add(v(0,.57,0)),v(.108,.095,.124));}}
 const scenery=buildScenery(terrain,{point,course,instance,tree,foundation});
 const grassGeo=meadowTuft(27),flower=alpineFlower();
 for(let i=0;i<18000;i++){const m=r()*L,s=r()>.5?1:-1,u=s*(2.61+r()**1.9*(s<0?6:14)),p=point(m,u);if(districtAt(m).id==='summit')continue;p.y-=.025;const sc=.33+r()*1.1;
 instance('grass',grassGeo,'#85914e',p,v(sc,sc,sc),r()*tau);
 if(i%9===0){const size=.033+r()*.036;instance(i%2?'flowers':'daisies',flower,i%2?'#e9bc68':'#fff5cc',p.clone().add(v(0,sc*.17,0)),v(size,size,size),i*.41);}
 if(i%58===0){const a=.1+r()*.40;instance('boulder',rock,'#a59e83',p,v(a*1.5,a*.8,a),r()*tau,true);}}
 // Loose aggregate and grass soften the boundary of the compacted path.
 for(let i=0;i<5500;i++){
   const m=r()*L,s=r()<.5?-1:1,u=s*(1.95+r()*.85),p=point(m,u),size=.014+r()**2*.065;
   instance('edge gravel',rock,'#948d79',p.clone().add(v(0,.009,0)),v(size*1.2,size*.28,size),r()*tau);
 }
 // Discontinuous stands of rushes leave a clear channel for the swans.
 const reedStem=new T.CylinderGeometry(.007,.015,1,5);
 const reedHead=new T.CapsuleGeometry(.026,.13,3,6);
 const reedLeaf=geo([0,0,0,-.039,.36,.025,.05,.68,.10,0,0,0,.05,.68,.10,.025,.33,-.018]);
 const reedRand=rand(531);
 for(let bay=0;bay<L;bay+=80)for(let j=0;j<22;j++){
   const m=bay+9+reedRand()*7+(j%2)*22,p=point(m,bankWidth(m)-2.8-reedRand()*1.3);
   if(waterWidth(m)<24)continue;const h=.57+reedRand()*.67,angle=reedRand()*tau;p.y=-1.21;
   instance('rush stems',reedStem,'#71845a',p.clone().add(v(0,h/2,0)),v(1,h,1),angle);
   instance('rush leaves',reedLeaf,'#82955c',p,v(1,h,1),angle);
   if(j%2===0)instance('seed heads',reedHead,'#916d4e',p.clone().add(v(0,h-.09,0)),v(1,1,1),angle);
 }
 // Rounded stones sit in small patches on the littoral shelf.
 const stoneRand=rand(678);
 for(let bay=FIRST_BAY;bay<L;bay+=BAY_SPACING)for(let cluster=0;cluster<11;cluster++){
   const m=bay+(stoneRand()-.5)*32,depth=3+stoneRand()*13;
   for(let j=0;j<5;j++){
     if(waterWidth(m)<24)continue;const at=m+(stoneRand()-.5)*2.9,meters=depth+(stoneRand()-.5)*1.7;
     const stone=point(at,bankWidth(at)-2.45-meters),size=.11+.24*stoneRand();
     stone.y=-1.16-.17*meters+size*.16;
     instance(j%3?'lake pebbles':'pale lake stones',rock,j%3?'#717e70':'#9d9b80',
       stone,v(size*1.35,size*.54,size*.95),stoneRand()*tau);
   }
 }
 const afloat=[],boatModel=sailboat();
 for(const [m,u,k] of [[96,-75,1],[167,-79,.86],[560,-72,1.2],[6550,-44,.70]]){
   const p=point(m,u),boat=boatModel.clone();boat.position.set(p.x,-.94,p.z);
   boat.rotation.y=m*.03;boat.scale.setScalar(k);terrain.add(boat);afloat.push(boat);
 }
 function chalet(m,u){const p=point(m,u),g=new T.Group();g.position.copy(p);g.rotation.y=m*.2;terrain.add(g);
 const wall=put(new T.BoxGeometry(4.8,2.4,4),'#d5aa71',g);wall.position.y=1.2;put(geo([-2.85,2.3,-2.4,2.85,2.3,-2.4,0,4.05,-2.4, -2.85,2.3,2.4,0,4.05,2.4,2.85,2.3,2.4]),'#ac8256',g);
 for(const s of [-1,1]){const panel=put(new T.BoxGeometry(3.46,.16,4.85),'#a05238',g);panel.position.set(s*1.42,3.18,0);panel.rotation.z=-s*.56;}
 for(let j=1;j<=7;j++){const sill=put(new T.BoxGeometry(4.81,.035,4.035),'#bd8e5e',g);sill.position.y=j*.29;}
 const chimney=put(new T.BoxGeometry(.48,1.2,.53),'#967a68',g);chimney.position.set(1.18,3.84,.82);
 const chimneyTop=put(new T.BoxGeometry(.60,.13,.63),'#715d4f',g);chimneyTop.position.set(1.18,4.46,.82);
 const door=put(new T.BoxGeometry(.81,1.7,.08),'#736044',g);door.position.set(0,.85,-2.05);
 for(const x of [-1.6,1.52]){const frame=put(new T.BoxGeometry(.93,.98,.09),'#f0d7a5',g);frame.position.set(x,1.37,-2.05);
 const win=put(new T.BoxGeometry(.79,.82,.07),'#466b60',g);win.position.set(x,1.37,-2.095);const divider=put(new T.BoxGeometry(.045,.82,.036),'#e7cc98',g);divider.position.set(x,1.37,-2.13);} }
 chalet(75,19.2);chalet(820,14);chalet(1690,14);chalet(5540,17);
 // Partition instance batches so shadow, reflection and camera frusta can
 // discard distant groves instead of submitting the entire ring of vegetation.
 const cullable=[];let lastCull=-Infinity;
 for(const [name,batch] of builders){
   const cells=new Map();
   for(const m of batch.items){
     const key=Math.floor(m.elements[12]/180)+','+Math.floor(m.elements[14]/180);
     if(!cells.has(key))cells.set(key,[]);cells.get(key).push(m);
   }
   const paint=material(batch.c);paint.vertexColors=!!batch.g.getAttribute('color');
   for(const items of cells.values()){
     const group=new T.InstancedMesh(batch.g,paint,items.length);group.name=name;
     items.forEach((m,i)=>group.setMatrixAt(i,m));group.computeBoundingSphere();
     group.castShadow=batch.shadow;group.receiveShadow=true;terrain.add(group);
     const fine=/gravel|pebbles|grass|rush|flowers|spikes|fern|lilies|seed heads/.test(name);
     if(fine||/redwood|fir|trunk|aspen|flower ridge/.test(name))cullable.push({group,range:(fine?220:1000)+group.boundingSphere.radius});
   }
 }
 return{point,bankWidth,waterWidth,terrain,water,length:L,districtAt,overlook:scenery.view,tick(t,m){
   if(Math.abs(m-lastCull)>18){
     const p=point(m);for(const {group,range} of cullable)group.visible=group.boundingSphere.center.distanceToSquared(p)<range*range;
     lastCull=m;
   }
   scenery.tick(t,m);
   water.material.uniforms.time.value=t*.19;
   afloat.forEach((b,i)=>{b.rotation.z=Math.sin(t*.68+i)*.027;b.position.y=-.94+Math.cos(t*.7+i)*.028;});
 }};
}
