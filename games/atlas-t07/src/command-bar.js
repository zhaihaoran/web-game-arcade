export function setupCommandBar(bar,refresh){
 const nav=bar.querySelector('.command-nav'),toggles=[...nav.querySelectorAll('.category')];
 const tabs=[...nav.querySelectorAll('[role="tab"]')];
 let current=null;
 function close(focus=false){
  if(!current)return;
  const trigger=current;current=null;
  document.getElementById(trigger.getAttribute('aria-controls')).hidden=true;
  trigger.setAttribute('aria-expanded','false');
  if(focus)trigger.focus({preventScroll:true});
 }
 function show(trigger){
  const wasOpen=current===trigger;close();if(wasOpen)return;
  current=trigger;trigger.setAttribute('aria-expanded','true');
  document.getElementById(trigger.getAttribute('aria-controls')).hidden=false;
  refresh();
 }
 toggles.forEach(button=>button.onclick=()=>show(button));
 nav.addEventListener('click',e=>{
  if(e.target.closest('[data-dismiss]'))close(true);
 },true);
 document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target))close()});
 document.addEventListener('focusin',e=>{if(!nav.contains(e.target))close()});
 document.addEventListener('keydown',e=>{
  if(current&&e.key==='Escape'){
   e.preventDefault();e.stopPropagation();close(true);
  }
 },true);
 function switchTab(tab){
  for(const item of tabs){
   const selected=item===tab;item.setAttribute('aria-selected',String(selected));item.tabIndex=selected?0:-1;
   document.getElementById(item.getAttribute('aria-controls')).hidden=!selected;
  }
  refresh();
 }
 tabs.forEach((tab,i)=>{
  tab.onclick=()=>switchTab(tab);
  tab.onkeydown=e=>{
   const index={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
   if(index===undefined)return;e.preventDefault();switchTab(tabs[index]);tabs[index].focus();
  };
 });
 return {close,get isOpen(){return !!current}};
}
