// capture frames of a page turn on an emulated phone
const { chromium, devices } = require('playwright');
(async () => {
  const [url, out, dir] = process.argv.slice(2);
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['Pixel 7'], deviceScaleFactor: 1, timezoneId: 'Europe/Berlin' });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.evaluate(() => { openBook(); });
  await p.waitForTimeout(1300);
  await p.evaluate(() => flipTo(chSheet(3)));
  await p.waitForTimeout(900);
  await p.evaluate(() => window.scrollTo(0, 1400));
  await p.waitForTimeout(200);
  await p.evaluate(d => d === 'f' ? next() : prev(), dir);
  for (const t of [120, 260, 420]) {
    await p.waitForTimeout(t === 120 ? 120 : 140);
    await p.screenshot({ path: `${out}-${t}.png` });
  }
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${out}-end.png` });
  console.log(await p.evaluate(() => ({ sheet, y: scrollY, turns: document.querySelectorAll('.turn').length })));
  await b.close();
})();
