// A quiet pentatonic score. It is synthesized locally after the first sound
// button click. No media files, network, microphone or autoplay permission.
class Soundtrack {
  constructor(){
    this.on=false;
    this.running=false;
  }
  init(){
    const ctx=this.context=new (window.AudioContext||window.webkitAudioContext)();
    const master=this.master=ctx.createGain();
    master.gain.value=0;
    master.connect(ctx.destination);
    this.echo=ctx.createDelay();
    this.echo.delayTime.value=.44;
    const feedback=ctx.createGain();
    feedback.gain.value=.19;
    this.echo.connect(feedback);
    feedback.connect(this.echo);
    feedback.connect(master);
    const noise=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate);
    const samples=noise.getChannelData(0);
    for(let n=0;n<samples.length;n++) samples[n]=Math.random()*2-1;
    const stream=ctx.createBufferSource();
    stream.buffer=noise;
    stream.loop=true;
    this.color=ctx.createBiquadFilter();
    this.color.type='lowpass';
    this.color.Q.value=.33;
    this.breeze=ctx.createGain();
    this.breeze.gain.value=.01;
    stream.connect(this.color).connect(this.breeze).connect(master);
    stream.start();
  }
  setTerm(item){
    this.item=item;
    if(!this.context) return;
    const now=this.context.currentTime;
    this.color.frequency.setTargetAtTime(item.rain?2350:450+item.wind*160,now,.5);
    this.breeze.gain.setTargetAtTime(item.rain ? .077:.042,now,.5);
    // Let the previous pluck finish. On quick taps, only the final choice
    // receives the downbeat, just as the wash arrives.
    this.next=now+(this.on&&this.running ? .32 : .10);
    this.beat=0;
  }
  async toggle(){
    if(!this.context)this.init();
    if(this.context.state==='suspended') await this.context.resume();
    this.on=!this.on;
    this.setTerm(this.item);
    this.playing(this.running);
  }
  playing(enabled){
    this.running=enabled;
    if(!this.context)return;
    const t=this.context.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(enabled&&this.on ? .57:0,t,enabled ? .18:.055);
    if(enabled)this.next=t+.08;
  }
  pluck(f,when,volume){
    const c=this.context;
    for(const [ratio,strength,decay] of [[1,1,3.6],[2.003,.33,1.75],[3.006,.14,.95],[4.022,.045,.5]]){
      const osc=c.createOscillator(), env=c.createGain();
      osc.frequency.setValueAtTime(f*ratio*1.008,when);
      osc.frequency.exponentialRampToValueAtTime(f*ratio,when+.11);
      env.gain.setValueAtTime(.00001,when);
      env.gain.exponentialRampToValueAtTime(volume*strength,when+.012);
      env.gain.exponentialRampToValueAtTime(volume*strength*.47,when+.13);
      env.gain.exponentialRampToValueAtTime(.00001,when+decay);
      osc.connect(env);
      env.connect(this.master);env.connect(this.echo);
      osc.start(when);osc.stop(when+decay+.03);
    }
  }
  tick(){
    if(!this.on||!this.running || this.context.currentTime+.16<this.next)return;
    const melodies=[
      [2,4,5,7,6,4,5,2,1,2,4,5],
      [5,7,9,7,6,5,6,4,2,4,6,5],
      [7,6,4,5,2,1,2,4,5,2,1,0],
      [4,2,0,1,2,4,2,1,0,4,2,0]
    ];
    const scale=[0,2,4,7,9];
    const tone=n=>196*2**(Math.floor(n/5)+scale[n%5]/12);
    const b=this.beat%12;
    const note=melodies[this.item.season][(b+2*(this.item.i%6))%12];
    const time=Math.max(this.next,this.context.currentTime+.01);
    if (b%4===0)this.pluck(tone([0,3,2][b/4])*.5,time,.1);
    this.pluck(tone(note),time+.062,.135);
    this.next=time+[1.25,.52,.7,1.65,.74,.74,1.54,1.32,.63,1.2,.65,3.06][b];
    this.beat++;
  }
}
