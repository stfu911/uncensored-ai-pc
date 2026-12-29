// Daily auto-scan: adds NEW local uncensored models matching this catalog.
// Strict by design: trusted authors only, GGUF with a Q4 file, dedupe vs catalog.
// Env: LOOKBACK_DAYS (default 7), MAX_ADD (default 3), DRY_RUN=1, SCAN_RESULT=path
import { readFileSync, writeFileSync } from 'node:fs';

const LOOKBACK_DAYS = Number(process.env.LOOKBACK_DAYS || 7);
const MAX_ADD = Number(process.env.MAX_ADD || 3);
const DRY_RUN = process.env.DRY_RUN === '1';

// Authors already trusted in this catalog. Quantizers need traction first.
const PRIMARY = ['huihui-ai', 'TheDrummer', 'NousResearch', 'dphn', 'HauhauCS', 'llmfan46', 'Orenguteng', 'LykosAI', 'LatitudeGames', 'mlabonne', 'AtomicChat'];
const QUANTIZERS = ['bartowski', 'mradermacher'];
const KEYWORD = /abliterated|uncensored|heretic|dolphin|hermes|cydonia|magnum|wayfarer|rocinante|josiefied|venice/i;
const EXCLUDE = /lora|adapter|mmproj|embedding|rerank|ocr|backup|draft|-test\b|gguf-to|convert/i;

const catalogPath = 'src/data/catalog.ts';
const guidesPath = 'src/data/installGuides.ts';
let catalog = readFileSync(catalogPath, 'utf8');
let guides = readFileSync(guidesPath, 'utf8');
const catalogLower = catalog.toLowerCase();

const ids = [...catalog.matchAll(/^\s+id: (\d+),/gm)].map((m) => Number(m[1]));
let nextId = Math.max(...ids) + 1;
const totalBefore = ids.length;
const since = Date.now() - LOOKBACK_DAYS * 86400_000;

async function hf(url) {
  const r = await fetch(url, { headers: { 'user-agent': 'uncensored-ai-pc-daily-scan' } });
  if (!r.ok) throw new Error(`HF ${r.status} ${url}`);
  return r.json();
}

function coreOf(id) {
  return id.split('/').pop().toLowerCase()
    .replace(/-gguf$/, '').replace(/^huihui-/, '')
    .replace(/-(abliterated|uncensored|heretic).*$/, '');
}
function alreadyListed(m) {
  if (catalogLower.includes(m.id.toLowerCase())) return true;
  const core = coreOf(m.id);
  return core.length > 8 && catalogLower.includes(core);
}
function paramsOf(id) {
  const m = id.match(/(\d+(?:\.\d+)?)\s*B\b/i);
  return m ? Number(m[1]) : null;
}
function tierOf(p) {
  if (p <= 10) return [8, 1];
  if (p <= 18) return [12, 2];
  if (p <= 25) return [16, 3];
  return [24, 4];
}
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

async function candidates() {
  const out = [];
  for (const author of [...PRIMARY, ...QUANTIZERS]) {
    let models = [];
    try {
      models = await hf(`https://huggingface.co/api/models?author=${author}&sort=createdAt&direction=-1&limit=30&full=true`);
    } catch (e) { console.log('skip author', author, e.message); continue; }
    for (const m of models) {
      if (new Date(m.createdAt).getTime() < since) continue;
      if (m.private || m.gated) continue;
      if (!KEYWORD.test(m.id) || EXCLUDE.test(m.id)) continue;
      if (!/gguf/i.test(m.id) && !(m.tags || []).includes('gguf')) continue;
      if (!['text-generation', 'image-text-to-text'].includes(m.pipeline_tag)) continue;
      if (QUANTIZERS.includes(author) && (m.downloads || 0) < 50 && (m.likes || 0) < 2) continue;
      if (alreadyListed(m)) continue;
      if (!paramsOf(m.id)) continue;
      out.push(m);
    }
  }
  // Primary authors first, then newest.
  return out.sort((a, b) =>
    (PRIMARY.includes(b.author) - PRIMARY.includes(a.author)) ||
    new Date(b.createdAt) - new Date(a.createdAt));
}

async function q4File(id) {
  const m = await hf(`https://huggingface.co/api/models/${id}?blobs=true`);
  const files = (m.siblings || []).filter((s) =>
    s.rfilename.endsWith('.gguf') && !/mmproj|0000[2-9]-of/i.test(s.rfilename));
  const pick = files.find((s) => /Q4_K_M/i.test(s.rfilename)) ||
    files.find((s) => /Q4_K(?!_S)/i.test(s.rfilename)) ||
    files.find((s) => /IQ4|Q4_0/i.test(s.rfilename));
  return pick || null;
}

const added = [];
const addedCores = new Set();
for (const m of await candidates()) {
  if (added.length >= MAX_ADD) break;
  const core = coreOf(m.id);
  if (addedCores.has(core)) { console.log('same base already added, skip', m.id); continue; }
  const file = await q4File(m.id).catch(() => null);
  if (!file) { console.log('no Q4 file, skip', m.id); continue; }
  if (file.size && file.size / 1e9 > paramsOf(m.id) * 0.9) { console.log('Q4 file implausibly large, skip', m.id); continue; }
  const p = paramsOf(m.id);
  const [tier, bars] = tierOf(p);
  const gb = file.size ? (file.size / 1e9).toFixed(1) : (p * 0.6).toFixed(1);
  const name = m.id.split('/').pop().replace(/-GGUF$/i, '').replace(/_/g, ' ');
  const kind = /coder|code/i.test(m.id) ? ['coding', 'CODING']
    : /abliterated|heretic/i.test(m.id) ? ['abliterated', 'ABLITERATED']
    : ['finetune', 'FINETUNE'];
  const command = `llama-server --hf-repo ${m.id} --hf-file ${file.rfilename}`;
  const entry = `  {
    id: ${nextId},
    code: '${String(nextId).padStart(2, '0')}',
    name: '${esc(name)}',
    author: '${esc(m.author)}',
    host: 'huggingface.co',
    grp: 'model',
    kind: '${kind[0]}',
    kindLabel: '${kind[1]}',
    tier: ${tier},
    bars: ${bars},
    tierLabel: '${tier} GB',
    summary: 'New ${kind[1].toLowerCase()} local model from ${esc(m.author)} — runs offline on your PC',
    sizePrimary: '${p}B',
    sizeDetail: '${gb} GB at Q4',
    needs: '${gb > 22 ? `${tier} GB VRAM + ${Math.ceil(gb * 1.5)} GB system RAM for offload` : `${tier} GB VRAM, or system RAM on CPU (slower)`}',
    catchText: 'New release — check the model page for context length and template before downloading.',
    promptChar: '$',
    command: '${esc(command)}',
    copyLabel: 'Copy',
    url: 'https://huggingface.co/${m.id}',
  },
`;
  const guide = `  ${nextId}: makeLlamaServerModelGuide({
    modelName: '${esc(name)}',
    runCmd: '${esc(command)}',
    sizeNote: '${gb} GB',
    hfSearch: '${esc(name)}',
  }),
`;
  if (!DRY_RUN) {
    catalog = catalog.replace(/\n\];\n\nexport interface FilterDefinition/, () => `\n${entry}];\n\nexport interface FilterDefinition`);
    guides = guides.replace(/\n\};\s*$/, () => `\n${guide}};\n`);
  }
  added.push({ name, tier, kind: kind[1], id: m.id });
  addedCores.add(core);
  nextId++;
  console.log('ADD', m.id, `${tier}GB`, `${gb}GB file`);
}

if (!added.length) {
  console.log('No new matching models.');
  if (process.env.SCAN_RESULT) writeFileSync(process.env.SCAN_RESULT, '');
  process.exit(0);
}

const total = totalBefore + added.length;
const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'Asia/Dhaka' });
if (!DRY_RUN) {
  catalog = catalog
    .replace(/checkedDate: '[^']+'/, `checkedDate: '${today}'`)
    .replace(/lede: '\d+ verified/, `lede: '${total} verified`);
  writeFileSync(catalogPath, catalog);
  writeFileSync(guidesPath, guides);
  let index = readFileSync('index.html', 'utf8');
  index = index.replace(/— \d+ local models/, `— ${total} local models`)
    .replace(/content="\d+ verified local/, `content="${total} verified local`);
  writeFileSync('index.html', index);
}
const names = added.map((a) => a.name).join(', ');
if (process.env.SCAN_RESULT) writeFileSync(process.env.SCAN_RESULT, names);
console.log(`Added ${added.length}: ${names} | total ${total}${DRY_RUN ? ' (dry run)' : ''}`);
