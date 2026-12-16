
/* Line breaks: keep the last two words of every heading, paragraph and list item together (non-breaking space),
   so no single word is ever left alone on the last line. Runs first, before the heading animation reads the text. */
(function () {
  document.querySelectorAll('main h1, main h2, main h3, main h4, main p, main li, footer p, footer li').forEach(el => {
    if (el.closest('.stat-value') || el.querySelector('p, li, h2, h3, ul')) return;
    const words = el.textContent.trim().split(/\s+/);
    if (words.length < 4) return;
    const texts = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (n.data.trim()) texts.push(n);
    const last = texts[texts.length - 1]; if (!last) return;
    const t = last.data.replace(/\s+$/, ''), i = t.lastIndexOf(' '), j = t.lastIndexOf(' ', i - 1);
    if (i > 0 && t.length - (j + 1) <= 20) last.data = t.slice(0, i) + '\u00a0' + t.slice(i + 1) + last.data.slice(t.length);
  });
})();
/* Primary menu: click (all devices) or hover (mouse) opens one panel at a time; Esc / outside click closes */
(function () {
  const triggers = [...document.querySelectorAll('.nav-trigger[aria-controls]')];
  const canHover = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1440px)');   // hover-open only for the wide desktop menu
  let closeTimer;

  function setOpen(btn, open) {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  }
  function closeAll(except) {
    triggers.forEach(t => { if (t !== except) setOpen(t, false); });
  }

  triggers.forEach(btn => {
    const item = btn.closest('.nav-item');
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      closeAll(btn); setOpen(btn, open);
    });
    item.addEventListener('mouseenter', () => {
      if (!canHover.matches) return;
      clearTimeout(closeTimer); closeAll(btn); setOpen(btn, true);
    });
    item.addEventListener('mouseleave', () => {
      if (!canHover.matches) return;
      closeTimer = setTimeout(() => setOpen(btn, false), 180);
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = triggers.find(t => t.getAttribute('aria-expanded') === 'true');
    if (open) { setOpen(open, false); open.focus(); }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-item')) closeAll();
  });
})();
/* Platform infographic, phone: copy the stack three times, one per layer group, each scaled to its column */
(function () {
  const ig = document.querySelector('.ig'); const stack = ig && ig.querySelector('.ig-sticky > .ig-stack');
  if (!stack) return;
  const parts = [['flow', '.ig-workflows', 523], ['core', '.ig-intel', 523], ['base', '.ig-foundation', 513]].map(([k, before, w]) => {
    const part = document.createElement('div');
    part.className = 'ig-part ig-part--' + k; part.setAttribute('aria-hidden', 'true');
    const copy = stack.cloneNode(true); copy.querySelectorAll('[data-key]').forEach(n => n.removeAttribute('data-key'));
    part.appendChild(copy); ig.insertBefore(part, ig.querySelector(before)); return [part, w];
  });
  const fit = () => parts.forEach(([part, w]) => { if (part.clientWidth) part.style.setProperty('--ps', part.clientWidth / w); });
  fit(); window.addEventListener('resize', fit);
  if ('IntersectionObserver' in window) {   // each image plays its layer drop as soon as it is on screen, not when the whole diagram is
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15 });
    parts.forEach(([part]) => io.observe(part));
  } else parts.forEach(([part]) => part.classList.add('is-in'));
})();
/* Platform infographic, tablet: sticky scroll. Scale the pinned stack to its 5 columns, then build it layer by layer:
   each layer's progress follows its topic on the right (tiles → their workflow, glass layers → their intelligence item, base → foundation). */
(function () {
  const ig = document.querySelector('.ig'); const wrap = ig && ig.querySelector('.ig-sticky');
  if (!wrap) return;
  const stack = wrap.querySelector('.ig-stack');
  const tab = matchMedia('(min-width: 768px) and (max-width: 1199.98px)');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const pairs = [...stack.querySelectorAll('[data-layer]')].map(layer => {
    const k = layer.dataset.key;
    if (layer.dataset.layer === '4') return [layer, ig, .95, .15];   // top tiles: in as soon as the diagram comes on screen, no empty frame
    return [layer, (k && ig.querySelector(`.ig-col li[data-key="${k}"]`)) || ig.querySelector('.ig-foundation'), .75, .25];
  });
  const fit = () => {
    if (!tab.matches) { wrap.style.removeProperty('--z'); wrap.style.removeProperty('--sh'); return; }
    const cs = getComputedStyle(ig), gap = parseFloat(cs.columnGap) || 0;
    const col = (ig.clientWidth - 11 * gap) / 12 * 5 + 4 * gap, z = col / 523;
    wrap.style.setProperty('--z', z); wrap.style.setProperty('--sh', (720 * z) + 'px');
  };
  let raf = 0;
  const update = () => {
    raf = 0;
    if (!tab.matches || still.matches) { pairs.forEach(([l]) => l.style.removeProperty('--p')); return; }
    const vh = window.innerHeight;
    pairs.forEach(([layer, topic, at, len]) => {
      const p = Math.min(1, Math.max(0, (vh * at - topic.getBoundingClientRect().top) / (vh * len)));
      layer.style.setProperty('--p', p.toFixed(3));
    });
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
  fit(); update();
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', () => { fit(); queue(); });
  tab.addEventListener('change', () => { fit(); queue(); });
})();
/* Hamburger (below 1440px): opens the menu as a full-height panel under the header */
(function () {
  const header = document.querySelector('.site-header');
  const btn = document.querySelector('.menu-toggle');
  if (!header || !btn) return;
  const wide = matchMedia('(min-width: 1440px)');
  const setH = () => header.style.setProperty('--hdr', header.getBoundingClientRect().bottom + 'px');
  const set = open => {
    header.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) setH();
    else document.querySelectorAll('.nav-trigger[aria-expanded="true"]').forEach(t => t.click());
  };
  btn.addEventListener('click', e => { e.stopPropagation(); set(!header.classList.contains('menu-open')); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('menu-open')) { set(false); btn.focus(); } });
  window.addEventListener('resize', () => { if (header.classList.contains('menu-open')) setH(); });
  wide.addEventListener('change', () => { if (wide.matches) set(false); });
})();
/* Footer on phones: link groups open and close; on larger screens they are always open */
(function () {
  const phone = matchMedia('(max-width: 767.98px)');
  const cols = [...document.querySelectorAll('.footer-col.is-acc')];
  const sync = () => cols.forEach(col => {
    const b = col.querySelector('.footer-toggle');
    if (phone.matches) { b.removeAttribute('tabindex'); b.setAttribute('aria-expanded', String(col.classList.contains('is-open'))); }
    else { b.setAttribute('tabindex', '-1'); b.removeAttribute('aria-expanded'); }
  });
  cols.forEach(col => col.querySelector('.footer-toggle').addEventListener('click', () => {
    if (!phone.matches) return;
    col.classList.toggle('is-open'); sync();
  }));
  phone.addEventListener('change', sync); sync();
})();
/* Menu: hide on scroll down, reveal (with glass) on scroll up */
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const DELTA = 8;                        // ignore tiny scroll jitters
  let lastY = window.scrollY, ticking = false;
  const closeMenus = () => document.querySelectorAll('.nav-trigger[aria-expanded="true"]').forEach(t => t.click());
  const update = () => {
    if (header.classList.contains('menu-open')) { ticking = false; return; }   // the open menu stays put
    const y = Math.max(window.scrollY, 0);
    const h = header.offsetHeight;
    const atTop = y <= h;
    if (atTop) {
      header.classList.remove('is-hidden', 'is-glass');                 // normal state at the top
    } else if (y > lastY + DELTA) {
      if (!header.classList.contains('is-hidden')) { closeMenus(); header.classList.add('is-hidden'); }   // scrolling down
    } else if (y < lastY - DELTA) {
      header.classList.remove('is-hidden'); header.classList.add('is-glass');                          // scrolling up
    }
    if (Math.abs(y - lastY) > DELTA || atTop) lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));   // keyboard users can always reach it
  update();
})();

/* Case studies: image + text act as one card. Hover either part -> image zooms, CTA shows its hover state.
   Clicking the image or the text follows the story's link. */
(function () {
  const parts = [...document.querySelectorAll('.news-grid [data-story]')];
  const byStory = id => parts.filter(p => p.dataset.story === id);
  const linkOf = id => byStory(id).map(p => p.querySelector('.news-link')).find(Boolean);
  const set = (id, on) => {
    byStory(id).forEach(p => p.classList.toggle('is-hover', on));
    const link = linkOf(id); if (link) link.classList.toggle('is-hover', on);
  };
  parts.forEach(p => {
    const id = p.dataset.story;
    p.addEventListener('mouseenter', () => set(id, true));
    p.addEventListener('mouseleave', () => set(id, false));
    p.addEventListener('click', e => { if (!e.target.closest('a')) linkOf(id)?.click(); });
  });
  document.querySelectorAll('.news-link').forEach(link => {
    const id = link.closest('[data-story]').dataset.story;
    link.addEventListener('focus', () => set(id, true));
    link.addEventListener('blur', () => set(id, false));
  });
})();

/* News carousel (phone): progress line follows the scroll; buttons move one story at a time */
(function () {
  const grid = document.getElementById('news-grid'); const nav = document.querySelector('.news-nav');
  if (!grid || !nav) return;
  const bar = nav.querySelector('.news-progress span'), prev = nav.querySelector('.news-btn--prev'), next = nav.querySelector('.news-btn--next');
  const step = () => { const c = grid.querySelector('.news-card'); return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(grid).columnGap || 0) : grid.clientWidth; };
  const update = () => {
    const max = grid.scrollWidth - grid.clientWidth;
    bar.style.setProperty('--np', (max > 0 ? (grid.scrollLeft + grid.clientWidth) / grid.scrollWidth * 100 : 100) + '%');
    prev.disabled = grid.scrollLeft <= 2; next.disabled = grid.scrollLeft >= max - 2;
  };
  prev.addEventListener('click', () => grid.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => grid.scrollBy({ left: step(), behavior: 'smooth' }));
  grid.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update); update();
})();

/* Stats: slot-machine digit roll, triggered once when the stats row is on screen */
(function () {
  const stats = document.querySelector('.stats');
  if (!stats) return;
  const LEAD = [0, 1, 2, 3];                         // every digit rolls 0, 1, 2, 3, then lands on its value
  stats.querySelectorAll('.stat-value').forEach(el => {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    let col = 0;
    el.innerHTML = [...text].map(ch => {
      const delay = `--roll-delay:${(col++ * 0.12).toFixed(2)}s`;
      if (!/[0-9]/.test(ch)) return `<span class="roll-suffix" style="--roll-delay:${(col * 0.12 + 0.6).toFixed(2)}s" aria-hidden="true">${ch}</span>`;
      const d = +ch, cells = [];
      LEAD.concat(d).forEach(n => cells.push(`<span>${n}</span>`));
      return `<span class="roll" aria-hidden="true"><span class="roll-ghost">${ch}</span>` +
             `<span class="roll-strip" style="${delay};--roll-to:-${LEAD.length}em">${cells.join('')}</span></span>`;
    }).join('');
  });
  const start = () => stats.classList.add('is-rolled');
  if (!('IntersectionObserver' in window)) return start();
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { start(); io.disconnect(); }
  }, { threshold: 0.35 });
  io.observe(stats);
})();

/* Headings: split into the lines as they wrap, then reveal line by line (rise 20px + fade, soft spring).
   Timing follows Figma's "each line" model: 1200ms total, each line = 1200 / (1 + 0.2·(n−1)), staggered by 20% of that.
   The hero plays on load; every other heading plays the first time it scrolls into view. */
(function () {
  const heads = [...document.querySelectorAll('.split-head')];
  if (!heads.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { heads.forEach(h => h.classList.add('is-split')); return; }

  const TOTAL = 1200;
  function play(h) {
    const original = h.innerHTML;
    // 1. flatten into word spans, keeping each word's style class, real spaces, and visible line breaks
    const frag = document.createDocumentFragment();
    const addText = (text, cls) => text.split(/([ \t\n]+)/).forEach(part => {
      if (!part) return;
      if (/^[ \t\n]+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
      const w = document.createElement('span'); w.className = ('w ' + cls).trim(); w.textContent = part; frag.appendChild(w);
    });
    h.childNodes.forEach(n => {
      if (n.nodeType === 3) return addText(n.textContent, '');
      if (n.nodeType !== 1) return;
      const disp = getComputedStyle(n).display;
      if (n.tagName === 'BR') { if (disp !== 'none') frag.appendChild(document.createElement('br')); return; }
      if (disp === 'block') frag.appendChild(document.createElement('br'));          // e.g. a bold phrase set on its own line
      addText(n.textContent, n.className);
    });
    h.textContent = ''; h.appendChild(frag);
    // 2. group nodes by the line they landed on (spaces travel with their words, so "trust" + "." stay joined)
    const lines = []; let top = null;
    [...h.childNodes].forEach(node => {
      if (node.nodeName === 'BR') return;                                   // line blocks replace the breaks
      if (node.nodeType === 1 && node.offsetTop !== top) {
        const prev = lines[lines.length - 1];
        if (prev && prev.length && prev[prev.length - 1].nodeType === 3) prev.pop();   // drop the space at the line end
        lines.push([]); top = node.offsetTop;
      }
      if (lines.length) lines[lines.length - 1].push(node);
    });
    // 3. rebuild as line blocks with Figma timing
    const n = lines.length, dur = TOTAL / (1 + 0.2 * (n - 1)), step = dur * 0.2;
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    h.textContent = '';
    lines.forEach((ws, i) => {
      const ln = document.createElement('span'); ln.className = 'ln';
      const inner = document.createElement('span'); inner.className = 'ln-in';
      inner.style.setProperty('--ln-dur', dur.toFixed(0) + 'ms');
      inner.style.setProperty('--ln-delay', (i * step).toFixed(0) + 'ms');
      ws.forEach(node => inner.appendChild(node));
      ln.appendChild(inner); h.appendChild(ln);
    });
    h.classList.add('is-split');
    // 4. hand back the original markup so the heading re-wraps normally on resize
    setTimeout(() => { h.innerHTML = original; h.removeAttribute('aria-label'); }, TOTAL + 200);
  }

  const hero = document.querySelector('.hero .split-head');
  if (hero) play(hero);
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { io.unobserve(e.target); play(e.target); }
  }), { threshold: 0.4 });
  heads.filter(h => h !== hero).forEach(h => io.observe(h));
})();

/* Body text: every text block in the page sections rises and fades in as one block when it scrolls into view.
   Blocks visible together start together. Classes are removed afterwards so hover styles work as before. */
(function () {
  const main = document.querySelector('main');
  if (!main || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const SKIP = '.rb, section[aria-label="RAAPID by the numbers"], .ticker-wrap, .ig, .split-head'
    + (matchMedia('(max-width: 767.98px)').matches ? ', .news-grid' : '');   // phone carousel: cards swiped in already show their text
  const all = [...main.querySelectorAll('p, h3, h4, li, blockquote, figcaption')]
    .filter(el => !el.closest(SKIP) && el.textContent.trim());
  const blocks = all.filter(el => !all.some(o => o !== el && el.contains(o)));   // innermost text blocks only
  const done = el => el.addEventListener('animationend', () => el.classList.remove('rv', 'is-in'), { once: true });
  const show = el => { el.classList.add('is-in'); done(el); };
  const hero = main.querySelector('.hero');
  blocks.forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { io.unobserve(e.target); show(e.target); }
  }), { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
  blocks.forEach(el => (hero && hero.contains(el)) ? show(el) : io.observe(el));
})();

/* Platform infographic: layers drop into place, top first, when the diagram scrolls into view */
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.ig').forEach(ig => {
  ig.classList.add('ig-anim');
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) {
      ig.classList.add('is-in'); io.disconnect();
      setTimeout(() => ig.classList.add('ig-done'), 2200);    /* entrance finished: hover transitions take over */
    }
  }, { threshold: 0.3 });
  io.observe(ig);
  });
})();

/* Platform infographic: hovering a layer (or its list item) opens that item's description */
(function () {
  document.querySelectorAll('.ig').forEach(ig => {
  if (!ig.classList.contains('ig-anim')) ig.classList.add('ig-done');
  let current = null;
  const set = key => {
    if (key === current) return;
    current = key;
    ig.querySelectorAll('[data-key].is-active').forEach(el => el.classList.remove('is-active'));
    if (key) ig.querySelectorAll(`[data-key="${key}"]`).forEach(el => el.classList.add('is-active'));
  };
  ig.addEventListener('pointerover', e => {
    const el = e.target.closest('.ig-face, .ig-col li');
    set(el ? el.closest('[data-key]').dataset.key : null);
  });
  ig.addEventListener('pointerleave', () => set(null));
  });
})();


;

/* Utility search: open/close the field inside the indigo strip */
(function () {
  const form = document.querySelector('.util-search');
  if (!form) return;
  const input = form.querySelector('.util-search-input'), toggle = form.querySelector('.search-toggle'), bar = form.closest('.utility');
  const open = () => {
    form.classList.add('is-open'); bar.classList.add('is-searching');
    toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', 'Close search');
    input.tabIndex = 0; setTimeout(() => input.focus(), 50);
  };
  const close = (refocus) => {
    form.classList.remove('is-open'); bar.classList.remove('is-searching');
    toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open search');
    input.tabIndex = -1; input.value = '';
    if (refocus) toggle.focus();
  };
  toggle.addEventListener('click', () => form.classList.contains('is-open') ? close(true) : open());
  input.addEventListener('keydown', e => { if (e.key === 'Escape') close(true); });
  document.addEventListener('click', e => { if (form.classList.contains('is-open') && !form.contains(e.target) && !input.value) close(false); });
  form.addEventListener('submit', e => { e.preventDefault(); /* hook up to the site search when it exists */ });
})();

;

/* Full-screen hero: measure the header so header + hero exactly fill the window */
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const set = () => document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  set();
  window.addEventListener('resize', set);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(set);
})();

;

/* Testimonial gallery + insights carousel (.tg), as on the T2 Providers page */
(function () {
  document.querySelectorAll('.tg:not(.tg--fade)').forEach(tg => {
    const track = tg.querySelector('.tg-track'), prev = tg.querySelector('.tg-btn--prev'), next = tg.querySelector('.tg-btn--next');
    const bar = tg.querySelector('.tg-progress span');
    const step = () => { const c = track.querySelector('.tg-card'); return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth; };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      tg.classList.toggle('is-static', max <= 2);
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      const w = track.clientWidth / track.scrollWidth;
      bar.style.setProperty('--tg-w', (w * 100) + '%');
      bar.style.setProperty('--tg-x', (max > 0 ? (track.scrollLeft / max) * (1 - w) * 100 : 0) + '%');
      const count = tg.querySelector('.tg-count');
      if (count) { const n = track.querySelectorAll('.tg-card').length, i = Math.min(n, Math.round(track.scrollLeft / step()) + 1); count.innerHTML = `<b>${String(i).padStart(2, '0')}</b> / ${String(n).padStart(2, '0')}`; }
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
    next.addEventListener('click', () => track.scrollBy({ left: step() }));
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
    });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('.tg-track').forEach(t => t.style.scrollBehavior = 'auto');
})();
/* Insight cards: the whole card opens its article */
document.querySelectorAll('.ins-card').forEach(c => c.addEventListener('click', e => { if (!e.target.closest('a')) c.querySelector('.ins-link').click(); }));
/* Form: design only for now, so submitting does nothing */
(function () { const f = document.querySelector('.demo-form'); if (f) f.addEventListener('submit', e => e.preventDefault()); })();
/* Testimonials (T2 single panel): the arrows swap the quote in place; 01 / 02 and the progress line follow; arrows disable at the ends */
(function () {
  document.querySelectorAll('.tg--fade').forEach(tg => {
    const cards = [...tg.querySelectorAll('.tg-card')], n = cards.length;
    const prev = tg.querySelector('.tg-btn--prev'), next = tg.querySelector('.tg-btn--next');
    const bar = tg.querySelector('.tg-progress span'), count = tg.querySelector('.tg-count'), track = tg.querySelector('.tg-track');
    let i = 0;
    const show = k => {
      i = Math.max(0, Math.min(n - 1, k));
      cards.forEach((c, j) => { c.classList.toggle('is-active', j === i); c.setAttribute('aria-hidden', j === i ? 'false' : 'true'); });
      prev.disabled = i === 0; next.disabled = i === n - 1;
      const w = 1 / n;
      bar.style.setProperty('--tg-w', (w * 100) + '%');
      bar.style.setProperty('--tg-x', (n > 1 ? i / (n - 1) * (1 - w) * 100 : 0) + '%');
      if (count) count.innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b> / ${String(n).padStart(2, '0')}`;
    };
    prev.addEventListener('click', () => show(i - 1));
    next.addEventListener('click', () => show(i + 1));
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); }
    });
    show(0);
  });
})();

/* T3 workflow infographic: connector lines drawn from the real positions; hover lifts the step's tile */
(function () {
  var ig = document.querySelector('.t3ig'); if (!ig) return;
  var svg = ig.querySelector('.t3ig-lines'), NS = 'http://www.w3.org/2000/svg';
  function pt(el) { var r = el.getBoundingClientRect(), o = ig.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, r: r.right - o.left, b: r.bottom - o.top, w: r.width }; }
  function add(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); svg.appendChild(e); }
  function dot(x, y) { add('circle', { cx: x, cy: y, r: 4 }); }
  function draw() {
    svg.innerHTML = '';
    if (!window.matchMedia('(min-width: 1200px)').matches) return;
    var R = 12, st = pt(ig.querySelector('.t3ig-stack'));
    var a = function (k) { return pt(ig.querySelector('[data-a="' + k + '"]')); };
    // left head -> platform layer (drops outside the stack, then runs in)
    var lh = pt(ig.querySelector('.t3ig-left .t3ig-h')), p = a('platform'), y0 = lh.b - 1, vx = st.x - 16;
    add('path', { d: 'M' + lh.r + ',' + y0 + ' H' + (vx - R) + ' Q' + vx + ',' + y0 + ' ' + vx + ',' + (y0 + R) + ' V' + (p.y - R) + ' Q' + vx + ',' + p.y + ' ' + (vx + R) + ',' + p.y + ' H' + p.x });
    dot(p.x, p.y);
    // right head -> step tiles
    var rh = pt(ig.querySelector('.t3ig-right .t3ig-h')), t = a('teams'), y1 = rh.b - 1, vx2 = st.r - 16;
    var r2 = Math.max(0, Math.min(R, (t.y - y1) / 2));   /* small drops get a smaller bend, never a kink */
    add('path', { d: 'M' + rh.x + ',' + y1 + ' H' + (vx2 + r2) + ' Q' + vx2 + ',' + y1 + ' ' + vx2 + ',' + (y1 + r2) + ' V' + (t.y - r2) + ' Q' + vx2 + ',' + t.y + ' ' + (vx2 - r2) + ',' + t.y + ' H' + t.x });
    dot(t.x, t.y);
    // outcome -> top of the stack
    var o = pt(ig.querySelector('.t3ig-out')), tp = a('top');
    add('path', { d: 'M' + tp.x + ',' + (o.b + 12) + ' V' + tp.y }); dot(tp.x, tp.y);
    // foundation tip -> Patient Data rule
    var tip = a('tip'), d = pt(ig.querySelector('.t3ig-data'));
    add('path', { d: 'M' + tip.x + ',' + (tip.y + 40) + ' V' + d.y }); dot(tip.x, tip.y + 40);
  }
  draw(); window.addEventListener('resize', draw); window.addEventListener('load', draw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  ig.querySelectorAll('.t3ig-list li').forEach(function (li) {
    var s = li.getAttribute('data-step'), tile = ig.querySelector('.t3ig-tile[data-step="' + s + '"]');
    function on() { ig.querySelectorAll('[data-step="' + s + '"]').forEach(function (e) { e.classList.add('is-active'); }); }
    function off() { ig.querySelectorAll('[data-step="' + s + '"]').forEach(function (e) { e.classList.remove('is-active'); }); }
    li.addEventListener('mouseenter', on); li.addEventListener('mouseleave', off);
  });
})();

;

(function(){ var w=document.querySelector('.pf-where'); if(!w) return; var o=['is-a','is-b'], i=0;
  w.addEventListener('click',function(e){ if(e.target.closest('a,button,details')) return; w.classList.remove(o[i]); i=(i+1)%2; w.classList.add(o[i]); w.title='Option '+(i?'B: image left, products right':'A: image on top')+' (click for next)'; }); })();

;

/* One Platform rows: on mouse devices a row opens on hover and closes when the pointer leaves; touch keeps tap to open */
(function(){ if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.sv-list .sv-open').forEach(function(d){
    var li=d.closest('li')||d;
    li.addEventListener('mouseenter',function(){ d.open=true; });
    li.addEventListener('mouseleave',function(){ d.open=false; });
    d.querySelector('summary').addEventListener('click',function(e){ e.preventDefault(); d.open=true; });
  }); })();

;

/* Comparison numbers roll like the stats row, once each option comes on screen */
(function(){ var LEAD=[0,1,2,3];
  document.querySelectorAll('.pf-nsai .ne-wrap, .pf-nsai .nd-wrap').forEach(function(wrap){
    wrap.querySelectorAll('.ne-val > span, .nd-val').forEach(function(el){
      var tn=[].find.call(el.childNodes,function(n){return n.nodeType===3 && n.textContent.trim();}); if(!tn) return;
      var text=tn.textContent.trim(), col=0, box=document.createElement('span'); box.setAttribute('aria-label',text);
      box.innerHTML=[].map.call(text,function(ch){ var delay='--roll-delay:'+(col++*0.12).toFixed(2)+'s';
        if(!/[0-9]/.test(ch)) return '<span class="roll-suffix" style="--roll-delay:'+(col*0.12+0.6).toFixed(2)+'s" aria-hidden="true">'+ch+'</span>';
        var cells=LEAD.concat(+ch).map(function(n){return '<span>'+n+'</span>';}).join('');
        return '<span class="roll" aria-hidden="true"><span class="roll-ghost">'+ch+'</span><span class="roll-strip" style="'+delay+';--roll-to:-'+LEAD.length+'em">'+cells+'</span></span>'; }).join('');
      el.replaceChild(box,tn); });
    if(!('IntersectionObserver' in window)) return wrap.classList.add('is-rolled');
    var io=new IntersectionObserver(function(es){ if(es.some(function(e){return e.isIntersecting;})){ wrap.classList.add('is-rolled'); io.disconnect(); } },{threshold:0, rootMargin:'0px 0px -25% 0px'});
    io.observe(wrap); }); })();

;

/* Option 4 plays once when about a third of the panel is in view; the band and footnote follow */
(function(){ var sec=document.querySelector('.pf-nsai'); if(!sec) return; document.querySelectorAll('.ne-x').forEach(function(x){
  function go(){ x.classList.add('is-rolled'); sec.classList.add('x-done'); }
  if(!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return go();
  var io=new IntersectionObserver(function(es){ if(es.some(function(e){return e.isIntersecting;})){ go(); io.disconnect(); } },{threshold:0, rootMargin:'0px 0px -25% 0px'});   /* starts once the panel's top passes three quarters of the screen, at any panel height */
  io.observe(x); }); })();

;

/* Capabilities band entry, adapted from the Hark Capital solutions list: the band scales from 95% to full bleed as it enters. */
(() => {
  const band = document.querySelector('.cap-band');
  if (!band || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight, top = band.getBoundingClientRect().top;
    const p = Math.min(1, Math.max(0, (vh - top) / (vh * .45)));
    band.style.setProperty('--cap-s', (.95 + .05 * p * (2 - p)).toFixed(4));   /* ease-out */
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
})();

/* Capabilities stack (adapted from the Clleancode cards): cards share the tallest card's height; while a card is pinned
   it eases back to 96% and its separator fades out as the next card slides over it. Pinning only at 768px+ wide and
   700px+ tall; the scale is skipped for reduced motion. */
(() => {
  const stack = document.querySelector('.cap-stack'), cards = stack ? [...stack.querySelectorAll('.cap-card')] : [];
  if (cards.length < 2) return;
  const pinned = matchMedia('(min-width: 768px) and (min-height: 700px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
  let ticking = false;
  const size = () => {
    stack.style.removeProperty('--cap-h');
    if (pinned.matches) stack.style.setProperty('--cap-h', Math.max(...cards.map(c => c.firstElementChild.offsetHeight)) + 'px');
    update();
  };
  const update = () => {
    ticking = false;
    cards.forEach((c, i) => {
      const next = cards[i + 1], inner = c.firstElementChild;
      if (!pinned.matches || !next) { inner.style.removeProperty('--cap-k'); inner.style.removeProperty('--cap-p'); return; }
      const stick = parseFloat(getComputedStyle(next).top) || 0;
      const p = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - stick) / c.offsetHeight));
      inner.style.setProperty('--cap-p', p.toFixed(3));
      if (still.matches) inner.style.removeProperty('--cap-k'); else inner.style.setProperty('--cap-k', (1 - .04 * p).toFixed(4));
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', size); addEventListener('load', size);
  pinned.addEventListener('change', size); still.addEventListener('change', update);
  if (document.fonts) document.fonts.ready.then(size);
  size();
})();

;

/* Comparison layout L4 (bento): plays once on view. */
(function(){ var sec=document.querySelector('.pf-nsai'); if(!sec) return; var el=sec.querySelector('.b8-wrap'); if(!el) return;
  if(!('IntersectionObserver' in window)) return el.classList.add('is-on');
  var io=new IntersectionObserver(function(es){ if(es.some(function(e){return e.isIntersecting;})){ el.classList.add('is-on'); io.disconnect(); } },{rootMargin:'0px 0px -20% 0px'}); io.observe(el); })();

;

/* Layout 8 dot visuals, drawn on canvas; they run only while on screen. nlp: a dot grid where matched rows light up and one stays empty;
   gen: a drifting cloud of probable dots; agt: task clusters passing pulses along links; rap: a turning globe of dots with a green-lit knowledge graph. */
(function(){
  var V='#5e58e0', V3='#d6d1f1', V4='#8e8ae9', G='#cede00', N='#21154a', N0='#21154a', GR='#d9d9d9';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setup(c){ var r=c.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,2); c.width=Math.max(1,r.width*d); c.height=Math.max(1,r.height*d); var x=c.getContext('2d'); x.setTransform(d,0,0,d,0,0); return {x:x,w:r.width,h:r.height}; }
  function rnd(i){ var t=Math.sin(i*127.1)*43758.5453; return t-Math.floor(t); }
  var draw={
    nlp:function(g,t){ var x=g.x,w=g.w,h=g.h, s=14, cols=Math.floor((w-24)/s), rows=Math.floor((h-24)/s), ox=(w-(cols-1)*s)/2, oy=(h-(rows-1)*s)/2, hit=[2,5,8], miss=11;
      x.clearRect(0,0,w,h); for(var r=0;r<rows;r++){ var on=hit.indexOf(r)>-1, prog=Math.min(1,Math.max(0,(t/1600)-hit.indexOf(r)*.35));
        for(var c=0;c<cols;c++){ var px=ox+c*s, py=oy+r*s, lit=on && c/cols<prog*.8+.1 && c>1;
          if(r===miss && c>1 && c<cols*.7){ x.strokeStyle=V4; x.lineWidth=1; x.beginPath(); x.arc(px,py,2.6,0,7); x.stroke(); continue; }
          x.fillStyle= lit? V : GR; x.beginPath(); x.arc(px,py, lit?3:1.8,0,7); x.fill(); } } },
    gen:function(g,t){ var x=g.x,w=g.w,h=g.h; x.clearRect(0,0,w,h); for(var i=0;i<260;i++){ var a=rnd(i)*6.283, rr=Math.pow(rnd(i+9),.6)*Math.min(w,h)*.42,
        px=w/2+Math.cos(a+t*.00012*(1+rnd(i+3)))*rr*1.25, py=h/2+Math.sin(a+t*.00012*(1+rnd(i+3)))*rr*.8, p=rnd(i+5), flick=.55+.45*Math.sin(t*.002+i);
        x.globalAlpha= p>.8? flick : .35+p*.5; x.fillStyle= p>.85? V : (p>.5? V4 : V3); x.beginPath(); x.arc(px,py, p>.85?2.8:1.8,0,7); x.fill(); } x.globalAlpha=1; },
    agt:function(g,t){ var x=g.x,w=g.w,h=g.h; x.clearRect(0,0,w,h); var hubs=[[.22,.3],[.5,.62],[.78,.32],[.32,.8],[.72,.82]].map(function(p){return [p[0]*w,p[1]*h];});
      var links=[[0,1],[1,2],[1,3],[1,4],[0,3],[2,4]]; x.strokeStyle=V3; x.lineWidth=1; links.forEach(function(l){ x.beginPath(); x.moveTo(hubs[l[0]][0],hubs[l[0]][1]); x.lineTo(hubs[l[1]][0],hubs[l[1]][1]); x.stroke(); });
      hubs.forEach(function(hb,j){ for(var i=0;i<26;i++){ var a=rnd(i+j*50)*6.283, rr=6+rnd(i+j*50+7)*18; x.fillStyle= rnd(i+j)>.7? V : V4; x.globalAlpha=.8; x.beginPath(); x.arc(hb[0]+Math.cos(a)*rr, hb[1]+Math.sin(a)*rr, 1.8,0,7); x.fill(); } }); x.globalAlpha=1;
      links.forEach(function(l,k){ var u=((t*.0004)+k*.17)%1, A=hubs[l[0]], B=hubs[l[1]]; x.fillStyle=V; x.beginPath(); x.arc(A[0]+(B[0]-A[0])*u, A[1]+(B[1]-A[1])*u, 3,0,7); x.fill(); });
      var bad=hubs[4]; x.strokeStyle='#6b6b6b'; x.setLineDash([3,3]); x.beginPath(); x.arc(bad[0],bad[1],26,0,7); x.stroke(); x.setLineDash([]); },
    rap3:function(g,t){ var x=g.x,w=g.w,h=g.h; x.clearRect(0,0,w,h);
      var P=9000, u=(t%P)/P, cols=20, rows=14, gs=Math.min(w*.56/cols, h*.84/rows), gx0=w*.38, gy0=(h-(rows-1)*gs)/2, n=cols*rows;
      function ease(v){ v=Math.max(0,Math.min(1,v)); return v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2; }
      var path=[[2,11],[4,10],[6,10],[8,8],[10,8],[12,6],[14,6],[16,4],[18,3]];
      function onPath(c,r){ for(var i=0;i<path.length;i++) if(path[i][0]===c&&path[i][1]===r) return i; return -1; }
      var back=u>.88? ease((u-.88)/.12):0;
      for(var i=0;i<n;i++){ var c=i%cols, r=Math.floor(i/cols);
        var a=rnd(i)*6.283, rr=Math.pow(rnd(i+7),.55)*Math.min(w*.2,h*.44), drift=t*.0003*(rnd(i+3)-.5);
        var cx=w*.2+Math.cos(a+drift)*rr*1.1, cy=h*.5+Math.sin(a+drift)*rr;
        var tx=gx0+c*gs, ty=gy0+r*gs, k=ease((u-.12-rnd(i+11)*.18)/.3)*(1-back);
        var px=cx+(tx-cx)*k, py=cy+(ty-cy)*k, pi=onPath(c,r), lit=pi>-1 && u>.5+pi*.035 && u<.9;
        x.globalAlpha= k>.95? .9 : .45+.45*rnd(i+5);
        x.fillStyle= lit? G : (k>.95? V3 : (rnd(i+5)>.7? V4 : V3));
        x.beginPath(); x.arc(px,py, lit? 3.8 : (k>.95? 2.2 : 1.8+rnd(i+9)),0,7); x.fill();
        if(lit){ x.globalAlpha=.35; x.strokeStyle=G; x.beginPath(); x.arc(px,py,7,0,7); x.stroke(); } }
      x.globalAlpha=1;
      if(u>.55 && u<.9){ var m=Math.min(path.length, Math.floor((u-.5)/.035)+1); x.strokeStyle=G; x.lineWidth=1.4; x.setLineDash([4,3]); x.beginPath();
        for(var j=0;j<m;j++){ var px2=gx0+path[j][0]*gs, py2=gy0+path[j][1]*gs; if(j===0) x.moveTo(px2,py2); else x.lineTo(px2,py2); } x.stroke(); x.setLineDash([]); }
      if(u>.8 && u<.92){ var e=path[path.length-1], ox=gx0+e[0]*gs+gs*1.4, oy=gy0+e[1]*gs, s2=10*Math.min(1,(u-.8)/.04);
        x.fillStyle=G; x.fillRect(ox-s2,oy-s2,s2*2,s2*2); x.strokeStyle=N0; x.lineWidth=2; x.beginPath(); x.moveTo(ox-s2*.5,oy); x.lineTo(ox-s2*.1,oy+s2*.4); x.lineTo(ox+s2*.55,oy-s2*.4); x.stroke(); } },
    rap2:function(g,t){ var x=g.x,w=g.w,h=g.h; x.clearRect(0,0,w,h); var P=7000, u=(t%P)/P;
      var K=Math.min(1.9,Math.max(1,w/320)), rows=[], dx=w*.06, dy=h*.2; for(var r=0;r<6;r++) for(var c=0;c<8;c++) rows.push([dx+c*9*K, dy+r*(h*.12), r]);
      var hitRow=3;
      rows.forEach(function(p){ var hit=p[2]===hitRow && u>.78; x.fillStyle= hit? G : 'rgba(214,209,241,.55)'; x.beginPath(); x.arc(p[0],p[1], (hit?2.6:1.6)*K,0,7); x.fill(); });
      var N=[[.44,.28],[.44,.72],[.57,.16],[.57,.5],[.57,.84],[.70,.34],[.70,.66]].map(function(q){return [q[0]*w,q[1]*h];}), L=[[0,2],[0,3],[1,3],[1,4],[2,5],[3,5],[3,6],[4,6]], O=[w*.88,h*.5];
      x.lineWidth=1; L.forEach(function(l){ x.strokeStyle='rgba(142,138,233,.45)'; x.beginPath(); x.moveTo(N[l[0]][0],N[l[0]][1]); x.lineTo(N[l[1]][0],N[l[1]][1]); x.stroke(); });
      [5,6].forEach(function(k){ x.strokeStyle='rgba(142,138,233,.45)'; x.beginPath(); x.moveTo(N[k][0],N[k][1]); x.lineTo(O[0],O[1]); x.stroke(); });
      if(u<.4){ for(var i=0;i<12;i++){ var src=rows[(i*7)%rows.length], dst=N[i%2], v=Math.min(1,Math.max(0,(u-i*.012)/.3)); if(v<=0||v>=1) continue;
        x.fillStyle=V3; x.beginPath(); x.arc(src[0]+(dst[0]-src[0])*v, src[1]+(dst[1]-src[1])*v, 2*K,0,7); x.fill(); } }
      N.forEach(function(p,k){ var on=u>.32+k*.05; x.fillStyle= on? G : V4; x.beginPath(); x.arc(p[0],p[1], (on?5:4)*K,0,7); x.fill(); if(on){ x.strokeStyle='rgba(206,222,0,.3)'; x.beginPath(); x.arc(p[0],p[1],9*K,0,7); x.stroke(); } });
      var ok=u>.7; x.fillStyle= ok? G : 'rgba(142,138,233,.5)'; x.fillRect(O[0]-12*K,O[1]-12*K,24*K,24*K);
      if(ok){ x.strokeStyle=N0; x.lineWidth=2.2; x.beginPath(); x.moveTo(O[0]-6*K,O[1]); x.lineTo(O[0]-1*K,O[1]+5*K); x.lineTo(O[0]+7*K,O[1]-5*K); x.stroke(); }
      if(u>.72){ var path=[O,N[5],N[3],N[0],[rows[hitRow*8+7][0],rows[hitRow*8+7][1]]], seg=Math.min(1,(u-.72)/.2)*(path.length-1);
        x.strokeStyle=G; x.lineWidth=1.4; x.setLineDash([4,3]); x.beginPath(); x.moveTo(path[0][0],path[0][1]);
        for(var j=1;j<path.length;j++){ var f=Math.min(1,seg-(j-1)); if(f<=0) break; var A=path[j-1],B=path[j]; x.lineTo(A[0]+(B[0]-A[0])*f, A[1]+(B[1]-A[1])*f); }
        x.stroke(); x.setLineDash([]); } },
    rap:function(g,t){ var x=g.x,w=g.w,h=g.h; x.clearRect(0,0,w,h); var R=Math.min(w,h)*.44, cx=w*.55, cy=h*.52, n=1800; var gl=x.createRadialGradient(cx,cy,R*.2,cx,cy,R*1.3); gl.addColorStop(0,'rgba(94,88,224,.45)'); gl.addColorStop(1,'rgba(94,88,224,0)'); x.fillStyle=gl; x.fillRect(0,0,w,h); var rot=t*.00012, tilt=.35, pts=[];
      for(var i=0;i<n;i++){ var y=1-2*(i+.5)/n, r=Math.sqrt(1-y*y), th=i*2.39996+rot, X=Math.cos(th)*r, Z=Math.sin(th)*r, Y=y*Math.cos(tilt)-Z*Math.sin(tilt), Z2=y*Math.sin(tilt)+Z*Math.cos(tilt);
        pts.push([cx+X*R, cy+Y*R, Z2]); }
      pts.forEach(function(p,i){ var d=(p[2]+1)/2; x.globalAlpha=.15+d*.75; x.fillStyle= d>.5? V3 : V4; x.beginPath(); x.arc(p[0],p[1], .6+d*1.1,0,7); x.fill(); });
      var nodes=[300,420,560,690,820,950,1080,1210,1340]; x.globalAlpha=1; x.lineWidth=1.2;
      for(var k=0;k<nodes.length-1;k++){ var A=pts[nodes[k]], B=pts[nodes[k+1]]; if(A[2]<-.1||B[2]<-.1) continue; x.strokeStyle='rgba(206,222,0,.55)'; x.beginPath(); x.moveTo(A[0],A[1]); x.quadraticCurveTo((A[0]+B[0])/2,(A[1]+B[1])/2-18,B[0],B[1]); x.stroke(); }
      nodes.forEach(function(i){ var p=pts[i]; if(p[2]<-.1) return; x.fillStyle=G; x.beginPath(); x.arc(p[0],p[1],3.6,0,7); x.fill(); x.strokeStyle='rgba(206,222,0,.35)'; x.beginPath(); x.arc(p[0],p[1],7+2*Math.sin(t*.003+i),0,7); x.stroke(); }); }
  };
  document.querySelectorAll('.b8-art').forEach(function(c){ var g=null, on=false, t0=0, raf=0, f=draw[c.dataset.art];
    function loop(ts){ if(!t0) t0=ts; f(g, reduce? 4000 : ts-t0); if(on && !reduce) raf=requestAnimationFrame(loop); }
    function start(){ g=setup(c); cancelAnimationFrame(raf); t0=0; raf=requestAnimationFrame(loop); }
    new IntersectionObserver(function(es){ on=es[0].isIntersecting; if(on && c.offsetWidth) start(); else cancelAnimationFrame(raf); }).observe(c);
    addEventListener('resize', function(){ if(on && c.offsetWidth) start(); }); });
})();

;



/* L1-L4 figures: digits roll up (same strip as the stats row); plays when the layout is seen and each time it is switched to */
(function(){ var LEAD=[0,1,2,3], sec=document.querySelector('.pf-nsai'); if(!sec) return;
  var wraps=[].slice.call(sec.querySelectorAll('.pi-wrap, .q6-wrap, .b8-wrap'));
  wraps.forEach(function(wrap){ wrap.querySelectorAll('.pi-val, .q6-val, .b8-val').forEach(function(el){
      var tn=[].find.call(el.childNodes,function(n){return n.nodeType===3 && n.textContent.trim();}); if(!tn) return;
      var text=tn.textContent.trim(), col=0, box=document.createElement('span'); box.setAttribute('aria-label',text);
      box.innerHTML=[].map.call(text,function(ch){ var delay='--roll-delay:'+(col++*0.12).toFixed(2)+'s';
        if(!/[0-9]/.test(ch)) return '<span class="roll-suffix" style="--roll-delay:'+(col*0.12+0.6).toFixed(2)+'s" aria-hidden="true">'+ch+'</span>';
        var cells=LEAD.concat(+ch).map(function(n){return '<span>'+n+'</span>';}).join('');
        return '<span class="roll" aria-hidden="true"><span class="roll-ghost">'+ch+'</span><span class="roll-strip" style="'+delay+';--roll-to:-'+LEAD.length+'em">'+cells+'</span></span>'; }).join('');
      el.replaceChild(box,tn); }); });
  function play(w){ w.classList.remove('is-rolled'); void w.offsetWidth; requestAnimationFrame(function(){ w.classList.add('is-rolled'); }); }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ wraps.forEach(function(w){ w.classList.add('is-rolled'); }); return; }
  var seen=false; new IntersectionObserver(function(es){ if(es[0].isIntersecting && !seen){ seen=true; wraps.forEach(function(w){ if(!w.hidden) play(w); }); } },{rootMargin:'0px 0px -25% 0px'}).observe(sec);
  sec.querySelectorAll('.sc-switch button').forEach(function(b){ b.addEventListener('click',function(){ setTimeout(function(){ wraps.forEach(function(w){ if(!w.hidden) play(w); }); },20); }); }); })();


;

/* Preview only: imagery options for the L4 section. Add each new set here, keyed by card:
   nlp = Rule-Based NLP, gen = Generative AI, agt = Agentic AI, raapid = the dark RAAPID card.
   A card left out of a set keeps its Option 3 (line art) image; a set with no images shows as "empty". */
var IMG_OPTS = {
  3: { nlp: 'assets/img-t4-card-nlp.jpg?v=2', gen: 'assets/img-t4-card-gen.jpg?v=2', agt: 'assets/img-t4-card-agt.jpg?v=2', raapid: 'assets/img-t4-card-raapid.webp?v=4' },
  2: { nlp: 'assets/comparison-2d-rules.svg?v=6', gen: 'assets/comparison-2d-rings.svg?v=5', agt: 'assets/comparison-2d-lattice.svg?v=5', raapid: 'assets/comparison-2d-bowtie.svg?v=5' }, /* 2D line style v2, from the 4 references (16 Dec 2026) */
  1: { mode: 'canvas' }, /* 16 Dec 2026: Opt 1 = the four-column layout (.q6-wrap) with dot visuals, shown in place of the cards */  /* the original L4 dot visuals (canvas): see the Option 1 CSS. Was Option 3 until 16 Dec 2026 (user swapped 1 and 3) */
  4: { nlp: 'assets/comparison-shape-brackets.svg?v=2', gen: 'assets/comparison-shape-scatter.svg?v=2', agt: 'assets/comparison-shape-rows.svg?v=7', raapid: 'assets/comparison-shape-ring.svg?v=2' } /* flat sharp shapes, from the 4 references (16 Dec 2026) */
};
(function(){ var nav=document.querySelector('.img-opts'), sec=document.querySelector('.pf-nsai'); if(!nav||!sec) return;
  var imgs={}; [].forEach.call(sec.querySelectorAll('img[data-img]'),function(i){ imgs[i.dataset.img]=i; });
  var btns=[].slice.call(nav.querySelectorAll('button[data-opt]'));
  btns.forEach(function(b){ var set=IMG_OPTS[b.dataset.opt]||{}; if(!Object.keys(set).length){ b.classList.add('is-empty'); b.title='No images yet'; } });
  function pick(n){ var base=IMG_OPTS[3], set=IMG_OPTS[n]||{};
    if(set.mode!=='canvas') Object.keys(imgs).forEach(function(k){ var src=set[k]||base[k]; if(src && imgs[k].getAttribute('src')!==src) imgs[k].src=src; });
    sec.setAttribute('data-img-opt', n);
    btns.forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.opt===String(n)); });
    try { var u=new URL(location.href); if(String(n)==='1') u.searchParams.delete('img'); else u.searchParams.set('img',n); history.replaceState(null,'',u); } catch(e){} }
  btns.forEach(function(b){ b.addEventListener('click',function(){ pick(b.dataset.opt); }); });
  var start=new URLSearchParams(location.search).get('img'); pick(start && start!=='3' && IMG_OPTS[start] ? start : '1');   /* Opt 3 (line art) tab removed 16 Dec 2026; its images stay as the fallback set */   /* opens on Opt 1 = the four-column layout */
  if('IntersectionObserver' in window){ new IntersectionObserver(function(es){ nav.classList.toggle('is-in', es[0].isIntersecting); },{threshold:.12}).observe(sec); } else nav.classList.add('is-in'); })();

;

/* Animated SVG visuals in the L4 cards (e.g. the Option 2 bow-tie) start when they load, which lazy loading can do off screen.
   Restart an animated SVG the first time its card comes into view, and again whenever it is switched to. */
(function(){ if(!('IntersectionObserver' in window)) return; var sec=document.querySelector('.pf-nsai'); if(!sec) return;
  function restart(img){ var s=img.getAttribute('src'); if(!/\.svg(\?|$)/.test(s)) return; s=s.replace(/([?&])play=\d+&?/,'$1').replace(/[?&]$/,''); img.src=s+(s.indexOf('?')<0?'?':'&')+'play='+Date.now(); }
  [].forEach.call(sec.querySelectorAll('.b8-hero img, .b8-pic img'),function(img){
    var io=new IntersectionObserver(function(es){ if(es[0].isIntersecting){ restart(img); io.disconnect(); } },{threshold:.35}); io.observe(img); }); })();

;

/* Layout switch (preview only, 16 Dec 2026): L1 = bento cards (.b8-wrap), L2 = four-column band (.q6-wrap). ?lay=2 opens L2. */
(function(){ var sec=document.querySelector('.pf-nsai'); if(!sec) return;
  var w1=sec.querySelector('.b8-wrap'), w2=sec.querySelector('.q6-wrap'), bs=[].slice.call(sec.querySelectorAll('.img-opts button[data-lay]'));
  if(!w1||!w2||!bs.length) return;
  function lay(n){ n=String(n); sec.setAttribute('data-layout', n); w1.hidden=n!=='1'; w2.hidden=n!=='2';
    if(n==='2'){ w2.classList.add('is-on'); w2.classList.add('is-rolled'); }
    bs.forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.lay===n); });
    try { var u=new URL(location.href); if(n==='1') u.searchParams.delete('lay'); else u.searchParams.set('lay',n); history.replaceState(null,'',u); } catch(e){} }
  bs.forEach(function(b){ b.addEventListener('click',function(){ lay(b.dataset.lay); }); });
  lay(new URLSearchParams(location.search).get('lay')==='2' ? '2' : '1'); })();
