/** Épingles Pinterest (1000 × 1500) : une par univers. `npx tsx scripts/epingles.tsx` */
import { mkdirSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { UNIVERS } from '../src/contenu/univers';
import { PAGES_UNIVERS } from '../src/contenu/pages';
import { ENCRES } from '../src/dessins/outils';
import { TEINTES } from '../src/pdf/base';

const b64 = (f: string) => readFileSync(f).toString('base64');
const police = (nom: string, f: string) => `@font-face{font-family:${nom};src:url(data:font/ttf;base64,${b64(`public/fonts/${f}`)})}`;
const style = `${police('T', 'BagelFatOne.ttf')}${police('L', 'Andika-Regular.ttf')}
*{box-sizing:border-box}body{margin:0;width:1000px;height:1500px;overflow:hidden;color:#1F2A5A;background:var(--f);position:relative;font-family:L;font-variant-ligatures:none}
h1{font:400 92px/1.02 T;margin:0;padding:76px 70px 0;text-wrap:balance}p{font-size:37px;line-height:1.3;margin:26px 70px 0;max-width:820px}
.f{position:absolute;border:4px solid #1F2A5A;border-radius:10px;background:#fff}
.b{position:absolute;left:0;right:0;bottom:0;height:104px;background:#1F2A5A;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 60px;font:400 42px T}.b span{font:32px L}`;
mkdirSync('marketing/pins', { recursive: true });
const nav = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await nav.newPage({ viewport: { width: 1000, height: 1500 } });
for (const u of UNIVERS) {
  const image = (n: number, css: string) => `<img class="f" style="${css}" src="data:image/webp;base64,${b64(`public/images/apercu/${u.id}-${n}.webp`)}">`;
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>${style}</style><body style="--f:${ENCRES[TEINTES[u.id][0]]}"><h1>${PAGES_UNIVERS[u.id].titre}</h1><p>${u.accroche}</p>
    ${image(4, 'left:478px;top:690px;width:480px;transform:rotate(4deg)')}${image(1, 'left:46px;top:630px;width:490px;transform:rotate(-4deg)')}
    <div class="b">Farfouillo<span>PDF gratuit, de 4 à 12 ans</span></div></body>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `marketing/pins/chasse-au-tresor-${u.id}.jpg`, type: 'jpeg', quality: 88 });
}
await nav.close();
