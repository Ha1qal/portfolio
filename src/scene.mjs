// Draws the header artwork: twin suns setting over a desert world, with a hooded
// figure, their cat, starships, and KLCC in the haze. All original shapes, all vector.
// Seeded, so every build gives the same picture.
let s = 77;
const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
const R = (a, b) => Math.round((a + rnd() * (b - a)) * 10) / 10;
const W = 1600, H = 720;

const dots = (n, r, maxY) => { let d = ''; for (let i = 0; i < n; i++) { const y = maxY * rnd() ** 1.4; d += `M${R(0, W)} ${R(y, y + 1)}h0`; } return `<path stroke-width="${r}" d="${d}"/>`; };
const glint = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-9Q.7-.7 9 0 .7.7 0 9-.7.7-9 0-.7-.7 0-9z"/>`;

const grad = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
const glow = (id, stops) => `<radialGradient id="${id}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;

const tower = (x, base, k) => {
  const seg = [[34, 0], [34, 200], [30, 200], [30, 255], [25, 255], [25, 295], [19, 295], [19, 324], [12, 324], [12, 346], [5, 346], [1, 420]];
  const p = (m, [w, y]) => `${(x + m * w * k).toFixed(1)} ${(base - y * k).toFixed(1)}`;
  return 'M' + seg.map((q) => p(-1, q)).join('L') + 'L' + [...seg].reverse().map((q) => p(1, q)).join('L') + 'z';
};

// sand ripples that follow the foreground dune
const ripples = (() => { let d = ''; for (let i = 0; i < 46; i++) { const x = R(560, 1560), y = R(628, 700), w = R(30, 110); d += `M${x} ${y}q${(w / 2).toFixed(0)} ${R(-7, -2)} ${w} ${R(-2, 3)}`; } return d; })();

// wedge-shaped cruiser, nose to the left
const cruiser = `<g id="ship"><path fill="#5b5f86" d="M0 30L214 6l10 14z"/><path fill="#30345a" d="M0 30l224-10 8 18-16 12z"/><path fill="#1b1e3b" d="M0 30l216 20-12 6z"/><path fill="#6d7199" d="M150 13l10-13h30l8 8-2 5zM166 0V-8h14v8z"/><path stroke="#8b8fb8" stroke-width=".8" opacity=".7" fill="none" d="M40 27l176-15M70 32l150-4M100 37l118 6M120 16v3M140 24v3M176 22v4M190 32v6"/><path stroke="#ffe0b0" stroke-width="1.4" stroke-dasharray="1.500 5" d="M80 29.500l140-7M110 35l106 2"/><g fill="#9ff3ff"><ellipse cx="228" cy="25" rx="3" ry="4"/><ellipse cx="231" cy="35" rx="3" ry="4.500"/><ellipse cx="221" cy="46" rx="3" ry="4"/></g></g>`;
const fighter = (x, y, k, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path fill="#23264a" d="M-26 0l20-5h20l10 5-10 5H-6z"/><path fill="#4b4f7c" d="M-4-4L16-18h8L14-4zM-4 4l20 14h8L14 4z"/><path fill="#ffb98f" d="M-10-3l8-1v3h-9z"/><circle cx="25" r="3" fill="#9ff3ff"/><path stroke="url(#trail)" stroke-width="3" d="M27 0h90v.1"/></g>`;

export const scene = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">
<defs>
${grad('sky', [[0, '#0d111c'], [.22, '#131a36'], [.42, '#2c2756'], [.58, '#653a6b'], [.7, '#b9586a'], [.78, '#f08d63'], [.84, '#ffc283']])}
${glow('neb1', [[0, '#7a4fb0', .42], [.5, '#4a3a92', .18], [1, '#2c2756', 0]])}
${glow('neb2', [[0, '#3f8fa8', .3], [.5, '#2f5f92', .12], [1, '#2c2756', 0]])}
${glow('halo', [[0, '#fff0cf', .95], [.24, '#ffd09a', .55], [.5, '#ff9a6b', .24], [1, '#ff7f6b', 0]])}
${glow('halo2', [[0, '#ffd2a8', .8], [.35, '#ff8a62', .35], [1, '#ff6b5b', 0]])}
<radialGradient id="sun" cx=".46" cy=".4"><stop offset="0" stop-color="#fffdf4"/><stop offset=".6" stop-color="#fff0cd"/><stop offset="1" stop-color="#ffd193"/></radialGradient>
<radialGradient id="sun2" cx=".42" cy=".38"><stop offset="0" stop-color="#fff0d8"/><stop offset=".6" stop-color="#ffc18d"/><stop offset="1" stop-color="#ff8f63"/></radialGradient>
<radialGradient id="pl" cx=".2" cy=".85" r="1"><stop offset="0" stop-color="#ffcfa6"/><stop offset=".25" stop-color="#c98a92"/><stop offset=".55" stop-color="#5d4a83"/><stop offset="1" stop-color="#171c3a"/></radialGradient>
${grad('ring', [[0, '#ffd8b4', .9], [.5, '#c58fa0', .7], [1, '#5d5590', .25]], 'x1="0" y1="0" x2="1" y2="0"')}
${grad('trail', [[0, '#9ff3ff', .9], [1, '#9ff3ff', 0]], 'gradientUnits="userSpaceOnUse" x1="27" y1="0" x2="117" y2="0"')}
${grad('mesa', [[0, '#8c4b6b'], [1, '#d9785f']])}
${grad('d1', [[0, '#d97a5c'], [1, '#7a3f5e']])}
${grad('d2', [[0, '#8e4a60'], [.5, '#4d2f55'], [1, '#2a2046']])}
${grad('d3', [[0, '#4b2c4e'], [.35, '#231b3a'], [1, '#0d111c']])}
${grad('lit', [[0, '#ffe0ac', 0], [.5, '#ffe0ac', 1], [1, '#ffe0ac', 0]], 'x1="0" y1="0" x2="1" y2="0"')}
${grad('robe', [[0, '#231d38'], [.6, '#141226'], [1, '#0a0b16']])}
${grad('fade', [[0, '#0d111c', 0], [1, '#0d111c', 1]])}
<clipPath id="pc"><circle cx="1450" cy="196" r="74"/></clipPath>
<filter id="b" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="b2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
</defs>
<path fill="url(#sky)" d="M0 0h${W}v${H}H0z"/>
<ellipse cx="820" cy="150" rx="430" ry="190" fill="url(#neb1)" transform="rotate(-14 820 150)"/>
<ellipse cx="1330" cy="90" rx="380" ry="150" fill="url(#neb2)" transform="rotate(-10 1330 90)"/>
<g stroke="#e9ecff" stroke-linecap="round"><g opacity=".5">${dots(330, 1, 380)}</g><g opacity=".8">${dots(110, 1.6, 340)}</g>${dots(26, 2.4, 300)}</g>
<g fill="#fff">${glint(742, 118, 1)}${glint(1010, 74, .8)}${glint(1268, 142, 1.1)}${glint(905, 232, .7)}${glint(1548, 92, .8)}</g>

<g><path fill="none" stroke="url(#ring)" stroke-width="11" d="M1334 232A122 26 -17 0 1 1566 160" /><circle cx="1450" cy="196" r="74" fill="url(#pl)"/>
<g clip-path="url(#pc)" fill="none" stroke-linecap="round" transform="rotate(-17 1450 196)"><path stroke="#ffd8b4" stroke-width="7" opacity=".16" d="M1370 168q80 16 160 0M1370 226q80 18 160 0"/><path stroke="#1b1a3c" stroke-width="9" opacity=".28" d="M1370 186q80 18 160 0M1370 246q80 18 160 0"/></g>
<path fill="none" stroke="url(#ring)" stroke-width="11" d="M1334 232A122 26 -17 0 0 1566 160"/><path fill="none" stroke="#171c3a" stroke-width="1.500" opacity=".6" d="M1334 232A122 26 -17 0 0 1566 160"/></g>

<circle cx="1120" cy="420" r="430" fill="url(#halo)"/><circle cx="1120" cy="420" r="128" fill="url(#sun)"/>
<circle cx="1318" cy="470" r="170" fill="url(#halo2)"/><circle cx="1318" cy="470" r="46" fill="url(#sun2)"/>
<g stroke-linecap="round" fill="none" stroke="#ffd9b0"><path stroke-width="5" opacity=".28" d="M700 474h210M1190 442h190M1420 486h150"/><path stroke-width="3" opacity=".4" d="M770 492h170M960 462h96M1236 504h230"/><path stroke-width="4" stroke="#6a3b66" opacity=".35" d="M820 440h150M1260 412h170M640 508h130"/></g>

<use href="#sh" transform="translate(745 232) scale(1.05) rotate(-5)"/>
<g transform="translate(745 232) rotate(-5) scale(1.050)">${cruiser}</g>
<g transform="translate(985 168) rotate(-5) scale(.42)" opacity=".8"><use href="#ship"/></g>
${fighter(1010, 292, .62, -14)}${fighter(1090, 252, .48, -14)}${fighter(1300, 316, .55, -14)}

<path fill="#a85a70" opacity=".62" d="${tower(800, 560, .36)}${tower(836, 560, .36)}M812 490h12v4h-12z"/>
<path fill="url(#mesa)" opacity=".85" d="M536 560l24-20 26-8 8-26 58-4 10 20 30 6 14 32zM1370 560l12-30 24-4 10-34 74-5 16 26 34 6 10-16 50-2v59z"/>
<path fill="#ffdcae" opacity=".3" d="M594 506l58-4-2 7-58 5zM1416 492l74-5 3 6-79 6z"/>

<path fill="url(#d1)" d="M0 566c160-30 300-34 470-14 160 18 300 14 450-4 190-22 420-20 680 8v164H0z"/>
<path fill="none" stroke="url(#lit)" stroke-width="2.500" d="M700 563c80 0 150-6 220-15 190-22 420-20 680 8"/>

<g id="base"><path fill="#432a4c" d="M1404 588c0-22 18-38 42-38s42 16 42 38zM1478 588c0-14 12-25 28-25s28 11 28 25zM1376 588v-16h26v16z"/><path fill="none" stroke="#ffcf9c" stroke-width="2.200" opacity=".85" d="M1406 580c3-17 19-29 40-29M1481 580c3-10 12-16 25-16M1376 572h24"/><path fill="#ffd38f" d="M1440 574h10v14h-10zM1502 577h7v11h-7zM1420 572h7v5h-7zM1464 572h7v5h-7z"/><path stroke="#432a4c" stroke-width="3" d="M1556 590v-62M1549 542h14M1551 552h10M1392 572v-26"/><circle cx="1556" cy="526" r="2.500" fill="#ff6b6b"/></g>

<path fill="url(#d2)" d="M0 604c180 2 330-24 520-14 170 9 260 34 420 24 220-14 350-44 660-20v126H0z"/>
<path fill="none" stroke="url(#lit)" stroke-width="2.200" opacity=".8" d="M800 617c50 2 90 0 140-3 220-14 350-44 660-20"/>
<path fill="#1d1836" opacity=".45" d="M940 614c130-8 230-23 360-29-90 28-150 52-210 88H900c30-24 40-42 40-59z"/>
<path fill="url(#d3)" d="M0 668c220 6 420-6 620-22 200-15 380-22 560-14 160 6 290 18 420 14v74H0z"/>
<path stroke="url(#lit)" stroke-width="3" fill="none" d="M720 639c170-10 310-14 460-7 100 4 200 11 300 13"/>
<path fill="none" stroke="#ff9f78" stroke-width="1.300" stroke-linecap="round" opacity=".2" d="${ripples}"/>

<g id="saber"><path stroke="#7fe0d2" stroke-width="26" stroke-linecap="round" opacity=".6" filter="url(#b)" d="M1188 540L1306 626"/><path stroke="#7fe0d2" stroke-width="11" stroke-linecap="round" filter="url(#b2)" d="M1188 540L1306 626"/><path stroke="#f4fffd" stroke-width="5" stroke-linecap="round" d="M1186 538.500L1306 626"/><ellipse cx="1290" cy="640" rx="90" ry="10" fill="#7fe0d2" opacity=".35" filter="url(#b)"/></g>
<g id="figure">
<path fill="url(#robe)" d="M1120 374c-27 0-41 22-41 49 0 12 2 22 6 30-22 7-33 22-37 46-7 44-9 96-15 140 28 7 58 9 87 9s60-2 88-9c-7-44-9-96-16-140-4-24-15-39-37-46 4-8 6-18 6-30 0-27-14-49-41-49z"/>
<path fill="none" stroke="#080914" stroke-width="2.200" stroke-linecap="round" opacity=".7" d="M1120 380c3 26 3 56 0 84M1099 396c-7 18-6 40 3 58M1141 396c7 18 6 40-3 58"/>
<path fill="none" stroke="#080914" stroke-width="2.500" stroke-linecap="round" opacity=".8" d="M1085 453c10 12 22 18 35 18s25-6 35-18M1120 472c-3 50-3 110 0 174M1094 500c-6 46-10 94-18 140M1147 500c6 46 10 94 18 140M1106 520c-2 40-4 80-9 122M1135 520c2 40 4 80 9 122"/>
<path fill="#1d1932" d="M1168 470c14 14 22 38 26 62l-13 12c-10-10-18-22-24-36z"/>
<path stroke="#8d94b8" stroke-width="9" d="M1168 526l24 17"/><path stroke="#e6eaf8" stroke-width="2" d="M1170 524l24 17"/><path stroke="#2a2d4a" stroke-width="9" d="M1186 538.700l2.500 1.800"/><path fill="#100e1e" d="M1169 521c6-3 13 0 15 6 1 6-3 11-9 11s-11-4-11-9 2-7 5-8z"/>
<g fill="none" stroke-linecap="round"><path stroke="#ffd9a6" stroke-width="3" d="M1081 432c-5-32 11-56 39-56s44 24 39 56M1083 455c-20 7-30 21-34 44-6 40-8 90-13 134M1158 456c14 5 23 13 29 26"/><path stroke="#7fe0d2" stroke-width="3" opacity=".85" d="M1193 548c4 30 6 60 12 88"/></g>
</g>
<g id="cat"><path fill="#0a0c17" d="M944 646c-7-40 3-66 21-78-7-10-8-23-5-39l14 12q10-3 21 0l14-12c3 16 2 29-5 39 19 12 28 39 21 78z"/><path fill="none" stroke="#0a0c17" stroke-width="10" stroke-linecap="round" d="M948 641c-30 5-42-15-28-29 7-7 17-3 14 6"/><path fill="none" stroke="#ffd9a6" stroke-width="2.500" stroke-linecap="round" d="M1009 531c2 13 0 24-5 33M1006 570c12 13 19 34 19 60M961 531c-2 13 0 24 5 33M975 541q10-3 20 0M961 572c-10 10-17 26-17 46"/></g>
<path fill="url(#fade)" d="M0 640h${W}v56H0z"/><path fill="#0d111c" d="M0 695h${W}v25H0z"/>
</svg>`.replace(/<use href="#sh"[^>]*>\n/, '').replace(/>\n+</g, '><');
