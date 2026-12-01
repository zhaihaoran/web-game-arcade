import {LIMIT} from './land.js';

// The north-up camera and its overlay share the same centre and orthographic scale.
export function drawOverview(canvas,span,pose,goal,route,cursor,showRoute,ghost){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const dpr=Math.min(devicePixelRatio||1,2),pw=Math.round(w*dpr),ph=Math.round(h*dpr);
 if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph}
 const g=canvas.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
 const unit=h/span,x=v=>w*.5+v*unit,y=v=>h*.5+v*unit;
 g.strokeStyle='#56695488';g.lineWidth=1;g.setLineDash([4,5]);
 g.strokeRect(x(-LIMIT),y(-LIMIT),2*LIMIT*unit,2*LIMIT*unit);
 if(showRoute){
  g.beginPath();g.moveTo(x(pose.x),y(pose.z));for(let i=cursor;i<route.length;i++)g.lineTo(x(route[i].x),y(route[i].z));
  g.lineWidth=2.4;g.strokeStyle='#a44a26';g.stroke();g.setLineDash([]);
  g.save();g.translate(x(goal.x),y(goal.z));g.rotate(Math.PI/4);
  g.fillStyle='#b2502a';g.fillRect(-4,-4,8,8);g.strokeStyle='#fff5db';g.lineWidth=1.4;g.strokeRect(-4,-4,8,8);g.restore();
 }
 g.setLineDash([]);
 if(ghost){g.beginPath();g.arc(x(ghost.x),y(ghost.z),7,0,Math.PI*2);g.strokeStyle='#218a80';g.lineWidth=2;g.stroke()}
 g.save();g.translate(x(pose.x),y(pose.z));g.rotate(pose.a);
 g.beginPath();g.arc(0,0,9,0,Math.PI*2);g.fillStyle='#265440';g.fill();
 g.lineWidth=1.8;g.strokeStyle='#fff8e9';g.stroke();
 g.beginPath();g.moveTo(6,0);g.lineTo(-4,4);g.lineTo(-2,0);g.lineTo(-4,-4);g.closePath();g.fillStyle='#fff8e9';g.fill();g.restore();
}
