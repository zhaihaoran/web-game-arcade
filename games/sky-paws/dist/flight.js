'use strict';
const FW=420,FH=620;
const WAVE_COUNT=5;
const OBSTACLE_TYPES=['balloon','mine','rock','mine','wheel'];
const tones={laser:560,missile:215,spread:400,hit:110,pickup:860,burst:160,clear:660,alert:260};
class Radio {
  constructor(){this.muted=saved('muted',false);this.context=null}
  unlock(){if(this.muted)return;try{this.context??=new(window.AudioContext||window.webkitAudioContext)();if(this.context.state==='suspended')this.context.resume().catch(()=>{})}catch{}}
  tone(name){
    const ctx=this.context;if(this.muted||!ctx||ctx.state!=='running')return;
    const osc=ctx.createOscillator(),amp=ctx.createGain(),now=ctx.currentTime;
    const duration=name==='burst'?.45:name==='alert'||name==='clear'?.24:.084;
    osc.type=name==='burst'||name==='hit'?'sawtooth':name==='pickup'||name==='clear'?'sine':'triangle';
    osc.frequency.setValueAtTime(tones[name],now);osc.frequency.exponentialRampToValueAtTime(tones[name]*(name==='pickup'||name==='clear'?1.65:.5),now+duration);
    amp.gain.setValueAtTime(name==='laser'||name==='spread'||name==='missile'?.018:.055,now);amp.gain.exponentialRampToValueAtTime(.001,now+duration);
    osc.connect(amp);amp.connect(ctx.destination);osc.start(now);osc.stop(now+duration)
  }
}
class Flight {
  constructor(stage,radio,onEvent,planeId=0,mods={hull:0,gun:0}){
    this.planeId=planeId;this.weapon=PLANES[planeId].weapon;this.maxHp=3+mods.hull;this.shotMultiplier=(100+8*mods.gun)/100;
    this.startStage=stage;this.radio=radio;this.onEvent=onEvent;this.score=0;this.power=1;this.hp=this.maxHp;this.shield=false;this.energy=100;this.time=0;this.hits=0;this.keys=new Set();
    this.enter(stage)
  }
  enter(stage){
    this.payout=null;this.stage=stage;this.elapsed=0;this.wave=0;this.waveLeft=0;this.waveClock=0;this.nextWave=.28;
    this.obstacles=[];this.obstacleRow=0;this.obstacleClock=2.4;
    this.enemies=[];this.shots=[];this.hostile=[];this.storms=[];this.items=[];this.effects=[];this.rings=[];this.floaters=[];
    this.boss=null;this.phase='waves';this.fireClock=.12;this.supplyClock=5.6;this.supplies=0;this.stageKills=0;
    this.player={x:FW/2,y:FH-82,bank:0,inv:1.2};this.roundScore=this.score;this.flash=0;this.aim=null;this.keys.clear()
  }
  notice(text){this.onEvent('notice',text)}
  addScore(n){this.score+=n}
  sparks(x,y,color,count=8){
    for(let i=0;i<count;i++){const a=Math.random()*TAU,sp=20+Math.random()*90,life=.22+Math.random()*.34;this.effects.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,color,life,max:life,r:2+Math.random()*3})}
  }
  ring(x,y,color,r=58){this.rings.push({x,y,color,size:r,age:0})}
  tag(x,y,text,color='#fff1be'){this.floaters.push({x,y,text,color,life:1})}
  drop(kind,x,y){this.items.push({kind,x,y,base:x,t:0})}
  award(kind){
    if(kind==='shield'){this.shield=true;this.notice('护盾就绪 · 可抵挡一次伤害')}
    else{const full=this.power===3;this.power=Math.min(3,this.power+1);this.energy=Math.min(100,this.energy+6);this.notice(full?'满级补给 · 星爆充能 +6%':'火力增强 · Lv.'+this.power)}
    this.radio.tone('pickup');this.addScore(100);this.ring(this.player.x,this.player.y,'#fff3a7',40)
  }
  hurt(){
    const p=this.player;if(p.inv>0||this.phase==='lost'||this.phase==='clear')return;
    p.inv=2.05;this.ring(p.x,p.y,'#ffe79c');this.radio.tone('hit');
    if(this.shield){this.shield=false;this.notice('护盾抵挡了攻击');return}
    this.hp--;this.hits++;this.flash=.20;this.sparks(p.x,p.y,'#faab63',13);
    if(this.hp===0){this.phase='lost';this.onEvent('lost')}else this.notice('机身受损 · 短暂无敌')
  }
  ultimate(){
    if(!['waves','boss','arrival'].includes(this.phase))return;
    if(this.energy<100){this.notice('星爆充能 '+Math.floor(this.energy)+'%');return}
    this.player.inv=Math.max(this.player.inv,1.35);this.ring(this.player.x,this.player.y,'#fff0aa',800);this.ring(this.player.x,this.player.y,'#81f2e4',580);
    this.hostile.length=0;this.storms.length=0;this.flash=.22;this.radio.tone('burst');
    for(const e of this.enemies)if(e.y>=0)this.damage(e,20);
    for(const o of this.obstacles)if(o.kind==='mine'&&o.y>=0&&!o.dead)this.disarm(o);
    this.energy=0;
    if(this.boss&&this.phase==='boss')this.damage(this.boss,36);
    if(this.phase!=='clear')this.notice('星爆清场！')
  }
  damage(e,n){
    if(e.dead)return;e.hp-=n;e.blink=.07;
    if(e.hp>0)return;e.dead=true;this.sparks(e.x,e.y,e.boss?'#ffcb69':'#ffe5a4',e.boss?35:7);
    if(e.boss){
      this.addScore(1200+this.stage*350);this.hostile=[];this.storms=[];this.phase='clear';this.radio.tone('clear');this.onEvent('clear')
    }else{
      const points=e.variant?85:65;this.addScore(points);this.tag(e.x,e.y-12,'+'+points);this.stageKills++;this.energy=Math.min(100,this.energy+1.55);
      if(this.stageKills%17===0)this.drop(this.stageKills%34?'power':'shield',e.x,e.y)
    }
  }
  spawnEnemy(){
    const i=this.waveSize-this.waveLeft,groupSize=this.stage<2?3:4;
    const group=Math.floor(i/groupSize),slot=i%groupSize,wing=slot-(groupSize-1)/2;
    const pattern=this.stage===4?(this.wave+group-1)%4:this.stage;
    const lanes=[.50,.23,.77,.39,.65];
    const center=FW*lanes[(group+this.wave-1)%lanes.length];
    const side=(group+this.wave)%2?1:-1;
    let x=center+wing*31,vx=0,amplitude=13,frequency=1.5;
    if(pattern===1||pattern===2){
      x=(side===1?45:FW-45)+side*slot*25;
      vx=side*(pattern===1?46:62+this.wave*2);
    }else if(pattern===3){amplitude=40;frequency=2.1}
    const variant=(i+this.wave)%4===0?1:0;
    const y=-18-Math.abs(wing)*12,vy=82+this.stage*7+this.wave*2+(group%2)*9;
    this.enemies.push({x,y,anchor:x,vx,vy,amplitude,frequency,t:0,seed:group*.8+slot*.18,variant,
      hp:variant?9+this.stage*1.15:5.5+this.stage*.75,fire:1.0+slot*.22+(group%3)*.12,
      blink:0,r:13,kind:STAGES[this.stage].mobs[variant]})
  }
  spawnObstacles(){
    const row=this.obstacleRow++,stage=this.stage;
    const lanes=[.49,.22,.74,.36,.63];
    const primary=lanes[(row+stage)%lanes.length];
    const pair=this.wave>=3||stage>=2;
    const positions=pair?[primary,primary>.5?primary-.44:primary+.44]:[primary];
    positions.forEach((lane,index)=>{
      const kind=(index===1||(row%3===2&&stage!==3))?'mine':OBSTACLE_TYPES[stage];
      const x=clamp(lane*FW,32,FW-32);
      this.obstacles.push({kind,x,base:x,y:-32,r:kind==='mine'?14:kind==='rock'?24:21,age:0,
        speed:83+stage*6,drift:kind==='wheel'?44:kind==='mine'?13:8,seed:row*.8+index*2.6,
        warning:.88,fuse:null,hp:kind==='mine'?5:Infinity,blink:0,dead:false})
    })
  }
  disarm(o){
    o.dead=true;this.sparks(o.x,o.y,'#fee094',9);this.ring(o.x,o.y,'#a4ecdf',29);
    this.addScore(40);this.tag(o.x,o.y-12,'+40')
  }
  updateObstacles(dt){
    const p=this.player;
    for(const o of this.obstacles){
      if(o.dead)continue;
      o.age+=dt;o.blink=Math.max(0,o.blink-dt);
      if(o.age<o.warning)continue;
      o.y+=o.speed*dt;o.x=o.base+Math.sin((o.age-o.warning)*1.4+o.seed)*o.drift;
      const d=Math.hypot(p.x-o.x,p.y-o.y);
      if(o.kind==='mine'){
        if(o.fuse===null&&d<108)o.fuse=.82;
        if(o.fuse!==null){
          o.fuse-=dt;
          if(o.fuse<=0){
            o.dead=true;this.ring(o.x,o.y,'#ffbf70',44);
            for(let j=0;j<8;j++)this.bullet(o.x,o.y,j*TAU/8+.16,135+this.stage*7,'spark',4.2);
            if(d<o.r+6)this.hurt();
            continue
          }
        }
      }
      if(o.y>0&&d<o.r+6)this.hurt()
    }
    this.obstacles=this.obstacles.filter(o=>!o.dead&&o.y<FH+40)
  }
  spawnBoss(){
    this.phase='arrival';this.enemies=[];this.hostile=[];this.storms=[];this.obstacles=[];
    const hp=156+this.stage*40;
    this.boss={x:FW/2,y:-60,hp,max:hp,r:39,boss:true,t:0,fire:1.45,turn:0,blink:0,dead:false};
    this.notice(STAGES[this.stage].boss+' 出现！');this.radio.tone('alert')
  }
  fire(){
    const p=this.player,w=this.weapon,power=this.power;
    const add=(x,a,speed,damage,style,r=4)=>this.shots.push({x,y:p.y-19,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,damage:this.shotMultiplier*damage,style,r,t:0,hit:style===0?new Set():null});
    if(w===0){
      if(power===3){for(const wing of [-1,1])add(p.x+wing*8,-Math.PI/2,610,2.65,0,5)}
      else add(p.x,-Math.PI/2,595,2.2+power*.84,0,4+power);
      this.fireClock=.14
    }
    if(w===1){for(const s of [-1,1])add(p.x+s*10,-Math.PI/2+s*.18,330,2.1+power*.78,1,5);this.fireClock=.285}
    if(w===2){const count=3+2*(power-1);for(let i=0;i<count;i++)add(p.x,-Math.PI/2+(i-(count-1)/2)*.122,415,1.55+power*.22,2,4);this.fireClock=.21}
    this.radio.tone(['laser','missile','spread'][w])
  }
  bullet(x,y,a,speed,kind='pellet',r=4.8,extra={}){
    this.hostile.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,kind,r,t:0,...extra})
  }
  bossAttack(){
    const b=this.boss,i=this.stage,hard=b.hp<b.max*.5,k=b.turn++,x=b.x,y=b.y+20;
    const aim=Math.atan2(this.player.y-y,this.player.x-x);
    switch(i){
      case 0:
        for(const s of [-1,1])this.bullet(x+s*15,y,aim+s*.28,hard?108:90,'bubble',10,{split:.95+(k%2)*.13});
        if(hard)this.bullet(x,y,aim,125,'bead',4.5);
        b.fire=hard?1.18:1.58;break;
      case 1:{
        const lock=clamp(this.player.x,23,FW-23),other=lock<FW/2?lock+102:lock-102;
        for(const xx of [lock,other])this.storms.push({x:xx,t:0,wait:hard?.92:1.12,span:.36,w:hard?31:27});
        for(let j=-2;j<=2;j++)this.bullet(x,y,Math.PI/2+j*.23,106,'spark',4.5);
        b.fire=hard?2.15:2.58;break}
      case 2:
        for(let j=-2;j<=2;j++)this.bullet(x+j*7,y,Math.PI/2+j*.30,hard?238:215,'seed',7,{bend:j*18,switchAt:1.73});
        if(hard)this.bullet(x,y,aim,150,'pellet');b.fire=hard?1.5:1.82;break;
      case 3:{
        const count=hard?16:14,gap=k%(count-3),offset=k*.16;
        for(let j=0;j<count;j++){if(j>=gap&&j<gap+3)continue;this.bullet(x,y,offset+j*TAU/count,hard?122:105,'ink',5.7,{curl:k%2?.19:-.19})}
        b.fire=hard?.82:1.08;break}
      case 4:{
        const count=hard?11:9;
        for(let j=0;j<count;j++){
          const a=(j+.5)*Math.PI/count,launch=a+(k%2?.20:-.20);
          this.bullet(x,y,a,118,'gear',7,{hold:.98,launch})
        }
        if(hard)for(const s of [-1,1])this.bullet(x,y,aim+s*.16,155,'spark',4.2);
        b.fire=hard?1.55:1.95;break}
    }
  }
  movePlayer(dt){
    const p=this.player,k=this.keys;
    let dx=Number(k.has('ArrowRight')||k.has('KeyD'))-Number(k.has('ArrowLeft')||k.has('KeyA'));
    let dy=Number(k.has('ArrowDown')||k.has('KeyS'))-Number(k.has('ArrowUp')||k.has('KeyW'));
    const prev=p.x;
    if(dx||dy){this.aim=null;const len=Math.hypot(dx,dy);p.x+=dx/len*dt*268;p.y+=dy/len*dt*268}
    if(this.aim){
      dx=this.aim.x-p.x;dy=this.aim.y-p.y;
      const step=Math.min(1,dt*650/Math.max(.1,Math.hypot(dx,dy)));p.x+=dx*step;p.y+=dy*step
    }
    p.x=clamp(p.x,14,FW-14);p.y=clamp(p.y,38,FH-24);
    p.bank+=(clamp((p.x-prev)/(dt*240),-1,1)-p.bank)*Math.min(1,dt*14);p.inv=Math.max(0,p.inv-dt)
  }
  updateWaves(dt){
    const ahead=this.wave>0&&this.waveLeft===0&&this.enemies.length<=2;
    if(this.wave<WAVE_COUNT&&this.waveLeft===0&&(this.elapsed>=this.nextWave||ahead)){
      this.wave++;this.waveSize=9+(this.wave-1)*2+this.stage*2;this.waveLeft=this.waveSize;
      this.waveClock=0;this.nextWave=this.elapsed+5.3+this.stage*.30;
      this.onEvent('wave',this.wave)
    }
    this.waveClock-=dt;
    if(this.waveLeft>0&&this.waveClock<=0&&this.enemies.length<19+this.stage*2){
      this.spawnEnemy();this.waveLeft--;
      const groupSize=this.stage<2?3:4;
      this.waveClock=(this.waveSize-this.waveLeft)%groupSize===0?.63:.13
    }
    if(this.wave===WAVE_COUNT&&this.waveLeft===0&&this.enemies.length===0){this.spawnBoss();return}
    this.obstacleClock-=dt;
    if(this.obstacleClock<=0&&(this.wave<WAVE_COUNT||this.waveLeft>0)){
      this.spawnObstacles();this.obstacleClock=5.9-this.stage*.40
    }
    this.updateObstacles(dt);
    this.supplyClock-=dt;
    if(this.supplyClock<=0){const n=this.supplies++;this.drop(n%2?'power':'shield',clamp(this.player.x+(n%2?62:-62),35,FW-35),-10);this.supplyClock=10.5}
    for(const e of this.enemies){
      if(e.dead)continue;
      e.t+=dt;e.y+=e.vy*dt;e.anchor+=e.vx*dt;
      if(e.anchor<27||e.anchor>FW-27){e.anchor=clamp(e.anchor,27,FW-27);e.vx*=-1}
      e.x=clamp(e.anchor+Math.sin(e.t*e.frequency+e.seed)*e.amplitude,14,FW-14);
      e.blink=Math.max(0,e.blink-dt);e.fire-=dt;
      if(e.fire<=0&&e.y>46&&e.y<this.player.y-52&&Math.hypot(e.x-this.player.x,e.y-this.player.y)>98){
        const aim=Math.atan2(this.player.y-e.y,this.player.x-e.x),speed=118+this.stage*10;
        if(e.variant){
          const offsets=this.stage===0&&this.wave<=2?[-.20,.20]:[-.23,0,.23];
          for(const offset of offsets)this.bullet(e.x,e.y+8,Math.PI/2+offset,speed*.92,'pellet',4.6)
        }else this.bullet(e.x,e.y+8,aim,speed,'pellet');
        e.fire=2.82-this.stage*.13+(e.seed%1)*.4
      }
      if(Math.hypot(e.x-this.player.x,e.y-this.player.y)<e.r+5)this.hurt()
    }
    this.enemies=this.enemies.filter(e=>!e.dead&&e.y<FH+30)
  }
  updateBoss(dt){
    const b=this.boss;b.t+=dt;b.blink=Math.max(0,b.blink-dt);
    if(this.phase==='arrival'){b.y+=dt*102;if(b.y>=95){this.phase='boss';b.y=95}return}
    b.x=FW/2+Math.sin((b.t-1.5)*(.65+this.stage*.06))*(91+this.stage*4);b.y=95+Math.sin(b.t*1.2)*11;
    b.fire-=dt;if(b.fire<=0)this.bossAttack();
    if(Math.hypot(b.x-this.player.x,b.y-this.player.y)<b.r+6)this.hurt()
  }
  updateShots(dt){
    const targets=this.boss?(this.phase==='boss'?[this.boss]:[]):this.enemies.filter(e=>e.y>=24);
    const mines=this.obstacles.filter(o=>o.kind==='mine'&&!o.dead&&o.y>0);
    const locks=mines.length?targets.concat(mines):targets;
    for(const s of this.shots){
      s.t+=dt;
      if(s.style===1&&locks.length){
        let best=null,dist=Infinity;
        for(const e of locks){if(e.dead)continue;const d=Math.hypot(e.x-s.x,e.y-s.y);if(d<dist){best=e;dist=d}}
        if(best){const a=Math.atan2(s.vy,s.vx),b=Math.atan2(best.y-s.y,best.x-s.x),turn=Math.atan2(Math.sin(b-a),Math.cos(b-a));const next=a+clamp(turn,-dt*5.2,dt*5.2);s.vx=Math.cos(next)*350;s.vy=Math.sin(next)*350}
      }
      s.x+=s.vx*dt;s.y+=s.vy*dt;
      for(const o of this.obstacles){
        if(o.dead||o.y<0||Math.hypot(s.x-o.x,s.y-o.y)>s.r+o.r)continue;
        if(o.kind==='mine'){o.hp-=s.damage;o.blink=.1;if(o.hp<=0)this.disarm(o)}
        else if(o.blink===0){o.blink=.14;this.sparks(s.x,s.y,'#ffd99a',2)}
        s.dead=true;break
      }
      if(s.dead)continue;
      for(const e of targets){
        if(e.dead||s.hit?.has(e))continue;
        if(Math.hypot(e.x-s.x,e.y-s.y)>e.r+s.r)continue;
        this.damage(e,s.damage);if(s.hit)s.hit.add(e);else{s.dead=true;break}
      }
    }
    this.shots=this.shots.filter(s=>!s.dead&&s.x>-26&&s.x<FW+26&&s.y>-32&&s.y<FH+24&&s.t<3)
  }
  updateHazards(dt){
    const p=this.player;
    for(const b of this.hostile){
      b.t+=dt;
      let move=true;
      if(b.kind==='seed'&&b.t>b.switchAt){b.vy-=dt*244;b.vx+=b.bend*dt}
      if(b.kind==='ink'){const a=Math.atan2(b.vy,b.vx)+b.curl*dt,sp=Math.hypot(b.vx,b.vy);b.vx=Math.cos(a)*sp;b.vy=Math.sin(a)*sp}
      if(b.kind==='gear'&&b.t>.78){
        if(b.t<.78+b.hold)move=false;else{b.vx=Math.cos(b.launch)*210;b.vy=Math.sin(b.launch)*210}
      }
      if(move){b.x+=b.vx*dt;b.y+=b.vy*dt}
      if(b.kind==='pellet'&&this.obstacles.some(o=>!o.dead&&o.kind!=='mine'&&o.y>0&&Math.hypot(o.x-b.x,o.y-b.y)<o.r+b.r)){b.dead=true;continue}
      if(b.kind==='bubble'&&b.t>=b.split){
        const a=Math.atan2(b.vy,b.vx);for(let j=-1;j<=1;j++)this.bullet(b.x,b.y,a+j*.54,149,'bead',5);b.dead=true;this.ring(b.x,b.y,'#e2fcff',22);continue
      }
      if(Math.hypot(p.x-b.x,p.y-b.y)<6+b.r){b.dead=true;this.hurt()}
    }
    this.hostile=this.hostile.filter(b=>!b.dead&&b.x>-32&&b.x<FW+32&&b.y>-42&&b.y<FH+28&&b.t<8);
    for(const z of this.storms){z.t+=dt;if(z.t>=z.wait&&z.t<z.wait+z.span&&Math.abs(p.x-z.x)<z.w/2+5)this.hurt()}
    this.storms=this.storms.filter(z=>z.t<z.wait+z.span)
  }
  step(dt){
    if(this.phase==='lost'||this.phase==='clear')return;
    this.elapsed+=dt;this.time+=dt;this.energy=Math.min(100,this.energy+dt*1.45);this.flash=Math.max(0,this.flash-dt);
    this.movePlayer(dt);
    if(this.phase==='waves')this.updateWaves(dt);else this.updateBoss(dt);
    if(this.phase==='lost')return;
    this.fireClock-=dt;if(this.fireClock<=0)this.fire();
    this.updateShots(dt);if(this.phase==='clear')return;
    this.updateHazards(dt);if(this.phase==='lost')return;
    for(const item of this.items){
      item.t+=dt;item.y+=dt*91;item.x=item.base+Math.sin(item.t*2.3)*17;
      if(Math.hypot(item.x-this.player.x,item.y-this.player.y)<27){this.award(item.kind);item.dead=true}
    }
    this.items=this.items.filter(i=>!i.dead&&i.y<FH+25);
    for(const e of this.effects){e.x+=e.vx*dt;e.y+=e.vy*dt;e.life-=dt}
    this.effects=this.effects.filter(e=>e.life>0);
    for(const e of this.rings)e.age+=dt;this.rings=this.rings.filter(e=>e.age<.65);
    for(const f of this.floaters){f.y-=dt*24;f.life-=dt}this.floaters=this.floaters.filter(f=>f.life>0)
  }
}
