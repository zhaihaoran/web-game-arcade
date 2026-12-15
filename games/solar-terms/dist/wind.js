'use strict';

// Small foreground paintings are made once. Petals, osmanthus-coloured
// gingko, willow, snow and plum blossom share the same wind trajectories.
function miniature(name) {
  const tile=surface(128,128), g=tile.getContext('2d');
  g.translate(64,64);
  const paint=(shape,colors,stroke)=>{
    const path=new Path2D(shape);
    if(colors){
      const ink=g.createLinearGradient(-12,-48,18,45);
      colors.forEach((c,i)=>ink.addColorStop(i/(colors.length-1),c));
      g.fillStyle=ink;
      g.fill(path);
    }
    if(stroke){g.lineWidth=1.1;g.strokeStyle=stroke;g.stroke(path)}
  };
  const rand=stream(6031);
  if(name==='star'||name==='fire'){
    const halo=g.createRadialGradient(0,0,0,0,0,64);
    halo.addColorStop(0,'#fffef2');
    halo.addColorStop(.1,name==='fire'?'#ffff9b':'#fff6bd');
    halo.addColorStop(.26,name==='fire'?'#ffd63195':'#ffcd654a');
    halo.addColorStop(1,'#ffd45200');
    g.fillStyle=halo;g.fillRect(-64,-64,128,128);
    if(name==='star'){
      g.fillStyle='#fff9d6bc';
      for(let j=0;j<2;j++){
        g.rotate(Math.PI*.5);
        g.beginPath();g.ellipse(0,0,1.45,30+j*10,0,0,2*Math.PI);g.fill();
      }
    }
  } else if(name==='flake'){
    for(let j=0;j<6;j++){
      g.rotate(Math.PI/3);
      g.lineWidth=3.8;
      g.lineCap='round';
      g.strokeStyle='#ffffff';
      g.stroke(new Path2D('M0 0V-50M-12-36L0-25L12-36M-7-45L0-37L7-45M0-18L-10-11L0-6'));
    }
  } else if(name==='bloom'||name==='plum'){
    const pink=name==='bloom';
    for(let j=0;j<5;j++){
      g.rotate(Math.PI*.4);
      paint('M0 6C-16 0-41-39-16-49Q-8-52-2-47L1-52C31-55 36-10 0 6Z',pink?
        ['#ffcccc','#f3788d','#cf2956']:['#e53d36','#ae091d','#690d18'],'#c6413f90');
      for(let k=0;k<8;k++){
        g.strokeStyle='#ffdfbd66';g.lineWidth=1;
        g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-10+rand()*20,-17,rand()*32-16,-30-rand()*13);g.stroke();
      }
    }
    for(let i=0;i<25;i++) {
      g.rotate(.65);
      const y=7+rand()*15;
      g.strokeStyle='#fff6d2';g.beginPath();g.moveTo(1,0);g.lineTo(0,y);g.stroke();
      g.fillStyle='#ffc75c';g.beginPath();g.arc(0,y,1.8,0,6.283);g.fill();
    }
  } else if(name==='ginkgo'){
    paint('M0 24Q-22-3-52-14Q-50-26-40-27Q-36-41-23-39Q-12-49-4-42L1-21L4-43Q18-48 24-37Q36-42 41-30Q54-24 52-11Q29-7 0 24Z',
      ['#ffe889','#ebac20','#b55309'],'#c6742377');
    for(let i=-10;i<=10;i++){
      const x=i*4.5;
      paint('M0 24Q'+x*.5+' -8 '+x+' '+(-35+Math.abs(i)*2),null,'#fff6b876');
    }
    paint('M0 23Q-4 44 6 56',null,'#b06a1e');
  } else if(name==='maple'){
    paint('M2 33L-28 46L-25 35L-49 31L-39 26L-59 9L-41 9L-43-2L-21 2L-27-23L-19-19L-24-42L-10-29L-9-36L1-59L9-32L13-38L18-15L36-33L32-18L47-17L28 1L52-1L47 5L59 12L38 20L44 25L19 28L27 39Z',
      ['#bf2015','#ea5421','#f5b535'],'#c72c17b3');
    paint('M10 59Q2 50 2 31L1-48M1 30L-24-22M2 31L31-22M2 31L-44 12M2 31L49 9M1 31L-19 38M1 31L22 34',null,'#a52917ab');
    for(let i=-2;i<=2;i++) paint('M0 '+(i*9)+'l-8 -7 M2 '+(i*9)+'l8 -7',null,'#ffdf78b0');
  } else if(name==='willow'||name==='leaf'){
    paint('M-56 27Q-23-15 15-14Q42-13 59-30Q27 16-7 9Q-33 13-56 27Z',
      name==='willow'?['#d3eb89','#8fa52d','#3d7634']:['#acf0bc','#418b54','#1a5551'],'#496d2f85');
    paint('M-58 29C-10-18 22 7 55-26M-14 1L-7-10M9-5L18-11M-4-3L13 7',null,'#f1edaccc');
  } else {
    paint('M-50 18Q-20-35 24-33Q46-32 50-14L42-7L56-7Q45 40-50 18Z',
      name==='petal'?['#ffc6cc','#ff8a98','#d33853']:['#fff9e6','#ffbfcb','#ed6d7b'],'#ee73817e');
    paint('M-46 18Q-4 0 44-8Q-3 16-46 18Z',['#fff9ef','#fff0de77']);
    paint('M-42 16Q-1-8 32-18M-32 11Q-6-14 16-25',null,'#fff4eb98');
  }
  return tile;
}

// The little drops of gold follow the wind, with more inertia for the larger
// flowers. A changing inclination shortens the projected width as they tumble.
class Wind {
  constructor() {
    const names=['petal','silk','willow','leaf','ginkgo','maple','flake','bloom','plum','star','fire'];
    this.art=Object.fromEntries(names.map(n=>[n,miniature(n)]));
    this.kinds=[['petal','silk','bloom'],['leaf','willow','silk'],['maple','ginkgo','maple'],['flake','silk','plum']];
    this.current=null;
    this.after=[];
  }
  start(old,item,dir,smooth) {
    if(!smooth) {this.current=null; this.after=[];return}
    if(this.current && this.current.p>.06 && this.current.p<.95) {
      this.after.push(this.current);
      if(this.after.length>2)this.after.shift();
    }
    const rand=stream(3815+item.i*611);
    const turning=old.season!==item.season;
    const input=this.kinds[item.season], output=this.kinds[old.season];
    const pieces=Array.from({length:turning?122:65},(_,k)=>{
      const z=rand(), star=k>=(turning?31:15);
      const kind=star?'star':(rand()>.32?input:output)[k%11===0?2:k%2];
      const near=!star&&k<4;
      const radius=star?3+11*z:near?22+16*z:6+13*z*z;
      return {kind,radius,star,near,lead:(rand()-.48)*.28,
        spin:(rand()-.5)*13,tilt:rand()*6.28,dy:(rand()-.46)*(star ? .15:.29),
        layer:rand()-.5,drift:rand()*6.28};
    });
    this.current={dir,turning,pieces,p:0,phase:rand()*3,age:0};
  }
  paint(g,kind,x,y,r,angle,tilt,a) {
    if(a<=.008)return;
    g.save();
    g.globalAlpha=clamp(a);
    g.translate(x,y);g.rotate(angle);
    const thickness=.15+.85*Math.abs(Math.cos(tilt));
    g.drawImage(this.art[kind],-r,-r*thickness,2*r,2*r*thickness);
    g.restore();
  }
  render(g,w,h,size,p,dt) {
    this.after=this.after.filter(f=>{
      f.age+=dt;
      f.p+=dt*.37;
      this.gust(g,w,h,size,f,1-ramp(0,.47,f.age));
      return f.age<.47&&f.p<1;
    });
    if(!this.current)return;
    this.current.p=p;
    this.gust(g,w,h,size,this.current,1);
    if(p>=1)this.current=null;
  }
  gust(g,w,h,size,f,opacity) {
    const {p,phase,dir,turning}=f;
    if(p<=0||p>=1)return;
    const reverse=dir<0;
    const power=ramp(.015,.19,p)*ramp(1,.72,p)*opacity*(turning?1:.73);
    const centre=mix(p,ease(p),.48)*1.19-.08;
    const xpos=x=>reverse ? .235+.83*x:1.065-.83*x;
    const path=x=>.435+.194*Math.sin(x*6.5-1.8+phase*.21)+.044*Math.sin(x*12.6+phase);
    // Several tapering strands of gold leaf, never a hard outline.
    const lean=phase*.016;
    g.save();
    for(let k=0;k<3;k++){
      const offset=(k-1)*.036;
      const first=xpos(centre-.34)*w,last=xpos(centre+.19)*w;
      const stroke=g.createLinearGradient(first,0,last,0);
      stroke.addColorStop(0,'rgba(255,249,194,0)');
      stroke.addColorStop(.5,k===1?'#fff8dbbe':'#f5cf7566');
      stroke.addColorStop(.80,'#fff7c172');
      stroke.addColorStop(1,'rgba(255,248,221,0)');
      g.lineWidth=(k===1?1.35:.8)*size;
      g.globalAlpha=power*.77;
      g.strokeStyle=stroke;
      g.beginPath();
      for(let i=0;i<=52;i++){
        const u=centre-.34+.53*i/52;
        const y=path(u)+offset*Math.sin(7*u-p*5+phase)+lean;
        g.lineTo(xpos(u)*w,y*h);
      }
      g.stroke();
    }
    for(const b of f.pieces){
      const u=centre+b.lead+.039*Math.sin(p*5.2+b.drift);
      const q=xpos(u);
      const x=q*w;
      const y=(path(u)+lean+b.dy+b.layer*.18*Math.sin(p*6.28+b.drift)+.17*(p-.5))*h;
      const fade=power*ramp(.245,.43,q)*ramp(1.1,.97,q)*ramp(.02,.18,y/h)*ramp(.92,.79,y/h);
      const a=fade*(b.star ? .60+.35*Math.sin(p*14+b.drift):b.near ? .88:.74);
      const r=size*b.radius*(b.near ? .79+.36*Math.sin(p*3.14):1);
      this.paint(g,b.kind,x,y,r,b.tilt+p*b.spin,b.star?0:b.drift+4*p,a);
    }
    g.restore();
  }
}
