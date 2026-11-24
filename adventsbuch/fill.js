// Wie voll sind die Seiten? node fill.js <url> [WxH ...]
// Listet leere Seiten und Seiten, die zu weniger als 40 % gefüllt sind.
const { chromium } = require('playwright');
(async () => {
  const [url, ...sizes] = process.argv.slice(2);
  const b = await chromium.launch();
  for (const size of (sizes.length ? sizes : ['412x880', '915x412', '1280x860'])) {
    const [w, h] = size.split('x').map(Number);
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto(url, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => openBook()); await p.waitForTimeout(1500); await p.evaluate(() => setAllSeals(true));
    const r = await p.evaluate(() => {
      const step = L.tw + L.cg, res = [];
      const host = div('measure'); host.lang = 'de'; document.body.append(host);
      const colFill = {};
      const secs = [...new Set(pages.filter(d => d.k === 'flow').map(d => d.sec))];
      for (const sec of secs) {
        const el = FLOW.get(sec).el; el.style.transform = ''; host.append(el);
        const r0 = el.getBoundingClientRect(), bottoms = {};
        const add = rc => { if (!rc.width && !rc.height) return; const c = Math.floor((rc.left - r0.left + 2) / step); bottoms[c] = Math.max(bottoms[c] || 0, rc.bottom - r0.top); };
        const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        while (tw.nextNode()) { if (!tw.currentNode.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(tw.currentNode); for (const rc of rg.getClientRects()) add(rc); }
        el.querySelectorAll('img,svg,input,button,.song,.doc').forEach(x => { for (const rc of x.getClientRects()) add(rc); });
        colFill[sec] = bottoms; el.remove();
      }
      host.remove();
      pages.forEach((d, i) => {
        let fill = null;
        if (d.k === 'flow') fill = (colFill[d.sec][d.col] || 0) / L.th;
        else if (d.k === 'blank') fill = 0;
        if (fill !== null && fill < 0.4) res.push(`${i}:${d.k}${d.sec ? ' ' + d.sec + '/' + d.col : ''} ${(fill * 100).toFixed(0)}%`);
      });
      return { pages: pages.length, blank: pages.filter(d => d.k === 'blank').length, low: res };
    });
    console.log(size, 'Seiten', r.pages, 'leer', r.blank, 'unter 40 %:', r.low.length);
    console.log('  ' + r.low.join(' | '));
    await p.close();
  }
  await b.close();
})();
