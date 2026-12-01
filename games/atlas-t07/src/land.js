import * as T from 'three';

export const LIMIT=32;
const extent=48,span=extent*2;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const terrainModes={
 ridge:{seed:24,amplitude:.91,colors:[224,221,205],line:'#81866d',stone:[0x9c9e8d,0xb1ac95,0x919280],rocks:136},
 dune:{seed:69,amplitude:1.23,colors:[228,216,190],line:'#9e8965',stone:[0xb4a181,0xc0ac8c,0xa99d86],rocks:48},
 basalt:{seed:91,amplitude:.61,colors:[216,217,202],line:'#7c8476',stone:[0x82877e,0xa2a499,0x92968a],rocks:270}
};
function seeded(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
export function elevation(type,x,z){
 const s=Math.sin,c=Math.cos;
 if(type==='dune')return .94*s(x*.30+z*.12+.68*s(z*.16))+.31*s(x*.57+z*.24+.85*s(z*.15))+.32*c(z*.17);
 if(type==='basalt')return .44*s(x*.31+z*.1)*c(z*.27)+.29*s(x*.53-z*.28)+.12*c(x*.81+z*.39)+.43*s(z*.095);
 return .93*s(x*.19+.85*s(z*.17))+.60*c(z*.22-x*.13)+.26*s(x*.41+z*.18)+.12*c(z*.59+x*.14);
}
function makeChart(type){
 const config=terrainModes[type],random=seeded(config.seed),n=240,size=1536,chart=document.createElement('canvas');chart.width=chart.height=size;
 const base=document.createElement('canvas');base.width=base.height=n+1;const b=base.getContext('2d'),image=b.createImageData(n+1,n+1),values=new Float32Array((n+1)*(n+1));
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const x=i/n*span-extent,z=j/n*span-extent,height=elevation(type,x,z),idx=j*(n+1)+i;values[idx]=height;
  const shade=height*3+(height-elevation(type,x-.4,z-.35))*12+(random()-.5)*2;
  for(let k=0;k<3;k++)image.data[idx*4+k]=config.colors[k]+shade;image.data[idx*4+3]=255;
 }
 b.putImageData(image,0,0);const ctx=chart.getContext('2d');ctx.drawImage(base,0,0,size,size);
 // The height wash originates at grid resolution. Let the GPU interpolate it.
 const surface=base;
 const vectorLines=[[],[]],step=size/span;
 ctx.strokeStyle='rgba(90,101,79,.14)';ctx.lineWidth=.85;ctx.beginPath();for(let q=0;q<=size;q+=2*step){ctx.moveTo(q,0);ctx.lineTo(q,size);ctx.moveTo(0,q);ctx.lineTo(size,q)}ctx.stroke();
 ctx.strokeStyle='rgba(83,90,73,.29)';ctx.lineWidth=1;ctx.beginPath();for(let i=4;i<span;i+=8)for(let j=4;j<span;j+=8){const x=i*step,z=j*step;ctx.moveTo(x-3,z);ctx.lineTo(x+3,z);ctx.moveTo(x,z-3);ctx.lineTo(x,z+3)}ctx.stroke();
 for(let i=0;i<16500;i++){const x=random()*size,y=random()*size,r=random()*1.25+.2;ctx.fillStyle=random()>.5?'#5f67501f':'#fffbe239';ctx.fillRect(x,y,r,r*.6)}
 const plain=document.createElement('canvas');plain.width=plain.height=size;plain.getContext('2d').drawImage(chart,0,0);
 const cell=size/n;const paths=new Map(),interval=type==='basalt'?.085:.13;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const a=j*(n+1)+i,hs=[values[a],values[a+1],values[a+n+2],values[a+n+1]],px=[i,i+1,i+1,i],py=[j,j,j+1,j+1];
  const low=Math.ceil(Math.min(...hs)/interval),high=Math.floor(Math.max(...hs)/interval);
  for(let h=low;h<=high;h++){
   const level=h*interval,points=[];
   for(let s=0;s<4;s++){const t=(s+1)%4;if((hs[s]<level)===(hs[t]<level))continue;const f=(level-hs[s])/(hs[t]-hs[s]);points.push([(px[s]+f*(px[t]-px[s]))*cell,(py[s]+f*(py[t]-py[s]))*cell])}
   if(!paths.has(h))paths.set(h,new Path2D());const path=paths.get(h);for(let s=1;s<points.length;s+=2){path.moveTo(...points[s-1]);path.lineTo(...points[s]);
    for(const pt of [points[s-1],points[s]]){const x=pt[0]/step-extent,z=pt[1]/step-extent;vectorLines[h%4===0?1:0].push(x,elevation(type,x,z)+.022,z)}}
  }
 }
 ctx.strokeStyle=config.line;
 for(const [level,path] of paths){ctx.globalAlpha=level%4===0?.65:.40;ctx.lineWidth=level%4===0?1.65:.88;ctx.stroke(path)}ctx.globalAlpha=1;
 return {chart,plain,surface,vectorLines};
}
function groundTexture(chart){const tex=new T.CanvasTexture(chart);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex}
export function makeLand(type){
 const mode=terrainModes[type],random=seeded(mode.seed+18),he=(x,z)=>elevation(type,x,z),group=new T.Group(),charts=makeChart(type);
 const geo=new T.PlaneGeometry(span,span,192,192);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position,uv=geo.attributes.uv;
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i);pos.setY(i,he(x,z));uv.setXY(i,(x+extent)/span,1-(z+extent)/span)}
 geo.computeVertexNormals();const textures=[groundTexture(charts.surface)];
 const ground=new T.Mesh(geo,new T.MeshStandardMaterial({map:textures[0],roughness:1}));ground.receiveShadow=true;group.add(ground);
 const contours = new T.Group();group.add(contours);
 for(let layer=0;layer<2;layer++){
   const lineGeo=new T.BufferGeometry();lineGeo.setAttribute('position',new T.Float32BufferAttribute(charts.vectorLines[layer],3));
   contours.add(new T.LineSegments(lineGeo,new T.LineBasicMaterial({color:layer?0x8a846a:0xa49d80,transparent:true,opacity:layer?.66:.40,depthWrite:false})));
 }
 const gridPoints=[];
 for(let a=-extent;a<=extent;a+=4)for(let b=-extent;b<extent;b+=.5){
   gridPoints.push(a,he(a,b)+.016,b,a,he(a,b+.5)+.016,b+.5,b,he(b,a)+.016,a,b+.5,he(b+.5,a)+.016,a)
 }
 const gridGeo=new T.BufferGeometry();gridGeo.setAttribute('position',new T.Float32BufferAttribute(gridPoints,3));
 group.add(new T.LineSegments(gridGeo,new T.LineBasicMaterial({color:0x8c947c,transparent:true,opacity:.19,depthWrite:false})));
 const stones=[],scratch=new T.Object3D();const rockGeometry=new T.IcosahedronGeometry(1,0),rocks=new T.InstancedMesh(rockGeometry,new T.MeshStandardMaterial({color:0xffffff,roughness:1,flatShading:true}),mode.rocks*4);
 let total=0;
 for(let i=0;i<mode.rocks;i++){
  const cx=(random()-.5)*78,cz=(random()-.5)*78;
  for(let k=0;k<4;k++){
   const x=cx+(random()-.5)*2.7,z=cz+(random()-.5)*2.7;if(Math.hypot(x,z)<4.3)continue;
   const r=(k===0?.28+random()*.40:.07+random()*.19)*(type==='dune'?.75:1);
   scratch.position.set(x,he(x,z)+r*.14,z);scratch.rotation.set(random()*.45,random()*6,random()*.35);scratch.scale.set(r*(1.1+random()*.7),r*(.5+random()*.45),r*.86);scratch.updateMatrix();
   rocks.setMatrixAt(total,scratch.matrix);rocks.setColorAt(total,new T.Color(mode.stone[Math.floor(random()*3)]));total++;if(r>.50)stones.push({x,z,r:r*1.4});
  }
 }
 rocks.count=total;rocks.castShadow=true;rocks.receiveShadow=true;group.add(rocks);
 return {group,ground,charts:{chart:charts.chart,plain:charts.plain},stones,he,extent,span,setContours(on){contours.visible=on},dispose(){group.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});textures.forEach(t=>t.dispose())}};
}
const gridStep=2;
const gridWidth=2*LIMIT/gridStep+1;

// The controller starts rounding turns before a node. Leave room at the inside of bends.
function clearSegment(obstacles,a,b,allowExit=false){
 const dx=b.x-a.x,dz=b.z-a.z,length2=dx*dx+dz*dz;
 for(const obstacle of obstacles){
  const radius=obstacle.r+1.5,ax=a.x-obstacle.x,az=a.z-obstacle.z;
  const t=length2?clamp(-(ax*dx+az*dz)/length2,0,1):0;
  if(allowExit&&t===0&&length2&&(b.x-obstacle.x)**2+(b.z-obstacle.z)**2>ax*ax+az*az)continue;
  if((ax+t*dx)**2+(az+t*dz)**2<radius*radius)return false;
 }
 return true;
}

export function buildNavigation(land,obstacles){
 const cells=Array.from({length:gridWidth*gridWidth},(_,id)=>{
  const x=id%gridWidth*gridStep-LIMIT,z=Math.floor(id/gridWidth)*gridStep-LIMIT;
  const cell={x,z,id,height:land.he(x,z),neighbors:[]};
  cell.open=clearSegment(obstacles,cell,cell);
  cell.rough=land.stones.some(s=>Math.hypot(s.x-x,s.z-z)<s.r+1.3);
  return cell;
 });
 for(const cell of cells){
  if(!cell.open)continue;
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
   if(!dx&&!dz)continue;
   if(Math.abs(cell.x+dx*gridStep)>LIMIT||Math.abs(cell.z+dz*gridStep)>LIMIT)continue;
   const neighbor=cells[cell.id+dz*gridWidth+dx];
   if(!neighbor.open||!clearSegment(obstacles,cell,neighbor))continue;
   const distance=Math.hypot(dx,dz)*gridStep,slope=(neighbor.height-cell.height)/distance;
   cell.neighbors.push({id:neighbor.id,cost:distance*(1+slope*slope*5)+(neighbor.rough?13:0)});
  }
 }
 return {cells,obstacles};
}

export function plotRoute(grid,start,goal){
 const {cells,obstacles}=grid;
 function closest(point,connect){
  let best=null,bestDistance=Infinity;
  for(const cell of cells){
   const d=(cell.x-point.x)**2+(cell.z-point.z)**2;
   if(d>=bestDistance||!cell.open)continue;
   if(connect&&!clearSegment(obstacles,point,cell,true))continue;
   best=cell;bestDistance=d;
  }
  return best;
 }
 const startCell=closest(start,true),exact=clearSegment(obstacles,goal,goal);
 const endCell=closest(goal,exact),origin={x:start.x,z:start.z};
 if(!startCell||!endCell)return [origin];
 const pending=new Set([startCell.id]),prev=new Int16Array(cells.length).fill(-1),cost=new Float64Array(cells.length).fill(Infinity);
 cost[startCell.id]=0;
 const heuristic=id=>Math.hypot(cells[id].x-endCell.x,cells[id].z-endCell.z);
 let reached=startCell;
 while(pending.size){
  let current=-1,best=Infinity;
  for(const id of pending){const estimate=cost[id]+heuristic(id);if(estimate<best){current=id;best=estimate}}
  const cell=cells[current];pending.delete(current);
  if(heuristic(current)<heuristic(reached.id))reached=cell;
  if(current===endCell.id)break;
  for(const edge of cell.neighbors){
   const nextCost=cost[current]+edge.cost;
   if(nextCost>=cost[edge.id])continue;
   cost[edge.id]=nextCost;prev[edge.id]=current;pending.add(edge.id);
  }
 }
 const reversed=[];
 for(let id=reached.id;id!==-1;id=prev[id])reversed.push({x:cells[id].x,z:cells[id].z});
 const points=[origin,...reversed.reverse()];
 if(reached===endCell&&exact)points.push(goal);
 return points.filter((q,i,a)=>!i||Math.hypot(q.x-a[i-1].x,q.z-a[i-1].z)>.001);
}
