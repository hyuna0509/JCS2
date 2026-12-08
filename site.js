// Sticky sub-nav: built from the sections in .main, highlights the one in view.
const side = document.querySelector('.side');
if (side) {
  const secs = [...document.querySelectorAll('.main section[id]')];
  for (const s of secs) {
    const h = s.querySelector('[data-nav]') || s.querySelector('h2');
    const a = document.createElement('a');
    a.href = '#' + s.id;
    a.textContent = h.dataset.nav || h.innerHTML.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\.$/, '').trim();
    side.append(a);
  }
  const links = [...side.querySelectorAll('a')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  secs.forEach(s => io.observe(s));
}

// Hero terminal: types the lines once.
const term = document.getElementById('typed');
if (term) {
  const lines = JSON.parse(term.dataset.lines);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const render = (done, cur) => done.map(l => l.cmd ? `<span class="p">$</span> ${esc(l.t)}` : esc(l.t)).join('\n')
    + (cur ? '\n' + (cur.cmd ? '<span class="p">$</span> ' : '') + esc(cur.t) : '') + '<span class="caret"></span>';
  if (still) term.innerHTML = render(lines);
  else {
    let i = 0, c = 0; const done = [];
    const tick = () => {
      if (i >= lines.length) return;
      const l = lines[i];
      if (!l.cmd) { done.push(l); i++; term.innerHTML = render(done); return setTimeout(tick, 250); }
      c++;
      term.innerHTML = render(done, { cmd: true, t: l.t.slice(0, c) });
      if (c >= l.t.length) { done.push(l); i++; c = 0; return setTimeout(tick, 350); }
      setTimeout(tick, 45);
    };
    tick();
  }
}

// split thumbnail code into per-char spans so the hover color sweep can stagger
document.querySelectorAll('.tcode').forEach(pre => {
  let i = 0;
  const w = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT), nodes = [];
  while (w.nextNode()) if (!w.currentNode.parentNode.classList.contains('tcur')) nodes.push(w.currentNode);
  nodes.forEach(t => {
    const frag = document.createDocumentFragment();
    for (const ch of t.data) {
      if (ch === '\n' || ch === ' ') { frag.append(ch); continue; }
      const sp = document.createElement('span');
      sp.className = 'c'; sp.style.setProperty('--i', i++); sp.textContent = ch;
      frag.append(sp);
    }
    t.replaceWith(frag);
  });
});
