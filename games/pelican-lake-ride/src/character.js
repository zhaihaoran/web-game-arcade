import * as T from 'three';
import {sculptSurface} from './plumage.js';
import {dressPelican,dressFoldedWing,pelicanFace,neckerchief,addBillDetails} from './pelican-plumage.js';
const TAU=Math.PI*2, v=(x,y,z)=>new T.Vector3(x,y,z);
const materialCache=new Map();
function mat(color,metal=0){const k=color+':'+metal;if(!materialCache.has(k))materialCache.set(k,new T.MeshStandardMaterial({color,roughness:metal?.48:.78,metalness:metal,side:T.DoubleSide}));return materialCache.get(k);}
function mesh(group,geo,color,metal=0){const m=new T.Mesh(geo,typeof color==='object'?color:mat(color,metal));m.castShadow=true;m.receiveShadow=true;group.add(m);return m;}
const sphere=new T.SphereGeometry(1,24,16);
function oval(g,p,s,c){const o=mesh(g,sphere,c);o.position.copy(p);o.scale.copy(s);return o;}
function rod(g,a,b,r,c,metal=0,r2=r){const axis=b.clone().sub(a),o=mesh(g,new T.CylinderGeometry(r2,r,axis.length(),10),c,metal);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(v(0,1,0),axis.normalize());return o;}
function tube(g,pts,r,c,metal=0){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts),Math.max(8,pts.length*4),r,8,false),c,metal);}
function box(g,p,s,c){const m=mesh(g,new T.BoxGeometry(s.x,s.y,s.z),c);m.position.copy(p);return m;}
function hoop(g,center,r,t,c){const o=mesh(g,new T.TorusGeometry(r,t,10,64),c);o.position.copy(center);o.rotation.y=Math.PI/2;return o;}
export function createRider(){
 const root=new T.Group(),bike=new T.Group(),bird=new T.Group(),fork=new T.Group();root.add(bike);bike.add(bird,fork);
 const crimson='#c94e30',dark='#2f3b36',chrome='#a9ac98',yellow='#e8a04c';
 const wheels=[];function wheel(parent,z){const hub=new T.Group();hub.position.set(0,.377,z);parent.add(hub);wheels.push(hub);
 hoop(hub,v(0,0,0),.348,.029,dark);hoop(hub,v(0,0,0),.326,.015,'#e5d2a5');hoop(hub,v(0,0,0),.309,.009,chrome);
 for(let i=0;i<22;i++){const a=i*TAU/22;rod(hub,v(i%2?.031:-.031,0,0),v(0,.308*Math.cos(a),.308*Math.sin(a)),.0035,'#8c968c',.4);}
 rod(hub,v(-.054,0,0),v(.054,0,0),.03,chrome,.4);}
 const rear=v(0,.377,-.65),front=v(0,.377,.70),crank=v(0,.357,-.065),seat=v(0,.88,-.29),head=v(0,.96,.485);
 wheel(bike,-.65);wheel(fork,.70);
 function frame(g,a,b,r=.024){rod(g,a,b,r,crimson,.18);}
 frame(bike,seat,crank,.034);frame(bike,crank,head,.038);frame(bike,seat,head,.03);
 for(const s of [-1,1]){frame(bike,v(s*.05,rear.y,rear.z),v(s*.025,seat.y,seat.z),.016);frame(bike,v(s*.05,rear.y,rear.z),v(s*.05,crank.y,crank.z),.019);
 tube(fork,[head,v(s*.052,.60,.55),v(s*.055,.43,.635),v(s*.054,front.y,front.z)],.021,crimson,.18);}
 rod(bike,seat,v(0,1.01,-.32),.022,chrome,.45);oval(bike,v(0,1.017,-.31),v(.115,.04,.157),'#734a32');
 const bars=[v(-.29,1.122,.434),v(-.215,1.155,.535),v(-.10,1.145,.567),v(0,1.14,.56),v(.1,1.145,.567),v(.215,1.155,.535),v(.29,1.122,.434)];
 tube(fork,bars,.014,chrome,.55);tube(fork,[head,v(0,1.107,.451),v(0,1.14,.56)],.017,chrome,.4);
 for(const s of [-1,1]){tube(fork,[v(s*.22,1.151,.526),v(s*.29,1.122,.434)],.023,'#87583b');tube(fork,[v(s*.22,1.14,.52),v(s*.24,1.02,.60),v(s*.14,.90,.63),v(s*.05,.785,.55)],.006,dark);}
 for(const z of [-.65,.70]){const pts=[];for(let j=0;j<15;j++){const t=.24+j/14*2.37;pts.push(v(0,.377+.397*Math.sin(t),z+.397*Math.cos(t)));}tube(z<0?bike:fork,pts,.021,'#c4baa1',.32);}
 for(const s of [-1,1]){tube(bike,[v(s*.096,.79,-.88),v(s*.096,.79,-.405)],.012,dark);tube(bike,[v(s*.096,.79,-.86),v(s*.046,.38,-.65),v(s*.095,.79,-.44)],.009,chrome,.35);}
 box(bike,v(0,.793,-.66),v(.20,.027,.48),'#916a45');
 for(const s of [-1,1]){const bag=oval(bike,v(.124*s,.686,-.67),v(.085,.141,.173),'#b87a41');bag.rotation.x=-.09;
 oval(bike,v(.131*s,.766,-.67),v(.089,.057,.177),'#d29852');
 for(const z of [-.747,-.60]){tube(bike,[v(.105*s,.82,z),v(.187*s,.79,z),v(.214*s,.72,z),v(.209*s,.66,z)],.010,'#735238');box(bike,v(.216*s,.70,z),v(.011,.026,.030),'#e6c983');}}
 hoop(bike,v(.089,crank.y,crank.z),.095,.012,'#718173');
 tube(bike,[v(.074,.42,-.65),v(.088,.45,-.065),v(.088,.36,.029),v(.088,.267,-.06),v(.076,.334,-.65),v(.074,.42,-.65)],.007,'#515b51');
 // The torso, S-shaped neck and skull form a continuous sculpted surface.
 const torso=dressPelican(bird,[[0,1.035,-.25,.006,.015],[0,1.09,-.26,.20,.31],[0,1.20,-.27,.292,.49],[0,1.35,-.27,.31,.57],[0,1.46,-.24,.298,.51],[0,1.57,-.15,.253,.395],[0,1.65,-.025,.166,.236],[0,1.74,.081,.126,.158],[0,1.87,.115,.139,.155],[0,1.978,.137,.218,.227],[0,2.106,.145,.248,.26],[0,2.196,.125,.204,.215],[0,2.245,.119,.075,.101],[0,2.249,.119,.003,.006]]);
 // Folded primary feathers taper backwards, the leading wing reaches the bars.
 for(const s of [-1,1]){
 dressFoldedWing(bird,s,[[s*.23,1.27,-.67,.003,.009],[s*.258,1.34,-.57,.044,.095],[s*.273,1.418,-.36,.088,.14],[s*.265,1.45,-.16,.087,.138],[s*.25,1.417,.016,.071,.105],[s*.242,1.353,.187,.057,.077],[s*.267,1.22,.366,.045,.055],[s*.28,1.156,.46,.016,.025],[s*.28,1.153,.48,.002,.002]]);
 }
 // The pouch drops below a separate, flatter upper mandible.
 const pouch=sculptSurface(bird,[[0,2.00,.24,.07,.06],[0,1.973,.315,.18,.119],[0,1.924,.425,.183,.15],[0,1.926,.56,.15,.139],[0,1.946,.73,.105,.103],[0,1.969,.894,.060,.061],[0,1.991,1.048,.021,.022],[0,2.001,1.086,.002,.002]],'z',new T.MeshStandardMaterial({vertexColors:true,roughness:.8,side:T.DoubleSide}),(t,a)=>
   new T.Color('#ffd594').lerp(new T.Color('#d78c68'),.78*Math.max(0,-Math.sin(a))+.17*(1-t)));
 const upper=sculptSurface(bird,[[0,2.075,.266,.098,.037],[0,2.076,.335,.183,.046],[0,2.066,.46,.18,.044],[0,2.052,.63,.135,.035],[0,2.036,.81,.094,.027],[0,2.02,.989,.043,.018],[0,2.01,1.076,.013,.018],[0,1.994,1.092,.002,.003]] ,'z',new T.MeshStandardMaterial({vertexColors:true,roughness:.66,side:T.DoubleSide}),(t,a)=>
   new T.Color('#edab67').lerp(new T.Color('#ffe0a2'),.72*Math.max(0,Math.sin(a))).lerp(new T.Color('#d59768'),.39*t));
 addBillDetails(bird,pouch,upper,tube);
 sculptSurface(bird,[[0,2.008,1.052,.017,.015],[0,2.008,1.074,.014,.016],[0,2.000,1.089,.009,.011],[0,1.989,1.098,.002,.004]],'z',mat('#d58d58'));
 for(const s of [-1,1]){
 tube(bird,[v(s*.172,2.047,.341),v(s*.169,2.035,.466),v(s*.129,2.026,.633),v(s*.086,2.018,.81),v(s*.037,2.007,.988)],.0055,'#b77239');
 oval(bird,v(s*.13,2.106,.414),v(.013,.006,.027),'#b67d44');
 tube(bird,[v(s*.192,2.125,-.014),v(s*.216,2.014,.074),v(s*.173,1.967,.17),v(s*.164,2.041,.29)],.012,'#5c6553');}
 pelicanFace(bird,torso);
 // Helmet shell and racing stripes share exactly the same dome equation.
 const dome=(a,t,k=1)=>v(k*.277*Math.cos(a)*Math.cos(t),2.14+k*.223*Math.sin(a),.111+k*.301*Math.cos(a)*Math.sin(t));
 function shell(t0,t1,color,k=1){const pts=[],idx=[],N=24,M=10;for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const p=dome(j/M*Math.PI*.499,t0+(t1-t0)*i/N,k);pts.push(...p.toArray());}
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;idx.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals();mesh(bird,g,color);}
 shell(0,TAU,'#327764');
 for(const t of [Math.PI/2,3*Math.PI/2]){shell(t-.21,t+.21,'#eac68b',1.006);shell(t+.26,t+.34,'#f1d49d',1.007);}
 const rim=[];for(let i=0;i<=40;i++)rim.push(dome(.017,i*TAU/40,1.007));tube(bird,rim,.012,'#345a48');
 oval(bird,v(0,2.141,.312),v(.222,.018,.168),'#396c54');
 for(const s of [-1,1])for(let i=0;i<2;i++){const o=oval(bird,v(s*(.24-i*.027),2.239+i*.029,.088+i*.085),v(.011,.018,.049),'#244e40');o.rotation.z=s*.49;}
 const animateScarf=neckerchief(bird,torso);
 const limbs=[];for(const s of [-1,1]){const pedal=new T.Group();bike.add(pedal);box(pedal,v(0,0,0),v(.115,.026,.115),'#49554b');
 const toe=oval(pedal,v(0,.036,.012),v(.053,.029,.092),'#e5a253');toe.rotation.x=.07;
 for(const i of [-1,0,1]){const toe=oval(pedal,v(i*.032,.033,.067-Math.abs(i)*.01),v(.023,.016,.060),'#e8a956');toe.rotation.y=i*.22;}
 const limb=()=>mesh(bike,new T.CylinderGeometry(1,1,1,12),yellow),upper=limb(),lower=limb(),arm=mesh(bike,new T.CylinderGeometry(1,1,1,8),chrome),joint=oval(bike,v(0,0,0),v(.034,.034,.034),yellow);limbs.push({s,pedal,upper,lower,arm,joint});}
 function link(o,a,b,r){const d=b.clone().sub(a);o.position.copy(a).lerp(b,.5);o.scale.set(r,d.length(),r);o.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());}
 return {root,update(s){
 const phase=s.phase,bob=Math.cos(phase*2)*.013*Math.min(1,s.speed/9);bird.position.y=bob;bike.rotation.z=-s.lean*.105;fork.rotation.y=s.lean*.055;
 wheels.forEach(w=>w.rotation.x=s.spin*Math.PI/180);
 for(const l of limbs){const {s:side}=l;const a=phase+(side<0?Math.PI:0),ped=v(side*.153,.361+Math.cos(a)*.153,-.065+Math.sin(a)*.153);l.pedal.position.copy(ped);link(l.arm,v(side*.1,.361,-.065),ped,.015);
 const hip=v(side*.144,1.115+bob,-.24),ankle=ped.clone().add(v(0,.048,-.034)),mid=hip.clone().lerp(ankle,.5),diff=ankle.clone().sub(hip);const bend=Math.sqrt(Math.max(.009,.425**2-(diff.length()/2)**2));const knee=mid.add(v(0,diff.z,-diff.y).normalize().multiplyScalar(bend));link(l.upper,hip,knee,.034);link(l.lower,knee,ankle,.027);l.joint.position.copy(knee);}
 animateScarf(s.time);}};
}
