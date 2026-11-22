// usage: node shoot.js <url> <outprefix> <device|WxH> <stepsJSON>
const { chromium, devices } = require('playwright');
(async () => {
  const [url, out, dev, stepsJson] = process.argv.slice(2);
  const steps = JSON.parse(stepsJson || '[]');
  const browser = await chromium.launch();
  let ctxOpts;
  if (devices[dev]) ctxOpts = { ...devices[dev] };
  else { const [w, h, s] = dev.split('x').map(Number); ctxOpts = { viewport: { width: w, height: h }, deviceScaleFactor: s || 1 }; }
  if (ctxOpts.deviceScaleFactor > 1.5) ctxOpts.deviceScaleFactor = 1; // screenshots only for me
  const ctx = await browser.newContext({ ...ctxOpts, timezoneId: 'Europe/Berlin', locale: 'de-DE' });
  const page = await ctx.newPage();
  const logs = [];
  page.on('console', m => logs.push(m.type() + ': ' + m.text()));
  page.on('pageerror', e => logs.push('PAGEERROR: ' + e.message));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  let n = 0;
  for (const s of steps) {
    if (s.click) await page.click(s.click);
    if (s.eval) { const r = await page.evaluate(s.eval); if (r !== undefined) logs.push('eval: ' + JSON.stringify(r)); }
    if (s.wait) await page.waitForTimeout(s.wait);
    if (s.scroll !== undefined) await page.evaluate(y => window.scrollTo(0, y), s.scroll);
    if (s.shot) {
      const f = `${out}-${String(++n).padStart(2, '0')}-${s.shot}.png`;
      if (s.sel) await (await page.$(s.sel)).screenshot({ path: f });
      else await page.screenshot({ path: f, fullPage: !!s.full });
      logs.push('shot ' + f);
    }
  }
  console.log(logs.join('\n'));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
