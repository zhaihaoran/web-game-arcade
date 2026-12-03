import * as T from 'three';

export function sailboat(){
  const boat=new T.Group();
  function part(g,c){const mesh=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.78,side:T.DoubleSide}));boat.add(mesh);mesh.castShadow=true;mesh.receiveShadow=true;return mesh;}
  function surface(rows,cols,sample,tone){
    const pts=[],idx=[];for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      pts.push(...sample(i/cols,j/rows));if(j<rows&&i<cols){const a=j*(cols+1)+i;idx.push(a,a+1,a+cols+1,a+1,a+cols+2,a+cols+1);}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals();part(g,tone);
  }
  function cord(points,size,c){
    part(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),Math.max(4,points.length*3),size,6,false),c);
  }
  const beam=t=>.76*Math.pow(Math.sin(t*Math.PI),.68)*(.85+.24*t)+.015;
  const sheer=t=>.24+.21*(2*t-1)**2;
  for(const s of [-1,1]){
    surface(4,20,(u,v)=>[s*beam(u)*(.36+.64*v),-.22+(sheer(u)+.22)*v,(u-.5)*4.7],'#506f68');
    cord(Array.from({length:13},(_,i)=>[s*beam(i/12),sheer(i/12),4.7*(i/12-.5)]),.037,'#ebd6a7');
  }
  surface(1,20,(u,v)=>[(v*2-1)*beam(u),sheer(u),4.7*(u-.5)],'#b08f62');
  cord([[0,.17,0],[0,5.7,.06]],.036,'#7e6647');
  cord([[0,.90,-1.83],[0,.95,0]],.036,'#96774c');
  for(const s of [-1,1])cord([[0,5.38,.055],[s*.66,.28,-.33]],.010,'#9a917b');
  const canvas=(u,v,jib)=>[.31*Math.sin(Math.PI*u)*(1-v)*(jib?.62:1),.94+v*(jib?3.57:4.47),.05+(jib?1:-1)*(.06+(1-v)*(jib?1.78:1.93)*u)];
  for(const jib of [false,true]){
    surface(12,8,(u,v)=>canvas(u,v,jib),jib?'#d78357':'#fff0cd');
    for(const v of [.23,.47,.7]){
      const pts=Array.from({length:6},(_,i)=>canvas(i/5,v,jib));cord(pts,.009,jib?'#bb7755':'#d8cbaa');
    }
  }
  return boat;
}
