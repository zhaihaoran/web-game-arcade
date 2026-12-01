'use strict';
const PLANES=[
  {name:'红翼一号',weapon:0,frame:'单发速射机',paint:'#bf614c',paper:'#f3dcc3'},
  {name:'青隼双尾',weapon:1,frame:'双发追击机',paint:'#498f87',paper:'#cce5da'},
  {name:'蜜蜂短翼',weapon:2,frame:'双翼近攻机',paint:'#be8c3d',paper:'#f3e3ae'}
];
const MODS={
  hull:{name:'机体加固',cost:[20,44],value:level=>(3+level)+' 格'},
  gun:{name:'主炮强化',cost:[18,34,54],value:level=>(100+level*8)+'%'}
};
function fleetProfile(raw){
  const level=(n,cap)=>Number.isSafeInteger(n)?clamp(n,0,cap):0;
  return {
    parts:Number.isSafeInteger(raw?.parts)?Math.max(0,raw.parts):20,
    planes:PLANES.map((_,i)=>({
      hull:level(raw?.planes?.[i]?.hull,MODS.hull.cost.length),
      gun:level(raw?.planes?.[i]?.gun,MODS.gun.cost.length)
    }))
  }
}
// Keep the wallet and all airframe levels in one record. Each change reads the latest
// record and commits the balance and levels together, including across open game tabs.
let fleet=fleetProfile(null);
const fleetDB=new Promise(resolve=>{
  try{
    const request=indexedDB.open('sky-paws-hangar',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('garage');
    request.onsuccess=()=>resolve(request.result);request.onerror=()=>resolve(null)
  }catch{resolve(null)}
});
async function garageRecord(change){
  const db=await fleetDB;
  if(!db){
    const update=()=>{
      const record=fleetProfile(saved('hangar',fleet));
      const result=change?.(record);
      if(change)save('hangar',record);
      fleet=record;return result
    };
    return change&&navigator.locks?navigator.locks.request('sky-paws-hangar',update):update()
  }
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('garage',change?'readwrite':'readonly');
    const store=tx.objectStore('garage'),request=store.get('fleet');
    let record,result;
    request.onsuccess=()=>{
      record=fleetProfile(request.result);
      if(change){result=change(record);store.put(record,'fleet')}
    };
    tx.oncomplete=()=>{fleet=record;resolve(result)};
    tx.onabort=()=>reject(tx.error||new Error('机库存档写入失败'))
  })
}
function purchaseMod(planeId,key,seenLevel){
  return garageRecord(record=>{
    const stats=record.planes[planeId],level=stats[key],cost=MODS[key].cost[level];
    if(level!==seenLevel)return '改装进度已更新';
    if(cost===undefined)return '已达上限';
    if(record.parts<cost)return '零件不足';
    record.parts-=cost;stats[key]++;
    return PLANES[planeId].name+' · '+MODS[key].name+'完成'
  })
}
function partsEarned(f,cleared){return Math.floor(f.stageKills/3)+(cleared?12+f.stage*3:0)}
