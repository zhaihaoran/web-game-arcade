// The course is sampled by arc length, so the overview map,
// lap counter and perspective road share the same position in world metres.
const LOOP=3200, H=700, NS='http://www.w3.org/2000/svg';
const TAU=Math.PI*2, clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), mod=(x,y)=>((x%y)+y)%y;
function rnd(seed){let x=(seed*1664525+1013904223)>>>0;return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
function loopPoint(t){return [90+62*Math.cos(t)+8*Math.cos(3*t+.65)+5*Math.sin(4*t),43+28*Math.sin(t)+4*Math.sin(3*t+.8)+3*Math.cos(4*t)];}
const samples=[],cumulative=[0];
for(let i=0;i<=720;i++){
 const p=loopPoint(-.18+i*TAU/720);samples.push(p);
 if(i)cumulative.push(cumulative[i-1]+Math.hypot(p[0]-samples[i-1][0],p[1]-samples[i-1][1]));
}
const mapLength=cumulative[720],metresPerUnit=LOOP/mapLength;
function track(m){const d=mod(m,LOOP)/metresPerUnit;let lo=0,hi=720;while(hi-lo>1){const mid=(lo+hi)>>1;if(cumulative[mid]<=d)lo=mid;else hi=mid;}
 const f=(d-cumulative[lo])/(cumulative[hi]-cumulative[lo]);return samples[lo].map((v,j)=>v+(samples[hi][j]-v)*f);}
const mapPath='M'+samples.filter((_,i)=>i%4===0).map(p=>p.map(v=>v.toFixed(1)).join(',')).join('L')+'Z';
const stops=['暖风湖岸','金松岬角','雪峰眺台','白帆浅湾'];
function mapArt(large){return `<path d="${mapPath}" fill="#c8ded0" stroke="#d1cfac" stroke-width="7"/><path d="${mapPath}" fill="none" stroke="#617a61" stroke-width="2" stroke-dasharray="3 2"/><path d="M61 42h13m4 3h24m-4-7h9" stroke="#91b5a4" stroke-width="1.4" stroke-linecap="round"/>${[0,800,1600,2400].map((m,i)=>{const [x,y]=track(m);return `<circle cx="${x}" cy="${y}" r="${large?3.4:2.3}" fill="#fff7dc" stroke="#63775e" />${large?'<text x="'+x+'" y="'+(y+1.8)+'" font-size="5" text-anchor="middle" fill="#435a47">'+(i+1)+'</text>':''}`;}).join('')}<g class="map-rider"><circle r="6" fill="#df784e" opacity=".23"/><circle r="3.7" fill="#bd553a" stroke="#fff6d9" stroke-width="1.6"/></g>`;}
