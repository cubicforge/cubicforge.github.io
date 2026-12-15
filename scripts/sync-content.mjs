// Copies the content that lives in the game's repository into the site, so the docs never drift
// from the game:
//   - the modding guides (Docs/Mods, pt-BR and en-US) as site pages
//   - the item and block tables of Docs/CODEMAP.md as JSON (catalog pages)
//   - the block icons, cut from the texture atlas (Import/atlas.png) into one small sprite sheet
//   - the logo, the icon and the store screenshots
//
//   node scripts/sync-content.mjs [--game=<path to cubeforge_unreal>]
//
// Default game path: ../cubeforge_unreal (or the CUBEFORGE_GAME environment variable). When the
// game is not there (e.g. on a CI server), the files already in the site are kept as they are.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import { renameGame } from './display-name.mjs';

const SITE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv.find((a) => a.startsWith('--game='));
const GAME = path.resolve(arg ? arg.slice(7) : process.env.CUBEFORGE_GAME || path.join(SITE, '..', 'cubeforge_unreal'));
const GEN_SRC = path.join(SITE, 'src', 'generated');
const GEN_PUB = path.join(SITE, 'public', 'generated');
const TILE = 64;
const ICON = 32;

if (!fs.existsSync(path.join(GAME, 'Cubeforge.uproject'))) {
  console.log(`game not found at ${GAME}: keeping the synced files already in the site`);
  process.exit(0);
}
fs.mkdirSync(GEN_SRC, { recursive: true });
fs.mkdirSync(GEN_PUB, { recursive: true });

/** Rows of the markdown table that follows a "## <title>" heading of the code map. */
function codemapTable(text, title) {
  const start = text.indexOf(`\n## ${title}\n`);
  if (start < 0) throw new Error(`CODEMAP.md has no "## ${title}" section`);
  const lines = text.slice(start).split('\n');
  const header = lines.findIndex((l) => l.includes(' | '));
  const rows = [];
  for (const line of lines.slice(header + 2)) {
    if (!line.includes(' | ')) break;
    rows.push(line.split(' | ').map((c) => c.trim()));
  }
  return rows;
}

/** A modding guide as a site page: drops the link to the other language (the site has its own switch). */
function syncGuide(file, lang) {
  let md = fs.readFileSync(path.join(GAME, 'Docs', 'Mods', file), 'utf8');
  md = renameGame(md.replace(/^\*(English version|Versão em português)[^\n]*\n+/m, ''));
  const out = path.join(SITE, 'src', 'pages', lang, 'mods', 'guide.md');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, md);
}

/** Item and block catalogs from the code map. */
function syncCatalog() {
  const map = fs.readFileSync(path.join(GAME, 'Docs', 'CODEMAP.md'), 'utf8');
  const items = codemapTable(map, 'Itens').map(([key, pt, en, model, material]) => ({ key, pt, en, model, material }));
  const blocks = codemapTable(map, 'Blocos')
    .filter(([id]) => id !== 'Air')
    .map(([id, pt, en, tiles]) => ({ id, pt, en, tiles: tiles.split(',').map(Number) }));
  return { items, blocks };
}

/** Cuts one tile per block (its side face) out of the atlas into a sprite sheet of ICON px tiles. */
function syncBlockIcons(blocks) {
  const atlas = PNG.sync.read(fs.readFileSync(path.join(GAME, 'Import', 'atlas.png')));
  const cols = atlas.width / TILE;
  const used = [...new Set(blocks.map((b) => b.tiles[4]))].filter((t) => t >= 0 && t < cols * (atlas.height / TILE));
  const perRow = 32;
  const sheet = new PNG({ width: perRow * ICON, height: Math.ceil(used.length / perRow) * ICON });
  const scale = TILE / ICON;
  used.forEach((tile, i) => {
    const sx = (tile % cols) * TILE, sy = Math.floor(tile / cols) * TILE;
    const dx = (i % perRow) * ICON, dy = Math.floor(i / perRow) * ICON;
    for (let y = 0; y < ICON; y++) {
      for (let x = 0; x < ICON; x++) {
        const s = ((sy + y * scale) * atlas.width + sx + x * scale) * 4;
        const d = ((dy + y) * sheet.width + dx + x) * 4;
        atlas.data.copy(sheet.data, d, s, s + 4);
      }
    }
  });
  fs.writeFileSync(path.join(GEN_PUB, 'blocks.png'), PNG.sync.write(sheet));
  const index = Object.fromEntries(used.map((t, i) => [t, i]));
  for (const b of blocks) b.icon = index[b.tiles[4]] ?? -1;
  return { size: ICON, perRow, width: sheet.width, height: sheet.height };
}

/** Logo, icon and screenshots. */
function syncImages() {
  const copies = [
    ['Import/branding/logo_horizontal_x4.png', 'logo.png'],
    ['Import/branding/icon_256.png', 'icon.png'],
    ['Import/branding/icon_32.png', 'favicon.png'],
  ];
  const shots = path.join(GAME, 'Docs', 'steam', 'shots');
  if (fs.existsSync(shots)) for (const f of fs.readdirSync(shots)) copies.push([path.join('Docs', 'steam', 'shots', f), path.join('shots', f)]);
  for (const [from, to] of copies) {
    const src = path.join(GAME, from);
    if (!fs.existsSync(src)) { console.warn(`missing ${from}`); continue; }
    fs.mkdirSync(path.dirname(path.join(GEN_PUB, to)), { recursive: true });
    fs.copyFileSync(src, path.join(GEN_PUB, to));
  }
}

/** The game version (Config/DefaultGame.ini). */
function gameVersion() {
  const ini = fs.readFileSync(path.join(GAME, 'Config', 'DefaultGame.ini'), 'utf8');
  return (/ProjectVersion=([\d.]+)/.exec(ini) || [])[1] || '';
}

syncGuide('Guia_de_mods.md', 'pt-BR');
syncGuide('Modding_guide.md', 'en-US');
const { items, blocks } = syncCatalog();
const sprite = syncBlockIcons(blocks);
syncImages();
fs.writeFileSync(path.join(GEN_SRC, 'catalog.json'), JSON.stringify({ sprite, items, blocks }));
fs.writeFileSync(path.join(GEN_SRC, 'meta.json'), JSON.stringify({ version: gameVersion(), items: items.length, blocks: blocks.length }));
console.log(`synced from ${GAME}: ${items.length} items, ${blocks.length} blocks, version ${gameVersion()}`);
