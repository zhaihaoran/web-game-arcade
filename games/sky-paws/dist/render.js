'use strict';
function landmark(c,stage,x,y,size,alt){
  const s=STAGES[stage];c.save();c.translate(x,y);c.scale(size,size*.87);c.globalAlpha=.68;
  if(stage===0||stage===1){
    oval(c,0,6,29,13,s.far,null);oval(c,0,3,25,11,'#e8d9a6',null);oval(c,0,0,20,9,s.land,null);
    if(alt%2===0){
      shape(c,'M 2 1 Q 8 -8 5 -21',null,s.dark,3);
      for(let i=0;i<5;i++){c.save();c.translate(5,-20);c.rotate((i-2)*.77);shape(c,'M 0 0 Q 2 -11 10 -13 Q 7 -4 0 0Z',s.dark,null);c.restore()}
    }else{
      poly(c,[[-5,-1],[-3,-20],[2,-20],[5,-1]],'#f7e7c6',s.dark,1);poly(c,[[-4,-11],[3,-11],[4,-8],[-4,-8]],'#c3876e',null);poly(c,[[-5,-20],[0,-27],[5,-20]],s.dark,null)
    }
  }else if(stage===2){
    oval(c,0,6,28,7,'#c69365',null);poly(c,[[-26,4],[-15,-18],[-12,-25],[10,-25],[15,-11],[23,4]],'#c08964',null);
    poly(c,[[-12,-25],[10,-25],[16,-16],[-14,-16]],'#deb38a',null);
    shape(c,'M 18 7 L 18 -6 Q 20 -10 22 -6 L 22 0 Q 26 1 26 -4 L 28 -4 Q 30 4 22 4 L 22 7Z','#7d9e82',null)
  }else if(stage===3){
    oval(c,0,7,23,8,s.dark,null);for(let i=0;i<3;i++){c.fillStyle='#817497';c.fillRect(-15+i*11,-i*6-6,10,i*6+13);poly(c,[[-17+i*11,-i*6-6],[-10+i*11,-i*6-15],[-3+i*11,-i*6-6]],'#6f698c',null);oval(c,-10+i*11,0-i*4,1.6,2.3,'#ffe5a3',null)}
  }else{
    poly(c,[[-24,1],[-14,-7],[13,-7],[26,1],[6,21],[-4,25]],'#b78d75',null);oval(c,0,0,23,6,'#e6c599',null);
    for(const i of [-1,0,1]){c.fillStyle='#cfb485';c.fillRect(i*10-3,-16+(i%2)*4,6,16-(i%2)*4);poly(c,[[i*10-5,-15+(i%2)*4],[i*10,-24+(i%2)*4],[i*10+5,-15+(i%2)*4]],'#ad8871',null)}
  }
  c.restore()
}
function pickupArt(c,kind,t){
  const shield=kind==='shield',col=shield?'#63ccd3':'#ffc15b';
  oval(c,0,0,15+Math.sin(t*5),15+Math.sin(t*5),'rgba(255,248,205,.47)',null);
  if(shield){
    shape(c,'M 0 -11 L 10 -7 L 8 3 Q 6 9 0 12 Q -7 8 -9 3 L -10 -7Z',col,INK,2);
    shape(c,'M 0 -7 L 6 -5 Q 6 4 0 8Z','#e0fff0',null)
  }else{
    star(c,0,0,12.4,9.4,8,col,INK,-Math.PI/2,1.8);
    shape(c,'M -5 1 L 0 -5 L 5 1 M -5 6 L 0 0 L 5 6',null,INK,2)
  }
}
function shotArt(c,s){
  c.save();c.translate(s.x,s.y);c.rotate(Math.atan2(s.vy,s.vx)+Math.PI/2);
  if(s.style===0){line(c,0,12,0,-12,'#398e9f',s.r*1.4);line(c,0,12,0,-11,'#8cffff',s.r*.96);line(c,0,10,0,-9,'#fffddd',2)}
  else if(s.style===1){poly(c,[[-3,6],[0,14],[3,6]],'#ffd16e',null);shape(c,'M 0 -9 Q 5 -5 3 4 L 6 8 L 0 6 L -6 8 L -3 4 Q -5 -5 0 -9Z','#fff0b6',INK,1.5);poly(c,[[-3,-4],[0,-9],[3,-4]],'#ed825a',null)}
  else {oval(c,0,1,3.6,7.5,'#d1aaed','#806398',1.2);oval(c,0,-1,1.3,4.2,'#ffefdd',null)}
  c.restore()
}
function hazardArt(c,b){
  c.save();c.translate(b.x,b.y);const r=b.r;
  if(b.kind==='bubble'){
    const rad=r*(1+b.t*.45);oval(c,0,0,rad,rad,'#9fe3e8','#8e4961',2.2);oval(c,-rad*.30,-rad*.4,rad*.28,rad*.16,'#fffbe7',null,-.55);
    oval(c,rad*.48,rad*.4,1.7,1.7,'#f5dece',null)
  }else if(b.kind==='seed'){
    c.rotate(b.t*6);star(c,0,0,9,5.4,6,'#f2ac63','#894b53',-.8,1.7);oval(c,0,0,3.2,3.2,'#b77558',null)
  }else if(b.kind==='ink'){
    oval(c,0,0,r,r*1.08,'#69527e','#f7bdcf',1.4);oval(c,-1.5,-2,1.6,1.2,'#fff0eb',null)
  }else if(b.kind==='gear'){
    const hold=b.t>.78&&b.t<.78+b.hold;
    if(hold){line(c,0,0,Math.cos(b.launch)*24,Math.sin(b.launch)*24,'#a64544',2);line(c,0,0,Math.cos(b.launch)*18,Math.sin(b.launch)*18,'#fff7ce',1)}
    star(c,0,0,8.2,6.2,8,'#efb75d','#934d40',hold?0:b.t*3,1.7);oval(c,0,0,2,2,'#fff4c8',null)
  }else if(b.kind==='spark'){star(c,0,0,6.5,3.5,4,'#ffdd75','#a05249',.2+b.t*3,1.4)}
  else{oval(c,0,0,r,r,b.kind==='bead'?'#f4bcc7':'#fa937d','#8c414a',1.6);oval(c,-1,-1.5,1.8,1.4,'#fff1d6',null)}
  c.restore()
}
function obstacleArt(c,o,t){
  c.save();
  if(o.age<o.warning){
    const y=31+Math.sin(o.age*9)*2;
    c.translate(o.base,y);
    shape(c,'M -9 -7 L 9 -7 L 0 6 Z','#ffe1a0','#904631',1.7);
    line(c,0,-4,0,-1,'#904631',1.8);oval(c,0,1.6,.8,.8,'#904631',null);
    c.restore();return
  }
  c.translate(o.x,o.y);
  if(o.kind==='balloon'){
    c.rotate(Math.sin(o.age*2)*.08);
    line(c,-9,10,-5,25,INK,1.6);line(c,9,10,5,25,INK,1.6);
    shape(c,'M -7 22 L 7 22 L 5 29 L -5 29Z','#b58a58',INK,1.8);
    oval(c,0,-1,21,20,'#f3d397',INK,2.4);
    shape(c,'M -20 -6 Q -4 -3 18 -12 Q 21 -8 21 -2 Q 1 7 -20 4Z','#d97155',null);
    shape(c,'M -9 -18 Q -17 -4 -10 13 M 6 -19 Q 17 -6 11 13',null,'#845b4a',1);
    oval(c,-8,-11,4.6,2.4,'#fff2c9',null,-.5)
  }else if(o.kind==='rock'){
    c.rotate(Math.sin(o.age*.7)*.13);
    poly(c,[[-23,-4],[-14,-19],[5,-24],[19,-12],[24,4],[10,20],[-8,23],[-22,13]],'#b88969',INK,2.5);
    poly(c,[[-21,-4],[-13,-17],[5,-21],[12,-11],[1,-2],[-12,3]],'#dfb583',null);
    poly(c,[[1,-2],[12,-11],[21,3],[9,17],[-2,12]],'#956f64',null);
    shape(c,'M -17 9 L -9 5 L -2 12 M 6 -18 L 1 -11 L 5 -8',null,'#795e51',1.7)
  }else if(o.kind==='wheel'){
    c.rotate(o.age*1.5);star(c,0,0,24,18.5,12,'#d99e56',INK,0,2.4);
    oval(c,0,0,15.5,15.5,'#f4d599',INK,1.4);
    for(let i=0;i<3;i++){const a=i*TAU/3;oval(c,9*Math.cos(a),9*Math.sin(a),3,3,'#726b57',null)}
    oval(c,0,0,4.5,4.5,'#8d7863',INK,1.4)
  }else{
    if(o.fuse!==null){
      c.setLineDash([4,4]);oval(c,0,0,22+(1-o.fuse/.82)*9,22+(1-o.fuse/.82)*9,null,'#8b393a',1.6);c.setLineDash([])
    }
    const lamp=o.fuse!==null&&Math.cos(t*22)>0?'#fff2a4':'#ef725a';
    for(let i=0;i<8;i++){const a=i*TAU/8;line(c,Math.cos(a)*11,Math.sin(a)*11,Math.cos(a)*18,Math.sin(a)*18,INK,3.6)}
    oval(c,0,0,14.5,14.5,'#4e6570',INK,2.2);
    oval(c,0,-1,8,7, '#ebbc79',INK,1.4);oval(c,0,-1,5.4,4.9,lamp,INK,1.2);oval(c,-1.5,-3,1.8,1.4,'#fff1d4',null);
    line(c,-6,9,5,9,'#91a99c',1.6)
  }
  if(o.blink>0)oval(c,0,0,o.r*.8,o.r*.8,'rgba(255,246,190,.33)',null);
  c.restore()
}
function renderFlight(c,f){
  const t=f.time,stage=f.stage,scroll=t*25;
  scenic(c,stage,FW,FH,scroll);
  for(let i=0;i<5;i++){const y=((i*168+scroll*1.13)%(FH+150))-70;const x=i%2?FW-26-(i*17)%58:24+(i*29)%43;landmark(c,stage,x,y,.85+(i%3)*.19,i)}
  for(const z of f.storms){
    c.save();const live=z.t>=z.wait;c.fillStyle=live?'rgba(255,218,83,.88)':'rgba(194,71,65,.16)';c.fillRect(z.x-z.w/2,0,z.w,FH);
    if(live){
      c.beginPath();for(let y=0;y<FH+25;y+=19){const x=z.x+Math.sin(y*34+Math.floor(t*22))*z.w*.35;if(y)c.lineTo(x,y);else c.moveTo(x,y)}paint(c,null,'#fffce3',5)
    }else{c.setLineDash([7,6]);line(c,z.x-z.w/2,0,z.x-z.w/2,FH,'#bc5d57',1.5);line(c,z.x+z.w/2,0,z.x+z.w/2,FH,'#bc5d57',1.5)}
    c.restore()
  }
  for(const b of f.shots)shotArt(c,b);
  for(const o of f.obstacles)if(!o.dead)obstacleArt(c,o,t);
  for(const item of f.items){c.save();c.translate(item.x,item.y);pickupArt(c,item.kind,t);c.restore()}
  for(const e of f.enemies){
    if(e.dead)continue;c.save();c.translate(e.x,e.y);c.rotate(Math.sin(e.t*2+e.seed)*.11);mobArt(c,e.kind,t+e.seed);
    if(e.blink>0)oval(c,0,0,12,12,'rgba(255,246,208,.48)',null);c.restore()
  }
  if(f.boss&&!f.boss.dead){
    const b=f.boss,charging=b.fire<.50&&f.phase==='boss';c.save();c.translate(b.x,b.y);
    if(charging){c.setLineDash([4,7]);oval(c,0,0,53,48,null,'rgba(255,241,169,.93)',2.6);c.setLineDash([])}
    c.scale(1.16,1.16);bossArt(c,STAGES[stage].kind,t,charging);if(b.blink>0)oval(c,0,0,24,22,'rgba(255,238,179,.29)',null);c.restore()
  }
  const p=f.player;
  if(f.hp>0){
    c.save();c.translate(p.x,p.y);
    if(f.shield){oval(c,0,0,29,31,'rgba(128,242,229,.22)','#e6fff2',2.4);oval(c,0,0,31.5,33.5,null,'#53afb9',1)}
    if(p.inv>0)c.globalAlpha=.54+.46*Math.abs(Math.cos(t*13));
    playerArt(c,t,p.bank,f.planeId);c.restore()
  }
  for(const b of f.hostile)hazardArt(c,b);
  if(f.hp>0){oval(c,p.x,p.y,2.8,2.8,'#fff4b3','#965438',1)}
  for(const e of f.effects){c.globalAlpha=e.life/e.max;star(c,e.x,e.y,e.r,e.r*.45,4,e.color,null,e.life*6)}
  c.globalAlpha=1;
  for(const e of f.rings){const k=e.age/.65;c.globalAlpha=1-k;const r=Math.max(.15,e.size*(1-(1-k)**2));oval(c,e.x,e.y,r,r,null,e.color,Math.max(1,6*(1-k)))}
  c.globalAlpha=1;
  for(const label of f.floaters){
    c.save();c.globalAlpha=Math.min(1,label.life*2);c.fillStyle=label.color;c.strokeStyle=INK;c.lineWidth=2.2;c.font='bold 12px monospace';c.textAlign='center';c.strokeText(label.text,label.x,label.y);c.fillText(label.text,label.x,label.y);c.restore()
  }
  if(f.flash>0){c.fillStyle='rgba(255,246,199,'+Math.min(.24,f.flash)+')';c.fillRect(0,0,FW,FH)}
}
