// Static site generator. `npm install`, then `npm run build`.
// Reads /content and /src, writes plain HTML that GitHub Pages serves as is.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Marked } from 'marked';
import hljs from 'highlight.js';
import sharp from 'sharp';
import { EVENTS, NOTES } from './posts.mjs';
import { scene } from './scene.mjs';
import { arrow, paw } from './cursors.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = '/portfolio/';
const ORIGIN = 'https://ha1qal.github.io';
const at = (...p) => path.join(ROOT, ...p);
const write = (p, data) => { fs.mkdirSync(path.dirname(at(p)), { recursive: true }); fs.writeFileSync(at(p), data); };
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const hash = (d) => crypto.createHash('sha1').update(d).digest('hex').slice(0, 8);
const day = (iso) => new Date(iso + 'T00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

for (const dir of ['assets', 'writeups', 'notes', 'about']) fs.rmSync(at(dir), { recursive: true, force: true });

/* ---------- assets ---------- */
// SVG first, PNG for browsers that can't use SVG cursors (Safari)
const cursor = async (name, svg) => {
  const f = `assets/${name}.${hash(svg)}`;
  write(`${f}.svg`, svg);
  write(`${f}.png`, await sharp(Buffer.from(svg)).png().toBuffer());
  return (x, y) => `url(${BASE}${f}.svg) ${x} ${y},url(${BASE}${f}.png) ${x} ${y}`;
};
const ARROW = (await cursor('arrow', arrow))(3, 3), PAW = (await cursor('paw', paw))(13, 3);
const css = fs.readFileSync(at('src/site.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace('ARROW', ARROW).replace('PAW', PAW).replace('FONT', `${BASE}assets/zen-maru-700.woff2`);
const js = fs.readFileSync(at('src/site.js'), 'utf8');
const CSS = `assets/site.${hash(css)}.css`, JS = `assets/site.${hash(js)}.js`, SCENE = `assets/scene.${hash(scene)}.svg`;
write(CSS, css); write(JS, js); write(SCENE, scene);
write('assets/zen-maru-700.woff2', fs.readFileSync(at('node_modules/@fontsource/zen-maru-gothic/files/zen-maru-gothic-latin-700-normal.woff2')));
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#1a2140"/><circle cx="16" cy="15" r="11" fill="#ffc39c"/><path fill="#0a0c17" d="M7 32c-1-8 1-12 4-14-1-3-1-6 0-9l3 3h4l3-3c1 3 1 6 0 9 3 2 5 6 4 14z"/></svg>`;
write('assets/icon.svg', icon);
await sharp(Buffer.from(scene)).resize(1200, 630, { fit: 'cover', position: 'right' }).jpeg({ quality: 82, mozjpeg: true }).toFile(at('assets/og.jpg'));

const images = new Map();
async function image(file) {
  if (!images.has(file)) {
    const src = fs.readFileSync(at('content', file));
    const out = `assets/img/${hash(src)}.webp`;
    fs.mkdirSync(at('assets/img'), { recursive: true });
    const info = await sharp(src).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 80, effort: 5 }).toFile(at(out));
    const k = Math.min(1, 704 / info.height);                          // cap tall screenshots
    images.set(file, { out, w: Math.round(info.width * k), h: Math.round(info.height * k) });
  }
  return images.get(file);
}

/* ---------- markdown ---------- */
const slugger = () => {
  const seen = {};
  return (text) => {
    const s = text.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-') || 'section';
    const n = seen[s] = (seen[s] ?? -1) + 1;
    return n ? `${s}-${n}` : s;
  };
};
const strip = (html) => html.replace(/<[^>]+>/g, '');
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const LANG = { cmd: 'dos', bat: 'dos', gdb: 'plaintext', text: 'plaintext', output: 'plaintext', asm: 'x86asm' };

// Flags in running text become code, so markdown never eats their underscores.
const markFlags = (md) => md.split(/(^```[\s\S]*?^```)/m).map((part, i) => (i % 2 ? part : part
  .replace(/(^|[^`\w{])((?:3108|grey|n3xt|prelim)\{[^}\n]+\})(?!`)/gi, '$1`$2`')
  .replace(/^(flag|answers?)\s*[:=]\s*/gim, (m, w) => `**${w[0].toUpperCase()}${w.slice(1).toLowerCase().replace(/s$/, '')}:** `)
)).join('');

async function render(post) {
  let md = fs.readFileSync(at('content', post.file), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const short = !/^(HTB PRO|HTB-Machines\/HTB_|notes)/.test(post.file);
  md = md.replace(/^\s*# [^\n]*\n/, short ? '$&' : '');              // the page already has a title
  md = md.replace(/^## Contents\n[\s\S]*?(?=^---$|^## )/m, '');       // replaced by the generated one
  if (short) md = markFlags(md);

  const slug = slugger(), toc = [], pics = [];
  let count = 0;
  const marked = new Marked({
    gfm: true, breaks: short, async: true,
    async walkTokens(t) {
      if (t.type === 'image' && !/^https?:/.test(t.href)) {
        t.pic = await image(path.posix.normalize(path.posix.join(path.posix.dirname(post.file), decodeURIComponent(t.href))));
      }
    },
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens).replace(/^(?:[\p{Extended_Pictographic}\uFE0F\u200D]|[\u{1F1E6}-\u{1F1FF}])+\s*/u, '');
        const text = unesc(strip(inner)).trim();
        if (!text) return `<div>${inner}</div>`;                       // heading that only holds an image
        const id = slug(text), d = Math.max(2, Math.min(depth, 5));
        toc.push({ d, id, text });
        return `<h${d} id="${id}"><a href="#${id}">${inner}</a></h${d}>\n`;
      },
      code({ text, lang }) {
        const l = (lang || '').trim().split(/\s/)[0], use = LANG[l] || l;
        const body = use !== 'plaintext' && hljs.getLanguage(use) ? hljs.highlight(text, { language: use }).value : esc(text);
        const label = l && l !== 'text' ? l : '';
        return `<div class="code"><div class="bar"><span>${label}</span><button type="button" hidden>Copy</button></div><pre tabindex="0"><code>${body}</code></pre></div>\n`;
      },
      image(t) {
        if (!t.pic) return `<img src="${esc(t.href)}" alt="" loading="lazy">`;
        count++;
        const src = BASE + t.pic.out;
        return `<a class="shot" href="${src}"><img src="${src}" width="${t.pic.w}" height="${t.pic.h}" alt="Screenshot ${count}: ${esc(post.title)}"${count > 1 ? ' loading="lazy"' : ''} decoding="async"></a>`;
      },
      table(t) {
        const cell = (c, tag) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`;
        return `<div class="table" tabindex="0"><table><thead><tr>${t.header.map((c) => cell(c, 'th')).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c) => cell(c, 'td')).join('')}</tr>`).join('')}</tbody></table></div>\n`;
      },
    },
  });
  const html = await marked.parse(md);
  const words = strip(html).split(/\s+/).length;
  return { html, toc, mins: Math.max(1, Math.round(words / 220)), pics };
}

/* ---------- templates ---------- */
const NAV = [['#about', 'About'], ['#projects', 'Projects'], ['writeups/', 'Writeups'], ['notes/', 'Notes']];
const page = ({ url, title, desc, body, active, hero = '', type = 'website', head = '' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0d111c">
<meta name="color-scheme" content="dark">
${url === null ? '' : `<link rel="canonical" href="${ORIGIN}${BASE}${url}">\n`}<meta property="og:type" content="${type}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${ORIGIN}${BASE}assets/og.jpg">${url === null ? '' : `<meta property="og:url" content="${ORIGIN}${BASE}${url}">`}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${BASE}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${BASE}assets/zen-maru-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${BASE}${CSS}">
<link rel="alternate" type="application/rss+xml" title="Raja Haiqal" href="${BASE}feed.xml">
${head}<script src="${BASE}${JS}" defer></script>
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"${BASE}*/"},"eagerness":"moderate"}]}</script>
</head>
<body${hero ? ' class="home"' : ''}>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><nav aria-label="Main"><a class="brand" href="${BASE}"><img src="${BASE}assets/icon.svg" width="26" height="26" alt="">Raja Haiqal</a>${NAV.map(([h, n]) => `<a href="${BASE}${h}"${active === n ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav></header>
${hero}<main id="main">
${body}
</main>
<footer><p>Raja Haiqal | Cybersecurity Portfolio</p><p><a href="https://github.com/Ha1qal">GitHub</a><a href="https://www.linkedin.com/in/raja-haiqal">LinkedIn</a><a href="${BASE}feed.xml">RSS</a></p></footer>
</body>
</html>
`;

const make = (event) => ([slug, title, category, date, file, summary]) => {
  const pdf = file.endsWith('.pdf');
  return { slug, title, category, date, file, summary, event, pdf, url: pdf ? file.split('/').map(encodeURIComponent).join('/') : `${event ? 'writeups' : 'notes'}/${slug}/` };
};
const events = EVENTS.map((e) => ({ ...e, posts: e.posts.map(make(e)) }));
const notes = NOTES.map(make(null));
const posts = events.flatMap((e) => e.posts);
const newest = [...posts, ...notes].sort((a, b) => b.date.localeCompare(a.date));
const size = (p) => `${(fs.statSync(at(p.file)).size / 1048576).toFixed(1)} MB`;

const row = (p, showEvent) => `<li data-c="${p.category}"><a href="${BASE}${p.url}"><b>${esc(p.title)}</b><span>${esc(p.summary)}</span></a><p>${showEvent && p.event ? `${esc(p.event.name)}<i></i>` : ''}<em>${p.pdf ? `PDF, ${size(p)}` : p.category}</em>${showEvent ? `<i></i><time datetime="${p.date}">${day(p.date)}</time>` : ''}</p></li>`;

/* ---------- pages ---------- */
const site = [];
const add = (url, opts) => { site.push(url); write(`${url}index.html`, page({ url, ...opts })); };

add('', {
  title: 'Raja Haiqal | Cybersecurity Portfolio',
  desc: 'Aspiring Red Teamer and Network Security Engineer. CTF and Hack The Box writeups, projects and malware analysis notes.',
  head: `<link rel="preload" href="${BASE}${SCENE}" as="image" type="image/svg+xml" fetchpriority="high">\n`,
  hero: `<section class="hero"><img src="${BASE}${SCENE}" width="1600" height="720" alt="Illustration: a hooded figure with a glowing mint blade and their black cat, watching two suns set over a desert planet with starships overhead."><div><p class="tag">Security Operator Profile</p><h1>Raja Haiqal<span>Cybersecurity Portfolio</span></h1><p class="focus">Focused on <b id="focus">Threat Labs and Writeups</b></p><p>Aspiring Red Teamer and Network Security Engineer with hands-on internship experience in infrastructure support, virtualization, and endpoint security operations. I actively compete in CTFs and document attack paths, detection insights, and remediation notes through structured writeups and walkthroughs.</p><p class="cta"><a class="btn" href="${BASE}writeups/">Open Writeups</a><a class="btn alt" href="${BASE}notes/malware-notes/">Open Malware Lab</a><a class="btn alt" href="#projects">See Projects</a></p></div></section>\n`,
  body: `${fs.readFileSync(at('src/home.html'), 'utf8')}<section><h2>Latest Writeups</h2><ul class="list">${newest.slice(0, 6).map((p) => row(p, true)).join('')}</ul><p class="more"><a href="${BASE}writeups/">Browse all writeups</a></p></section>`,
});

const cats = [...new Set(posts.map((p) => p.category))].map((c) => [c, posts.filter((p) => p.category === c).length]).sort((a, b) => b[1] - a[1]);
add('writeups/', {
  title: 'Writeups | Raja Haiqal', active: 'Writeups',
  desc: `${posts.length} CTF and Hack The Box writeups, grouped by event.`,
  body: `<h1>Writeups</h1>
<noscript><style>#filter{display:none}</style></noscript><form id="filter" role="search"><input type="search" id="q" placeholder="Search ${posts.length} writeups" aria-label="Search writeups" autocomplete="off"><div class="chips" role="group" aria-label="Category"><button type="button" aria-pressed="true" data-f="">All</button>${cats.map(([c, n]) => `<button type="button" aria-pressed="false" data-f="${c}">${c} <small>${n}</small></button>`).join('')}</div><p id="count" role="status"></p></form>
${events.map((e) => `<section class="group" id="${e.id}"><h2>${esc(e.name)}</h2>${e.about ? `<p>${esc(e.about)}</p>` : ''}<ul class="list">${e.posts.map((p) => row(p)).join('')}</ul></section>`).join('\n')}`,
});

add('notes/', {
  title: 'Notes | Raja Haiqal', active: 'Notes', desc: 'Cheat sheets for pwn and malware analysis.',
  body: `<h1>Notes</h1><p class="lede">Cheat sheets I keep open while solving.</p><ul class="list">${notes.map((p) => row(p, true)).join('')}</ul>`,
});


for (const list of [...events.map((e) => e.posts), notes]) {
  const readable = list.filter((p) => !p.pdf);
  for (const [i, p] of readable.entries()) {
    const { html, toc, mins } = await render(p);
    const top = toc.filter((t) => t.d === 2).length > 1 ? toc.filter((t) => t.d === 2) : toc.filter((t) => t.d === 3);
    const hasToc = top.length > 3;
    const links = top.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join('');
    const prev = readable[i - 1], next = readable[i + 1];
    const section = p.event ? `<a href="${BASE}writeups/#${p.event.id}">${esc(p.event.name)}</a>` : `<a href="${BASE}notes/">Notes</a>`;
    add(p.url, {
      title: `${p.title}${p.event ? ` (${p.event.name})` : ''} | Raja Haiqal`, desc: p.summary, type: 'article', active: p.event ? 'Writeups' : 'Notes',
      body: `<article${hasToc ? ' class="wide"' : ''}><header><p class="meta">${section}</p><h1>${esc(p.title)}</h1><p class="lede">${esc(p.summary)}</p><p class="meta">${p.event ? `${p.category}<i></i>` : ''}<time datetime="${p.date}">${day(p.date)}</time><i></i>${mins} min read</p></header>
${hasToc ? `<details class="toc"><summary>On this page</summary><nav aria-label="On this page"><ol>${links}</ol></nav></details>` : ''}<div class="prose">
${html}</div>
${prev || next ? `<nav class="pager" aria-label="More from this section">${prev ? `<a href="${BASE}${prev.url}"><small>Previous</small>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="${BASE}${next.url}"><small>Next</small>${esc(next.title)}</a>` : ''}</nav>` : ''}</article>`,
    });
  }
}

/* ---------- odds and ends ---------- */
write('404.html', page({ url: null, title: 'Page not found | Raja Haiqal', desc: 'Page not found.', head: '<meta name="robots" content="noindex">\n', body: `<h1>Page not found</h1><p class="lede">That page doesn't exist, or it moved when the site was rebuilt.</p><p><a class="btn" href="${BASE}writeups/">Browse the writeups</a></p>` }));
for (const [old, to] of [['about/index.html', '#about'], ['writeups.html', 'writeups/'], ['malware.html', 'notes/malware-notes/']])
  write(old, `<!doctype html><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${ORIGIN}${BASE}${to}"><meta http-equiv="refresh" content="0;url=${BASE}${to}"><a href="${BASE}${to}">This page moved here</a>\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${site.map((u) => `<url><loc>${ORIGIN}${BASE}${u}</loc></url>`).join('')}</urlset>\n`);
write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Raja Haiqal</title><link>${ORIGIN}${BASE}</link><description>CTF writeups and security notes</description>${newest.slice(0, 20).map((p) => `<item><title>${esc(p.title)}${p.event ? ` (${esc(p.event.name)})` : ''}</title><link>${ORIGIN}${BASE}${p.url}</link><guid>${ORIGIN}${BASE}${p.url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.summary)}</description></item>`).join('')}</channel></rss>\n`);
write('.nojekyll', '');

/* ---------- checks: broken links and leaked HTB flags fail the build ---------- */
const bad = [];
for (const u of site) {
  const html = fs.readFileSync(at(u, 'index.html'), 'utf8');
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const href = unesc(raw);
    if (href.startsWith('#')) { if (!html.includes(`id="${decodeURIComponent(href.slice(1))}"`)) bad.push(`${u}: missing anchor ${href}`); continue; }
    if (!href.startsWith(BASE)) continue;
    const [p, id] = decodeURIComponent(href.slice(BASE.length)).split('#');
    const f = at(p.endsWith('/') || !p ? p + 'index.html' : p);
    if (!fs.existsSync(f)) bad.push(`${u}: missing file ${href}`);
    else if (id && !fs.readFileSync(f, 'utf8').includes(`id="${id}"`)) bad.push(`${u}: missing anchor ${href}`);
  }
  if (/(?:DANTE|POO|HTB)\{(?!REDACTED\})/.test(strip(html))) bad.push(`${u}: unredacted HTB flag`);
}
if (bad.length) { console.error(bad.join('\n')); process.exitCode = 1; }
console.log(`${site.length} pages, ${images.size} images, css ${css.length} B, js ${js.length} B`);
