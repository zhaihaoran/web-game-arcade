import * as T from 'three';

// A projected drawing of the same model keeps the controls usable on browsers without WebGL.
export function makePaperRenderer(){
 const domElement=document.createElement('canvas'),ctx=domElement.getContext('2d'),v=new T.Vector3(),pv=new T.Matrix4(),local=new T.Matrix4(),mvp=new T.Matrix4(),inst=new T.Matrix4();
 const normal=new T.Vector3(),normalMatrix=new T.Matrix3(),light=new T.Vector3(-.4,.9,-.6).normalize(),color=new T.Color();
 let w=1,h=1,previous=-1000,modelCache=new WeakMap();
 const visible=(x,y,z)=>{v.set(x,y,z).applyMatrix4(pv);return [(v.x+1)*w*.5,(1-v.y)*h*.5,v.z]};
 function triangleData(geometry){
   if(modelCache.has(geometry))return modelCache.get(geometry);
   const pos=geometry.attributes.position,idx=geometry.index,colors=geometry.attributes.color,count=idx?idx.count:pos.count,data=[];
   for(let i=0;i<count;i+=3){
     const corners=[0,1,2].map(k=>idx?idx.getX(i+k):i+k),pts=corners.map(k=>new T.Vector3().fromBufferAttribute(pos,k));
     normal.subVectors(pts[1],pts[0]).cross(v.subVectors(pts[2],pts[0])).normalize();
     data.push({pts,normal:normal.clone(),col:colors?new T.Color().fromBufferAttribute(colors,corners[0]):null})
   }
   modelCache.set(geometry,data);return data;
 }
 function draw(scene,camera,machine,land,state){
   if(!state.force&&performance.now()-previous<48)return;previous=performance.now();
   ctx.clearRect(0,0,w,h);
   const {p,route,cursor,target,showRoute,showContours,field,effects}=state,ground=land.he(p.x,p.z),src=showContours?land.charts.chart:land.charts.plain;
   if(state.overview){
    // At this scale the static survey sheet reads better than individual software-rendered triangles.
    const scale=h/(camera.top-camera.bottom),size=land.span*scale;
    ctx.drawImage(src,(w-size)/2,(h-size)/2,size,size);
    for(const b of field.buildings){
     const x=w/2+b.x*scale,y=h/2+b.z*scale,dx=(b.hx??b.r*.72)*scale,dz=(b.hz??b.r*.64)*scale;
     ctx.fillStyle=b.broken?'#8f7962':'#7f8a76';ctx.fillRect(x-dx,y-dz,2*dx,2*dz);
     ctx.fillStyle=b.broken?'#b09b81':'#adb29c';ctx.fillRect(x-dx+1,y-dz+1,Math.max(1,2*dx-2),Math.max(1,2*dz-2));
    }
    if(state.night.enabled){ctx.fillStyle='#172c4c75';ctx.fillRect((w-size)/2,(h-size)/2,size,size)}
    return;
   }
   scene.updateMatrixWorld(true);pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   // Draw the map as textured facets so the relief keeps its shape when orbiting.
   const perspective=camera.isPerspectiveCamera;
   if(perspective){const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#bdcdc6');sky.addColorStop(.60,'#e8e8d6');sky.addColorStop(1,'#e5dfc7');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    const f=new T.Vector3();camera.getWorldDirection(f);const horizon=visible(camera.position.x+f.x*100,camera.position.y,camera.position.z+f.z*100)[1];
    ctx.beginPath();ctx.moveTo(0,h);for(let i=0;i<=40;i++){const a=i/40;ctx.lineTo(a*w,horizon-h*(.035+.022*Math.sin(a*22+p.a*2)+.014*Math.cos(a*47+p.a*5)))}ctx.lineTo(w,h);ctx.fillStyle='#b7b9a5';ctx.fill();ctx.fillStyle='#e2ddc7';ctx.fillRect(0,horizon,w,h-horizon)
   }
   const steps=perspective?32:16,tile=land.span/steps,tex=src.width/steps;
   function patch(a,b,c,u,vv,flip){
    ctx.save();ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.closePath();ctx.clip();
    const sign=flip?-1:1;ctx.transform(sign*(b[0]-a[0])/tex,sign*(b[1]-a[1])/tex,sign*(c[0]-a[0])/tex,sign*(c[1]-a[1])/tex,a[0],a[1]);const corner=flip?-tex:0;ctx.drawImage(src,u+corner,vv+corner,tex,tex,corner,corner,tex,tex);ctx.restore()
   }
   const verts=Array.from({length:steps+1},(_,j)=>Array.from({length:steps+1},(_,i)=>{const x=i*tile-land.extent,z=j*tile-land.extent;return visible(x,land.he(x,z),z)}));
   for(let j=0;j<steps;j++)for(let i=0;i<steps;i++){
    const a=verts[j][i],b=verts[j][i+1],c=verts[j+1][i],d=verts[j+1][i+1];
    if(perspective&&[a,b,c,d].some(k=>k[2]<=-1||k[2]>1))continue;
    if([a,b,c,d].every(k=>k[0]<-1)||[a,b,c,d].every(k=>k[0]>w+1)||[a,b,c,d].every(k=>k[1]<-1)||[a,b,c,d].every(k=>k[1]>h+1))continue;
    patch(a,b,c,i*tex,j*tex,false);patch(d,c,b,(i+1)*tex,(j+1)*tex,true)
   }
   if(showRoute&&!perspective){
    ctx.beginPath();const start=visible(p.x,ground+.07,p.z);ctx.moveTo(start[0],start[1]);
    for(let i=cursor;i<route.length;i++){const q=route[i],pt=visible(q.x,land.he(q.x,q.z)+.07,q.z);ctx.lineTo(pt[0],pt[1])}
    ctx.strokeStyle='#ad612e';ctx.setLineDash([5,4]);ctx.lineWidth=1.3;ctx.stroke();ctx.setLineDash([]);
    const pt=visible(target.x,land.he(target.x,target.z),target.z);ctx.fillStyle='#ac542e';ctx.fillRect(pt[0],pt[1]-16,1.5,16);ctx.beginPath();ctx.moveTo(pt[0],pt[1]-16);ctx.lineTo(pt[0]+9,pt[1]-13);ctx.lineTo(pt[0],pt[1]-10);ctx.fill();
   }
   if(!perspective){const shadow=visible(p.x,ground,p.z);ctx.beginPath();ctx.ellipse(shadow[0],shadow[1],2.5*h/(camera.top-camera.bottom),.75*h/(camera.top-camera.bottom),0,0,Math.PI*2);ctx.fillStyle='#3f462e34';ctx.fill()}
   drawMeshes([field.group,machine.root,effects.group,state.ghost,state.night.group],camera,field.group,p);
   state.night.paper(ctx,camera,w,h,p);
 }
 function drawModel(camera,root){
   root.updateMatrixWorld(true);pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   ctx.clearRect(0,0,w,h);drawMeshes([root],camera);
 }
 function drawMeshes(roots,camera,fieldGroup,p){
   const perspective=camera.isPerspectiveCamera;
   const faces=[];
   for(const drawRoot of roots)drawRoot.traverseVisible(o=>{
    if(!fieldGroup&&o.isLineSegments&&o.material.isLineDashedMaterial){
     const pos=o.geometry.attributes.position;mvp.multiplyMatrices(pv,o.matrixWorld);
     for(let i=0;i+1<pos.count;i+=2){
      const pts=[i,i+1].map(j=>{v.fromBufferAttribute(pos,j).applyMatrix4(mvp);return [(v.x+1)*w*.5,(1-v.y)*h*.5,v.z]});
      faces.push([pts,(pts[0][2]+pts[1][2])/2,o.material.color.getStyle(),o.material.opacity]);
     }
     return;
    }
    if(o.isSprite){
     const pos=o.getWorldPosition(new T.Vector3()),pt=visible(pos.x,pos.y,pos.z);
     if(pt[2]<-1||pt[2]>1)return;
     const right=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,0);
     const edge=pos.clone().addScaledVector(right,o.scale.x*.5),r=Math.abs(visible(edge.x,edge.y,edge.z)[0]-pt[0]);
     if(r>.1)faces.push([null,pt[2],o.material.color.getStyle(),o.material.opacity,pt,r,o.material.map?.userData.fireFrame?o.material.map.image:null]);return;
    }
    if(!o.isMesh||o.userData.fineTrackDetails||o.material.map&&!o.material.vertexColors)return;
    const center=o.getWorldPosition(v);if(drawRoot===fieldGroup&&Math.hypot(center.x-p.x,center.z-p.z)>(perspective?45:23))return;const tris=triangleData(o.geometry),instances=o.isInstancedMesh?o.count:1;
    for(let n=0;n<instances;n++){
     if(o.isInstancedMesh){o.getMatrixAt(n,inst);local.multiplyMatrices(o.matrixWorld,inst)}else local.copy(o.matrixWorld);
     mvp.multiplyMatrices(pv,local);normalMatrix.getNormalMatrix(local);
     for(const t of tris){
       const pts=t.pts.map(pt=>{v.copy(pt).applyMatrix4(mvp);return [(v.x+1)*w*.5,(1-v.y)*h*.5,v.z]});
       if(perspective&&pts.some(q=>q[2]<=-1||q[2]>1)||pts.every(k=>k[0]<0)||pts.every(k=>k[0]>w)||pts.every(k=>k[1]<0)||pts.every(k=>k[1]>h))continue;
       const back=(pts[1][0]-pts[0][0])*(pts[2][1]-pts[0][1])-(pts[1][1]-pts[0][1])*(pts[2][0]-pts[0][0])>=0;
       if(back&&o.material.side!==T.DoubleSide)continue;
       normal.copy(t.normal).applyNormalMatrix(normalMatrix);if(back)normal.negate();color.copy(t.col||o.material.color).multiplyScalar(.72+.62*Math.max(0,normal.dot(light)));
       faces.push([pts,(pts[0][2]+pts[1][2]+pts[2][2])/3,color.getStyle(),o.material.opacity]);
     }
    }
   });
   faces.sort((a,b)=>b[1]-a[1]);for(const [pts,,fill,alpha,pt,r,texture]of faces){
    ctx.globalAlpha=alpha;
    if(!pts){
     if(texture){ctx.drawImage(texture,pt[0]-r,pt[1]-r,2*r,2*r);continue}
     const g=ctx.createRadialGradient(pt[0],pt[1],0,pt[0],pt[1],r);
     g.addColorStop(0,fill);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(pt[0]-r,pt[1]-r,2*r,2*r);continue;
    }
    if(pts.length===2){
     ctx.strokeStyle=fill;ctx.lineWidth=1;ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(...pts[0].slice(0,2));ctx.lineTo(...pts[1].slice(0,2));ctx.stroke();ctx.setLineDash([]);continue;
    }
    ctx.fillStyle=ctx.strokeStyle=fill;ctx.lineWidth=.43;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);ctx.lineTo(pts[1][0],pts[1][1]);ctx.lineTo(pts[2][0],pts[2][1]);ctx.closePath();ctx.fill();ctx.stroke()}ctx.globalAlpha=1;
 }
 return {isPaper:true,domElement,draw,drawModel,setSize(width,height){w=width;h=height;domElement.width=w;domElement.height=h}};
}
