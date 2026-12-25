// The site works without this file. It adds copy buttons, search, and an open contents list on wide screens.
for (const b of document.querySelectorAll('.bar button')) {
  b.hidden = false;
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(b.closest('.code').querySelector('code').textContent); b.textContent = 'Copied'; }
    catch { b.textContent = 'Copy failed'; }
    setTimeout(() => (b.textContent = 'Copy'), 1500);
  };
}

const toc = document.querySelector('.wide>.toc');
if (toc) {
  const wide = matchMedia('(min-width:75rem)');
  const ok = CSS.supports('selector(::details-content)');
  const sync = () => (toc.open = ok && wide.matches);
  sync();
  wide.addEventListener('change', sync);
}

const form = document.getElementById('filter');
if (form) {
  const q = document.getElementById('q'), count = document.getElementById('count');
  const chips = [...form.querySelectorAll('[data-f]')];
  const groups = [...document.querySelectorAll('.group')].map((el) => ({
    el, name: el.querySelector('h2').textContent,
    rows: [...el.querySelectorAll('li')],
  }));
  for (const g of groups) g.rows = g.rows.map((el) => ({ el, c: el.dataset.c, text: `${g.name} ${el.textContent}`.toLowerCase() }));
  let cat = new URLSearchParams(location.search).get('c') || '';
  if (!chips.some((c) => c.dataset.f === cat)) cat = '';
  q.value = new URLSearchParams(location.search).get('q') || '';

  const apply = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    for (const g of groups) {
      let any = false;
      for (const r of g.rows) {
        const on = (!cat || r.c === cat) && words.every((w) => r.text.includes(w));
        r.el.hidden = !on;
        if (on) { any = true; n++; }
      }
      g.el.hidden = !any;
    }
    for (const c of chips) c.setAttribute('aria-pressed', c.dataset.f === cat);
    const on = cat || words.length;
    count.textContent = on ? (n ? `${n} ${n === 1 ? 'match' : 'matches'}` : 'Nothing matches. Try another word or category.') : '';
    const p = new URLSearchParams();
    if (q.value) p.set('q', q.value);
    if (cat) p.set('c', cat);
    history.replaceState(null, '', (`${p}` ? `?${p}` : location.pathname) + (on ? '' : location.hash));
  };
  q.oninput = apply;
  form.onsubmit = (e) => e.preventDefault();
  for (const c of chips) c.onclick = () => { cat = c.dataset.f; apply(); };
  apply();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

const focus = document.getElementById('focus');
if (focus) {
  const words = ['Threat Labs and Writeups', 'HTB Attack Paths', 'CTF Exploitation Notes', 'SOC and Blue Team Mindset', 'Network Defense'];
  let i = 0;
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
    setInterval(() => { if (!document.hidden) focus.textContent = words[i = (i + 1) % words.length]; }, 2600);

  const quotes = [
    ['The signal is the truth. The noise is what distracts us from the truth.', 'Nate Silver'],
    ['Security is always excessive until it is not enough.', 'Robbie Sinclair'],
    ['If you know the enemy and know yourself, you need not fear the result of a hundred battles.', 'Sun Tzu'],
    ['The quieter you become, the more you are able to hear.', 'Rumi'],
    ['In God we trust. All others must bring data.', 'W. Edwards Deming'],
    ['An ounce of prevention is worth a pound of cure.', 'Benjamin Franklin'],
  ];
  const [text, author] = quotes[Math.floor(Math.random() * quotes.length)];
  const box = document.getElementById('quote');
  box.querySelector('p').textContent = `"${text}"`;
  box.querySelector('cite').textContent = author;
}
