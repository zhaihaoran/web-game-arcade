'use strict';
// The flight sprites and the illustrated route cards share the same drawing primitives.
function paint(c,fill,stroke=INK,width=2.8){
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineJoin='round';c.lineCap='round';c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
const spritePaths=new Map();
function shape(c,path,fill,stroke=INK,width=2.8){
  let p=spritePaths.get(path);
  if(!p){p=new Path2D(path);spritePaths.set(path,p)}
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';c.stroke(p)}
}
function oval(c,x,y,rx,ry,fill,stroke=INK,width=2.8,rot=0){
  c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);paint(c,fill,stroke,width)
}
function poly(c,points,fill,stroke=INK,width=2.8){
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();paint(c,fill,stroke,width)
}
function line(c,x1,y1,x2,y2,color=INK,width=2){
  c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);paint(c,null,color,width)
}
function star(c,x,y,outer,inner,points,fill,stroke=INK,rot=-Math.PI/2,width=2){
  const v=[];for(let i=0;i<points*2;i++){const a=rot+i*Math.PI/points,r=i%2?inner:outer;v.push([x+r*Math.cos(a),y+r*Math.sin(a)])}poly(c,v,fill,stroke,width)
}
function eye(c,x,y,r=5,look=0){
  oval(c,x,y,r*.76,r,INK,null);oval(c,x-r*.16+look,y-r*.43,r*.25,r*.25,'#fff9e6',null)
}
function cheeks(c,w,y){
  oval(c,-w,y,4.3,2.4,'#f59c87',null);oval(c,w,y,4.3,2.4,'#f59c87',null)
}
function goggles(c,y=-14,w=13){
  line(c,-28,y,28,y,'#664734',5);
  for(const side of [-1,1]){oval(c,side*w,y,10,7.7,'#e9ad4e');oval(c,side*w,y,6.2,4.9,'#72c5ce',null);line(c,side*w-2,y-1,side*w+1,y-3,'#e6ffed',1.6)}
}
function propeller(c,x,y,t,size=12){
  const d=Math.cos(t*32)*size;line(c,x-d,y-1,x+d,y+1,'#f4f2dc',4);oval(c,x,y,2.8,2.8,'#eeb75a',INK,1.4)
}
function bossArt(c,kind,t=0,charge=false){
  const cream='#fff0c8',orange='#ed9c45',teal='#79c6ba',red='#e16b4d';
  c.save();c.rotate(Math.sin(t*1.6)*.035);
  if(kind==='puffer'){
    const puff=charge?1.09:1+Math.sin(t*3)*.018;c.scale(puff,puff);
    for(const s of [-1,1]){
      c.save();c.scale(s,1);
      shape(c,'M 23 1 Q 45 -19 50 -10 Q 57 -2 42 12 L 28 15 Z','#e8a146');
      shape(c,'M 36 5 L 47 -6 M 38 9 L 46 4',null,'#b97a43',1.8);c.restore()
    }
    for(let i=0;i<10;i++){let a=i*TAU/10;poly(c,[[27*Math.cos(a-.2),25*Math.sin(a-.2)],[36*Math.cos(a),32*Math.sin(a)],[27*Math.cos(a+.2),25*Math.sin(a+.2)]],'#e79845')}
    oval(c,0,1,31,27,'#f4be57');oval(c,0,10,26,15,'#ffe1a0',null);
    shape(c,'M -23 -16 Q -21 -39 2 -40 Q 24 -40 26 -17 Q 1 -25 -23 -16Z','#765749');
    goggles(c,-20,12);eye(c,-11,-2);eye(c,10,-2);cheeks(c,21,6);
    oval(c,0,10,charge?8:5,charge?9:4.5,red);oval(c,0,10,2,2.5,'#68473c',null);
    [-18,-10,12,19].forEach((x,i)=>oval(c,x,15+i%2*2,1.2,1.3,'#c19352',null));
  }else if(kind==='crab'){
    for(const s of [-1,1]){
      c.save();c.scale(s,1);for(let i=0;i<3;i++)shape(c,'M 17 '+(8+i*5)+' Q 37 '+(6+i*5)+' 41 '+(14+i*5),null,'#794d47',3.8);
      c.translate(0,charge?-6:0);
      shape(c,'M 17 6 Q 36 9 40 -9 L 36 -16 Q 27 -2 16 -5Z',red);
      shape(c,'M 32 -8 Q 19 -15 29 -33 L 37 -22 L 45 -39 Q 56 -27 49 -14 Q 42 -5 32 -8Z',charge?'#ffca53':'#fa9168');
      line(c,43,-16,48,-23,'#ffe0ab',2);c.restore()
    }
    oval(c,0,6,26,20,'#ef7f60');shape(c,'M -24 8 Q 0 23 25 8 Q 20 27 0 27 Q -18 26 -24 8Z','#ffd393');
    for(const s of [-1,1]){line(c,s*12,-5,s*15,-16,INK,6);oval(c,s*15,-16,7.3,7.5,cream);eye(c,s*15,-15,3.8)}
    shape(c,'M -8 9 Q 0 17 8 8',null,INK,2.8);
    star(c,0,-5,5,2.8,5,'#ffe478',null);cheeks(c,17,7)
  }else if(kind==='cactus'){
    for(const s of [-1,1]){c.save();c.scale(s,1);shape(c,'M 16 15 Q 38 21 41 1 L 41 -10 Q 39 -18 33 -12 L 32 -1 Q 32 5 20 3Z','#66b79a');c.restore()}
    oval(c,0,1,24,29,'#80c8a1');shape(c,'M -18 5 Q -17 16 -13 21 M 18 -4 Q 23 9 15 18',null,'#469d83',1.8);
    shape(c,'M -39 -17 Q -35 -26 -22 -22 Q -19 -47 -4 -39 Q 5 -34 13 -39 Q 23 -41 24 -21 Q 41 -25 43 -16 Q 4 -5 -39 -17Z','#c3824b');
    shape(c,'M -23 -23 Q 1 -15 23 -24 L 24 -18 Q 0 -12 -24 -18Z','#df7250');
    eye(c,-8,0,4.3);eye(c,10,-1,4.4);cheeks(c,16,5);
    shape(c,'M -19 15 Q -3 20 21 12 L 9 29 L -1 24 L -12 31Z',red);
    star(c,9,18,5.4,2.8,5,'#ffdc66',INK,0,1);shape(c,'M -4 8 Q 0 10 5 7',null,INK,2)
  }else if(kind==='squid'){
    for(let i=-2;i<=2;i++){
      c.save();c.translate(i*10,15);c.rotate(Math.sin(t*3+i)*.18);
      shape(c,'M -6 -4 Q -11 8 -3 15 Q 2 21 -1 27 Q 11 23 8 14 Q 2 4 6 -3Z',i%2?'#9584b9':'#b19acb');c.restore()
    }
    shape(c,'M -28 12 Q -33 -16 -8 -30 Q 0 -38 7 -32 Q 34 -16 28 12 Q 21 26 0 22 Q -20 25 -28 12Z','#b29acb');
    shape(c,'M -28 -10 L -35 -29 Q -22 -22 -14 -34 Q 0 -49 16 -34 Q 23 -26 37 -32 L 28 -12 Q -2 -20 -28 -10Z','#3f566b');
    star(c,1,-29,6,3.5,5,'#efc16b',null);line(c,-22,-10,14,7,INK,2);eye(c,-11,4,5);oval(c,12,4,7.5,6.4,INK);
    cheeks(c,21,11);shape(c,'M -5 13 Q 0 18 7 11',null,INK,2)
  }else{
    for(const s of [-1,1]){
      c.save();c.scale(s,1);
      shape(c,'M 15 -7 Q 37 -8 49 -24 Q 54 -6 43 4 L 47 4 Q 39 18 22 21Z','#c99152');
      shape(c,'M 26 11 Q 37 8 44 -1 M 28 5 Q 40 1 46 -8',null,'#f6cd80',2.6);c.restore()
    }
    shape(c,'M -27 -8 L -30 -34 L -13 -24 Q 0 -30 14 -24 L 30 -34 L 27 -5 Q 36 24 2 31 Q -31 28 -27 -8Z','#a9754b');
    for(const s of [-1,1]){oval(c,s*12,-4,14,14,'#e7bd70');oval(c,s*12,-4,10,10,cream);eye(c,s*12,-4,5.4)}
    poly(c,[[-5,3],[5,3],[0,10]],'#e89340');oval(c,0,19,10,9,'#f5dfab');line(c,0,19,0,13,INK,1.8);line(c,0,19,5,18,INK,1.8);
    shape(c,'M -11 -24 L -15 -39 L -5 -34 L 0 -43 L 7 -34 L 15 -40 L 12 -24Z','#efbb51')
  }
  c.restore()
}
function mobArt(c,kind,t){
  const flap=Math.sin(t*8)*3;
  if(kind==='bee'||kind==='beetle'||kind==='star'||kind==='owlet'||kind==='ghost'){
    for(const s of [-1,1]){c.save();c.scale(s,1);oval(c,15,-4+flap,11,5.6,kind==='beetle'?'#e1a178':'#d4eee2',INK,1.9,-.42);c.restore()}
  }
  switch(kind){
    case 'bee':
      oval(c,0,1,13,15,'#f2c45e');shape(c,'M -12 4 Q 0 10 12 4 L 11 9 Q 1 15 -10 10Z',INK,null);gogMini(c);break;
    case 'gull':
    case 'bat':{
      const bat=kind==='bat';
      for(const s of [-1,1]){c.save();c.scale(s,1);c.rotate(flap*.04);shape(c,bat?'M 5 1 Q 15 -19 27 -14 L 24 1 Q 18 -5 15 5 Q 9 0 6 9Z':'M 4 2 Q 15 -7 28 -7 Q 21 2 12 6 Q 10 11 3 10Z',bat?'#8984b7':'#ece9d6',INK,2);c.restore()}
      oval(c,0,1,11,12,bat?'#9e90c4':'#fff2d8');if(bat){poly(c,[[-10,-4],[-11,-15],[-3,-9]],'#c9a6c6',INK,1.5);poly(c,[[3,-9],[11,-15],[10,-4]],'#c9a6c6',INK,1.5)}else poly(c,[[-3,4],[4,4],[1,9]],'#edaa54',INK,1.4);break}
    case 'fish':
      poly(c,[[10,-3],[23,-12],[21,10],[10,5]],'#edaa70');oval(c,0,0,15,10,'#86cdc3');poly(c,[[-3,-8],[3,-16],[9,-8]],'#efa676',INK,1.8);break;
    case 'jelly':
      for(let i=-1;i<2;i++)shape(c,'M '+(i*7)+' 5 q -4 5 1 12',null,'#886c9d',3);
      shape(c,'M -17 6 Q -16 -16 0 -15 Q 16 -16 17 6 Q 12 11 7 7 Q 1 12 -6 7 Q -12 11 -17 6Z','#e1aec7',INK,2);break;
    case 'bud':
      oval(c,0,1,13,15,'#7dbd88');star(c,6,-13,6,3,5,'#ed967c',INK,-1.5,1.5);break;
    case 'beetle':
      oval(c,0,0,14,15,'#db9155');line(c,0,-13,0,-3,INK,2);poly(c,[[-3,-12],[0,-22],[4,-12]],'#ebb772',INK,1.8);break;
    case 'ghost':
      shape(c,'M -13 9 Q -16 -14 -1 -15 Q 15 -16 15 11 L 9 8 L 3 15 L -3 10 L -9 14Z','#e9dbd6',INK,2);break;
    case 'star':
      star(c,0,0,19,11,5,'#edbc60',INK,-1.58,2);break;
    case 'owlet':
      shape(c,'M -12 -3 L -16 -16 L -6 -11 Q 0 -14 6 -11 L 15 -16 L 12 -3 Q 18 13 0 16 Q -17 13 -12 -3Z','#be946a',INK,2);oval(c,0,0,10,7,'#f9ddb0',null);break
  }
  if(kind!=='bee'){eye(c,-4.5,0,2.8);eye(c,4.5,0,2.8);if(kind!=='gull')shape(c,'M -2 6 Q 0 8 3 5',null,INK,1.2)}
}
function gogMini(c){
  line(c,-12,-3,12,-3,INK,3);
  for(const s of [-1,1]){oval(c,s*5,-3,5,4.5,'#c6e8dc',INK,1.5);eye(c,s*5,-2,2)}
}
function playerArt(c,t,bank=0,planeId=0){
  c.save();c.rotate(bank*.12);
  if(planeId===0){
    shape(c,'M -5 9 L -13 23 Q -13 26 -8 24 L 0 22 L 9 24 Q 14 26 13 22 L 5 9Z','#df6146',INK,2);
    shape(c,'M -5 -9 Q -14 -5 -26 3 Q -30 7 -25 12 L -5 8 L 6 8 L 25 12 Q 31 8 26 3 Q 17 -2 6 -9Z','#ea6950',INK,2);
    for(const s of [-1,1]){poly(c,[[s*19,0],[s*23,2],[s*19,11],[s*15,10]],'#ffe6af',null);line(c,s*11,-5,s*11,-10,INK,2.5)}
    oval(c,0,0,8,22,'#ee7754',INK,2);
    propeller(c,0,-21,t,15)
  }else if(planeId===1){
    // Twin booms, a tail bridge and underwing tracking pods.
    shape(c,'M -19 14 Q 0 18 19 14 L 20 19 Q 0 24 -20 19Z','#80b7a4',INK,1.7);
    shape(c,'M 0 -12 Q 12 -10 30 -3 L 32 3 Q 29 8 15 6 L 0 4 L -15 6 Q -29 8 -32 3 L -30 -3 Q -12 -10 0 -12Z','#76b7a4',INK,2);
    for(const side of [-1,1]){
      c.save();c.scale(side,1);
      shape(c,'M 11 -11 Q 15 -19 18 -11 Q 21 -3 17 6 L 16 18 L 12 20 L 12 5 Q 9 -1 11 -11Z','#4d978d',INK,1.6);
      propeller(c,14,-12,t,8.5);
      shape(c,'M 23 -4 Q 25 -12 27 -4 L 27 5 L 23 6Z','#fae3a5',INK,1.4);
      line(c,22,4,27,4,'#cc7854',2);c.restore()
    }
    shape(c,'M 0 -22 Q 8 -15 8 -1 Q 8 11 0 17 Q -8 11 -8 -1 Q -8 -15 0 -22Z','#70b7ac',INK,2);
    line(c,0,-17,0,-10,'#ffedbd',2.5)
  }else{
    // A compact biplane with two stacked wings and a row of spread barrels.
    shape(c,'M -5 12 L -13 19 Q -15 23 -10 23 L 0 20 L 10 23 Q 15 23 13 19 L 5 12Z','#de9e41',INK,1.8);
    shape(c,'M -21 4 Q 0 0 21 4 L 21 11 Q 0 15 -21 11Z','#d89547',INK,1.8);
    for(const side of [-1,1]){
      line(c,side*18,-6,side*15,10,INK,2);line(c,side*12,-6,side*19,9,INK,1.5);
      for(const x of [17,21])line(c,side*x,-7,side*x,-13,'#465356',2.6)
    }
    shape(c,'M -25 -9 Q 0 -13 25 -9 Q 29 -6 25 0 Q 0 3 -25 0 Q -29 -6 -25 -9Z','#f3c262',INK,2);
    for(const side of [-1,1]){line(c,side*19,-8,side*19,-1,'#f8ebbf',3);line(c,side*13,-9,side*13,0,'#696451',2)}
    oval(c,0,0,9.2,19,'#eeb855',INK,2);line(c,-6,10,6,10,'#836644',3.2);propeller(c,0,-18,t,13)
  }
  oval(c,0,0,5.6,10,'#774f44',INK,1.5);
  poly(c,[[-6,0],[-6,-8],[-1,-4]],'#e49b56',INK,1.4);poly(c,[[1,-4],[6,-8],[6,0]],'#e49b56',INK,1.4);
  oval(c,0,0,6,5.6,'#f3c890',INK,1.3);line(c,-4,-1,4,-1,'#774c37',1.7);oval(c,-2,-1,1.7,1.3,'#a2d5d5',null);oval(c,2,-1,1.7,1.3,'#a2d5d5',null);
  shape(c,'M 4 3 Q 8 0 12 5 L 9 7 Q 7 5 4 5Z','#d14d3c',INK,.9);
  c.restore()
}
function planePortrait(canvas,planeId){
  const w=440,h=174,c=canvas.getContext('2d'),plane=PLANES[planeId];
  canvas.width=w;canvas.height=h;c.fillStyle=plane.paper;c.fillRect(0,0,w,h);
  c.save();c.globalAlpha=.15;
  for(let x=0;x<w;x+=22)line(c,x,0,x,h,plane.paint,1);
  for(let y=0;y<h;y+=22)line(c,0,y,w,y,plane.paint,1);
  c.setLineDash([7,6]);oval(c,w/2,h/2,96,60,null,plane.paint,2);c.restore();
  c.save();c.translate(w/2,h/2);c.rotate(-.28);
  oval(c,9,14,71,44,'rgba(50,57,53,.12)',null);
  c.scale(2.65,2.65);playerArt(c,.02,0,planeId);c.restore()
}
function cloud(c,x,y,w,fill){
  c.save();c.translate(x,y);c.scale(w/100,w/100);
  shape(c,'M -49 8 Q -42 -2 -30 1 Q -31 -11 -18 -12 Q -10 -30 6 -22 Q 17 -20 21 -11 Q 34 -16 39 -2 Q 50 -3 53 8Z',fill,null);c.restore()
}
function scenic(c,stage,w,h,scroll=0,card=false){
  const s=STAGES[stage];const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,s.sky);g.addColorStop(1,s.far);c.fillStyle=g;c.fillRect(0,0,w,h);
  const unit=card?w/210:w/330;
  if(card){
    oval(c,w*.75,h*.22,h*.16,h*.16,'#fff0b8',null);
    cloud(c,w*.19,h*.30,w*.43,'#f6ebcf');cloud(c,w*.91,h*.50,w*.32,'#f2e3c6');cloud(c,w*.4,h*.47,w*.24,'#f9efd9')
  }
  const horizon=card?h*.78:h*.26, tide=card?0:Math.sin(scroll*.009)*4;
  c.save();c.translate(0,tide);
  c.beginPath();c.moveTo(0,horizon);
  for(let i=0;i<=24;i++){
    let y=horizon-(.25+.6*Math.pow(Math.sin(i*1.26+stage),2))*(card?h*.16:26);
    if(stage===2||stage===4)y=Math.round(y/(unit*9))*unit*9;
    c.lineTo(i*w/24,y)
  }
  c.lineTo(w,h);c.lineTo(0,h);c.closePath();paint(c,s.land,null);
  c.fillStyle=s.sea;c.fillRect(0,horizon+4,w,h);c.restore();
  if(card){
    c.save();c.translate(w*.14,h*.81);c.scale(unit,unit);
    if(stage===0||stage===1){shape(c,'M -19 0 Q -8 -9 6 -5 L 21 0Z',s.dark,null);poly(c,[[-8,-4],[-6,-27],[1,-27],[4,-4]],'#f3dfb6',s.dark,1);poly(c,[[-7,-16],[2,-16],[2,-12],[-7,-12]],'#d87559',null);poly(c,[[-10,-26],[-3,-34],[5,-26]],s.dark,null)}
    else if(stage===2){shape(c,'M -3 0 L -3 -27 Q 0 -32 3 -27 L 3 -15 Q 10 -14 10 -23 L 14 -23 Q 17 -8 3 -9 L 3 0Z',s.dark,null)}
    else {for(let i=0;i<3;i++){const x=i*9;c.fillStyle=s.dark;c.fillRect(x,-10-i*6,8,10+i*6);poly(c,[[x-2,-10-i*6],[x+4,-17-i*6],[x+10,-10-i*6]],s.dark,null)}}
    c.restore()
  }
  const drift=card?0:scroll*.7;
  for(let i=0;i<(card?11:28);i++){
    const x=((i*137.3+stage*41)%401)/401*w;
    const zone=h-horizon;const y=horizon+((i*53+drift)%zone+zone)%zone;
    line(c,x,y,x+(card?9:13)+(i%4)*6,y,'rgba(255,248,215,.35)',card?1.4:2)
  }
  if(!card){
    for(let i=0;i<10;i++){
      const y=((i*113+scroll*.93)%(h+120))-72;
      const x=i%2?w-(i*41%68):i*29%56;
      cloud(c,x,y,67+(i%3)*22,'rgba(255,248,225,.31)')
    }
  }
}
function drawCard(canvas,stage){
  const c=canvas.getContext('2d'),w=400,h=208;canvas.width=w;canvas.height=h;
  scenic(c,stage,w,h,0,true);
  c.save();c.translate(w*.57,h*.50);const scale=[1.99,1.91,1.97,1.90,1.96][stage];c.scale(scale,scale);c.rotate([-.11,.065,-.07,.09,-.05][stage]);bossArt(c,STAGES[stage].kind,0);c.restore();
  c.save();c.globalAlpha=.15;for(let x=5;x<w;x+=9)for(let y=4;y<h;y+=9){if(x+y<h*.64||x+y>w+h*.68)oval(c,x,y,1.2,1.2,INK,null)}c.restore()
}
function drawMark(canvas){
  const c=canvas.getContext('2d');canvas.width=104;canvas.height=84;c.scale(2,2);c.translate(26,21);
  for(const s of [-1,1]){c.save();c.scale(s,1);shape(c,'M 9 -5 L 25 -10 L 22 -4 L 18 -3 L 20 -1 L 13 3 L 10 3Z','#efae51',INK,1.6);c.restore()}
  oval(c,0,1,14,14,'#e3684a',INK,1.7);shape(c,'M -9 0 L -10 -9 L -4 -5 Q 0 -7 4 -5 L 10 -9 L 9 1 Q 12 8 0 11 Q -12 8 -9 0Z','#f7dca3',INK,1.35);
  line(c,-9,0,9,0,INK,2);for(const s of [-1,1])oval(c,s*4,0,3.7,3,'#91d0d1',INK,1.3);poly(c,[[-2,5],[2,5],[0,7]],INK,null)
}
