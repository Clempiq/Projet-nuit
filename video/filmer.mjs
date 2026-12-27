/** node video/filmer.mjs [instants…] : images fixes, sinon la vidéo complète */
import { chromium } from 'playwright'; import { spawn } from 'node:child_process';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(`file://${process.cwd()}/video/page.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
const vues = process.argv.slice(2).map(Number);
if (vues.length) for (const t of vues) { await p.evaluate((x) => window.poser(x), t); await p.screenshot({ path: `tmp/film-${t}.jpg`, type: 'jpeg', quality: 80 }); }
else {
  const n = Math.round((await p.evaluate(() => window.DUREE)) * 30);
  const f = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-i', 'tmp/musique.wav', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', 'tmp/en-cours.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) { await p.evaluate((x) => window.poser(x), i / 30); const j = await p.screenshot({ type: 'jpeg', quality: 92 }); if (!f.stdin.write(j)) await new Promise((r) => f.stdin.once('drain', r)); }
  f.stdin.end(); const code = await new Promise((r) => f.on('exit', r)); console.log('images', n, 'code', code);
}
await b.close();
