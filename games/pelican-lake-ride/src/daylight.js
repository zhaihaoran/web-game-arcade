import * as T from 'three';
import {cloudTexture} from './surfaces.js';
const v=(x,y,z)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp,smooth=(a,b,n)=>T.MathUtils.smoothstep(n,a,b),col=s=>new T.Color(s);
export function createDaylight(ctx){
 const {scene,sky,world,rider,hemi,sun,fill,host}=ctx;
 const phaseLabel=document.getElementById('lightTime');
 sky.material.uniforms.zenith={value:col('#96c8db')};sky.material.uniforms.horizonColor={value:col('#ffe6b7')};sky.material.uniforms.night={value:0};
 sky.material.uniforms.cloudField={value:cloudTexture()};sky.material.uniforms.clock={value:0};
 sky.material.fragmentShader=`varying vec3 worldDir;uniform vec3 lightDir,zenith,horizonColor;uniform float night,clock;uniform sampler2D cloudField;
 void main(){vec3 d=normalize(worldDir);float h=smoothstep(-.035,.64,d.y);vec3 c=mix(horizonColor,zenith,h);float sd=distance(d,lightDir);
 c+=vec3(.25,.10,.014)*exp(-sd*6.);c=mix(c,vec3(1.,.91,.65),1.-smoothstep(.038,.041,sd));
 float md=distance(d,-lightDir);c+=vec3(.09,.13,.2)*exp(-md*14.)*night;c=mix(c,vec3(.83,.88,.94),(1.-smoothstep(.024,.026,md))*night);
 vec2 uv=vec2(atan(d.z,d.x),asin(d.y))*370.;vec2 cell=floor(uv);float r=fract(sin(dot(cell,vec2(12.98,78.23)))*43758.545);
 float star=step(.985,r)*(1.-smoothstep(.04,.29,length(fract(uv)-.5)))*smoothstep(.04,.23,d.y);
 c+=vec3(.67,.76,.92)*star*night;
 vec2 cloudUV=d.xz/(max(.0,d.y)+.13)*.135+vec2(clock*.00048,clock*.00013);
 float field=texture2D(cloudField,cloudUV).r;
 float coverage=smoothstep(.48,.69,field)*smoothstep(.012,.12,d.y);
 float edge=clamp((field-texture2D(cloudField,cloudUV+lightDir.xz*.018).r)*5.+.46,0.,1.);
 vec3 cloud=mix(mix(horizonColor,zenith,.38)*.83,vec3(1.05,.98,.84),edge*(1.-night));
 c=mix(c,cloud,.78*coverage);gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;
 // Fixed lamps mark the circuit. Four pooled point lights follow the rider
 // between posts; every lantern also has a luminous globe visible at distance.
 const lampMeters=[],lamps=[],lampMat=new T.MeshStandardMaterial({color:'#f7e3b0',emissive:'#ffba5a',emissiveIntensity:0}),poleMat=new T.MeshStandardMaterial({color:'#455746'}),capMat=new T.MeshStandardMaterial({color:'#48634f'}),Gpole=new T.CylinderGeometry(.059,.081,3.68,8),Gcap=new T.ConeGeometry(.34,.23,8),Gbulb=new T.SphereGeometry(1,10,7);
 function batch(g,m,entries){const o=new T.InstancedMesh(g,m,entries.length);o.name='road lantern';entries.forEach((p,i)=>o.setMatrixAt(i,new T.Matrix4().compose(p.pos,new T.Quaternion(),p.scale||v(1,1,1))));o.computeBoundingSphere();scene.add(o);}
 const posts=[],caps=[],bulbs=[];for(let i=0;i<world.length/32;i++){const m=i*32+9,id=world.districtAt(m).id;
 if(id!=='harbor'&&i%(id==='marsh'?2:4)!==0)continue;
 lampMeters.push(m);const p=world.point(m,3.41*(i%2?1:-1));posts.push({pos:p.clone().add(v(0,1.84,0))});bulbs.push({pos:p.clone().add(v(0,3.81,0)),scale:v(.206,.243,.206)});caps.push({pos:p.clone().add(v(0,4.08,0))});lamps.push(p.clone().add(v(0,3.6,0)));}
 batch(Gpole,poleMat,posts);batch(Gcap,capMat,caps);batch(Gbulb,lampMat,bulbs);
 const footings=[],bands=[],guards=[];
 for(const p of lamps){
   footings.push({pos:p.clone().add(v(0,-3.45,0))});bands.push({pos:p.clone().add(v(0,-.07,0))});
   for(const x of [-.145,.145])for(const z of [-.145,.145])guards.push({pos:p.clone().add(v(x,.20,z))});
 }
 batch(new T.CylinderGeometry(.15,.21,.30,8),new T.MeshStandardMaterial({color:'#8d8979',roughness:.96}),footings);
 batch(new T.CylinderGeometry(.24,.15,.11,8),capMat,bands);
 batch(new T.BoxGeometry(.021,.42,.021),poleMat,guards);
 const pools=Array.from({length:4},()=>{const l=new T.PointLight('#ffca82',0,20,1.65);scene.add(l);return l;});
 const lamp=new T.Mesh(new T.CylinderGeometry(.067,.073,.094,16),poleMat);lamp.position.set(0,.987,.559);lamp.rotation.x=Math.PI/2;rider.root.add(lamp);
 const lensMat=new T.MeshStandardMaterial({color:'#fff1b0',emissive:'#ffe8b2',emissiveIntensity:.1});
 const lens=new T.Mesh(new T.SphereGeometry(1,12,8),lensMat);lens.scale.set(.064,.064,.021);lens.position.set(0,.987,.612);rider.root.add(lens);
 const beam=new T.SpotLight('#ffe4ad',0,36,.32,.69,1.32);beam.position.set(0,1.02,.63);beam.target.position.set(0,-.12,9.0);rider.root.add(beam,beam.target);
 const photos=[['#142743','#070e25','#343f63','#0b243a','#123239'],['#ffad88','#9191b7','#e7a68c','#24516a','#376e71'],['#ffe3b5','#9bcbd8','#f4d9b6','#145576','#2c8781']].map(row=>row.map(col));
 const out=photos[0].map(()=>new T.Color()),direction=v(0,0,0),sunset=col('#ffa86f'),noon=col('#fff4e2'),moon=col('#b2c9ff');let label='';
 return function update(s,p,camera){
 const minutes=(6*60+12+s.time*6)%1440,theta=(minutes/1440-.25)*Math.PI*2,alt=Math.sin(theta),night=1-smooth(-.17,.11,alt),day=smooth(-.19,.08,alt),bright=smooth(.00,.53,alt);
 direction.set(-.40*Math.cos(theta)+.22*Math.sin(theta),alt,.91*Math.cos(theta)+.27*Math.sin(theta)).normalize();
 out.forEach((c,i)=>c.copy(photos[0][i]).lerp(photos[1][i],day).lerp(photos[2][i],bright));
 const u=sky.material.uniforms;u.lightDir.value.copy(direction);u.night.value=night;u.horizonColor.value.copy(out[0]);u.zenith.value.copy(out[1]);
 sky.position.copy(camera.position);scene.fog.color.copy(out[2]);u.clock.value=s.time;
 const lake=world.water.material.uniforms;lake.waterColor.value.copy(out[3]);lake.shallowColor.value.copy(out[4]);
 lake.sunDirection.value.copy(direction).multiplyScalar(alt<-.05?-1:1);
 lake.sunColor.value.copy(moon).lerp(sunset,day).lerp(noon,bright).multiplyScalar(.20+.74*day);

 hemi.intensity=.65+day*1.38;hemi.color.copy(moon).lerp(noon,day);hemi.groundColor.set(night>.8?'#757c9f':'#c6b69a');
 sun.color.copy(moon).lerp(sunset,day).lerp(noon,bright);sun.intensity=.48*night+.28*day+2.02*bright;fill.color.copy(moon).lerp(noon,day);fill.intensity=.28+.27*day;
 const sd=direction.clone().multiplyScalar(alt<-.05?-1:1);sd.y=Math.max(.26,sd.y);sun.position.copy(p).addScaledVector(sd.normalize(),24);sun.target.position.copy(p);
 const nextLamp=lampMeters.findIndex(m=>m>=s.distance),first=Math.max(0,Math.min(lamps.length-4,(nextLamp<0?lamps.length:nextLamp)-2));
 pools.forEach((l,i)=>{l.position.copy(lamps[first+i]);l.intensity=night*81;});beam.intensity=night*110;lensMat.emissiveIntensity=.15+night*4;lampMat.emissiveIntensity=night*2.6;
 host.style.background='linear-gradient('+out[1].getStyle()+','+out[0].getStyle()+' 64%)';const hh=Math.floor(minutes/60),mm=Math.floor(minutes%60),name=alt<-.17?'星夜':alt<.24?(Math.cos(theta)>0?'晨曦':'晚霞'):'晴昼';
 const txt=name+' · '+String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0');if(txt!==label){phaseLabel.textContent=txt;label=txt;host.parentElement.classList.toggle("dark-sky",night>.36);document.querySelector(".weather use").setAttribute("href",night>.75?"#moonI":"#sunI");}

 };
}
