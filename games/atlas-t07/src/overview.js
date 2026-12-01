import {LIMIT} from './land.js';

function prepareCanvas(canvas){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return null;
 const dpr=Math.min(devicePixelRatio||1,2),pw=Math.round(w*dpr),ph=Math.round(h*dpr);
 if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph}
 const g=canvas.getContext('2d');g.setTransform(pw/w,0,0,ph/h,0,0);
 return {g,w,h};
}

// North is up on both maps. Only the vehicle arrow turns as the player drives.
function drawMarkers(g,x,y,pose,goal,route,cursor,showRoute,ghost,scale){
 g.setLineDash([]);
 if(showRoute){
  g.beginPath();g.moveTo(x(pose.x),y(pose.z));for(let i=cursor;i<route.length;i++)g.lineTo(x(route[i].x),y(route[i].z));
  g.setLineDash([4*scale,4*scale]);g.lineWidth=2.4*scale;g.strokeStyle='#a44a26';g.stroke();g.setLineDash([]);
  g.save();g.translate(x(goal.x),y(goal.z));g.scale(scale,scale);g.rotate(Math.PI/4);
  g.fillStyle='#b2502a';g.fillRect(-4,-4,8,8);g.strokeStyle='#fff5db';g.lineWidth=1.4;g.strokeRect(-4,-4,8,8);g.restore();
 }
 if(ghost){g.beginPath();g.arc(x(ghost.x),y(ghost.z),7*scale,0,Math.PI*2);g.strokeStyle='#218a80';g.lineWidth=2*scale;g.stroke()}
 g.save();g.translate(x(pose.x),y(pose.z));g.scale(scale,scale);g.rotate(pose.a);
 g.beginPath();g.arc(0,0,9,0,Math.PI*2);g.fillStyle='#265440';g.fill();
 g.lineWidth=1.8;g.strokeStyle='#fff8e9';g.stroke();
 g.beginPath();g.moveTo(6,0);g.lineTo(-4,4);g.lineTo(-2,0);g.lineTo(-4,-4);g.closePath();g.fillStyle='#fff8e9';g.fill();g.restore();
}

export function drawOverview(canvas,span,pose,goal,route,cursor,showRoute,ghost){
 const frame=prepareCanvas(canvas);if(!frame)return;
 const {g,w,h}=frame,unit=h/span,x=v=>w*.5+v*unit,y=v=>h*.5+v*unit;
 g.clearRect(0,0,w,h);g.strokeStyle='#56695488';g.lineWidth=1;g.setLineDash([4,5]);
 g.strokeRect(x(-LIMIT),y(-LIMIT),2*LIMIT*unit,2*LIMIT*unit);
 drawMarkers(g,x,y,pose,goal,route,cursor,showRoute,ghost,1);
}

export function makeCornerMap(button){
 const ground=button.querySelector('.map-ground'),markers=button.querySelector('.map-markers');
 let lastChart,lastRevision=-1,lastWidth=0;
 function draw(land,field,contours,pose,goal,route,cursor,showRoute,ghost){
  const frame=prepareCanvas(markers);if(!frame)return;
  const {w,h,g}=frame;
  // Fit the diagonal of the entire driving area inside the circle, including the edge markers.
  const unit=Math.min(w/land.span,(w-16)/(2*Math.SQRT2*LIMIT));
  const x=v=>w/2+v*unit,y=v=>h/2+v*unit;
  const chart=contours?land.charts.chart:land.charts.plain,revision=field.revision+land.revision;
  if(lastChart!==chart||lastRevision!==revision||lastWidth!==markers.width){
   const {g:base}=prepareCanvas(ground);
   base.fillStyle='#bcc2ac';base.fillRect(0,0,w,h);base.imageSmoothingQuality='high';
   base.drawImage(chart,x(-land.extent),y(-land.extent),land.span*unit,land.span*unit);
   for(const b of field.buildings){
    const left=x(b.bounds.min.x),top=y(b.bounds.min.z);
    const width=(b.bounds.max.x-b.bounds.min.x)*unit,height=(b.bounds.max.z-b.bounds.min.z)*unit;
    base.fillStyle='#5f685577';base.fillRect(left+.8,top+1,width,height);
    base.fillStyle=b.broken?'#aa9981':'#7e8873';base.fillRect(left,top,width,height);
    base.strokeStyle=b.broken?'#c3b39a':'#e2e2c9';base.lineWidth=.65;base.strokeRect(left,top,width,height);
   }
   lastChart=chart;lastRevision=revision;lastWidth=markers.width;
  }
  g.clearRect(0,0,w,h);
  drawMarkers(g,x,y,pose,goal,route,cursor,showRoute,ghost,Math.min(.82,Math.max(.63,w/198)));
 }
 return {draw};
}
