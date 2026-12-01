// Run with Node 22.12+ and the path to a Little City source checkout with npm ci installed.
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { writeFileSync } from 'node:fs';

if (!process.argv[2]) throw new Error('Usage: node make-town.mjs /path/to/littlecity.io');
const root = path.resolve(process.argv[2]);
const { createServer } = await import(pathToFileURL(path.join(root, 'node_modules/vite/dist/node/index.js')));
const vite = await createServer({ root, configFile: path.join(root, 'vite.config.ts'),
  server: { middlewareMode: true, hmr: false, watch: null, ws: false }, logLevel: 'error' });
try {
  const [{ TownBuilder }, { generateTerrain }, { islandOf }, { emptyWorld }, { encodeTown, decodeTown }] =
    await Promise.all(['scenario/builder', 'terrain/terrain', 'terrain/land', 'world/world', 'world/save']
      .map(name => vite.ssrLoadModule('/src/' + name + '.ts')));
  const seed = 628107;
  const base = generateTerrain(seed, 2);
  const edits = new Map();
  // A broad northern ridge and two headlands curl around the old harbour.
  const coast = [[14,10],[19,9],[22,10],[25,8],[28,9],[30,12],[33,12],[35,14],
    [34,16],[36,18],[36,21],[39,23],[38,26],[37,28],[38,31],[36,33],[33,32],
    [32,30],[31,27],[29,27],[28,28],[25,28],[23,30],[22,32],[19,33],[18,36],
    [15,37],[12,35],[12,32],[10,31],[9,28],[10,25],[8,23],[9,20],[8,18],
    [10,16],[10,13],[13,13]];
  function inCoast(x, z) {
    let inside = false;
    for (let i = 0, j = coast.length - 1; i < coast.length; j = i++) {
      const [a, b] = coast[i], [c, d] = coast[j];
      if ((b > z) !== (d > z) && x < a + (c - a) * (z - b) / (d - b)) inside = !inside;
    }
    return inside;
  }
  function hill(x, z, cx, cz, rx, rz) {
    return ((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2;
  }
  for (let z = 5; z < 43; z++) for (let x = 5; x < 43; x++) {
    let height = 0;
    if (inCoast(x + 0.5, z + 0.5)) {
      const north = hill(x, z, 21, 14, 9, 5);
      const west = hill(x, z, 14, 20, 5, 6);
      height = 1 + Number(north < 1 || west < 1) + Number(north < 0.42 || west < 0.19);
      if (hill(x, z, 35, 29, 2.8, 3.1) < 1) height = 2;
    }
    const i = x + z * 48;
    if (base.height[i] !== height) edits.set(i, height);
  }
  const world = { ...emptyWorld(seed, 2), terrainEdits: edits };
  const terrain = islandOf(world, base);
  const b = new TownBuilder(world, terrain, '潮汐湾');
  // The market street ends at the quay. Side streets leave room for new houses.
  const paths = new Set();
  function lane(x, z, toX, toZ) {
    while (true) {
      paths.add(x + ',' + z);
      if (x === toX && z === toZ) return;
      if (x !== toX) x += Math.sign(toX - x);
      else z += Math.sign(toZ - z);
    }
  }
  lane(12, 22, 33, 22); lane(22, 15, 22, 29); lane(16, 18, 16, 29);
  lane(16, 26, 29, 26); lane(29, 20, 29, 26); lane(29, 26, 34, 26);
  lane(34, 26, 34, 29); lane(19, 18, 22, 18); lane(16, 29, 21, 29);
  for (const coord of paths) {
    const [x, z] = coord.split(',').map(Number);
    if (b.ground(x, z)) b.path(x, z);
  }
  b.plaza(23, 23, 27, 25);
  b.put('fountain', 25, 24);
  b.put('stall', 23, 23); b.put('stall', 27, 25);
  // Lower roofs along the sea, taller and denser rows backing the square.
  for (const [x,z,w,d,floors,color] of [
    [17,23,2,2,2,3],[20,23,1,2,3,1],[17,27,2,1,2,5],[20,27,1,1,1,2],
    [13,27,2,2,2,0],[13,30,2,1,1,5],[17,30,2,2,2,3],[20,30,1,1,1,6],
    [23,20,2,1,3,4],[26,20,2,2,2,2],[30,20,2,1,2,5],[31,23,2,2,2,0],
    [33,20,1,1,1,2],[25,27,2,1,1,3],[19,20,2,1,2,0],[17,19,1,2,2,6],
    [24,16,2,2,2,5],[27,17,2,1,2,3],[30,17,1,2,1,2],[12,24,2,1,1,4],
    [13,17,2,1,1,3],[35,27,1,1,1,0]
  ]) {
    b.house(x,z,{w,d,floors,color});
  }
  b.house(19,15,{w:3,d:2,color:0});
  b.tower(18,16,{floors:5,color:0});
  b.stack('windmill', 13, 20, {floors:3});
  b.floor('field', 10,19,11,21); b.floor('field', 13,23,14,23);
  b.stack('lighthouse', 35, 30, {floors:6});
  for (let x=24; x<=28; x++) {
    let z=26;
    while (b.ground(x,z)) z++;
    const length = x===24 || x===28 ? 4 : 1;
    for (let i=0; i<length; i++) b.block('dock',x,0,z+i,{color:3});
  }
  // A grove on the ridge, a small orchard beside the mill and shade by the quay.
  for (const [x,z] of [[13,14],[15,13],[17,12],[18,10],[19,12],[21,11],[23,12],
      [24,10],[26,10],[28,12],[27,14],[30,14],[32,14],[33,16],[11,16],[12,18],
      [15,18],[11,23],[10,26],[12,26],[12,29],[14,33],[16,34],[15,35],[19,32],
      [21,25],[28,23],[30,24],[32,21],[34,23],[36,25],[36,29]]) {
    if (b.ground(x,z) > 0) b.put('tree',x,z);
  }
  const code = encodeTown(b.world);
  const restored = decodeTown(code);
  if (!restored.ok || encodeTown(restored.world) !== code) throw new Error('Town round trip failed');
  writeFileSync(fileURLToPath(new URL('潮汐湾.littlecity', import.meta.url)), code + '\n');
  console.log(b.world.blocks.size, 'blocks,', b.world.floors.size, 'floor tiles,', code.length, 'characters');
} finally {
  await vite.close();
}
