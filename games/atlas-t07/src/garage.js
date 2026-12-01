export const vehicles = [
 {id:'atlas', title:['ATLAS','T-07'], name:'ATLAS T-07', origin:'地形研究所', era:'原创', subtitle:'全地形勘测坦克',
  story:'T-07 是试验场的原创勘测车。车身两侧的橙色识别条、炮塔上的全景观测仪和外露的独立悬挂，都是这辆车的辨识点。'},
 {id:'ft', title:['Renault','FT'], name:'雷诺 FT', origin:'法国', era:'一战', subtitle:'雷诺 FT 轻型坦克',
  story:'1917 年，法国雷诺研制出 FT。驾驶员在前，发动机在后，中间是一座可旋转的单人炮塔。绕到侧面，可以看到高高翘起的履带前端和车尾伸出的短架。',
  source:['澳大利亚战争纪念馆','https://www.awm.gov.au/collection/C954821']},
 {id:'sherman', title:['M4','Sherman'], name:'M4 谢尔曼', origin:'美国', era:'二战', subtitle:'M4 谢尔曼中型坦克',
  story:'美国 M4 于 1942 年投入生产。游戏模型选取焊接车体的外形，车身高，炮塔轮廓圆润。切到侧视，六个负重轮分成三对，一眼就能认出来。',
  source:['英国坦克博物馆','https://tankmuseum.org/tank-nuts/tank-collection/m4-sherman']},
 {id:'type59', title:['Type','59'], name:'59 式', origin:'中国', era:'1950 年代', subtitle:'59 式中型坦克',
  story:'1959 年，国产 59 式坦克首次参加国庆阅兵。低矮的圆形铸造炮塔是它的外观标志。模型保留了五个大负重轮，以及车尾横置的圆筒形油桶。',
  source:['国防部 · 阅兵影像档案','https://www.mod.gov.cn/gfbw/tp_214132/jskj/4827567_3.html']},
 {id:'abrams', title:['M1','Abrams'], name:'M1 艾布拉姆斯', origin:'美国', era:'1980 年代', subtitle:'M1 艾布拉姆斯主战坦克',
  story:'美国陆军从 1980 年开始接收 M1。它的剪影由宽阔的楔形炮塔和低平车体构成。模型用了沙色涂装，从上方还能看到炮塔后部的储物架。',
  source:['美国国防部 · M1 项目记录（PDF）','https://media.defense.gov/1992/Jun/16/2001714609/-1/-1/1/92-104.pdf#page=9']}
];

export function setupGarage(onDrive,onClose,onCompare,racing){
 const el=id=>document.getElementById(id),dialog=el('garage'),list=el('garage-list');
 let current=vehicles[0],selection=current;
 function select(v){
  selection=v;
  for(const button of list.children)button.setAttribute('aria-pressed',String(button.dataset.model===v.id));
  el('garage-art').src='./vehicles/'+v.id+'.webp';el('garage-art').alt=v.name+' 游戏模型';
  el('garage-era').textContent=v.origin+' / '+v.era;el('garage-name').textContent=v.name;
  el('garage-story').textContent=v.story;el('garage-drive').textContent=v===current?'返回驾驶':'驾驶这辆车';
  el('garage-drive').disabled=racing()&&v!==current;
  if(el('garage-drive').disabled)el('garage-drive').textContent='结束本次路线后可换车';
  const source=el('garage-source');source.hidden=!v.source;
  if(v.source){source.textContent=v.source[0]+' ↗';source.href=v.source[1]}else source.removeAttribute('href');
 }
 for(const v of vehicles){
  const b=document.createElement('button'),name=document.createElement('b'),meta=document.createElement('small');
  b.type='button';b.dataset.model=v.id;name.textContent=v.name;meta.textContent=v.origin+' · '+v.era;b.append(name,meta);list.append(b);b.onclick=()=>select(v);
 }
 el('open-garage').onclick=()=>{select(current);dialog.showModal();list.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
 el('garage-compare').onclick=()=>{dialog.close();onCompare(selection.id)};
 el('close-garage').onclick=()=>dialog.close();
 el('garage-drive').onclick=()=>{
  if(current!==selection){
   onDrive(selection.id);current=selection;
   el('model-title').firstElementChild.textContent=current.title[0];el('model-title').lastElementChild.textContent=current.title[1];
   el('model-subtitle').textContent=current.subtitle;el('visor-model').textContent=current.title.join(' ');
   document.querySelector('.drawing-code').textContent='DWG. '+current.title.at(-1).toUpperCase();
  }
  dialog.close();
 };
 dialog.addEventListener('close',onClose);
 return dialog;
}
