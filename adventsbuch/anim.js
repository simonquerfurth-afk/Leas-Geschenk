// Einzelbilder vom Umblättern: node anim.js <url> <outprefix> <WxH> [touch]
// 1) Knopf "weiter" (Animation), 2) Ziehen mit dem Finger bis zur Hälfte, Bild, loslassen
const { chromium } = require('playwright');
(async () => {
  const [url, out, dev, touch] = process.argv.slice(2);
  const [w, h] = dev.split('x').map(Number);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: !!touch, isMobile: !!touch, timezoneId: 'Europe/Berlin' });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(url, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => openBook()); await p.waitForTimeout(1600); await p.evaluate(() => setAllSeals(true));
  await p.evaluate(() => goChapter(3)); await p.waitForTimeout(900);
  await p.evaluate(() => next());
  for (const t of [140, 300, 460]) { await p.waitForTimeout(t === 140 ? 140 : 160); await p.screenshot({ path: `${out}-btn-${t}.png` }); }
  await p.waitForTimeout(500);
  const r = await p.evaluate(() => { const b = document.getElementById('pages').getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; });
  const y = r.y + r.h * 0.5, x0 = r.x + r.w * 0.9;
  await p.mouse.move(x0, y); await p.mouse.down();
  for (let i = 1; i <= 12; i++) { await p.mouse.move(x0 - i * r.w * 0.04, y); await p.waitForTimeout(16); }
  await p.waitForTimeout(60);
  await p.screenshot({ path: `${out}-drag-mid.png` });
  const st = await p.evaluate(() => ({ turning: !!T, p: T && T.p, pos }));
  await p.mouse.up(); await p.waitForTimeout(700);
  await p.screenshot({ path: `${out}-drag-end.png` });
  console.log(JSON.stringify({ st, after: await p.evaluate(() => ({ pos, turning: !!T })), errs }));
  await b.close();
})();
