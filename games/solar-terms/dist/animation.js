'use strict';
// Locations are relative to each painting, not to the device. Water and wildlife
// stay on the lake even when the mobile layout crops the sides of the scroll.
class Landscape {
  constructor(canvas, painting){
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.painting = painting;
    this.time = 0;
    this.waves = [];
    this.air=[];
    this.wind=new Wind();
    this.fraction=1;
    // Lake top, bottom, left, right, then the centre of the boat wake.
    this.areas = [
      [.626,.855,.25,.82,.454,.731], [.548,.76,.29,.58,.424,.657],
      [.615,.84,.24,.74,.44,.734], [.684,.84,.28,.74,.47,.771],
      [.715,.86,.37,.718,.567,.725], [.83,.89,.368,.474],
      [.809,.85,.346,.42], [.604,.756,.36,.676,.457,.601],
      [.625,.825,.29,.604,.475,.748], null,
      [.796,.862,.325,.72,.45,.851], null
    ];
    this.resize();
  }
  resize(){
    const ratio=Math.min(1.85,window.devicePixelRatio||1,2240/this.canvas.clientWidth);
    const rect = this.canvas.getBoundingClientRect();
    const frame=this.painting.getBoundingClientRect();
    this.bounds = {width:frame.width,height:frame.height,left:frame.left-rect.left,top:frame.top-rect.top};
    this.top=rect.top;
    this.w = rect.width;this.h = rect.height;
    this.canvas.width = Math.round(this.w*ratio);
    this.canvas.height = Math.round(this.h*ratio);
    this.ctx.setTransform(ratio,0,0,ratio,0,0);
    this.size = Math.min(1.45,Math.max(.55,this.bounds.width/1450));
    this.draw(0,this.fraction);
  }
  setTerm(item,animating,dir,keepAir=false){
    const previous=this.selected;
    this.selected=item;
    this.wind.start(previous,item,dir,animating);
    // Keep every visible flock moving on its existing trajectory. A rapid
    // interruption takes its current contribution as the next starting weight.
    this.air=animating?this.air.filter(a=>a.strength>.018):
      keepAir?this.air.filter(a=>a.item===item):[];
    for (const layer of this.air) layer.initial=layer.strength;
    const state=this.air.find(a=>a.item.i===item.i);
    if (!state){
      const rng=stream(21367+item.i*2817);
      this.air.push({item,elapsed:0,initial:0,strength:0,zone:this.areas[item.scene],
        dust:Array.from({length:item.count},()=>({
          x:rng(),y:rng(),depth:.35+rng()**2,phase:rng()*6.28,speed:.65+rng()*.85,tone:rng()
        })),
        rain:Array.from({length:item.rain},()=>({x:rng(),y:rng(),d:.55+rng()})),
        glints:Array.from({length:115},()=>({x:rng(),y:rng(),age:rng(),d:rng()})),
        haze:Array.from({length:8},(_,k)=>({x:.32+k*.09,y:.44+rng()*.15,d:rng()}))
      });
    }
    this.fraction=animating?0:1;
  }
  touch(x,y){
    y-=this.top;
    if(this.waves.length>=10) this.waves.shift();
    const {left,top,width,height}=this.bounds;
    const zone=this.areas[this.selected.scene];
    const onWater=zone && (y-top)/height>zone[0] && (x-left)/width<zone[3];
    this.waves.push({x,y,t:0,onWater});
  }
  draw(dt,p=1){
    this.fraction=p;
    this.time+=dt;
    const g=this.ctx, {width:w,height:h,left,top}=this.bounds;
    g.clearRect(0,0,this.w,this.h);
    g.save();
    g.translate(left,top);
    for(const a of this.air){
      a.elapsed+=dt;
      const coming=a.item===this.selected;
      a.strength=coming?mix(a.initial,1,ramp(.20,.87,p)):a.initial*(1-ramp(.05,.71,p));
      if(a.strength<.003)continue;
      const strength=a.strength;
      this.elapsed=a.elapsed;
      this.item=a.item;
      this.zone=a.zone;
      this.haze=a.haze;
      this.rain=a.rain;
      this.dust=a.dust;
      this.glints=a.glints;
      this.mist(g,w,h,strength);
      if(a.zone) {
        const lakeStrength=coming?mix(a.initial,1,ramp(.57,.94,p)):a.initial*(1-ramp(.06,.39,p));
        if(lakeStrength>.005)this.lake(g,w,h,lakeStrength);
      }
      if(a.item.wings)this.fly(g,w,h,strength);
      if(a.item.rain)this.showers(g,w,h,dt,strength);
      this.scatter(g,w,h,dt,strength);
    }
    if(p>=1&&this.air.length>1)this.air=this.air.filter(a=>a.item===this.selected);
    this.wind.render(g,w,h,this.size,p,dt);
    g.restore();
    this.interaction(g,dt);
  }
  mist(g,w,h,a){
    const t=this.time, i=this.item.i;
    g.save();
    const wet=[1,2,4,8,14,16,20,23].includes(i);
    if(wet || this.zone){
      // Low-lying banks of fog crossing the distant ridges.
      for(const p of this.haze){
        g.save();
        g.translate((p.x+.06*Math.sin(.15*t+p.d))*w,h*(p.y-.015*Math.sin(.31*t+p.x)));
        g.scale(1,.17+p.d*.14);
        const radius=(.08+.1*p.d)*w;
        const fog=g.createRadialGradient(0,0,0,0,0,radius);
        fog.addColorStop(0,'#fffcf0');fog.addColorStop(1,'rgba(253,251,236,0)');
        g.fillStyle=fog;g.globalAlpha=a*((wet ? .26:.078)+(wet ? .12:.037)*Math.cos(t*.46+p.x*28));
        g.fillRect(-radius,-radius,2*radius,2*radius);
        g.restore();
      }
    }
    if(i===2){
      const u=this.elapsed%6.9;
      const light=Math.exp(-(((u-2.1)*7)**2))+.44*Math.exp(-(((u-2.52)*8)**2));
      if (light>.02){
        g.globalAlpha=light*.24*a;
        const flare=g.createRadialGradient(w*.62,h*.31,1,w*.62,h*.31,w*.38);
        flare.addColorStop(0,'#fff');flare.addColorStop(1,'rgba(255,252,229,0)');
        g.fillStyle=flare;g.fillRect(0,0,w,h);
      }
    }
    if([0,6,9,12,14,15].includes(i)){
      const summer=this.item.season===1;
      const x=w*(summer ? .53:.65), y=h*(summer ? .18:.285);
      const r=w*(.125+.018*Math.sin(t*.91));
      const light=g.createRadialGradient(x,y,0,x,y,r);
      light.addColorStop(0,'#fff4c0');light.addColorStop(1,'rgba(255,239,183,0)');
      g.globalCompositeOperation='screen';
      g.globalAlpha=(summer ? .6:.22)*a;
      g.fillStyle=light;g.fillRect(x-r,y-r,r*2,r*2);
    }
    g.restore();
  }
  lake(g,w,h,a){
    const [upper,lower,left,right,boatX,boatY]=this.zone,t=this.time;
    if(!boatX) a*=.29;
    g.save();
    g.lineCap='round';
    for(const p of this.glints){
      const x=w*(left+(right-left)*p.x+.005*Math.sin(.7*t+6*p.y));
      const y=h*(upper+(lower-upper)*p.y);
      if (Math.abs(x/w-boatX)<.055 && y/h<boatY) continue;
      const v=(.5+.5*Math.cos((t*(.7+p.d*.8)+p.age*20)*2))**4;
      g.globalAlpha=v*a*(.34+.65*p.d);
      g.strokeStyle=p.age<.86?'#fffefa':'#ffda95';g.lineWidth=(1.1+p.d)*this.size;
      const width=(1+v*8*p.d)*this.size;
      g.beginPath();g.moveTo(x-width,y);g.lineTo(x+width,y);g.stroke();
      if(p.d>.74&&v>.18)this.wind.paint(g,'star',x,y,v*this.size*10,0,0,v*a*.77);
    }
    for(let n=0;boatX && n<4;n++){
      const u=(t*.193+n*.25)%1;
      g.globalAlpha=a*Math.sin(u*Math.PI)*.5;
      g.strokeStyle=n%2?'#fffee7':'#a69869';
      g.lineWidth=Math.max(.7,this.size);
      g.beginPath();g.ellipse(w*boatX,h*boatY,w*(.048+u*.065),h*(.006+u*.025),0,.12,3.03);g.stroke();
    }
    if(this.item.rain){
      for(let n=0;n<36;n++){
        const p=this.glints[n],u=(t*.94+p.age*5)%1;
        g.lineWidth=.76*this.size;
        g.globalAlpha=a*Math.sin(Math.PI*u)*.67;
        const x=w*(left+(right-left)*p.x),y=h*(upper+(lower-upper)*p.y);
        if (Math.abs(x/w-boatX)<.055 && y/h<boatY) continue;
        g.strokeStyle='#fffef4';g.beginPath();g.ellipse(x,y,22*u*this.size,4*u*this.size,0,0,Math.PI*2);g.stroke();
      }
    }
    g.restore();
  }
  showers(g,w,h,dt,a){
    g.save();
    const wind=this.item.scene===4 ? .247:this.item.wind*.14;
    for(const p of this.rain){
      p.x-=dt*wind*p.d*h/w;p.y+=dt*.98*p.d;
      if(p.y>1){p.y-=1;p.x=Math.random()}
      if(p.x<0)p.x+=1;
      const x=p.x*w,y=p.y*h;
      g.globalAlpha=a*Math.min(1,(1-p.y)*7,p.y*6)*(p.x<.37 ? .16:.47);
      g.strokeStyle=p.x<.48?'#719597':'#f2f8ff';
      g.lineWidth=Math.max(.6,p.d*this.size);
      g.beginPath();g.moveTo(x,y);g.lineTo(x-wind*p.d*h*.032,y+p.d*h*.032);g.stroke();
    }
    g.restore();
  }
  scatter(g,w,h,dt,a){
    const {particle:type,wind,season}=this.item;
    const snow=type==='snow',glow=type==='light',speck=type==='pollen'||type==='willow';
    const t=this.time;
    for(const p of this.dust){
      const u=t*p.speed+p.phase;
      const drift=(speck ? .025:snow ? .035:.052)*wind;
      p.y+=dt*p.depth*(glow?0:speck ? .026:snow ? .083:.073)*p.speed;
      p.x-=dt*(drift*p.depth+Math.sin(u*1.52)*.02);
      if(p.y>=1){p.y-=1;p.x=Math.random()}
      if(p.x<0)p.x++;if(p.x>1)p.x--;
      const x=w*(p.x+.009*Math.sin(u)),y=h*(glow ? .45+.4*p.y+.064*Math.cos(u):p.y+.012*Math.cos(u*1.35));
      if(x+this.bounds.left<-24 || x+this.bounds.left>this.w+24)continue;
      let fade=glow?1:Math.max(0,Math.min(1,p.y*9,(.98-p.y)*7));
      if(p.x<.37 && p.y<.8) fade*=.26;
      if(p.y>.86)fade*=Math.max(0,(.93-p.y)/.07);
      const r=this.size*p.depth;
      const opacity=a*fade*(.47+.37*p.depth);
      if(glow){
        const bright=.52+.48*Math.cos(u*2.18);
        this.wind.paint(g,'fire',x,y,(13+14*bright)*r,0,0,opacity*bright);
      }else if(snow||speck){
        if(snow && p.tone>.932 && p.depth>.86){
          this.wind.paint(g,'flake',x,y,r*8,u*.72,u*.27,opacity*.85);
          continue;
        }
        g.globalAlpha=opacity*(.83+.17*Math.cos(u*2));
        g.fillStyle=snow?(p.tone>.17?'#fff':'#b8c2d3'):(type==='willow'?'#fffef0':(p.tone<.5?'#e9b543':'#fffbbe'));
        g.beginPath();g.ellipse(x,y,r*(speck?3.9:2.6),r*(speck?1.35:2.6),speck?u:0,0,Math.PI*2);g.fill();
      }else{
        const maple=type==='maple',petal=type==='petal';
        const kind=petal?(p.tone>.78?'silk':'petal'):maple?'maple':season===2?'ginkgo':p.tone>.6?'willow':'leaf';
        const scale=(maple?13:petal?10.7:12.4)*r;
        this.wind.paint(g,kind,x,y,scale,u*.84+.74*Math.sin(u),1.66*u,opacity);
      }
    }
    g.globalAlpha=1;
  }
  fly(g,w,h,a){
    const {wings,i}=this.item,t=this.elapsed;
    const narrow = this.w/this.h<=1;
    if(wings==='dragonfly'){
      for(let n=0;n<3;n++){
        const z=n*3.8+1.5*i+t;
        const x=w*(.595+.18*Math.sin(z*.58)+.03*Math.cos(z*1.57));
        const y=h*(.54+.085*n+.04*Math.cos(z*1.9)+.012*Math.cos(z*4));
        g.save();g.translate(x,y);
        const r=this.size*(1+n*.2);
        g.scale(r*Math.tanh(6*Math.cos(z*.58)),r);
        g.globalAlpha=a;
        g.rotate(.12*Math.sin(z));
        g.fillStyle='#a8311f';g.strokeStyle='#8f4123';g.lineWidth=1.9;
        g.beginPath();g.moveTo(-15,1);g.quadraticCurveTo(7,0,10,-2);g.stroke();
        g.beginPath();g.arc(10,-2,2.8,0,2*Math.PI);g.fill();
        g.globalAlpha=a*.69;g.fillStyle='#fffae8';g.lineWidth=.5;
        for(let k=0;k<4;k++){
          const dir=k<2?-1:1;
          const angle=-1.53+dir*(.72+.4*Math.sin(z*54))+(k%2)*.41-.2;
          g.beginPath();g.ellipse(4+8*Math.cos(angle),-1+8*Math.sin(angle),10,2.3,angle,0,Math.PI*2);
          g.fill();g.stroke();
        }
        g.restore();
      }
      return;
    }
    const swallow=wings==='swallow';
    const flock=swallow?(i===3?5:2):7;
    for(let k=flock-1;k>=0;k--){
      const dir=swallow || i===1 || i===22 ? 1:-1;
      const phase=swallow ? .414+t/32 : .37+t/37;
      // The wing beats alternate with glides. Each following bird banks later.
      const distance=swallow?k*.052:Math.ceil(k/2)*.031;
      const travel=phase*1.22-.09-distance;
      const fx=narrow ? .34+travel*.63:travel;
      const wave=Math.sin(t*.4-k*.57);
      const fy=swallow ? .36-.027*Math.sin(t*.39-k*1.15)+.036*(k%2)-.021*Math.sin(t*.7-k*.32)
                       :.245+.032*Math.cos(t*.28)+Math.ceil(k/2)*(k%2?1:-1)*.024;
      const x=w*(dir>0?fx:1-fx+(narrow ? .32:0));
      const rise=narrow?0:Math.max(0,Math.min(1,(.39-x/w)/.08));
      const y=h*(fy*(1-rise)+(.18+.03*Math.sin(k+t*.9))*rise);
      const size=this.size*(swallow?(k===0?1.10:k===1 ? .8:.55):.67-k*.028);
      const flap=Math.sin(t*(swallow?15:5.8)-k*1.38)*(.5+.4*Math.sin(t*2.3-k))-.33;
      g.save();g.translate(x,y);
      g.globalAlpha=a*(swallow ? .93:.76)*Math.min(1,t*1.3+.66);
      g.scale(dir*size,size);g.rotate(swallow?-.13-.14*Math.cos(t*.73-k*.51)+.16*wave:.01);
      if(swallow)this.swallow(g,flap);
      else this.goose(g,flap);
      g.restore();
    }
  }
  swallow(g,f){
    // Two swept, tapered wings rotate around the shoulders of the bird.
    g.fillStyle='#343b39';
    g.beginPath();g.moveTo(4,-1);g.quadraticCurveTo(-1,-11+f*10,-21,-8+f*17);
    g.quadraticCurveTo(-10,-5+f*9,-4,2);g.closePath();g.fill();
    g.fillStyle='#202825';
    g.beginPath();g.moveTo(15,-1);g.lineTo(11,-1.7);
    g.bezierCurveTo(8,-6,0,-3,-7,-1);g.quadraticCurveTo(-12,0,-27,-6);
    g.quadraticCurveTo(-19,0,-10,1);g.quadraticCurveTo(-20,5,-28,11);
    g.quadraticCurveTo(-18,8,-7,3);g.quadraticCurveTo(5,5,11,.3);g.closePath();g.fill();
    g.fillStyle='#fff9df';g.beginPath();g.moveTo(6,1);g.quadraticCurveTo(1,6,-7,3);g.lineTo(0,.7);g.fill();
    g.fillStyle='#ac4229';g.beginPath();g.ellipse(7,1,2.7,1,-.33,0,2*Math.PI);g.fill();
    g.fillStyle='#172320';
    g.beginPath();g.moveTo(4,0);g.bezierCurveTo(0,3+14*f,-6,10+22*f,-23,15+23*f);
    g.quadraticCurveTo(-11,6+12*f,-6,1);g.lineTo(-1,-1);g.fill();
  }
  goose(g,f){
    g.fillStyle='#3f4038';
    g.beginPath();g.moveTo(-19,1);g.quadraticCurveTo(-6,-4,4,-1);g.quadraticCurveTo(13,-5,20,-3);
    g.lineTo(24,-2);g.quadraticCurveTo(13,-3,5,2);g.quadraticCurveTo(-5,5,-19,1);g.fill();
    for(const side of [-1,1]){
      const y=side*9+f*22;
      g.beginPath();g.moveTo(2,0);g.quadraticCurveTo(-5,y*.76,-12,y*.71);g.lineTo(-24,y);g.lineTo(-14,y*.46);g.lineTo(-4,1);g.fill();
    }
  }
  interaction(g,dt){
    for(const wave of this.waves){
      wave.t+=dt;
      const t=wave.t/1.88;
      g.save();g.translate(wave.x,wave.y);
      g.scale(1,wave.onWater ? .21:.59);
      for(let i=0;i<3;i++){
        const progress=t-i*.11;
        if(progress<=0)continue;
        const radius=Math.pow(progress,.6)*116*this.size;
        g.globalAlpha=Math.max(0,1-progress)**2*.85;
        g.lineWidth=wave.onWater?2.7:1;
        g.strokeStyle=i===1?'#b68d56':'#fffdf1';
        g.beginPath();g.arc(0,0,radius,0,Math.PI*2);g.stroke();
      }
      g.restore();
    }
    this.waves=this.waves.filter(p=>p.t<2.4);
  }
}
