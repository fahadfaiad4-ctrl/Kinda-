const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(__dirname, 'borders.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  for (let i = 1; i <= 6; i++) await (await p.$('#s' + i)).screenshot({ path: `out/kinda-borders-0${i}.png` });
  await b.close();
})();
