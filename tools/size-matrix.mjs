// Opens a template at every reference size at once: a page of iframes, each with the exact width and height of a size, scaled down to fit. An iframe has its own viewport, so `vmin`,
// media queries and `window.innerWidth` behave as on a screen of that size.
//
//   npm start --workspace=templates/<name>        # the template's dev server, usually http://localhost:5173
//   node tools/size-matrix.mjs [templateUrl] [port]  # then open http://localhost:5199
//
// Query of the page: `group=Zones` (one group), `only=1920x56` (one size, scaled to the window), `q=iteration=1` (appended to the template's URL, e.g. to turn the page).
import { createServer } from 'node:http';
import { REFERENCE_SIZES } from './reference-sizes.mjs';

const templateUrl = process.argv[2] || 'http://localhost:5173';
const port = Number(process.argv[3]) || 5199;

const page = () => `<!doctype html><meta charset="utf-8"><title>Reference sizes</title>
<style>
  body { margin: 0; padding: 12px; background: #1b1b1b; color: #ddd; font: 12px sans-serif }
  h2 { margin: 16px 0 6px; font-size: 13px }
  .row { display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start }
  figure { margin: 0 }
  figcaption { margin-bottom: 3px }
  .box { position: relative; overflow: hidden; background: #000; outline: 1px solid #555 }
  iframe { position: absolute; top: 0; left: 0; border: 0; transform-origin: 0 0 }
</style>
<body><script>
  const sizes = ${JSON.stringify(REFERENCE_SIZES)};
  const base = ${JSON.stringify(templateUrl)};
  const params = new URLSearchParams(location.search);
  const only = params.get('only');
  const group = params.get('group');
  const extra = params.get('q') || '';
  const maxW = only ? innerWidth - 40 : 460;
  const maxH = only ? innerHeight - 60 : 300;
  for (const [name, list] of Object.entries(sizes)) {
    if (group && group !== name) continue;
    const entries = list.filter(([w, h]) => !only || only === w + 'x' + h);
    if (!entries.length) continue;
    const h2 = document.body.appendChild(document.createElement('h2'));
    h2.textContent = name;
    const row = document.body.appendChild(document.createElement('div'));
    row.className = 'row';
    for (const [w, h] of entries) {
      const scale = Math.min(1, maxW / w, maxH / h);
      const fig = row.appendChild(document.createElement('figure'));
      fig.innerHTML = '<figcaption>' + w + 'x' + h + ' (' + Math.round(scale * 100) + '%)</figcaption>';
      const box = fig.appendChild(document.createElement('div'));
      box.className = 'box';
      box.style.width = Math.ceil(w * scale) + 'px';
      box.style.height = Math.ceil(h * scale) + 'px';
      const frame = box.appendChild(document.createElement('iframe'));
      frame.width = w;
      frame.height = h;
      frame.style.transform = 'scale(' + scale + ')';
      frame.src = base + (extra ? (base.includes('?') ? '&' : '?') + extra : '');
    }
  }
</script>`;

createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
  res.end(page());
}).listen(port, '127.0.0.1', () => console.log(`Reference sizes of ${templateUrl}: http://localhost:${port}`));
