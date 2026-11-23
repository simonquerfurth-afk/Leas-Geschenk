// Prüft alle Seiten auf mehreren Bildschirmgrößen: node checks.js <url> [shotprefix]
// - keine waagerechte Überbreite, keine Skriptfehler
// - statische Seiten (Titel, Inhalt, Siegel …) passen in den Satzspiegel
// - Kapitelkopf (Nummer, Bild, Titel, Lied) steht vollständig auf der ersten Seite
const { chromium, devices } = require('playwright');
(async () => {
  const [url, shot] = process.argv.slice(2);
  const b = await chromium.launch();
  const sizes = [['360x640', 360, 640, true], ['412x800', 412, 800, true], ['412x915', 412, 915, true], ['384x780', 384, 780, true],
    ['915x412', 915, 412, true], ['800x340', 800, 340, true], ['1280x860', 1280, 860, false], ['1024x768', 1024, 768, false], ['768x1024', 768, 1024, true]];
  for (const [name, w, h, touch] of sizes) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: touch, isMobile: touch, timezoneId: 'Europe/Berlin' });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) });
    await p.goto(url, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    const closed = await p.evaluate(() => { const c = document.getElementById('cover').getBoundingClientRect(), hi = document.querySelector('.hint').getBoundingClientRect();
      return { coverBottom: Math.round(c.bottom), hintBottom: Math.round(hi.bottom), ih: innerHeight, sw: document.documentElement.scrollWidth } });
    await p.evaluate(() => openBook()); await p.waitForTimeout(1500);
    const res = await p.evaluate(() => {
      const out = { pages: pages.length, L: [L.pw, L.ph, L.fs, L.spread ? 'spread' : 'single'], problems: [] };
      const stepX = L.tw + L.cg;
      for (let i = 0; i <= maxPos(); i += (L.spread ? 2 : 1)) {
        render(i);
        if (document.documentElement.scrollWidth > innerWidth) out.problems.push('overflowX@' + i);
        document.querySelectorAll('#pages .pc').forEach(pc => { if (pc.scrollHeight > pc.clientHeight + 1) out.problems.push(`static ${pc.className} @${i}: ${pc.scrollHeight}>${pc.clientHeight}`) });
        const bk = document.getElementById('book').getBoundingClientRect();
        if (bk.bottom > innerHeight + 1 || bk.right > innerWidth + 1) out.problems.push('book outside viewport @' + i);
      }
      for (const [sec, f] of FLOW) {
        if (!sections().includes(sec) || sec === 'letter' || sec.endsWith('t')) continue;
        // Kopf in Spalte 0?
        const host = document.createElement('div'); host.className = 'measure'; host.lang = 'de'; document.body.append(host);
        const el = f.el.cloneNode(true); el.style.transform = ''; host.append(el);
        const r = el.getBoundingClientRect(), hd = el.querySelector('.opener'), hr = hd.getBoundingClientRect();
        if (hr.right - r.left > L.tw + 2 || hr.height > L.th) out.problems.push(`opener ${sec} spans pages`);
        host.remove();
      }
      return out;
    });
    console.log(name, JSON.stringify({ closed, ...res }), errs.length ? 'ERRORS: ' + errs.join(' | ') : 'no errors');
    if (shot) { await p.evaluate(() => goToc()); await p.waitForTimeout(900); await p.screenshot({ path: `${shot}-${name}-toc.png` });
      await p.evaluate(() => goChapter(7)); await p.waitForTimeout(900); await p.screenshot({ path: `${shot}-${name}-ch7.png` }); }
    await ctx.close();
  }
  await b.close();
})();
