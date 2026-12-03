import * as T from 'three';

const vector = (xyz) => new T.Vector3(...xyz);
const clamp = T.MathUtils.clamp;
const cream = new T.Color('#fff2cd');
let material;

// A shared relief texture gives the vanes fine, angled barbs when viewed up close.
// The silhouette, shaft, and curl are geometry and remain visible in the SVG view.
function featherMaterial() {
  if (material) return material;
  const width = 256, height = 512, pixels = new Uint8Array(width * height * 4), dye = new Uint8Array(pixels.length);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const t = y / height, u = x / width * Math.PI * 2;
      const lateral = Math.cos(u);
      const wave = Math.sin(2 * Math.PI * (t * 45 - Math.abs(lateral) * (6.5 - 2 * t) + .22 * Math.sin(t * 18 + 3 * lateral)));
      const intensity = Math.sin(Math.PI * t) * .46;
      const offset = (y * width + x) * 4;
      pixels[offset] = 128 + Math.round(23 * wave * intensity * Math.sin(2 * u));
      pixels[offset + 1] = 128 + Math.round(46 * wave * intensity);
      pixels[offset + 2] = 253;
      pixels[offset + 3] = 255;
      const shaft=Math.exp(-Math.abs(lateral)*42),grain=(1-wave)*.5;
      const bars=(1-Math.cos(2*Math.PI*(t*13.4-Math.abs(lateral)*(2.6-.9*t)+.18*Math.sin(t*9+2*lateral))))/2;
      const shaftShadow=Math.exp(-Math.abs(lateral-.042+.023*t)*39);
      const value=clamp(249 - 22*Math.pow(grain,3)*(.4+.6*Math.abs(lateral)) - 15*Math.pow(bars,3)
        - 14*Math.abs(lateral)**4 - 34*shaftShadow + 23*shaft,0,255);
      dye[offset]=value;dye[offset+1]=value-.9;dye[offset+2]=value-2;dye[offset+3]=255;
    }
  }
  const texture = new T.DataTexture(pixels, width, height);
  texture.magFilter = T.LinearFilter;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.wrapS = T.RepeatWrapping;
  texture.needsUpdate = true;
  const albedo=new T.DataTexture(dye,width,height);
  albedo.colorSpace=T.SRGBColorSpace;albedo.magFilter=T.LinearFilter;albedo.minFilter=T.LinearMipmapLinearFilter;
  albedo.generateMipmaps=true;albedo.wrapS=T.RepeatWrapping;albedo.needsUpdate=true;
  material = new T.MeshStandardMaterial({ map: albedo,
    color: '#ffffff', vertexColors: true, roughness: .82,
    normalMap: texture, normalScale: new T.Vector2(.48, .48),
    side: T.DoubleSide
  });
  return material;
}

function featherGeometry(feathers, rings, sides) {
  const positions = [], colors = [], uv = [], indices = [];
  for (const feather of feathers) {
    const { start, curve, tip, width, across, up, pigment, end = pigment, quill = .36, asymmetry = .15 } = feather;
    const spine = new T.QuadraticBezierCurve3(vector(start), vector(curve), vector(tip));
    const acrossVector = vector(across).normalize(), upVector = vector(up).normalize();
    const rootColor = new T.Color(pigment), endColor = new T.Color(end);
    const offset = positions.length / 3;
    for (let i = 0; i <= rings; i++) {
      const t = i / rings, center = spine.getPoint(t), tangent = spine.getTangent(t);
      const lateral = acrossVector.clone().addScaledVector(tangent, -tangent.dot(acrossVector)).normalize();
      const normal = tangent.clone().cross(lateral);
      if (normal.dot(upVector) < 0) { lateral.negate(); normal.negate(); }
      const span = width * (.015 + Math.pow(Math.sin(Math.PI * t), .70) * (.72 + .42 * t));
      const tone = rootColor.clone().lerp(endColor, T.MathUtils.smoothstep(t, .23, .95));
      for (let j = 0; j <= sides; j++) {
        const theta = 2 * Math.PI * j / sides, l = Math.cos(theta), h = Math.sin(theta);
        const side = l * (1 + asymmetry * Math.sign(l));
        const rachis = Math.max(0, 1 - Math.abs(l) * 7) * Math.max(0,h);
        const depth = span * (.13 * h - .11 * l * l + .09 * rachis);
        const vertex = feather.onSurface
          ? feather.onSurface(t,span*side,depth)
          : center.clone().addScaledVector(lateral, span * side).addScaledVector(normal, depth);
        const color = tone.clone().multiplyScalar(.86 + .14 * Math.max(0, h) + .065 * l)
          .lerp(cream, quill * rachis * (.92 - .55 * t));
        positions.push(...vertex.toArray()); colors.push(...color.toArray()); uv.push(j / sides, t);
        if (i === rings || j === sides) continue;
        const a = offset + i * (sides + 1) + j, b = a + sides + 1;
        indices.push(a, a + 1, b, b, a + 1, b + 1);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

export function plumage(parent, feathers) {
  const geometry = featherGeometry(feathers, 20, 16);
  geometry.userData.distantGeometry = featherGeometry(feathers, 6, 6);
  const mesh = new T.Mesh(geometry, featherMaterial());
  mesh.userData.paintedPlumage=true;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

// Surface rings follow the bird's outline. The optional pigment callback
// receives the longitudinal position and the angle around each cross section.
export function sculptSurface(parent, sections, axis, baseMaterial, pigment) {
  const curve = new T.CatmullRomCurve3(sections.map(s => vector(s.slice(0, 3))), false, 'catmullrom', .42);
  const profile = new T.CatmullRomCurve3(sections.map((s,i) => new T.Vector3(i,s[3],s[4])), false, 'catmullrom', .38);
  const rows = (sections.length - 1) * 3, cols = 32;
  const positions = [], indices = [], colors = [], uvs = [];
  const point = (t, angle) => {
    const p = curve.getPoint(clamp(t,0,1)), r = profile.getPoint(clamp(t,0,1));
    if(axis==='curve'){
      const tangent=curve.getTangent(t),h=Math.max(.001,r.z)*Math.sin(angle);
      p.x+=Math.max(.001,r.y)*Math.cos(angle);
      p.y+=tangent.z*h;p.z-=tangent.y*h;
      return p;
    }
    p[axis === 'x' ? 'y' : 'x'] += Math.max(.001, r.y) * Math.cos(angle);
    p[axis === 'z' ? 'y' : 'z'] += Math.max(.001, r.z) * Math.sin(angle);
    return p;
  };
  for (let i=0; i<=rows; i++) for (let j=0; j<=cols; j++) {
    const t=i/rows, a=2*Math.PI*j/cols;
    positions.push(...point(t,a).toArray());uvs.push(j/cols,t);
    if (pigment) colors.push(...pigment(t,a).toArray());
    if(i===rows||j===cols)continue;
    const n=i*(cols+1)+j,b=n+1,c=b+cols+1,d=n+cols+1;
    indices.push(...(axis==='y'?[n,d,b,b,d,c]:[n,b,d,b,c,d]));
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  if(pigment)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  g.setIndex(indices);g.computeVertexNormals();g.userData.loft={rows,cols,axis,stride:cols+1};
  const normals=g.attributes.normal;
  for(let i=0;i<=rows;i++){const a=i*(cols+1),b=a+cols,blend=new T.Vector3().fromBufferAttribute(normals,a).add(new T.Vector3().fromBufferAttribute(normals,b)).normalize();
    normals.setXYZ(a,blend.x,blend.y,blend.z);normals.setXYZ(b,blend.x,blend.y,blend.z);}
  const mesh=new T.Mesh(g,baseMaterial);mesh.castShadow=true;mesh.receiveShadow=true;
  parent.add(mesh);
  return {mesh,point};
}
