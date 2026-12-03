import * as T from 'three';
import {BAY_SPACING,FIRST_BAY} from './lake-life.js';
import {sailboat} from './sailboat.js';
import {groundMaterials,lakeSurface,spruceTier,meadowTuft,alpineFlower,autumnTree} from './surfaces.js';

const v=(x,y,z)=>new T.Vector3(x,y,z),tau=Math.PI*2,mod=(n,m)=>((n%m)+m)%m;
function rand(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
export function buildWorld(scene,track,unit,L){
 const ground=groundMaterials();
 const r=rand(398),terrain=new T.Group();scene.add(terrain);
 const material=(c,flat=true)=>new T.MeshStandardMaterial({color:c,flatShading:flat,roughness:1,side:T.DoubleSide});

 const geo=(vertices,indices,colors)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));if(indices)g.setIndex(indices);g.computeVertexNormals();return g;};
 const put=(g,c,group=terrain)=>{const m=new T.Mesh(g,typeof c==='string'?material(c):c);m.receiveShadow=true;group.add(m);return m;};
 const alt=m=>.54*Math.sin(m/L*tau*4)+.22*Math.sin(m/L*tau*9+.5)+.2;
 function point(m,u=0){const a=track(m),b=track(m+.35),dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz);return v((a[0]-90)*unit+dz/n*u,alt(m),(a[1]-43)*unit-dx/n*u);}
 const bankWidth=m=>-9.7-2*Math.sin(m/L*tau*19)-2*Math.sin(m/L*tau*8);
 const N=1024,rows=Array.from({length:N},(_,i)=>{const m=i*L/N,t=m/L*tau;return{m,t,width:bankWidth(m),h:alt(m)};});

 function strip(left,right,color){const pts=[],ids=[],uv=[];for(let i=0;i<=N;i++){const row=rows[i%N];for(const fn of [left,right]){const [u,y]=fn(row);const p=point(row.m,u);pts.push(p.x,y,p.z);uv.push(u/4.0,i*L/N/4.0);}if(i<N){const a=i*2,b=a+2;ids.push(a,b,a+1,a+1,b,b+1);}}const g=geo(pts,ids);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return put(g,color);}
 const constEdge=(u,dy=0)=>row=>[u,row.h+dy];
 strip(a=>[a.width-4,-1.22],a=>[a.width-1,-.90],'#daae78');strip(a=>[a.width-1,-.90],a=>[a.width,a.h-.11],ground.shore);
 strip(a=>[a.width,a.h-.11],constEdge(-4.4,-.035),ground.meadow);strip(constEdge(-4.4,-.035),constEdge(-3.62,-.005),ground.shore);strip(constEdge(-3.62),constEdge(3.62),ground.road);
 strip(constEdge(3.62,-.005),constEdge(4.5,-.035),ground.shore);strip(constEdge(4.5,-.04),constEdge(15,-.07),ground.meadow);
 strip(constEdge(15,-.07),a=>[60,2.7+2*Math.sin(a.t*16)],'#a4a369');strip(a=>[60,2.7+2*Math.sin(a.t*16)],a=>[160,7+3*Math.cos(a.t*11)],'#969a66');
 strip(a=>[160,7+3*Math.cos(a.t*11)],a=>[500,12],'#8b9566');
 strip(constEdge(-3.49,.006),constEdge(-3.44,.006),'#f5e6bf');strip(constEdge(3.44,.006),constEdge(3.49,.006),'#f5e6bf');
 const dashes=[];for(let m=0;m<L;m+=10){for(const [delta,u] of [[0,-.055],[3.5,-.055],[0,.055],[0,.055],[3.5,-.055],[3.5,.055]]){const p=point(m+delta,u);dashes.push(p.x,p.y+.011,p.z);}}put(geo(dashes),'#fae5af');
 // Calm water occupies the interior of the same closed shoreline as the road.
 // Closely spaced outer rings follow the actual waterline. The depth attribute is
 // also used by the water shader, so transparency and the lake bed agree.
 const rimCount=512,lakePts=[],lakeIdx=[],bedPts=[],bedTints=[],depths=[];
 const bedSand=new T.Color('#9a9571'),bedStone=new T.Color('#526c63'),bedUV=[];
 const rings=[0,3,7,13,22,36,58,90,.63,.32,0];
 for(let j=0;j<rings.length;j++)for(let i=0;i<rimCount;i++){
   const m=i*L/rimCount,u=bankWidth(m)-1,edge=point(m,u),inland=point(m,u+1).sub(edge);
   const radial=Math.hypot(edge.x,edge.z),q=j<8?1-rings[j]/radial:rings[j];
   const x=edge.x*q,z=edge.z*q,depth=Math.max(0,(edge.x-x)*inland.x+(edge.z-z)*inland.z-1.45);
   lakePts.push(x,-z,0);depths.push(depth);
   const deep=T.MathUtils.smoothstep(depth,2,24),grain=Math.sin(i*17.2+j*6.1)*.08;
   bedPts.push(x,-1.16-Math.min(depth*.17,5.2),z);bedUV.push(x/3,z/3);
   const tint=bedSand.clone().lerp(bedStone,deep).multiplyScalar(1+grain);bedTints.push(...tint.toArray());
   if(j<rings.length-1){const a=j*rimCount+i,b=j*rimCount+(i+1)%rimCount;lakeIdx.push(a,b,a+rimCount,b,b+rimCount,a+rimCount);}
 }
 const bed=geo(bedPts,lakeIdx,bedTints);bed.setAttribute('uv',new T.Float32BufferAttribute(bedUV,2));
 put(bed,new T.MeshStandardMaterial({map:ground.shore.map,vertexColors:true,roughness:1,side:T.DoubleSide}));
 const lakeGeometry=geo(lakePts,lakeIdx);
 lakeGeometry.setAttribute('shoreDistance',new T.Float32BufferAttribute(depths,1));
 const water=lakeSurface(lakeGeometry);terrain.add(water);
 // A mountain chain surrounds the basin. Each triangle has its own
 // slope-dependent rock or snow colour, for an illustrated faceted skyline.
 const cols=384,tiers=13,ring=[],peaks=[];for(let i=0;i<29;i++){peaks.push({angle:i*tau/29+(r()-.5)*.09,h:145+r()**.72*475,wide:.055+r()*.09});}
 for(let j=0;j<=tiers;j++){const row=[];for(let i=0;i<cols;i++){const t=i*tau/cols,offset=(j%2)*.006,peak=Math.max(...peaks.map(p=>p.h*Math.max(0,1-Math.abs(mod(t-p.angle+Math.PI,tau)-Math.PI)/p.wide)));
 const dist=823+j*57+(j===0?0:40*Math.sin(t*13+j*.59)+r()*21),grade=(j/tiers)**1.49;
 const elev=j===0?3:14+j*3.7+peak*grade+37*Math.sin(t*11+j*.58)*grade+r()*21*grade;
 row.push(v(Math.cos(t+offset)*dist,elev*.82,Math.sin(t+offset)*dist));}ring.push(row);}
 const vertices=[],colors=[];
 function mountainTri(a,b,c){
   const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();if(n.y<0)n.negate();
   const face=1+.05*Math.sin((a.x+a.z)*.034);
   for(const p of [a,b,c]){
     const base=new T.Color('#82937d').lerp(new T.Color('#ad9586'),T.MathUtils.smoothstep(p.y,50,142));
     const strata=Math.sin(p.y*.093+p.x*.011+p.z*.006)+.46*Math.sin(p.y*.25+p.z*.018);
     base.multiplyScalar(face*(1+.065*strata));
     const snowline=226+31*Math.sin(p.x*.013)+24*Math.sin(p.z*.017)+(1-n.y)*63;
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
 for(let i=0;i<1950;i++){const m=r()*L,u=7+r()**.67*126,p=point(m,u);p.y+=u<15?-.08:(u-15)*.059;tree(p,2.4+r()**1.3*7,r()>.76?2:r()>.5?1:0,r()*tau,u>38);}
 for(let i=0;i<100;i++){const m=r()*L;if(mod(m,L)<49)continue;const u=-7-r()*1.8,p=point(m,u);tree(p,1.5+r()*3.6,r()>.85?2:1,r()*tau);}
 // Place two trees to frame the first view without obstructing the route.
 for(const [m,u,h] of [[17,8.7,6.9],[34,10,5.8],[41,-7.9,3.6],[72,-7,4.9]])tree(point(m,u),h,1,m*.31);
 // Short timber rails trace the curve and leave open views across the water.
 for(let m=0;m<L;m+=3.2){if(m%176>62)continue;const p=point(m,-4.85),n=point(m+3.2,-4.85),heading=Math.atan2(n.x-p.x,n.z-p.z),mid=p.clone().lerp(n,.5);
 instance('rail post',cube,'#937653',p.clone().add(v(0,.30,0)),v(.12,.72,.12),heading,true);
 for(const h of [.26,.55])instance('rail',cube,'#b99868',mid.clone().add(v(0,h,0)),v(.066,.079,p.distanceTo(n)+.04),heading,true);}
 for(let m=0;m<L;m+=15){for(const s of [-1,1]){const p=point(m,4.08*s);instance('marker',cube,'#f4dfae',p.clone().add(v(0,.38,0)),v(.105,.76,.12));instance('marker band',cube,'#d0894c',p.clone().add(v(0,.57,0)),v(.108,.095,.124));}}
 const grassGeo=meadowTuft(27),flower=alpineFlower();
 for(let i=0;i<11000;i++){const m=r()*L,s=r()>.5?1:-1,u=s*(4.43+r()**1.6*(s<0?4:15)),p=point(m,u);p.y-=.046;const sc=.33+r()*1.1;
 instance('grass',grassGeo,'#85914e',p,v(sc,sc,sc),r()*tau);
 if(i%9===0){const size=.033+r()*.036;instance(i%2?'flowers':'daisies',flower,i%2?'#e9bc68':'#fff5cc',p.clone().add(v(0,sc*.17,0)),v(size,size,size),i*.41);}
 if(i%58===0){const a=.1+r()*.40;instance('boulder',rock,'#a59e83',p,v(a*1.5,a*.8,a),r()*tau,true);}}
 // Discontinuous stands of rushes leave a clear channel for the swans.
 const reedStem=new T.CylinderGeometry(.007,.015,1,5);
 const reedHead=new T.CapsuleGeometry(.026,.13,3,6);
 const reedLeaf=geo([0,0,0,-.039,.36,.025,.05,.68,.10,0,0,0,.05,.68,.10,.025,.33,-.018]);
 const reedRand=rand(531);
 for(let bay=0;bay<L;bay+=80)for(let j=0;j<22;j++){
   const m=bay+9+reedRand()*7+(j%2)*22,p=point(m,bankWidth(m)-2.8-reedRand()*1.3);
   const h=.57+reedRand()*.67,angle=reedRand()*tau;p.y=-1.21;
   instance('rush stems',reedStem,'#71845a',p.clone().add(v(0,h/2,0)),v(1,h,1),angle);
   instance('rush leaves',reedLeaf,'#82955c',p,v(1,h,1),angle);
   if(j%2===0)instance('seed heads',reedHead,'#916d4e',p.clone().add(v(0,h-.09,0)),v(1,1,1),angle);
 }
 // Rounded stones sit in small patches on the littoral shelf.
 const stoneRand=rand(678);
 for(let bay=FIRST_BAY;bay<L;bay+=BAY_SPACING)for(let cluster=0;cluster<11;cluster++){
   const m=bay+(stoneRand()-.5)*32,depth=3+stoneRand()*13;
   for(let j=0;j<5;j++){
     const at=m+(stoneRand()-.5)*2.9,meters=depth+(stoneRand()-.5)*1.7;
     const stone=point(at,bankWidth(at)-2.45-meters),size=.11+.24*stoneRand();
     stone.y=-1.16-.17*meters+size*.16;
     instance(j%3?'lake pebbles':'pale lake stones',rock,j%3?'#717e70':'#9d9b80',
       stone,v(size*1.35,size*.54,size*.95),stoneRand()*tau);
   }
 }
 const afloat=[],boatModel=sailboat();
 for(const [m,u,k] of [[56,-51,1],[167,-89,.86],[560,-72,1.2],[870,-45,.8],[1310,-42,.76],[1800,-70,1],[2450,-46,.8],[2890,-80,1]]){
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
 chalet(38,12);chalet(75,15.2);chalet(820,14);chalet(1630,12);chalet(2420,15);
 // Partition instance batches so shadow, reflection and camera frusta can
 // discard distant groves instead of submitting the entire ring of vegetation.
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
   }
 }
 return{point,bankWidth,terrain,water,tick(t){
   water.material.uniforms.time.value=t*.19;
   afloat.forEach((b,i)=>{b.rotation.z=Math.sin(t*.68+i)*.027;b.position.y=-.94+Math.cos(t*.7+i)*.028;});
 }};
}
