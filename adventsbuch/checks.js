const { chromium, devices } = require('playwright');
(async () => {
  const url = process.argv[2];
  const b = await chromium.launch();
  for (const [name, opts] of [['Galaxy S9+', devices['Galaxy S9+']], ['360x640', { viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }], ['Pixel 7', devices['Pixel 7']], ['Desktop', { viewport: { width: 1280, height: 860 } }]]) {
    const ctx = await b.newContext({ ...opts, deviceScaleFactor: 1, timezoneId: 'Europe/Berlin' });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) });
    await p.goto(url, { waitUntil: 'networkidle' });
    const res = {};
    const ov = async tag => { res[tag] = await p.evaluate(() => { const c = document.getElementById('cover'), h = document.querySelector('.hint'); const r = c && c.getBoundingClientRect(), hr = h && h.getBoundingClientRect();
      return { sw: document.documentElement.scrollWidth, iw: innerWidth, ih: innerHeight, coverBottom: r && Math.round(r.bottom), hintBottom: hr && Math.round(hr.bottom), docH: document.documentElement.scrollHeight } }) };
    await ov('closed');
    await p.evaluate(() => openBook()); await p.waitForTimeout(1300);
    for (let s = 0; s <= 26; s++) { await p.evaluate(s => { if (s <= maxSheet()) show(s) }, s); const w = await p.evaluate(() => document.documentElement.scrollWidth); if (w > (await p.evaluate(() => innerWidth))) { res['overflow@' + s] = w } }
    await ov('afterSheets');
    console.log(name, JSON.stringify(res), errs.length ? 'ERRORS: ' + errs.join(' | ') : 'no errors');
    if (name === 'Galaxy S9+') { await p.evaluate(() => renderClosed()); await p.waitForTimeout(300); await p.screenshot({ path: process.argv[3] + '-s9.png' }) }
    if (name === '360x640') { await p.evaluate(() => renderClosed()); await p.waitForTimeout(300); await p.screenshot({ path: process.argv[3] + '-360.png' }) }
    await ctx.close();
  }
  await b.close();
})();
