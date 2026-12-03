import * as T from 'three';
import {plumage,sculptSurface} from './plumage.js';

const ivory='#f8f1dc',pearl='#ede7d5',ash='#b5b4a7';
const blend=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t);

// Overlapping contour feathers in UV space, with quieter, finer marks on the
// neck and crown. The colour and relief maps are painted from the same vanes.
let down;
function downMaterial() {
  if(down)return down;
  const size=1024;
  const canvas=()=>Object.assign(document.createElement('canvas'),{width:size,height:size});
  const pigment=canvas(),relief=canvas(),ctx=pigment.getContext('2d'),bump=relief.getContext('2d');
  ctx.fillStyle='#f5f1e9';ctx.fillRect(0,0,size,size);
  bump.fillStyle='#909090';bump.fillRect(0,0,size,size);
  let seed=193547;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  for(let row=46;row>=-1;row--){
    const y=row*size/46,neck=y<size*.48,number=neck?39:31,spacing=size/number;
    for(let col=0;col<number;col++){
      const x=(col+(row%2)*.45+random()*.36)*spacing,cy=y+random()*11;
      const wide=(neck?.30:.43)*spacing*(.80+.36*random()),length=(neck?28:43)*(1+random()*.45);
      const lean=(random()-.5)*.29+.16*Math.sin(x/size*Math.PI*2);
      for(const wrap of [-size,0,size]){
        if(x+wrap < -40 || x+wrap>size+40)continue;
        for(const c of [ctx,bump]){
          const reliefPass=c===bump;
          c.save();c.translate(x+wrap,cy);c.rotate(lean);
          const g=c.createLinearGradient(0,0,0,length);
          g.addColorStop(0,reliefPass?'#929292':'#f5f2e9');
          g.addColorStop(.64,reliefPass?'#ababab':neck?'#fcf9f2':'#fdfbf4');
          g.addColorStop(1,reliefPass?'#858585':neck?'#f5f1e8':'#e8e4d9');
          c.fillStyle=g;c.beginPath();c.moveTo(0,-4);
          c.bezierCurveTo(-wide*.98,1,-wide,length*.62,0,length);
          c.bezierCurveTo(wide*.95,length*.69,wide*.78,4,0,-4);c.fill();
          c.lineWidth=reliefPass?1.3:.75;c.strokeStyle=reliefPass?'#b3b3b3':'#fffdf6';
          c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-wide*.10,length*.55,0,length*.86);c.stroke();
          for(let j=1;j<10;j++){
            const t=j/11,span=wide*.72*Math.sin(Math.PI*t);
            c.strokeStyle=reliefPass?'#a4a4a4':'rgba(189,179,156,.22)';c.lineWidth=.63;
            for(const s of [-1,1]){c.beginPath();c.moveTo(0,length*t);c.quadraticCurveTo(s*span*.67,length*(t+.04),s*span,length*(t+.11));c.stroke();}
          }c.restore();
        }
      }
    }
  }
  const map=new T.CanvasTexture(pigment),bumpMap=new T.CanvasTexture(relief);
  map.colorSpace=T.SRGBColorSpace;map.wrapS=bumpMap.wrapS=T.RepeatWrapping;
  map.anisotropy=bumpMap.anisotropy=4;
  return down=new T.MeshStandardMaterial({color:0xffffff,map,bumpMap,bumpScale:.0022,vertexColors:true,roughness:.96,side:T.DoubleSide});
}

export function dressPelican(bird,torsoSections){
  const body=sculptSurface(bird,torsoSections,'y',downMaterial(),(t,a)=>{
    const nape=T.MathUtils.smoothstep(t,.57,.78)*(1-T.MathUtils.smoothstep(t,.85,1))*Math.max(0,-Math.sin(a));
    return blend('#fffaf0','#e9cb99',nape*.58).lerp(new T.Color('#d6d3c6'),.17*(1-t));
  });
  body.mesh.userData.paintedPlumage=true;
  const feathers=[];
  const put=(start,curve,tip,width,across,up,pigment,end,quill=.24)=>feathers.push({start,curve,tip,width,across,up,pigment,end,quill});
  // A shallow wedge of rectrices continues the slope of the rump.
  for(let i=-5;i<=5;i++){
    const f=i/5,k=Math.abs(f);
    put([f*.104,1.348,-.60],[f*.162,1.369+.026*(1-k),-.80],
      [f*.198,1.412-.04*k,-1.00+.12*k],.044,[1,.04*f,-.30*f],[0,1,0],
      k>.65?'#cccabd':'#e2ddcb',k>.8?'#b4b5ac':'#f7f1de');
  }
  for(const side of [-1,1]){
    // The primaries nest against the flank with just the charcoal tips exposed.
    for(let i=0;i<7;i++){
      const f=i/6;
      put([side*(.232+.044*f),1.39+.094*f,-.18+.16*f],
        [side*(.332+.028*f),1.34+.095*f,-.55+.052*f],
        [side*(.132+.119*f),1.343+.118*f,-.976+.143*f],.055,
        [side*.46,.89,-.04],[side*.87,.28,0],
        i<3?'#938f81':'#aaa99a',i%2?'#4f5551':'#63665e',.22);
    }
  }
  // Scapulars follow the curved surface across the back; their bases overlap
  // the preceding row. The feather tips break the outline at the rump.
  for(let row=0;row<3;row++){
    const count=13-row*2;
    for(let i=0;i<count;i++){
      const az=-Math.PI*.90+(i+.48*(row%2))/(count-1)*Math.PI*.78;
      const t=.406+row*.044+.004*Math.sin(i*2.43+row),root=body.point(t,az),mid=body.point(t-.064,az+.035*Math.cos(az)),tip=body.point(t-.129-.007*Math.sin(i*1.93),az+.061*Math.cos(az));
      const outward=new T.Vector3(Math.cos(az),0,Math.sin(az));
      root.addScaledVector(outward,.006+row*.001);
      mid.addScaledVector(outward,.021);mid.y+=.025;
      tip.addScaledVector(outward,.035);tip.z-=.032;tip.y+=.011;
      put(root.toArray(),mid.toArray(),tip.toArray(),.043-row*.003,
        [-Math.sin(az),0,Math.cos(az)],[outward.x,.65,outward.z],
        row%2?ivory:'#f5efdc',i%3?'#e4decb':'#d9d7c6',.19);
    }
  }
  // Narrow, golden nape plumes sweep down from beneath the helmet.
  for(let i=-4;i<=4;i++){
    const az=-Math.PI/2+i*.148;
    const root=body.point(.878,az),mid=body.point(.792,az),tip=body.point(.718+.022*Math.abs(i/4),az);
    mid.z-=.011;tip.z-=.013;
    put(root.toArray(),mid.toArray(),tip.toArray(),.020,[-Math.sin(az),0,Math.cos(az)],[0,.06,-1],
      '#f6e7c5',i%2?'#decaa3':'#eadab9',.13);
  }
  plumage(bird,feathers);
  return body;
}

export function addBillDetails(bird,pouch,upper,tube){
  const line=(surface,points,radius,color)=>tube(bird,points.map(([t,angle,offset])=>{
    const p=surface.point(t,angle);
    p.x+=Math.cos(angle)*offset;p.y+=Math.sin(angle)*offset;return p;
  }),radius,color);
  // Very fine pleats track the curved gular sac all the way to the hook.
  for(const side of [-1,1]){
    const ang=a=>side>0?a:Math.PI-a;
    for(let j=0;j<4;j++){
      const a=-.19-.24*j;
      line(pouch,[[.145,ang(a+.07),.001],[.31,ang(a-.08),.001],[.52,ang(a),.001],[.72,ang(a+.14),.001],[.84,ang(a+.18),.0005]],
        .00165,j%2?'#db955c':'#df9c60');
    }
    line(upper,[[.18,ang(.18),.001],[.38,ang(.24),.001],[.60,ang(.32),.001],[.83,ang(.41),.001]],.0016,'#e9ae65');
  }
  line(upper,[[.11,Math.PI/2,.001],[.38,Math.PI/2,.002],[.66,Math.PI/2,.002],[.89,Math.PI/2,.001]],.0024,'#ffdf9a');
}

export function dressFoldedWing(bird,side,sections){
  const wing=sculptSurface(bird,sections,'z',downMaterial(),(t,a)=>
    blend('#ede7d6','#fff9e9',.36+.38*Math.max(0,Math.sin(a))+.19*t));
  wing.mesh.userData.paintedPlumage=true;
  const feathers=[];
  function aligned(t0,t1,angle0,angle1,width,lift,pigment,end){
    const sideAngle=a=>side===1?a:Math.PI-a;
    // Map a whole vane, including its edges, onto the changing wing section.
    const sample=(u,cross,depth)=>{
      const t=T.MathUtils.lerp(t0,t1,u);
      let a=sideAngle(T.MathUtils.lerp(angle0,angle1,u));
      const da=wing.point(t,a+.003).sub(wing.point(t,a-.003)).multiplyScalar(1/.006);
      a+=side*cross/Math.max(.02,da.length());
      const center=wing.point(t,a);
      const dt=wing.point(t+.001,a).sub(wing.point(t-.001,a));
      const normal=wing.point(t,a+.002).sub(wing.point(t,a-.002)).cross(dt).normalize();
      return center.addScaledVector(normal,lift+.004*u+depth*.65);
    };
    feathers.push({start:sample(0,0,0).toArray(),curve:sample(.48,0,0).toArray(),tip:sample(1,0,0).toArray(),
      width,across:[0,1,0],up:[side,.15,0],pigment,end,quill:.19,onSurface:sample});
  }
  // Long secondaries lie on the outer surface before the darker hand feathers emerge.
  for(let i=0;i<9;i++){
    const f=i/8,a=-1.12+2.34*f;
    aligned(.42+.16*f,.065+.083*f,a+.37,a,.039,.002,
      f<.35?'#d7d4c7':'#f3eddb',f<.35?'#b5b6a9':'#d4d2bf');
  }
  for(let row=0;row<3;row++){
    for(let i=0;i<8;i++){
      const f=(i+.24*(row%2))/7,a=-1.07+f*2.18;
      aligned(.43+.088*row+.055*f,.228+.09*row+.055*f,a+.22,a,.027-row*.003,.007+row*.002,
        row===2?'#fff6e3':'#f6eedb',row===0?'#d6d3c3':'#e5dfcc');
    }
  }
  // Narrow coverts at the carpal joint follow the wing as it curls over the grip.
  for(let i=0;i<6;i++){
    const a=-.8+i*.34;
    aligned(.61,.88+i*.006,a,a-.17,.014,.003,'#f6eedb','#e0dcca');
  }
  plumage(bird,feathers);
}

export function pelicanFace(bird,body){
  const sphere=new T.SphereGeometry(1,24,16);
  const orb=(group,x,y,z,sx,sy,sz,color,roughness)=>{
    const m=new T.Mesh(sphere,new T.MeshStandardMaterial({color,roughness}));
    m.position.set(x,y,z);m.scale.set(sx,sy,sz);group.add(m);return m;
  };
  for(const side of [-1,1]){
    const angle=side===1?.59:Math.PI-.59,level=.769;
    const point=body.point(level,angle);
    const vertical=body.point(level+.001,angle).sub(body.point(level-.001,angle));
    const across=body.point(level,angle+.001).sub(body.point(level,angle-.001));
    const n=vertical.cross(across).normalize();
    const eye=new T.Group();eye.position.copy(point);eye.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),n);bird.add(eye);
    orb(eye,0,0,-.005,.046,.040,.015,'#d6a16e',.92);
    orb(eye,0,.001,.003,.037,.032,.014,'#95683d',.74);
    orb(eye,0,.001,.011,.028,.027,.013,'#c29853',.49);
    orb(eye,0,.002,.019,.017,.020,.011,'#252e28',.22);
    orb(eye,-.006,.012,.029,.0048,.0057,.0022,'#fffbe7',.22);
  }
}

export function neckerchief(bird,body){
  const positions=[],colors=[],indices=[],cols=72,rows=7;
  for(let row=0;row<=rows;row++)for(let j=0;j<=cols;j++){
    const f=row/rows,a=j/cols*Math.PI*2,t=.526+.050*f+.008*Math.sin(a+.64)+.004*Math.cos(2*a);
    const p=body.point(t,a);
    const lift=.009+.012*Math.sin(f*Math.PI)+.003*Math.sin(a*3+f*5);
    p.x+=Math.cos(a)*lift;p.z+=Math.sin(a)*lift;
    positions.push(...p.toArray());
    const color=blend('#ad4130','#d66847',.3+.32*Math.sin(f*Math.PI)+.18*Math.sin(4*f+a));
    colors.push(...color.toArray());
    if(row<rows&&j<cols){const n=row*(cols+1)+j;indices.push(n,n+cols+1,n+1,n+1,n+cols+1,n+cols+2);}
  }
  const fabric=g=>new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.97,side:T.DoubleSide}));
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeVertexNormals();bird.add(fabric(geo));
  const knot=new T.Mesh(new T.DodecahedronGeometry(.053,2),new T.MeshStandardMaterial({color:'#b84931',roughness:.93}));
  knot.position.set(.052,1.766,-.079);knot.scale.set(1.22,.87,.88);bird.add(knot);
  const bands=[0,1].map(k=>{
    const rows=32,cols=6,g=new T.BufferGeometry(),colors=[],indices=[];
    g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array((rows+1)*(cols+1)*3),3));
    for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
      const border=i===27||i===29,hem=j===0||j===cols;
      const c=blend(k?'#bd5039':'#d76849',border?'#f2c182':hem?'#934531':'#f09a67',border?.85:hem?.30:.12*Math.sin(Math.PI*j/cols));
      colors.push(...c.toArray());if(i<rows&&j<cols){const n=i*(cols+1)+j;indices.push(n,n+1,n+cols+1,n+1,n+cols+2,n+cols+1);}
    }
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);
    const m=fabric(g);m.frustumCulled=false;bird.add(m);return g;
  });
  return time=>bands.forEach((g,k)=>{
    const attr=g.attributes.position;
    for(let i=0;i<=32;i++){const t=i/32,phase=t*5.4-time*4.5+k*.94;
      const x=.05+t*(k?.21:.32)+t*Math.sin(phase)*.032,y=1.773+t*(k?.002:.068)+Math.sin(phase+.36)*.042*t;
      const z=-.080-t*(k?.43:.62),w=(.045-.012*t)*(.73+.27*Math.sin(t*Math.PI)),twist=.24+.58*Math.sin(phase);
      for(let j=0;j<=6;j++){const u=j/3-1;
        attr.setXYZ(i*7+j,x+w*u*Math.cos(twist),y+w*u*Math.sin(twist)+.007*(1-u*u),z+.016*u*t*t);}
    }attr.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  });
}
