// Rebuild from the upstream commit recorded in README.md without changing that checkout.
import path from 'node:path';
import { tmpdir } from 'node:os';
import { cp, mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

if (!process.argv[2]) throw new Error('Usage: node rebuild.mjs /path/to/littlecity.io');
const upstream = path.resolve(process.argv[2]);
const game = path.dirname(fileURLToPath(import.meta.url));
const { build } = await import(pathToFileURL(path.join(upstream, 'node_modules/vite/dist/node/index.js')));
const root = await mkdtemp(path.join(tmpdir(), 'tide-bay-pages-'));
try {
  for (const folder of ['src', 'scenarios']) await cp(path.join(upstream, folder), path.join(root, folder), { recursive: true });
  await symlink(path.join(upstream, 'node_modules'), path.join(root, 'node_modules'), 'dir');
  await cp(path.join(game, 'index.html'), path.join(root, 'index.html'));
  await cp(path.join(game, '潮汐湾.littlecity'), path.join(root, 'src/app/starter.littlecity'));
  execFileSync('git', ['apply', path.join(game, 'arcade.patch')], { cwd: root, stdio: 'inherit' });

  const publicDir = path.join(root, 'public');
  await mkdir(publicDir);
  for (const file of ['guide', 'music', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) {
    await cp(path.join(upstream, 'public', file), path.join(publicDir, file), { recursive: true });
  }
  await cp(path.join(upstream, 'LICENSE'), path.join(publicDir, 'LICENSE-Little-City.txt'));
  await cp(path.join(upstream, 'node_modules/three/LICENSE'), path.join(publicDir, 'LICENSE-Three.txt'));
  const manifest = {
    name: '潮汐湾 · 手绘海港小镇', short_name: '潮汐湾', lang: 'zh-Hans',
    start_url: './', scope: './', display: 'standalone', background_color: '#f2ede3', theme_color: '#f2ede3',
    icons: [192, 512].map(size => ({ src: './icon-' + size + '.png', sizes: size + 'x' + size, type: 'image/png' }))
  };
  await writeFile(path.join(publicDir, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2));
  await build({
    root, configFile: false, base: './', publicDir,
    resolve: { alias: { '@': path.join(root, 'src') } },
    define: {
      'import.meta.env.VITE_FORUM_URL': JSON.stringify(''),
      'import.meta.env.VITE_POSTHOG_KEY': JSON.stringify('')
    },
    build: { target: 'es2022', outDir: path.join(root, 'output') }
  });
  const destination = path.join(game, 'dist');
  await rm(destination, { recursive: true, force: true });
  await cp(path.join(root, 'output'), destination, { recursive: true });
} finally {
  await rm(root, { recursive: true, force: true });
}
