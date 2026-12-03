'use strict';
const $=id=>document.getElementById(id), stage=$('stage'), guide=$('guide');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ride={speed:reducedMotion?0:18,distance:0,finished:false,travelled:0,time:0,lane:-1.18,lean:0,zoom:1,phase:0,spin:0,paused:reducedMotion};
let engine;
let mapOpen=false,raf=0,last=0,lastRead=-1,currentDistrict='';
const keys=new Map(),pointerKeys=new Map(),dirButtons=[...document.querySelectorAll('[data-key]')];
const codes={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down'};
const value=key=>[...keys.values(),...pointerKeys.values()].includes(key);
function clearInputs(){keys.clear();pointerKeys.clear();syncKeys();}
function syncKeys(){dirButtons.forEach(b=>b.classList.toggle('active',value(b.dataset.key)));}
function togglePause(){if(ride.finished)return;ride.paused=!ride.paused;clearInputs();syncState();}
function syncState(){
 $('rideStatus').textContent=ride.finished?'已抵达':ride.paused?'已暂停':ride.speed<.01?'已停车':'骑行中';
 document.querySelector('.riding-state span').style.background=ride.paused||ride.speed<.01?'#b48250':'#638a5d';
 $('restartRide').hidden=!ride.finished;syncSound();
}
function resumeOnDrive(key){if(!ride.finished&&ride.paused&&key==='up'){ride.paused=false;syncState();}}
function toggleCamera(){engine.toggleCamera();}
function paint(){engine.draw(ride,performance.now(),true);}
function readouts(){
 $('speed').textContent=Math.round(ride.speed);$('distance').textContent=(ride.travelled/1000).toFixed(2);
 const sec=Math.floor(ride.time);$('elapsed').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
 $('routeKm').textContent=(ride.distance/1000).toFixed(2);
 const district=districtAt(ride.distance);
 if(currentDistrict!==district.id){
   currentDistrict=district.id;$('districtName').textContent=district.name;
   document.querySelectorAll('#stops [data-zone]').forEach(b=>{
     if(b.dataset.zone===district.id)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current');
   });
 }
 const loc=track(ride.distance);document.querySelectorAll('.map-rider').forEach(el=>el.setAttribute('transform','translate('+loc.join(' ')+')'));
 $('needle').setAttribute('transform','rotate('+(-116+232*ride.speed/48)+' 29 30)');
 if(!ride.paused&&!ride.finished)$('rideStatus').textContent=ride.speed<.01?'已停车':'骑行中';
}
function tick(now){
 const dt=last?Math.min(.06,(now-last)/1000):0;last=now;
 if(!ride.paused&&!mapOpen&&!ride.finished){
   const acc=Number(value('up')),brake=Number(value('down'));
   ride.speed=clamp(ride.speed+(acc*6.8-brake*11.4-(Math.abs(ride.lane)>2.06?Math.max(0,ride.speed-9)*.45:0))*dt,0,48);
   const drive=ride.speed/3.6*dt,steer=Number(value('left'))-Number(value('right'));
   ride.lean+=(steer*Math.min(1,ride.speed/5)-ride.lean)*(1-Math.exp(-6*dt));
   const ds=Math.min(TRAIL_LENGTH-ride.distance,drive*Math.cos(ride.lean*.32));ride.lane=clamp(ride.lane+drive*Math.sin(ride.lean*.32),-2.54,2.54);
   ride.distance+=ds;ride.travelled+=ds;ride.time+=dt;ride.phase=mod(ride.phase+drive*TAU/5.7,TAU);ride.spin=mod(ride.spin+drive*360/2.15,360);

   if(ride.distance>=TRAIL_LENGTH){ride.finished=true;ride.speed=0;ride.lean=0;clearInputs();syncState();readouts();}
   engine.draw(ride,now);
   if(now-lastRead>=100){readouts();lastRead=now;}
 }
 if((ride.paused||ride.finished)&&!mapOpen)engine.draw(ride,now);
 raf=requestAnimationFrame(tick);
}
$('restartRide').onclick=()=>{
 Object.assign(ride,{distance:0,travelled:0,time:0,speed:18,finished:false,paused:false,lane:-1.12,lean:0,phase:0,spin:0});
 clearInputs();last=0;engine.relocate();syncState();readouts();paint();
};
function openGuide(){if(mapOpen)return;mapOpen=true;clearInputs();readouts();guide.showModal();syncSound();}
function closeGuide(){guide.close();}
guide.addEventListener('close',()=>{mapOpen=false;last=0;syncSound();});guide.addEventListener('click',e=>{if(e.target===guide){const r=guide.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeGuide();}});
$('routeBtn').onclick=openGuide;$('mapBtn').onclick=openGuide;$('closeGuide').onclick=$('backRide').onclick=closeGuide;
$('cameraBtn').onclick=toggleCamera;$('watchBtn').onclick=()=>engine.toggleWatch();
window.addEventListener('keydown',e=>{if(!engine||mapOpen||e.ctrlKey||e.altKey||e.metaKey)return;
 if(codes[e.code]){e.preventDefault();resumeOnDrive(codes[e.code]);keys.set(e.code,codes[e.code]);syncKeys();}
 else if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();if(!e.repeat)togglePause();}
 else if(e.code==='KeyB'&&!e.repeat)engine.toggleWatch();
 else if(e.code==='KeyC'&&!e.repeat)toggleCamera();
});
window.addEventListener('keyup',e=>{keys.delete(e.code);syncKeys();});
dirButtons.forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);resumeOnDrive(b.dataset.key);pointerKeys.set(e.pointerId,b.dataset.key);syncKeys();});
 const release=e=>{pointerKeys.delete(e.pointerId);syncKeys();};b.onpointerup=b.onpointercancel=b.onlostpointercapture=release;
 // Enter/space on a focused control also works for keyboard-only riders.
 b.onkeydown=e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();resumeOnDrive(b.dataset.key);keys.set('button'+e.code,b.dataset.key);syncKeys();}};
 b.onkeyup=e=>{keys.delete('button'+e.code);syncKeys();};b.onblur=()=>{keys.delete('buttonEnter');keys.delete('buttonSpace');syncKeys();};
});
window.addEventListener('blur',clearInputs);
document.addEventListener('visibilitychange',()=>{clearInputs();cancelAnimationFrame(raf);last=0;syncSound();if(engine&&!document.hidden)raf=requestAnimationFrame(tick);});
const fsCapable=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;
if(!fsCapable)$('fullBtn').hidden=true;
$('fullBtn').onclick=async()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);else await fsCapable.call(document.documentElement);}catch{$('fullBtn').hidden=true;}};
document.addEventListener('fullscreenchange',()=>{const label=document.fullscreenElement?'退出全屏':'全屏';$('fullBtn').title=label;$('fullBtn').setAttribute('aria-label',label);});
let soundEnabled=false,audioCtx,master,chirpTimer;
function initSound(){
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
 audioCtx=new AC();master=audioCtx.createGain();master.gain.value=0;master.connect(audioCtx.destination);
 const len=audioCtx.sampleRate*3,buf=audioCtx.createBuffer(1,len,audioCtx.sampleRate),data=buf.getChannelData(0);
 let n=0;for(let i=0;i<len;i++){n=(n+.06*(Math.random()*2-1))/1.06;data[i]=n;}
 const noise=audioCtx.createBufferSource();noise.buffer=buf;noise.loop=true;const filter=audioCtx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=760;noise.connect(filter).connect(master);noise.start();
 return true;
}
function chirp(){if(!soundEnabled||ride.finished||ride.paused||mapOpen||document.hidden)return;
 const now=audioCtx.currentTime;for(let i=0;i<2;i++){const osc=audioCtx.createOscillator(),gain=audioCtx.createGain(),t=now+i*.15;osc.frequency.setValueAtTime(1850+i*210,t);osc.frequency.exponentialRampToValueAtTime(3040+i*130,t+.075);osc.frequency.exponentialRampToValueAtTime(2340,t+.115);gain.gain.setValueAtTime(.00001,t);gain.gain.exponentialRampToValueAtTime(.055,t+.018);gain.gain.exponentialRampToValueAtTime(.00001,t+.13);osc.connect(gain).connect(master);osc.start(t);osc.stop(t+.14);osc.onended=()=>{osc.disconnect();gain.disconnect();};}}
function syncSound(){if(!audioCtx)return;const audible=soundEnabled&&!ride.finished&&!ride.paused&&!mapOpen&&!document.hidden;master.gain.setTargetAtTime(audible?.33:0,audioCtx.currentTime,.13);clearInterval(chirpTimer);if(audible)chirpTimer=setInterval(chirp,4800);}
$('audioBtn').onclick=async()=>{if(!audioCtx&&!initSound())return;await audioCtx.resume();soundEnabled=!soundEnabled;const label=soundEnabled?'关闭环境音':'开启环境音';$('audioBtn').title=label;$('audioBtn').setAttribute('aria-label',label);$('audioBtn').setAttribute('aria-pressed',soundEnabled);$('audioBtn').querySelector('use').setAttribute('href',soundEnabled?'#soundOn':'#soundOff');syncSound();if(soundEnabled)chirp();};
$('miniMap').innerHTML=mapArt(false);$('largeMap').innerHTML=mapArt(true);document.querySelectorAll('.trailLength').forEach(el=>el.textContent=(TRAIL_LENGTH/1000).toFixed(2));
$('stops').innerHTML=districts.map((z,i)=>'<li><button type="button" data-zone="'+z.id+'" style="--zone:'+z.color+'" aria-label="从'+z.name+'出发"><i>'+(i+1)+'</i><span><strong>'+z.name+'</strong><small>'+z.detail+'</small></span><b>'+(z.at/1000).toFixed(2)+' km</b></button></li>').join('');
$('stops').addEventListener('click',e=>{
 const button=e.target.closest('[data-zone]');if(!engine||!button)return;
 const zone=districts.find(z=>z.id===button.dataset.zone);
 if(ride.finished){ride.finished=false;ride.speed=18;syncState();}
 ride.distance=zone.at;ride.lane=-1.18;ride.lean=0;
 clearInputs();engine.relocate();readouts();paint();closeGuide();
});
$('gauge').innerHTML='<path d="M8 42a24 24 0 1 1 42 0" fill="none" stroke="#cdd0b6" stroke-width="4.5" stroke-linecap="round"/><path d="M47 15q10 13 3 27" fill="none" stroke="#c8774d" stroke-width="4.5" stroke-linecap="round"/>'+Array.from({length:11},(_,i)=>'<path d="M29 9v3" transform="rotate('+(-116+i*23.2)+' 29 30)" stroke="#71816a" stroke-width="1.4"/>').join('')+'<path id="needle" d="m27.1 31 1.9-17 2 17Z" fill="#b55a37"/><circle cx="29" cy="30" r="3.7" fill="#384e3d"/>';
engine=window.createPelicanScene(stage,{track,unit:metresPerUnit,length:TRAIL_LENGTH,districts,districtAt,elevation,bankWidth,waterBodies,waterWidth});
if(engine){
  paint();readouts();syncState();raf=requestAnimationFrame(tick);
}else{
  const message=document.createElement('p');
  message.className='graphics-error';message.setAttribute('role','alert');
  message.textContent='未能启动三维场景。请打开浏览器的硬件加速后刷新页面。';
  $('viewport').append(message);$('rideStatus').textContent='未启动';$('speed').textContent='0';
  [...dirButtons,$('cameraBtn'),$('watchBtn'),$('audioBtn'),...document.querySelectorAll('#stops button')].forEach(b=>b.disabled=true);
}
