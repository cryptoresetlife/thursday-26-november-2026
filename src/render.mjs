// Lays out Thursday 26 November 2026 as one square page and photographs it with headless Chrome.
//   node src/render.mjs        -> writes src/page.html and entry.png (1024x1024)
// Page plan, top to bottom: a dark masthead (calendar leaf, the date in full, dot-matrix world with a pin per
// story), three drawn lead scenes, a row of six smaller drawn stories, then one column of short items per region.
import { writeFileSync, existsSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { EDITION, LEADS, SPOTS, REGIONS } from './stories.mjs';
import { SCENES } from './scenes.mjs';
import { landDots, place } from './dotmap.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const h = (t) => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const HUE = { europe: '#2f6fb3', mideast: '#c2452d', africa: '#c9861a', asia: '#8a55b8', americas: '#2f8f5b', oceania: '#1b93a3', world: '#59616b' };

// one running number over every story, in reading order
let count = 0;
const all = [];
const take = (s, region) => { s.no = ++count; s.region = s.region ?? region; all.push(s); return s; };
LEADS.forEach((s) => take(s));
SPOTS.forEach((s) => take(s));
REGIONS.forEach((r) => r.items.forEach((s) => take(s, r.key)));

const topics = new Set(all.map((s) => s.topic)).size;
const no = (s) => `<span class="no" style="background:${HUE[s.region]}">${s.no}</span>`;

function masthead() {
  const W = 196, H = 96;
  let pins = '';
  for (const s of all.slice().reverse()) {
    if (!s.at) continue;
    const [x, y] = place(s.at[0], s.at[1], W, H);
    pins += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s.no <= LEADS.length ? 4.5 : 2.6}" fill="${HUE[s.region]}" stroke="#fff" stroke-width="1"/>`;
  }
  const globe = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${landDots(W, H, '#8fa3bd', 1.2)}${pins}</svg>`;
  return `<header>
    <div class="leaf"><i>${h(EDITION.weekday)}</i><b>${h(EDITION.dayNumber)}</b><u>${h(EDITION.monthYear)}</u></div>
    <div class="name"><small>ONE DAY OF WORLD NEWS · ${h(EDITION.ordinal)}</small><h1>${h(EDITION.full)}</h1>
      <p>${all.length} stories · ${REGIONS.length} regions · ${topics} subjects · every one dated ${h(EDITION.brief)}</p></div>
    <div class="globe">${globe}</div></header>`;
}

function leads() {
  return `<section class="leads">${LEADS.map((s, i) => `<article class="${i ? 'second' : 'first'}">
    <div class="scene">${SCENES[s.scene](HUE[s.region])}</div>
    <div class="slug" style="color:${HUE[s.region]}">${no(s)}${h(s.where)}</div>
    <h2>${h(s.head)}</h2><p>${h(s.body)}</p></article>`).join('')}</section>`;
}

function spots() {
  return `<section class="spots">${SPOTS.map((s) => `<article style="border-color:${HUE[s.region]}">
    <div class="scene">${SCENES[s.scene](HUE[s.region])}</div>
    <div class="slug" style="color:${HUE[s.region]}">${no(s)}${h(s.where)}</div>
    <h3>${h(s.head)}</h3><p>${h(s.body)}</p></article>`).join('')}</section>`;
}

function columns() {
  return `<section class="cols">${REGIONS.map((r) => `<div class="col"><div class="band" style="background:${HUE[r.key]}">${h(r.name)}<em>${r.items.length}</em></div>
    ${r.items.map((s) => `<p>${no(s)}<b>${h(s.where)}</b> ${h(s.line)}</p>`).join('')}</div>`).join('')}</section>`;
}

const style = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1024px;height:1024px;overflow:hidden}
body{background:#fbf8f1;color:#17191d;font-family:"Segoe UI",Arial,Helvetica,sans-serif}
header{height:122px;background:#12223b;color:#fff;display:flex;align-items:center;gap:16px;padding:0 14px}
.leaf{width:98px;height:104px;background:#fff;color:#17191d;border-radius:6px;overflow:hidden;text-align:center;flex:none}
.leaf i{display:block;background:#d23b2a;color:#fff;font-style:normal;font-weight:800;font-size:14px;letter-spacing:.08em;padding:3px 0}
.leaf b{display:block;font-size:56px;line-height:56px;font-weight:800}
.leaf u{display:block;text-decoration:none;font-weight:800;font-size:13.5px;letter-spacing:.05em}
.name{flex:1;min-width:0}
.name small{font-size:12px;font-weight:700;letter-spacing:.14em;color:#ffd166}
.name h1{font-family:Georgia,"Times New Roman",serif;font-size:47px;line-height:56px;font-weight:700;white-space:nowrap;letter-spacing:-.5px}
.name p{font-size:13px;color:#c9d4e3;font-weight:600}
.globe{flex:none}
.no{display:inline-block;min-width:16px;height:16px;line-height:16px;border-radius:8px;color:#fff;font-size:10px;font-weight:800;text-align:center;margin-right:4px;padding:0 3px;vertical-align:1px}
.leads{display:grid;grid-template-columns:416px 1fr 1fr;gap:12px;padding:10px 14px 0}
.leads .scene svg{display:block;width:100%;height:168px;border-radius:4px}
.slug{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;margin-top:5px}
.leads h2{font-family:Georgia,serif;line-height:1.06;margin:2px 0 3px}
.first h2{font-size:29px}.second h2{font-size:21px}
.leads p{font-size:12.5px;line-height:1.28}
.spots{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;padding:10px 14px 0}
.spots article{border-top:4px solid;background:#fff;padding:0 5px 5px}
.spots .scene{margin:0 -5px}
.spots .scene svg{display:block;width:100%;height:70px}
.spots .slug{font-size:9.5px;margin-top:4px;white-space:nowrap;overflow:hidden}
.spots h3{font-family:Georgia,serif;font-size:15px;line-height:1.08;margin:2px 0}
.spots p{font-size:11px;line-height:1.24}
.cols{display:grid;grid-template-columns:repeat(${REGIONS.length},1fr);gap:8px;padding:10px 14px 0}
.band{color:#fff;font-weight:800;font-size:12.5px;letter-spacing:.07em;padding:3px 6px;display:flex;justify-content:space-between;margin-bottom:4px}
.band em{font-style:normal;opacity:.85}
.col p{font-size:11.6px;line-height:1.2;margin-bottom:5px}
footer{position:absolute;left:14px;right:14px;bottom:6px;border-top:1px solid #17191d;padding-top:3px;font-size:10px;color:#4c5360;text-align:center}
`;

const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${h(EDITION.full)}</title><style>${style}</style></head><body>
${masthead()}${leads()}${spots()}${columns()}
<footer>All ${all.length} stories happened or were first reported on <b>${h(EDITION.full)}</b> · sources: ${h(EDITION.outlets)}</footer>
</body></html>`;

const htmlFile = path.join(dir, 'page.html');
writeFileSync(htmlFile, page);

const browser = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium', '/usr/bin/google-chrome']
  .find((p) => p && existsSync(p));
if (!browser) throw new Error('no Chrome found, set CHROME to its path');
const png = path.join(dir, '..', 'entry.png');
const run = spawnSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1024,1024', '--virtual-time-budget=1500', `--screenshot=${png}`, pathToFileURL(htmlFile).href]);
if (run.status !== 0) throw new Error(`Chrome exited with ${run.status}`);
const bytes = statSync(png).size;
if (bytes > 1024 * 1024) throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB limit`);
console.log(`${all.length} stories, ${topics} subjects, ${bytes} bytes`);
