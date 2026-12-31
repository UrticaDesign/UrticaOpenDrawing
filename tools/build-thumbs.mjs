// tools/build-thumbs.mjs
// Små bilder til velgeren for verktøyene der UrticaOpenPlot viser en tegning som ikke er med her. Legges i edition/thumbs/.
//   node tools/build-thumbs.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { getGenerator, defaultParams } from '../generators/index.js';
import { runPipeline } from '../core/pipeline.js';
import { withTraced } from '../core/tracedData.js';
import { defaultGlobals } from '../core/settings.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 189, height: 243 } });
for (const id of ['wings', 'spiderWeb', 'woodCarving', 'poster']) {
  const generator = getGenerator(id);
  const params = { ...defaultParams(generator) };
  const globals = defaultGlobals();
  const r = await withTraced([{ generator, params }], globals, () => runPipeline({ generator, params, globals, inputs: {}, getGenerator }));
  const paths = r.layers.map((l) => `<path fill="none" stroke="${l.color}" stroke-width=".6" d="${l.polylines.map((p) => 'M' + p.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')).join('')}"/>`);
  const xs = r.layers.flatMap((l) => l.polylines.flat());
  const [x0, x1, y0, y1] = [0, 0, 1, 1].map((k, i) => xs.reduce((m, p) => (i % 2 ? Math.max(m, p[k]) : Math.min(m, p[k])), i % 2 ? -1e9 : 1e9));
  await page.setContent(`<body style="margin:0;background:#fff"><svg width="189" height="243" viewBox="${x0 - 4} ${y0 - 4} ${x1 - x0 + 8} ${y1 - y0 + 8}">${paths.join('')}</svg>`);
  await page.screenshot({ path: new URL(`../edition/thumbs/${id}.jpg`, import.meta.url).pathname, type: 'jpeg', quality: 80 });
}
await browser.close();
