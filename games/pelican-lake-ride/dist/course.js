// Distance is measured along the road; the map and the 3D mesh sample this same point-to-point trail.
const TRAIL_LENGTH=8640,TAU=2*Math.PI,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mod=(x,n)=>((x%n)+n)%n;
const districts=[
 {id:'harbor',at:0,name:'白帆渔港',color:'#537d81',ground:'#a9ac79',detail:'灯塔、木栈桥和彩色船屋沿着港湾排开。'},
 {id:'fields',at:960,name:'风车花田',color:'#a67991',ground:'#a9ab69',detail:'沿着层层花垄转弯，看亚麻布风帆掠过田野。'},
 {id:'forest',at:2160,name:'红杉林道',color:'#42634f',ground:'#708366',detail:'红杉夹道，树干与蕨叶之间透进斑驳的光。'},
 {id:'falls',at:3380,name:'雾瀑峡谷',color:'#648b91',ground:'#889989',detail:'沿灰色层岩爬坡，经过岩壁上的白瀑和水潭。'},
 {id:'summit',at:4620,name:'雪脊垭口',color:'#778899',ground:'#e0e7e6',detail:'循着红白雪杆登上垭口，从雪松之间俯瞰湖面。'},
 {id:'marsh',at:6060,name:'芦湾湿地',color:'#858a4d',ground:'#99a372',detail:'下坡进入芦苇荡，木栈道尽头是架高的观鸟屋。'},
 {id:'mesa',at:7350,name:'赤岩回廊',color:'#b2674c',ground:'#bd8c6a',detail:'沿着赭红岩塔之间的弯道，穿过砂岩拱门抵达终点。'}
];
function districtAt(distance){
 const m=clamp(distance,0,TRAIL_LENGTH);
 for(let i=districts.length-1;i>=0;i--)if(m>=districts[i].at)return districts[i];
}
// Survey points follow a winding valley. Interpolating their shared tangents
// makes a broad S through the fields and tighter bends on the mountain pass.
const survey=[[10,73],[16,66],[24,64],[33,65],[40,61],[42,54],[38,49],[29,48],
 [22,46],[19,40],[22,34],[30,31],[39,33],[47,36],[54,34],[58,28],[57,21],
 [62,15],[70,14],[76,18],[79,25],[76,32],[70,38],[69,45],[74,51],[82,54],
 [90,53],[96,48],[98,40],[95,34],[91,29],[93,23],[101,20],[110,21],[117,26],
 [121,33],[121,40],[116,46],[110,51],[109,58],[114,63],[122,66],[132,67],
 [141,64],[148,59],[151,52],[148,46],[141,42],[136,37],[137,31],[143,27],
 [151,25],[159,26],[166,23],[169,17],[171,10]];
function trailPoint(t){
 const k=Math.min(survey.length-2,Math.floor(t)),u=t-k;
 const a=survey[Math.max(0,k-1)],b=survey[k],c=survey[k+1],d=survey[Math.min(survey.length-1,k+2)];
 return b.map((n,i)=>n+.5*u*((c[i]-a[i])+u*(2*a[i]-5*n+4*c[i]-d[i]+u*(3*n-a[i]-3*c[i]+d[i]))));
}
const samples=[],cumulative=[0],resolution=4096;
for(let i=0;i<=resolution;i++){
 const p=trailPoint(i/resolution*(survey.length-1));samples.push(p);
 if(i)cumulative.push(cumulative[i-1]+Math.hypot(p[0]-samples[i-1][0],p[1]-samples[i-1][1]));
}
// Shorter bends sit on top of the broad valley turns. Vary their wavelength
// with distance so consecutive S curves do not repeat at fixed intervals.
const surveyScale=TRAIL_LENGTH/cumulative[resolution],surveySamples=samples.slice();
for(let i=1;i<resolution;i++){
 const m=cumulative[i]*surveyScale,a=surveySamples[i-1],b=surveySamples[i+1],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy);
 const fade=Math.min(1,m/42,(TRAIL_LENGTH-m)/42),w=(4.7+1.4*Math.sin(m*.007))*Math.sin(m*.037+.84*Math.sin(m*.012))+
  1.2*Math.sin(m*.060+.8);
 const offset=w*fade/surveyScale;
 samples[i]=[surveySamples[i][0]+offset*dy/n,surveySamples[i][1]-offset*dx/n];
}
for(let i=1;i<=resolution;i++)cumulative[i]=cumulative[i-1]+Math.hypot(samples[i][0]-samples[i-1][0],samples[i][1]-samples[i-1][1]);
const metresPerUnit=TRAIL_LENGTH/cumulative[resolution];
function track(m){
 const d=m/metresPerUnit;let lo=0,hi=resolution;
 while(hi-lo>1){const mid=(lo+hi)>>1;if(cumulative[mid]<=d)lo=mid;else hi=mid;}
 const f=(d-cumulative[lo])/(cumulative[hi]-cumulative[lo]);
 return samples[lo].map((v,j)=>v+(samples[hi][j]-v)*f);
}
// Half-cosine grade changes meet with a horizontal tangent, at each crest or hollow.
const heights=[[0,.9],[410,2.4],[960,3.0],[1270,10],[1630,4],[1970,15],[2160,10],
 [2500,18],[2770,8],[3100,19],[3380,13],[3660,25],[3890,17],[4320,34],[4620,26],
 [4990,42],[5250,35],[5510,50],[5720,35],[6060,9],[6250,.6],[6780,1.1],[7080,.5],
 [7350,2],[7620,15],[7950,8],[8190,22],[8470,3],[TRAIL_LENGTH,.9]];
function elevation(m){
 const pos=clamp(m,0,TRAIL_LENGTH);let i=1;while(heights[i][0]<pos)i++;
 const [a,ya]=heights[i-1],[b,yb]=heights[i];return ya+(yb-ya)*(.5-.5*Math.cos(Math.PI*(pos-a)/(b-a)));
}
function bankWidth(m){return -12-1.8*Math.sin(m/TRAIL_LENGTH*TAU*19)-1.6*Math.sin(m/TRAIL_LENGTH*TAU*8)-elevation(m)*.63;}
const waterBodies=[[-166,925],[5940,7350]];
function waterWidth(m){
 const ease=(x,a,b)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
 const harbor=ease(m,-168,-80)*(1-ease(m,715,925)),marsh=ease(m,5940,6090)*(1-ease(m,7190,7350));
 return harbor*(110+27*Math.sin(m*.012))+marsh*(104+16*Math.cos(m*.018));
}
const svgPoint=p=>p.map(n=>n.toFixed(2)).join(',');
function mapArt(large){
 const path='M'+samples.filter((p,i)=>i%12===0).map(svgPoint).join('L');
 const arcs=districts.map((zone,i)=>{
   const end=districts[i+1]?.at??TRAIL_LENGTH,pts=[];
   for(let m=zone.at;m<end;m+=18)pts.push(svgPoint(track(m)));pts.push(svgPoint(track(end)));
   return '<path d="M'+pts.join('L')+'" stroke="'+zone.color+'" stroke-width="'+(large?2.6:2.1)+'" fill="none"/>';
 });
 const marks=districts.map((zone,i)=>{const [x,y]=track(zone.at);
   return '<circle cx="'+x+'" cy="'+y+'" r="'+(large?3.7:1.7)+'" fill="#fff7dc" stroke="'+zone.color+'"/>'+
   (large?'<text x="'+x+'" y="'+(y+.3)+'" dominant-baseline="middle" text-anchor="middle" font-size="5" fill="#344b41">'+(i+1)+'</text>':'');
 });
 const start=track(0),end=track(TRAIL_LENGTH);
 const ends='<circle cx="'+start[0]+'" cy="'+start[1]+'" r="3.8" fill="#437c66" stroke="#fff6dc"/><g transform="translate('+svgPoint(end)+')"><path d="M0 2v-8m0 0h6l-2 2 2 2H0" stroke="#744936" fill="#c87851" stroke-width="1.1"/></g>';
 const bays=waterBodies.map(([a,b])=>{
   const near=[],far=[];
   for(let m=a;m<=b;m+=12){
     const p=track(m),q=track(m+1),dx=q[0]-p[0],dy=q[1]-p[1],n=Math.hypot(dx,dy)*metresPerUnit;
     for(const [list,u] of [[near,bankWidth(m)],[far,bankWidth(m)-waterWidth(m)]])
       list.push(svgPoint([p[0]+dy*u/n,p[1]-dx*u/n]));
   }
   return '<path d="M'+near.concat(far.reverse()).join('L')+'Z" fill="#9ebfba"/>';
 }).join('');
 return bays+'<path d="'+path+'" fill="none" stroke="#ded7b4" stroke-width="5"/>'+arcs.join('')+
 marks.join('')+ends+
 '<g class="map-rider"><circle r="5.4" fill="#df784e" opacity=".27"/><circle r="2.8" fill="#bd553a" stroke="#fff6d9" stroke-width="1.1"/></g>';
}
