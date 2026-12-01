import {Vector3,MathUtils} from 'three';

// Keep label targets on the model, but lay out the buttons in two separate rails.
export function makeCallouts(container,onSelect){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('aria-hidden','true');container.append(svg);
 const point=new Vector3();let marks=[];
 function set(parts){
  for(const {button,group} of marks){button.remove();group.remove()}
  marks=parts.map(part=>{
   const group=document.createElementNS(ns,'g'),line=document.createElementNS(ns,'path'),dot=document.createElementNS(ns,'circle');
   const halo=document.createElementNS(ns,'circle');halo.setAttribute('r','6.5');halo.classList.add('pin-halo');
   dot.setAttribute('r','2.5');group.append(line,halo,dot);svg.append(group);
   const button=document.createElement('button');button.type='button';button.className='part-pin';
   const number=document.createElement('b'),label=document.createElement('span');
   number.textContent=part.num;label.textContent=part.title;button.append(number,label);
   button.setAttribute('aria-label',part.num+' '+part.title);button.title=part.title;
   button.onclick=()=>onSelect(part.num);container.append(button);
   return {part,group,line,dot,halo,button};
  });
 }
 function select(num){
  for(const m of marks){m.button.setAttribute('aria-pressed',String(m.part.num===num));m.group.classList.toggle('picked',m.part.num===num)}
 }
 function draw(camera,w,h,studio){
  const compact=w<(studio?610:640);
  container.classList.toggle('compact-pins',compact);
  const visible=[];
  for(const m of marks){
   point.copy(m.part.p).applyMatrix4(m.part.node.matrixWorld).project(camera);
   m.x=(point.x+1)*w/2;m.y=(1-point.y)*h/2;
   const hidden=Math.abs(point.x)>1||Math.abs(point.y)>1||Math.abs(point.z)>1;
   m.button.hidden=hidden;m.group.style.display=hidden?'none':'';
   if(!hidden)visible.push(m);
  }
  visible.sort((a,b)=>a.x-b.x);
  const mid=Math.ceil(visible.length/2),pad=compact?7:15;
  for(const [i,rail] of [visible.slice(0,mid),visible.slice(mid)].entries()){
   rail.sort((a,b)=>a.y-b.y);
   const lo=studio?24:Math.min(h*.34,136),hi=h-(studio?22:Math.min(h*.25,83)),gap=Math.min(compact?34:32,(hi-lo)/Math.max(1,rail.length-1));
   let last=lo-gap;
   for(let j=0;j<rail.length;j++){
    const m=rail[j],labelWidth=compact?29:m.button.offsetWidth;
    const y=MathUtils.clamp(m.y,Math.max(lo,last+gap),hi-(rail.length-1-j)*gap);
    last=y;
    const targetX=i?w-pad-labelWidth:pad;
    const bx=studio?targetX:MathUtils.clamp(i?Math.max(w*.66,m.x+32):Math.min(w*.26-labelWidth,m.x-labelWidth-32),pad,w-labelWidth-pad);
    m.button.style.transform='translate('+Math.round(bx)+'px,'+Math.round(y-m.button.offsetHeight/2)+'px)';
    const end=i?bx:bx+labelWidth,knee=end+(i?-1:1)*9;
    m.line.setAttribute('d','M'+m.x.toFixed(1)+' '+m.y.toFixed(1)+' L'+knee.toFixed(1)+' '+y.toFixed(1)+' H'+end.toFixed(1));
    for(const dot of [m.dot,m.halo]){dot.setAttribute('cx',m.x);dot.setAttribute('cy',m.y)}
   }
  }
 }
 return {set,select,draw};
}
