(() => {
  const els = [...document.querySelectorAll('main h1, main h2, main h3, main h4, main p, main li, footer p, footer li, .hero .lede')]
    .filter(e => e.offsetParent && e.textContent.trim() && !e.querySelector('p, li, h2, h3') && !e.closest('.stat-value, [aria-hidden="true"]'));
  const out = [];
  els.forEach(e => {
    const walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    const words = []; let n;
    while ((n = walker.nextNode())) {
      const re = /\S+/g; let m;
      while ((m = re.exec(n.data))) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const b = r.getClientRects()[0]; if (b) words.push({ w: m[0], top: Math.round(b.top), l: b.left, r: b.right }); }
    }
    if (words.length < 3) return;
    const lines = []; words.forEach(w => { const L = lines.find(x => Math.abs(x.top - w.top) < 6); if (L) { L.ws.push(w); } else lines.push({ top: w.top, ws: [w] }); });
    if (lines.length < 2) return;
    lines.sort((a, b) => a.top - b.top);
    const widths = lines.map(L => Math.max(...L.ws.map(w => w.r)) - Math.min(...L.ws.map(w => w.l)));
    const max = Math.max(...widths);
    lines.forEach((L, i) => {
      const nextBreak = i < lines.length - 1;
      const forced = false;
      const short = L.ws.length === 1 && widths[i] < max * 0.45;
      if (short) out.push(`${e.tagName}: "${e.textContent.trim().replace(/\s+/g,' ').slice(0,70)}" → line ${i+1}/${lines.length} = "${L.ws.map(w=>w.w).join(' ')}"`);
    });
  });
  return out;
})()
