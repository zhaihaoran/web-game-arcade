'use strict';
const STAGES = [
  {name:'晴风群岛', en:'BREEZE ISLES', boss:'泡泡上校', kind:'puffer', mobs:['bee','gull'], mobNames:'护目蜂、信天鸥', color:'#e4a637', sky:'#76cfd7', far:'#a9dfd1', land:'#61a99c', dark:'#478d86', sea:'#58b9ce', hint:'上校鼓起脸时会吐出大泡泡。绕到泡泡两侧，躲开它裂出的三颗小水珠。', attack:'分裂泡泡', waves:'V 字编队',terrain:'条纹拦航气球'},
  {name:'雷鸣海湾', en:'THUNDER BAY', boss:'霹雳大钳', kind:'crab', mobs:['fish','jelly'], mobNames:'飞鱼仔、伞帽水母', color:'#e48058', sky:'#8ab7cb', far:'#a6c9cd', land:'#608c9a', dark:'#47798b', sea:'#579db2', hint:'大钳会举起发光的钳子，锁定两条落雷航道。看到虚线就横移，等闪电消退再回来。', attack:'双钳定点落雷', waves:'双翼夹击',terrain:'感应浮雷'},
  {name:'仙掌峡谷', en:'CACTUS PASS', boss:'仙掌警长', kind:'cactus', mobs:['beetle','bud'], mobNames:'铜壳甲虫、仙掌球', color:'#d89943', sky:'#eab87e', far:'#efd09b', land:'#c99568', dark:'#b27b59', sea:'#dfac77', hint:'警长甩出的刺果会折返。先让开第一趟，沿空隙移动，再提防身后的回旋刺。', attack:'回旋刺果', waves:'交错俯冲',terrain:'峡谷浮岩与浮雷'},
  {name:'月影港口', en:'MOONLIT PORT', boss:'墨墨船长', kind:'squid', mobs:['bat','ghost'], mobNames:'夜航蝠、灯笼幽灵', color:'#a386bf', sky:'#a79dcc', far:'#c1afd0', land:'#857dac', dark:'#716a99', sea:'#9299c0', hint:'船长绕着自己喷出螺旋墨弹，每圈都留有缺口。沿缺口小幅移动，别被下一圈封住。', attack:'螺旋墨环', waves:'钟摆巡航',terrain:'双列感应浮雷'},
  {name:'日轮空城', en:'SOLAR CITADEL', boss:'发条枭王', kind:'owl', mobs:['star','owlet'], mobNames:'星芒球、发条雏枭', color:'#e4ab4d', sky:'#e6b57b', far:'#f0d6aa', land:'#c59e74', dark:'#ae866a', sea:'#e1b89a', hint:'枭王让齿轮弹悬停，随后沿指针亮起的方向同时发射。趁停顿找空隙，必要时用大招清场。', attack:'时停齿轮', waves:'混合编队',terrain:'横移齿轮与浮雷'}
];
const WEAPONS=[
  {name:'脉冲激光',short:'激光',mark:'ϟ',color:'#3cc1cc',note:'沿直线贯穿同列敌机，满级升为双束激光。'},
  {name:'追踪导弹',short:'追踪',mark:'➚',color:'#e68545',note:'发射后自动转弯追敌，适合对付横移的小怪。'},
  {name:'扇形散弹',short:'散弹',mark:'⋔',color:'#a080c8',note:'张开的弹幕能封住宽航道，贴近时多发可命中同一目标。'}
];
const TAU=Math.PI*2;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const pad=n=>String(n).padStart(2,'0');
const number=n=>Math.floor(n).toLocaleString('zh-CN');
const INK='#283e47';
function saved(key,fallback){try{return JSON.parse(localStorage.getItem('skypaws.v1.'+key))??fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem('skypaws.v1.'+key,JSON.stringify(value))}catch{}}
