'use strict';

const clamp = v => Math.min(1,Math.max(0,v));
function ease(t) {
  t = clamp(t);
  return t*t*(3-2*t);
}
const ramp = (a,b,t) => ease((t-a)/(b-a));
const mix = (a,b,w) => a+(b-a)*w;
function stream(seed) {
  return () => (seed=seed*16807%2147483647)/2147483647;
}
function surface(w,h) {
  const c=document.createElement('canvas');
  c.width=w; c.height=h;
  return c;
}

// A clock value for each fibre of paper. Multiple spatial scales make the wet
// front break into islands and fine capillaries instead of a straight wipe.
// Only the lookup table is animated. There is no per-frame noise generation.
class InkField {
  constructor(w,h,seed,season) {
    this.w=w; this.h=h;
    const rnd=stream(seed);
    const random=Float32Array.from({length:65536},()=>rnd()-.5);
    const noise=(x,y)=>{
      const a=Math.floor(x), b=Math.floor(y), u=ease(x-a), v=ease(y-b);
      const i=(a+256*b)&65535;
      return mix(mix(random[i],random[(i+1)&65535],u),
                 mix(random[(i+256)&65535],random[(i+257)&65535],u),v);
    };
    const clocks=this.clocks=new Uint16Array(w*h);
    const reverse=this.reverse=new Uint16Array(w*h);
    this.fill=(first,end)=>{
      for(let j=first,k=first*w;j<end;j++){
        const y=j/h;
        for(let i=0;i<w;i++,k++){
          const x=i/w;
          // Meander like a bank of cloud. Long wisps at the waterline,
          // finely broken edges higher up on the mountains.
          const breeze=noise(x*4.4+72,y*6.6);
          const x1=x+.095*noise(x*6,y*5+34);
          const y1=y+.091*breeze+.035*noise(27*x,22*y);
          const ink=.118*noise(7*x1,6*y1)+.062*noise(14*x1,22*y1)
                   +.037*noise(28*x1,49*y1)+.020*noise(76*x,96*y1)
                   +.011*noise(191*x,156*y)+.006*(rnd()-.5);
          const across=(x-.21)/.79;
          // Spring wells up from water. Summer sweeps in with the clouds.
          // Autumn curls on the wind; winter settles from the mountain peaks.
          const tide=season===0 ? .074+.235*(1-y)+.057*Math.cos(11*y1-2*x1)
            :season===1 ? .125+.174*y+.048*Math.sin(8*y+4*x)
            :season===2 ? .218+.105*Math.sin(6*y1+4*x1)+.043*Math.cos(14*y1)
            : .064+.394*y+.052*Math.sin(9*x1-3*y1);
          const sweep=season===3 ? .463:.566;
          const curl=tide+.067*breeze+ink;
          const front=curl+sweep*(1-across), back=curl+sweep*across;
          clocks[k]=Math.round(Math.min(.932,Math.max(.068,front))*4095);
          reverse[k]=Math.round(Math.min(.932,Math.max(.068,back))*4095);
        }
      }
    };
    this.row=0;
  }
  advance(rows=this.h) {
    const end=Math.min(this.h,this.row+rows);
    this.fill(this.row,end);
    this.row=end;
    return this.row===this.h;
  }
}

class ScrollWash {
  constructor(element) {
    this.element=element;
    this.images=Array.from(element.querySelectorAll('img'));
    this.view=element.querySelector('canvas');
    this.out=this.view.getContext('2d');
    this.from=surface(1,1);
    this.to=surface(1,1);
    this.mask=surface(1,1);
    this.mat=this.mask.getContext('2d');
    this.alpha=new Uint32Array(4096);
    this.crest=new Uint32Array(4096);
    this.fields=null;
    this.resize();
  }
  prepare() {
    if(this.fields) return;
    // Generate once, away from the time-critical first click.
    const small=this.width<1040;
    const w=small?576:880, h=w/2;
    this.mask.width=w; this.mask.height=h;
    this.fieldPixels=this.mat.createImageData(w,h);
    this.words=new Uint32Array(this.fieldPixels.data.buffer);
    this.fields=[2137,27431,6949,52951].map((seed,i)=>new InkField(w,h,seed,i));
    // Yield to the browser every few scanlines when warming subsequent skies.
    const queue=[1,0,2,3];
    const work=()=>{
      if(this.fields[queue[0]].advance(48))queue.shift();
      if(queue.length) {
        if(window.requestIdleCallback)requestIdleCallback(work,{timeout:120});
        else setTimeout(work,8);
      }
    };
    work();
  }
  resize() {
    const rect=this.element.getBoundingClientRect();
    const scale=Math.min(devicePixelRatio||1,2080/rect.width,1200/rect.height);
    const w=Math.round(rect.width*scale),h=Math.round(rect.height*scale);
    if (!w || !h || (this.width===w && this.height===h)) return;
    this.width=w; this.height=h;
    if (this.current) {
      const old=this.from;
      this.from=surface(w,h);
      this.from.getContext('2d').drawImage(old,0,0,w,h);
    } else {
      this.from.width=w; this.from.height=h;
    }
    this.view.width=this.to.width=w;
    this.view.height=this.to.height=h;
    if(this.current) {
      this.paint(this.current);
      this.draw(this.at);
    }
  }
  paint(term) {
    const img=this.images[term.scene], w=this.width, h=this.height;
    const sw=img.naturalWidth, sh=img.naturalHeight/(term.scene>=4?2:1);
    const sy=term.scene>=4 && term.scene%2?sh:0;
    const g=this.to.getContext('2d');
    g.drawImage(img,0,sy+1,sw,sh-2,0,0,w,h);
    g.globalCompositeOperation='multiply';
    g.globalAlpha=term.i===11 ? .34 : .5;
    g.fillStyle=term.tint;
    g.fillRect(0,0,w,h);
    g.globalAlpha=1; g.globalCompositeOperation='source-over';
  }
  start(item,direction,instant=false) {
    if (this.current && !instant) {
      this.prepare();
      // Take the *displayed* pigments as the next starting point. This also
      // covers changing direction in the middle of another wash.
      this.from.getContext('2d').drawImage(this.view,0,0);
      this.field=this.fields[item.season];
      if(this.field.row!==this.field.h)this.field.advance();
    }
    this.same=this.at===1 && this.current?.scene===item.scene;
    this.current=item;
    this.direction=direction;
    this.paint(item);
    this.draw(instant?1:0);
    this.element.classList.add('ready');
  }
  draw(p) {
    const g=this.out, w=this.width, h=this.height;
    this.at=p;
    if(p<=0 || p>=1) {
      g.drawImage(p>0?this.to:this.from,0,0);
      return;
    }
    const t=mix(p,ease(p),.53);
    if(this.same) {
      g.drawImage(this.from,0,0);
      g.globalAlpha=ease(p);
      g.drawImage(this.to,0,0);
      g.globalAlpha=1;
      return;
    }

    // Keep both scenes fully opaque except in a narrow feathered region.
    // A capillary line of pigment and translucent mist travel with that edge.
    const {alpha,crest,words,field,mask}=this;
    const gold=[0xadf0ff,0xd8ffe9,0x87deff,0xfff7e1][this.current.season];
    for(let j=0;j<4096;j++){
      const d=t-j/4095;
      alpha[j]=(Math.round(ramp(-.059,.061,d)*255)<<24);
      const vapour=ramp(-.124,-.004,d)*(1-ramp(-.004,.092,d));
      const meniscus=1-ramp(.0005,.0036,Math.abs(d-.028));
      const halo=1-ramp(.002,.018,Math.abs(d-.008));
      const opacity=(.49*vapour+.18*halo+.085*meniscus)*ramp(0,.12,p)*ramp(1,.84,p);
      crest[j]=((opacity*255)<<24)|(meniscus>.14?gold:0xe9f7ff);
    }
    const map=this.direction===1?field.clocks:field.reverse;
    for(let i=0;i<words.length;i++) words[i]=alpha[map[i]];
    this.mat.putImageData(this.fieldPixels,0,0);
    g.clearRect(0,0,w,h);
    g.drawImage(mask,0,0,w,h);
    g.globalCompositeOperation='source-in';
    g.drawImage(this.to,0,0);
    g.globalCompositeOperation='destination-over';
    g.drawImage(this.from,0,0);
    g.globalCompositeOperation='source-over';
    for(let i=0;i<words.length;i++)words[i]=crest[map[i]];
    this.mat.putImageData(this.fieldPixels,0,0);
    g.drawImage(mask,0,0,w,h);
  }
}
