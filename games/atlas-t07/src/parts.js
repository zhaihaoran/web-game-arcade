import * as T from 'three';

const names={
 atlas:['全景观测仪','独立悬挂','前照灯','车顶舱盖'],
 ft:['铆接炮塔','高位导轮','观察窗','顶盖'],
 sherman:['铸造炮塔','成对轮组','前照灯','圆形舱盖'],
 type59:['圆顶炮塔','大负重轮','前照灯','圆形舱盖'],
 abrams:['楔形炮塔','分段侧裙板','前照灯','圆形舱盖']
};
// Points are local to the animated part so labels follow rotation and separation.
export function exteriorParts(m,id){
 const custom=names[id],tr=m.tracks[0],dims=m.root.userData.plateProfile.at(-1);
 const point=(num,title,body,node,p)=>({num,title,body,node,p:new T.Vector3(...p)});
 const hatch={ft:[0,1.02,0],atlas:[-.38,1.08,-.29],sherman:[-.27,1.14,.20],type59:[-.29,.95,-.43],abrams:[-.28,1.06,.43]}[id];
 const lamp={atlas:[2.20,1.73,-.90],ft:[1.32,1.44,0],sherman:[2.30,1.42,-.83],type59:[2.10,1.51,-.82],abrams:[2.68,1.42,-1.12]}[id];
 return [
  point('01',custom[0],id==='atlas'?'车顶的小窗用了蓝绿色玻璃，转动模型可以看到外圈支架。':'从侧视转到俯视，可以沿着炮塔顶面辨认这辆车特有的轮廓。',m.turret,m.anchors[0].p.toArray()),
  point('02',custom[1],id==='abrams'?'长条裙板分成数段，沿履带上缘排列。':'切到侧面，可以看清轮组的位置和轮缘轮廓。',id==='abrams'?m.root:tr.group,id==='abrams'?[.3,1.16,-1.60]:m.anchors[1].p.toArray()),
  point('03','履带板','一片片履带板沿轮组首尾相接，在驾驶时随车轮转动。',tr.group,[-2.55,1.15,-.25]),
  point('04',custom[2],id==='ft'?'前舱凸起面板上的窄窗，是辨认车头方向的线索。':'车头两侧的小灯由灯罩与支架组成。',m.root,lamp),
  point('05',custom[3],'顶盖在炮塔轮廓上方略微凸起，俯视时最容易辨认。',m.turret,hatch),
  point('06','后部格栅','成排的格栅在车身后部形成一块带条纹的盖板。',m.root,[{ft:-1.1,atlas:-1.9,sherman:-1.54,type59:-1.87,abrams:-2.15}[id],dims[0][1]+.05,0]),
  point('07','炮管外筒','观察外筒的长短、轮廓与色带，可以比较不同车型的外观。',m.slide,[m.mouth.position.x*.73,0,0])
 ];
}
