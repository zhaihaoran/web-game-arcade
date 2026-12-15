import { access, cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const gallery = path.join(root, 'gallery');
const games = path.join(root, 'games');
const output = path.join(root, '_site');
const rebuild = process.argv.includes('--rebuild');

async function optionalJSON(filename) {
  try { return JSON.parse(await readFile(filename, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return {}; throw error; }
}

function escapeHTML(value) {
  const chars = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, character => chars[character]);
}

function gameCard(name, metadata, cover) {
  const title = escapeHTML(metadata.title || name);
  const url = './games/' + encodeURIComponent(name) + '/';
  const action = escapeHTML(metadata.action || '开始游戏');
  const playLabel = action + ' · ' + title;
  const artwork = cover ? '<a class="cover" href="' + url + '" tabindex="-1" aria-hidden="true"><img src="' + cover + '" alt=""></a>' : '';
  const tag = (key, element, className = '') => metadata[key]
    ? '<' + element + (className ? ' class="' + className + '"' : '') + '>' + escapeHTML(metadata[key]) + '</' + element + '>'
    : '';
  return '<article class="game' + (cover ? '' : ' without-cover') + '">' + artwork +
    '<div class="details">' + tag('genre', 'span', 'category') + '<h2>' + title + '</h2>' +
    tag('subtitle', 'h3') + tag('description', 'p') +
    '<div class="actions"><a class="play" href="' + url + '" aria-label="' + playLabel + '">' + action + '</a>' +
    tag('controls', 'span', 'controls') + '</div></div></article>';
}

const directories = (await readdir(games, { withFileTypes: true }))
  .filter(item => item.isDirectory() && !item.name.startsWith('.'))
  .map(item => item.name).sort();

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(gallery, output, { recursive: true });
const cards = [];
for (const name of directories) {
  const directory = path.join(games, name);
  const metadata = await optionalJSON(path.join(directory, 'game.json'));
  if (rebuild) {
    const pkg = await optionalJSON(path.join(directory, 'package.json'));
    if (pkg.scripts?.build) {
      execFileSync('npm', ['ci', '--no-audit', '--no-fund'], { cwd: directory, stdio: 'inherit' });
      execFileSync('npm', ['run', 'build'], { cwd: directory, stdio: 'inherit' });
    }
  }
  const dist = path.join(directory, 'dist');
  await access(path.join(dist, 'index.html'));
  await cp(dist, path.join(output, 'games', name), { recursive: true });
  const filenames = await readdir(directory);
  const coverFile = ['cover.webp', 'cover.jpg', 'cover.png'].find(file => filenames.includes(file));
  let cover = '';
  if (coverFile) {
    const coverName = name + path.extname(coverFile);
    await mkdir(path.join(output, 'covers'), { recursive: true });
    await cp(path.join(directory, coverFile), path.join(output, 'covers', coverName));
    cover = './covers/' + encodeURIComponent(coverName);
  }
  cards.push(gameCard(name, metadata, cover));
}
const template = await readFile(path.join(gallery, 'index.html'), 'utf8');
await writeFile(path.join(output, 'index.html'), template.replace('<!-- GAME_CARDS -->', () => cards.join('\n')));
console.log('Published game directories: ' + directories.join(', '));
