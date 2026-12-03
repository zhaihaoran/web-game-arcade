import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {sculptSurface,plumage} from './plumage.js';

export const FIRST_BAY=73,BAY_SPACING=80;
const waterY=-1.05;
const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.82,side:T.DoubleSide});
const sphere=new T.SphereGeometry(1,20,14);
const color=s=>new T.Color(s);
function bead(parent,pos,scale,tone,rotation=[0,0,0]){
  const piece=new T.Mesh(sphere,new T.MeshBasicMaterial({color:tone}));
  piece.position.set(...pos);piece.scale.set(...scale);piece.rotation.set(...rotation);parent.add(piece);
}
// Bake each rigid part once. Every family and school shares the same geometry.
function bake(parent){
  const parts=[];
  for(const mesh of parent.children){
    mesh.updateMatrix();
    const g=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();
    g.applyMatrix4(mesh.matrix);
    if(!g.attributes.color){
      const c=mesh.material.color,tones=[];
      for(let i=0;i<g.attributes.position.count;i++)tones.push(c.r,c.g,c.b);
      g.setAttribute('color',new T.Float32BufferAttribute(tones,3));
    }
    g.deleteAttribute('uv');parts.push(g);
  }
  const geometry=mergeGeometries(parts);
  parts.forEach(g=>g.dispose());
  return new T.Mesh(geometry,paint);
}

function swanModel(young){
  const hull=new T.Group(),neck=new T.Group();
  const ivory=young?'#acaaa2':'#fff6e4',shadow=young?'#766f68':'#cecbbe';
  const base=color(shadow),light=color(ivory);
  sculptSurface(hull,[[0,.20,-.93,.016,.016],[0,.20,-.70,.19,.13],[0,.17,-.41,.32,.25],
    [0,.16,-.02,.39,.30],[0,.18,.37,.34,.28],[0,.20,.60,.22,.21],[0,.21,.72,.025,.04]],'z',paint,
    (_,a)=>base.clone().lerp(light,.43+.5*Math.sin(a)));
  for(const side of [-1,1]){
    bead(hull,[side*.235,.35,-.14],[.158,.21,.55],ivory,[-.17,side*.15,side*.19]);
    const vanes=[];
    for(let row=0;row<2;row++)for(let i=0;i<7;i++){
      const t=i/6,x=.335-.047*t-.043*row,y=.35+.078*t+.048*row,z=.30-.49*t;
      vanes.push({start:[side*x,y,z],curve:[side*(x+.076),y+.052,z-.18],
        tip:[side*(x-.045-.058*t),y+.03+.14*t,z-.38-.19*t],
        width:.079-.016*t,across:[0,1,.1],up:[side,.40,0],
        pigment:ivory,end:young?'#a49d93':i%2?'#e4dfd2':'#f4ede0',quill:.24});
    }
    const wing=plumage(hull,vanes);wing.geometry=wing.geometry.userData.distantGeometry;
  }
  // A continuous ring loft follows the S curve up from the breast, through the crown and down the bill.
  sculptSurface(neck,[[0,0,0,.22,.22],[0,.20,.021,.172,.177],[0,.41,-.077,.121,.131],
    [0,.65,-.173,.093,.101],[0,.87,-.145,.078,.086],[0,1.035,-.066,.077,.082],
    [0,1.114,.034,.090,.092],[0,1.144,.146,.106,.102],[0,1.125,.248,.102,.089],
    [0,1.102,.304,.086,.066],[0,1.075,.357,.069,.046],[0,1.056,.401,.055,.035]],
    'curve',paint,()=>light);
  sculptSurface(neck,[[0,1.095,.296,.075,.055],[0,1.078,.341,.089,.055],
    [0,1.052,.393,.079,.047],[0,1.024,.466,.073,.034],[0,1.008,.512,.045,.022],
    [0,1.007,.532,.005,.007]],'z',paint,t=>color(t<.30?'#33342f':t>.89?'#43403b':young?'#777773':'#e69146'));
  if(!young)bead(neck,[0,1.126,.328],[.054,.043,.052],'#30322f');
  for(const side of [-1,1]){
    bead(neck,[side*.082,1.117,.287],[.021,.035,.066],'#353731',[.18,0,0]);
    bead(neck,[side*.100,1.140,.254],[.014,.016,.017],'#191e1d');
  }
  const root=new T.Group(),head=bake(neck);head.position.set(0,.29,.40);
  if(young)head.scale.set(1,.60,1);
  root.add(bake(hull),head);return root;
}
function fishModel(){
  const body=new T.Group(),tail=new T.Group();
  const back=color('#414e3b'),flank=color('#d79a67'),belly=color('#ecce9c');
  sculptSurface(body,[[0,0,-.43,.031,.046],[0,0,-.29,.071,.093],[0,.01,-.06,.119,.153],
    [0,.017,.16,.116,.149],[0,.014,.30,.090,.106],[0,.003,.43,.031,.041],[0,0,.45,.004,.014]],
    'z',paint,(t,a)=>{
      const h=Math.sin(a),shade=flank.clone().lerp(h>0?back:belly,Math.abs(h));
      if(h>.27&&t<.76&&Math.sin(t*103+Math.cos(a)*24)*Math.sin(a*19+t*55)>.70)shade.multiplyScalar(.60);
      return shade;
    });
  function fin(parent,profile,tone){
    const g=new T.ShapeGeometry(new T.Shape(profile.map(([z,y])=>new T.Vector2(z,y))));
    g.rotateY(-Math.PI/2);parent.add(new T.Mesh(g,new T.MeshBasicMaterial({color:tone})));
  }
  fin(tail,[[.06,0],[-.18,.17],[-.12,.01],[-.19,-.145],[.05,-.028]],'#b47e53');
  fin(body,[[.00,.10],[-.15,.23],[-.18,.09]],'#867a53');
  for(const side of [-1,1]){
    bead(body,[side*.085,.047,.29],[.018,.024,.023],'#222e2c');
    bead(body,[side*.112,-.05,.04],[.036,.030,.11],'#c78b5c',[.46,side*.38,0]);
  }
  const root=new T.Group(),fluke=bake(tail);fluke.position.z=-.408;
  root.add(bake(body),fluke);return root;
}

function wakeModel(){
  const points=[],alpha=[],indices=[];
  // Two tapered, broken lines diverge behind a swimming body.
  for(const sign of [-1,1])for(let j=0;j<2;j++)for(let i=0;i<=18;i++){
    const t=i/18,start=points.length/3,width=.019*Math.sin(t*Math.PI);
    const x=sign*(.18+.55*t+.18*j+.036*Math.sin(t*9+j)),z=-.10-1.95*t-.56*j;
    points.push(x-width,0,z,x+width,0,z);alpha.push(Math.sin(Math.PI*t)*(.65-.20*j),Math.sin(Math.PI*t)*(.65-.20*j));
    if(i<18)indices.push(start,start+1,start+2,start+1,start+3,start+2);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('strength',new T.Float32BufferAttribute(alpha,1));g.setIndex(indices);
  const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,
    uniforms:{tone:{value:color('#a2c5b6')}},
    vertexShader:'attribute float strength; varying float a; void main(){a=strength;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying float a; uniform vec3 tone; void main(){gl_FragColor=vec4(tone,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`});
  const mesh=new T.Mesh(g,mat);mesh.renderOrder=2;return mesh;
}

export function createLakeLife(scene,world){
  const adult=swanModel(false),cygnet=swanModel(true),trout=fishModel(),wake=wakeModel();
  const pools=Array.from({length:6},(_,index)=>{
    const swans=index%2===0,root=new T.Group(),animals=[];
    for(let i=0;i<(swans?5:11);i++){
      const young=swans&&i>=2,animal=(swans?(young?cygnet:adult):trout).clone();
      const size=swans?(young?.46+.036*(i-2):1.07-.09*i):(.76+.25*(1+Math.sin(i*15.3)));
      animal.scale.setScalar(size);root.add(animal);
      const trail=swans?wake.clone():null;
      if(trail){trail.scale.set(size,size,size);root.add(trail);}
      animals.push({animal,trail});
    }
    scene.add(root);return {root,animals,swans,slot:null,focus:new T.Vector3()};
  });
  const dayTrail=color('#aecac1');
  return function update(s){
    wake.material.uniforms.tone.value.copy(world.water.material.uniforms.shallowColor.value).lerp(dayTrail,.28);
    const nearest=Math.round((s.distance+36-FIRST_BAY)/BAY_SPACING);let focus;
    for(let slot=nearest-2;slot<=nearest+3;slot++){
      const pool=pools[T.MathUtils.euclideanModulo(slot,6)],at=slot*BAY_SPACING+FIRST_BAY;
      const {root,animals,swans}=pool;
      root.visible=at>=0&&at<=world.length&&world.waterWidth(at)>37;
      if(!root.visible)continue;
      if(slot!==pool.slot){
        const offset=world.bankWidth(at)-(swans?16:11);
        const p=world.point(at,offset),ahead=world.point(at+1,offset);
        root.position.set(p.x,waterY,p.z);root.rotation.y=Math.atan2(ahead.x-p.x,ahead.z-p.z);
        pool.slot=slot;
      }
      const phase=s.time*(swans?.115:.235)+(T.MathUtils.euclideanModulo(slot,world.length/BAY_SPACING)%11)*.69;
      const rx=swans?3.9:3.4,rz=swans?5.4:4.2;
      animals.forEach(({animal,trail},i)=>{
        const t=phase-i*(swans?.52:.27),spread=swans?(i===1?1.38:i>=2?.65*Math.sin(i*2.4):0):1.09*Math.sin(i*2.4);
        const x=(rx+spread)*Math.cos(t),z=(rz+spread)*Math.sin(t);
        animal.position.set(x,swans?.018+.018*Math.sin(t*6.7+i):-.37-.12*Math.sin(i*4+t*2),z);
        animal.rotation.y=Math.atan2(-(rx+spread)*Math.sin(t),(rz+spread)*Math.cos(t));
        if(swans){
          animal.rotation.z=.020*Math.sin(t*5.2+i);
          const head=animal.children[1];head.rotation.y=.16*Math.sin(t*2+i);head.rotation.x=.075*Math.sin(t*3+i);
          trail.position.set(x,.032,z);trail.rotation.y=animal.rotation.y;
        }else{
          animal.children[1].rotation.y=.43*Math.sin(s.time*7.5+i*2.1);
          animal.rotation.z=.09*Math.cos(t*3+i);
        }
      });
      if(slot===nearest){
        pool.focus.set(0,0,0);
        for(const {animal} of animals)pool.focus.add(animal.position);
        pool.focus.multiplyScalar(1/animals.length).lerp(animals[0].animal.position,.12);
        pool.focus.y=swans?.34:-.23;
        root.localToWorld(pool.focus);focus=pool;
      }
    }
    return focus;
  };
}
