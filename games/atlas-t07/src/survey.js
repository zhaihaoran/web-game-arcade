const stops=[
 {x:-8,z:0,name:'钟楼立面',action:'拍摄钟楼',hint:'在钟楼前的街口停车，收录一张立面照。'},
 {x:6,z:0,mapX:0,name:'石板巷凸台',action:'采集轮迹',hint:'沿街向东驶过浅色石板，让一侧履带压上凸台。'},
 {x:8,z:15.5,name:'喷泉广场',action:'开始环视',hint:'在广场南侧停下，依次采集三个方向的景观。'}
];
const startPose={x:-26,z:0,a:0};
const approach={x:-6,z:0};
const currentKey='fieldworks.survey.active.v1',archiveKey='fieldworks.survey.sheet.v1';
const timeText=t=>Math.floor(t/60)+':'+String(Math.floor(t)%60).padStart(2,'0');
function saved(key,storage){
 try{
  const data=JSON.parse(window[storage].getItem(key));
  if(!data||!Number.isInteger(data.step)||data.step<0||data.step>3||!Array.isArray(data.trace)||!data.trace.length||!data.last||!Array.isArray(data.photos))return null;
  if(!Array.isArray(data.models)||!data.models.every(n=>typeof n==='string')||!Number.isFinite(data.distance)||!Number.isFinite(data.elapsed))return null;
  if(![data.last.x,data.last.z,data.last.a].every(Number.isFinite)||data.photos.some(p=>typeof p?.src!=='string'||!p.src.startsWith('data:image/jpeg;base64,')))return null;
  if(data.clip){
   const wheels={atlas:6,ft:9,sherman:6,type59:5,abrams:7}[data.clip.id];
   if(!wheels||![0,1].includes(data.clip.side)||!Array.isArray(data.clip.frames)||data.clip.frames.length<2||data.clip.frames.length>400)return null;
   if(data.clip.frames.some(f=>![f.t,f.pitch,f.roll,f.x,f.z,f.a,f.base,f.speed].every(Number.isFinite)||f.travel?.length!==2||f.offsets?.length!==2||f.offsets.some(side=>side.length!==wheels)))return null;
  }
  return data;
 }catch{return null}
}
function store(key,data,storage){
 try{if(data)window[storage].setItem(key,JSON.stringify(data));else window[storage].removeItem(key)}catch{/* The current sheet remains available in memory. */}
}
const tiles=[[-15,-15,14,12],[-4,-2.7,9,5.4],[3,3,10,10]];
export function mapGaps(g,X,Y,step){
 tiles.forEach(([x,z,dx,dz],i)=>{
  if(i<step)return;
  const left=X(x),top=Y(z),w=X(x+dx)-left,h=Y(z+dz)-top;
  g.save();g.beginPath();g.rect(left,top,w,h);g.clip();g.fillStyle='#dedac7';g.fill();
  g.strokeStyle='#b3b49f';g.lineWidth=.9;g.beginPath();
  for(let k=-h;k<w;k+=7){g.moveTo(left+k,top+h);g.lineTo(left+k+h,top)}g.stroke();g.restore();
 });
}
function plot(canvas,run){
 const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 const scale=Math.min((w-60)/64,(h-38)/37),X=x=>w/2+(x+2)*scale,Y=z=>h/2+(z-1)*scale;
 const rect=(x,z,a,b,c)=>{g.fillStyle=c;g.fillRect(X(x),Y(z),a*scale,b*scale)};
 g.fillStyle='#e5e3d2';g.fillRect(0,0,w,h);g.save();
 for(let x=-48;x<=48;x+=16){rect(x-2.8,-48,5.6,96,'#f6f3e8');rect(-48,x-2.8,96,5.6,'#f6f3e8')}
 for(let x=-40;x<=40;x+=16)for(let z=-40;z<=40;z+=16){
  if(x===8&&z===8){rect(3.1,3.1,9.8,9.8,'#bcc9ad');g.fillStyle='#829b88';g.beginPath();g.arc(X(8),Y(8),scale*1.6,0,Math.PI*2);g.fill();continue}
  rect(x-3.1,z-2.9,6.2,5.8,'#a9b4a0');g.strokeStyle='#82917f';g.lineWidth=.8;g.strokeRect(X(x-3.1),Y(z-2.9),6.2*scale,5.8*scale);
  rect(x-2.5,z-2.1,1.6,.8,'#92a08d');
 }
 g.lineWidth=1;
 for(let x=-32;x<=32;x+=16)for(let z=-32;z<=32;z+=16){
  for(const n of [5.2,8.6]){rect(x+n,z-.07,1.7,.14,'#c8b58b');rect(x-.07,z+n,.14,1.7,'#c8b58b')}
  for(let i=0;i<5;i++){rect(x+3.2,z-2.1+i*.85,.66,.29,'#d1cdb9');rect(x-2.1+i*.85,z+3.2,.29,.66,'#d1cdb9')}
  for(const k of [0,1]){
   const xx=x+4.35,zz=z+5.4+k*2.1;g.fillStyle='#91a38c';g.beginPath();g.arc(X(xx),Y(zz),scale*.48,0,Math.PI*2);g.fill();
  }
 }
 // Survey grid and small cross marks make the filled-in sheets readable at print size.
 g.strokeStyle='#80917a2e';g.beginPath();
 for(let x=-32;x<36;x+=4)for(let z=-24;z<24;z+=4){const xx=X(x),yy=Y(z);g.moveTo(xx-1.8,yy);g.lineTo(xx+1.8,yy);g.moveTo(xx,yy-1.8);g.lineTo(xx,yy+1.8)}g.stroke();
 mapGaps(g,X,Y,run?.step??0);
 g.setLineDash([4,6]);g.lineWidth=2;g.strokeStyle='#8d9686';g.beginPath();g.moveTo(X(startPose.x),Y(0));
 for(const p of stops)g.lineTo(X(p.mapX??p.x),Y(p.z));g.stroke();g.setLineDash([]);
 if(run?.trace.length){
  g.strokeStyle='#b75d34';g.lineWidth=3.5;g.lineJoin='round';g.beginPath();
  run.trace.forEach(([x,z],i)=>i?g.lineTo(X(x),Y(z)):g.moveTo(X(x),Y(z)));g.stroke();
 }
 for(const [i,p] of stops.entries()){
  const complete=i<(run?.step??0),x=X(p.mapX??p.x),y=Y(p.z);
  g.fillStyle=complete?'#385e4e':'#f8f4e6';g.strokeStyle=complete?'#385e4e':'#a86840';g.lineWidth=2;g.beginPath();g.arc(x,y,11,0,Math.PI*2);g.fill();g.stroke();
  g.font='bold 12px monospace';g.textAlign='center';g.fillStyle=complete?'#fff8e5':'#865233';g.fillText(String(i+1),x,y+4);
 }
 g.textAlign='left';g.font='bold 13px sans-serif';g.fillStyle='#394e41';g.fillText('钟楼',X(-12),Y(-4));g.fillText('石板巷',X(-3),Y(-4));g.fillText('喷泉广场',X(6),Y(5));
 g.fillStyle='#566858';g.font='12px monospace';g.fillText('N ↑',w-35,19);g.fillRect(14,h-21,8*scale,2);g.fillText('8 m',14,h-6);g.restore();
}
function fresh(model){
 return {step:0,last:{...startPose},trace:[[startPose.x,startPose.z]],distance:0,elapsed:0,models:[model],photos:[],clip:null,date:new Date().toLocaleDateString('zh-CN')};
}
export function setupSurvey({navigate,place,modelName,driveMode,inCity,photograph,replay,freeDrive,park,onDialog}){
 const el=id=>document.getElementById(id),book=el('field-book'),finder=el('field-camera');
 let run=saved(currentKey,'sessionStorage')||saved(archiveKey,'localStorage'),present=false,ready=false;
 let parked=false,retryApproach=false,saveAt=0,shots=[],image=null,returnToBook=false;
 const active=()=>!!run&&run.step<3,goal=()=>stops[run?.step]||stops[0];
 function save(){if(active())store(currentKey,run,'sessionStorage')}
 function refresh(){
  const n=run?.step??0,current=active(),onSite=current&&present;
  el('field-progress').textContent=run?(n===3?'已归档':n+' / 3 已测'):'三站城市委托';
  el('field-enter').textContent=n===3?'查看测绘图':current?'打开手册':'领取测绘图';
  el('field-hud').hidden=!onSite;el('field-hud-title').textContent=(n+1)+' / 3 · '+goal().name;
  el('field-hud-action').textContent=ready?goal().action:'测绘手册';
  el('field-hud-replay').hidden=!onSite||!run?.clip;
  el('field-start-drive').hidden=!!run&&n!==3;
  el('field-book-title').textContent=n===3?'旧城测绘图':'旧城测绘线';
  el('field-book-status').textContent=n===3?'三站已归档':current?'已采集 '+n+' / 3 站':'待领取';
  el('field-primary').textContent=!run?'领取并出发':n===3?'保存测绘图':!present?'返回旧城':ready?goal().action:'导航至测点';
  el('field-suspend').hidden=!onSite;el('field-restart').hidden=n!==3;el('field-book-replay').hidden=!run?.clip;
  el('field-metrics').textContent=run?run.models.join(' / ')+' · '+run.distance.toFixed(1)+' m · '+timeText(run.elapsed):'钟楼留影 → 单侧履带采样 → 广场环视';
  for(const [i,li] of [...el('field-stops').children].entries()){
   li.dataset.status=i<n?'done':i===n?'next':'later';
   li.querySelector('small').textContent=i<n?'已采集':i===n?'当前测点':'待测';
  }
  if(book.open)paintBook();
 }
 function paintBook(){
  plot(el('field-map'),run);const album=el('field-album');album.replaceChildren();
  for(const photo of run?.photos??[]){const fig=document.createElement('figure'),img=document.createElement('img'),cap=document.createElement('figcaption');img.src=photo.src;img.alt=cap.textContent=photo.label;fig.append(img,cap);album.append(fig)}
 }
 function showBook(){book.showModal();refresh();onDialog()}
 function start(){
  run=fresh(modelName());run.driver=document.querySelector('[name="field-drive"]:checked').value;present=false;ready=false;retryApproach=false;saveAt=0;book.close();place(startPose);
  present=true;navigate(goal(),run.driver);save();refresh();
 }
 function resume(){
  book.close();
  const resuming=!present;if(resuming){place(run.last);present=true}
  retryApproach=run.step===1&&run.last.x>-4.5;
  navigate(retryApproach?approach:goal(),resuming?(run.driver||'auto'):'auto');refresh();
 }
 const directions=['广场正面','东街街景','西街街景'];
 function expose(){
  const panoramic=run.step===2,index=shots.length;
  image=photograph(panoramic?index:-1);
  el('field-photo').src=image;el('field-photo').alt=panoramic?directions[index]:'钟楼立面';
  el('field-photo-title').textContent=panoramic?directions[index]:'钟楼立面';
  el('field-photo-count').textContent=panoramic?(index+1)+' / 3 个方向':'立面采集';
  el('field-shutter').textContent=panoramic?'记录此方向':'按下快门';
 }
 function openCamera(){
  if(!active()||!ready||!present||run.step===1)return;
  returnToBook=book.open;if(book.open)book.close();
  shots=[];finder.showModal();expose();onDialog();
 }
 function advance(){
  run.step++;ready=false;retryApproach=false;parked=false;
  if(run.step===3){store(archiveKey,run,'localStorage');store(currentKey,null,'sessionStorage');present=false;showBook()}
  else{navigate(goal());save()}
  refresh();
 }
 el('field-shutter').onclick=()=>{
  shots.push({label:run.step===0?'钟楼立面':directions[shots.length],src:image});
  if(run.step===2&&shots.length<3){expose();return}
  run.photos.push(...shots);returnToBook=false;finder.close();advance();
 };
 el('field-camera-close').onclick=()=>finder.close();
 finder.addEventListener('close',()=>{if(returnToBook&&!book.open){returnToBook=false;showBook()}onDialog()});
 el('field-book-close').onclick=()=>book.close();
 book.addEventListener('close',onDialog);
 el('field-enter').onclick=showBook;
 el('field-hud-action').onclick=()=>ready?openCamera():showBook();
 function playRecorded(){if(!run?.clip)return;if(book.open)book.close();replay(run.clip)}
 el('field-book-replay').onclick=el('field-hud-replay').onclick=playRecorded;
 el('field-suspend').onclick=()=>{leave();book.close();freeDrive()};
 el('field-restart').onclick=start;
 el('field-primary').onclick=()=>{if(!run)start();else if(run.step===3)download();else if(present&&ready)openCamera();else resume()};
 async function download(){
  const button=el('field-primary');button.disabled=true;
  try{
   const canvas=document.createElement('canvas');canvas.width=1000;canvas.height=815;
   const ctx=canvas.getContext('2d');ctx.fillStyle='#f3f0e3';ctx.fillRect(0,0,1000,815);
   ctx.fillStyle='#a3512e';ctx.font='bold 17px monospace';ctx.fillText('FIELDWORKS / CITY SURVEY',38,43);
   ctx.fillStyle='#314b3b';ctx.font='bold 38px sans-serif';ctx.fillText('旧城测绘图',36,96);
   ctx.font='18px sans-serif';ctx.fillText(run.models.join(' / ')+'     '+run.distance.toFixed(1)+' m     '+timeText(run.elapsed)+'     '+run.date,38,132);
   const plan=document.createElement('canvas');plan.width=924;plan.height=396;plot(plan,run);ctx.drawImage(plan,38,156);
   const pictures=await Promise.all(run.photos.map(async p=>{const img=new Image();img.src=p.src;await img.decode();return img}));
   for(const [i,img] of pictures.entries()){const x=38+i*233;ctx.drawImage(img,x,578,223,133);ctx.fillText(run.photos[i].label,x,743)}
   ctx.font='15px sans-serif';ctx.fillText('钟楼立面   ✓      石板巷凸台   ✓      喷泉广场   ✓',38,788);
   const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='旧城测绘图.png';a.click();
  }finally{button.disabled=false}
 }
 function update(dt,p,clip){
  if(!active()||!present||!inCity()||!dt)return;
  run.driver=driveMode();const prev=run.last;run.distance+=Math.hypot(p.x-prev.x,p.z-prev.z);run.elapsed+=dt;run.last={x:p.x,z:p.z,a:p.a};
  const tail=run.trace.at(-1);if(Math.hypot(p.x-tail[0],p.z-tail[1])>.38)run.trace.push([p.x,p.z]);
  if(run.trace.length>2400)run.trace=run.trace.filter((_,i)=>!(i%2)||i===run.trace.length-1);
  const model=modelName();if(!run.models.includes(model))run.models.push(model);
  if(clip&&run.step===1){run.clip=clip;advance();return}
  if(run.step===1&&run.driver==='auto'){
   if(retryApproach&&Math.hypot(p.x-approach.x,p.z-approach.z)<.8){retryApproach=false;navigate(goal())}
   else if(!retryApproach&&Math.hypot(p.x-goal().x,p.z-goal().z)<.7){retryApproach=true;navigate(approach)}
  }
  const near=run.step!==1&&Math.hypot(p.x-goal().x,p.z-goal().z)<2.2;
  if(!near)parked=false;
  if(near&&!parked&&run.driver==='auto'&&Math.hypot(p.x-goal().x,p.z-goal().z)<.70&&Math.abs(p.speed)<.55){parked=true;park();save()}
  if(near!==ready){ready=near;refresh()}
  if(run.elapsed-saveAt>5){saveAt=run.elapsed;save()}
 }
 function leave(){if(active()&&present){present=false;ready=false;parked=false;save();refresh()}}
 window.addEventListener('pagehide',save);
 refresh();
 return {showBook,update,leave,goal:()=>retryApproach?approach:goal(),get running(){return active()&&present},get dialogOpen(){return book.open||finder.open},get record(){return run?.clip},
  get step(){return run?.step},get trace(){return run?.trace},get stops(){return stops}};
}
