// Draws the header artwork: Kuala Lumpur at night, seen from an Ampang rooftop.
// Seeded, so every build gives the same picture.
let s = 24;
const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
const R = (a, b) => Math.round(a + rnd() * (b - a));
const W = 1600, H = 720;

const stars = (() => {
  let d = '';
  for (let i = 0; i < 130; i++) { const r = rnd() < 0.15 ? 2 : 1; d += `M${R(0, W)} ${R(0, 400)}h${r}v${r}h-${r}z`; }
  return d;
})();

function buildings(base, minH, maxH, minW, maxW, lit) {
  let d = `M0 ${H}`, w = '', x = 0;
  while (x < W) {
    const bw = R(minW, maxW), h = R(minH, maxH), top = base - h;
    d += `V${top}h${bw}`;
    if (rnd() < 0.25) d += '';
    for (let wy = top + 10; wy < base - 8; wy += 11)
      for (let wx = x + 7; wx < x + bw - 7; wx += 9)
        if (rnd() < lit) w += `M${wx} ${wy}h4v5h-4z`;
    x += bw;
  }
  return { d: d + `V${H}z`, w };
}
const far = buildings(600, 30, 120, 34, 70, 0.10);
const near = buildings(660, 40, 130, 50, 100, 0.13);

// one Petronas tower, centred on x
const tower = (x) => {
  const seg = [[34, 600], [34, 400], [30, 400], [30, 345], [25, 345], [25, 305], [19, 305], [19, 276], [12, 276], [12, 254], [5, 254], [2, 236], [1, 180]];
  return 'M' + seg.map(([w, y]) => `${x - w} ${y}`).join('L') + 'L' + seg.reverse().map(([w, y]) => `${x + w} ${y}`).join('L') + 'z';
};
const bands = (x) => { let d = ''; for (let y = 312; y < 590; y += 9) { const w = y < 345 ? 22 : y < 400 ? 27 : 31; d += `M${x - w} ${y}h${2 * w}`; } return d; };

const cloud = (x, y, k, o) => `<use href="#c" transform="translate(${x} ${y}) scale(${k})" opacity="${o}"/>`;

export const scene = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">
<defs>
<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d111c"/><stop offset=".4" stop-color="#1a2140"/><stop offset=".68" stop-color="#46385f"/><stop offset=".86" stop-color="#a8606a"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#ffd9b8" stop-opacity=".5"/><stop offset=".45" stop-color="#ffb38a" stop-opacity=".16"/><stop offset="1" stop-color="#ffb38a" stop-opacity="0"/></radialGradient>
<linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3e2"/><stop offset="1" stop-color="#ffc39c"/></linearGradient>
<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d111c" stop-opacity="0"/><stop offset="1" stop-color="#0d111c"/></linearGradient>
<linearGradient id="t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2b4c"/><stop offset=".6" stop-color="#54486f"/><stop offset="1" stop-color="#34315a"/></linearGradient>
<path id="c" d="M0 60C10 38 40 34 58 42 66 12 110 2 134 22 156-8 214-4 226 30 252 20 284 32 288 52 316 46 344 52 352 62z"/>
</defs>
<path fill="url(#s)" d="M0 0h${W}v${H}H0z"/>
<path fill="#e9ecff" opacity=".75" d="${stars}"/>
<circle cx="1150" cy="330" r="400" fill="url(#g)"/>
<circle cx="1150" cy="330" r="165" fill="url(#m)"/>
<g fill="#f0b190" opacity=".45"><circle cx="1090" cy="270" r="26"/><circle cx="1205" cy="240" r="17"/><circle cx="1240" cy="330" r="30"/><circle cx="1140" cy="215" r="9"/></g>
<g fill="#6d5077">${cloud(60, 420, 1.5, .55)}${cloud(520, 455, 1.2, .5)}${cloud(1240, 395, 1.25, .75)}${cloud(860, 420, .9, .7)}</g>
<g fill="#b97a80">${cloud(-120, 500, 1.6, .4)}${cloud(380, 520, 1.3, .35)}${cloud(1330, 490, 1.3, .4)}</g>
<path fill="#2b2a4b" d="${far.d}"/><path fill="#ffc48f" opacity=".6" d="${far.w}"/>
<path fill="url(#t)" d="${tower(832)}${tower(932)}M860 440h44v11h-44zM864 450l16 44h4l16-44h-5l-13 36-13-36z"/>
<path stroke="#ffd9a8" stroke-width="1.6" opacity=".5" d="${bands(832)}${bands(932)}"/>
<path fill="#34315a" d="M1441 600l5-250h8l5 250zM1424 350q26-34 52 0l-9 16h-34zM1446 340h8L1451 236h-2z"/><path stroke="#ffd9a8" stroke-width="3" opacity=".7" d="M1427 350h46"/>
<g fill="#ff6b6b"><circle cx="832" cy="181" r="3"/><circle cx="932" cy="181" r="3"/><circle cx="1450" cy="237" r="3"/></g>
<path fill="#171a31" d="${near.d}"/><path fill="#ffb87a" opacity=".6" d="${near.w}"/>
<g id="roof"><path fill="#0b0e18" d="M700 622H1600V720H700z"/><path fill="#2a2744" d="M690 612H1600v10H690z"/><path fill="#0b0e18" d="M1330 612v-74h86v74zM1322 530h102v9h-102zM1500 612V470h4v142zM1478 492h48v3h-48zM1484 508h36v3h-36z"/></g>
<g id="hacker">
<path fill="#0e1120" d="M1062 614c-6-22 0-60 14-88 10-20 28-32 48-36h52c22 5 38 18 47 38 13 28 18 64 13 86z"/>
<path fill="#171b31" d="M1112 492c4 26 20 36 38 36s34-10 38-36c-8 7-22 11-38 11s-30-4-38-11z"/>
<path fill="#0a0c17" d="M1150 384c-40 0-62 27-62 62 0 16-5 27-13 37 9 1 16-2 21-6-1 12-6 20-11 26 13-1 22-7 28-14 2 8 1 14-1 20 11-4 18-11 22-18 4 8 9 13 17 16 7-3 12-9 15-16 5 7 12 13 22 17-2-7-3-13-1-20 7 7 16 12 28 13-6-7-10-15-11-26 6 4 13 6 21 5-8-10-13-21-13-37 0-33-22-59-62-59z"/>
<path fill="none" stroke="#ffc39c" stroke-width="2.5" stroke-linecap="round" opacity=".9" d="M1094 422c9-24 29-36 54-37M1190 396c12 9 20 24 21 44M1074 530c9-19 24-32 42-37M1222 524c12 24 18 52 16 80"/>
<path fill="none" stroke="#2e3557" stroke-width="9" d="M1088 446c0-44 24-68 62-68s62 24 62 68"/>
<path fill="#2e3557" d="M1098 408l-6-40 32 18zM1202 408l6-40-32 18z"/><path fill="#7fe0d2" d="M1102 396l-4-19 15 9zM1198 396l4-19-15 9z"/>
<rect x="1078" y="432" width="20" height="38" rx="9" fill="#2e3557"/><rect x="1202" y="432" width="20" height="38" rx="9" fill="#2e3557"/><path stroke="#7fe0d2" stroke-width="3" stroke-linecap="round" d="M1083 442v18M1217 442v18"/>
</g>
<g id="cat"><path fill="#0a0c17" d="M968 613c-6-34 2-58 18-68-6-9-7-20-4-34l12 10q9-3 18 0l12-10c3 14 2 25-4 34 16 10 24 34 18 68z"/><path fill="none" stroke="#0a0c17" stroke-width="9" stroke-linecap="round" d="M966 608c-26 4-36-14-24-26 6-6 14-2 12 5"/><path fill="none" stroke="#ffc39c" stroke-width="2" stroke-linecap="round" opacity=".8" d="M1024 515c2 11 0 21-4 29M1026 550c10 13 14 32 12 54"/></g>
<path fill="url(#f)" d="M0 600h${W}v90H0z"/><path fill="#0d111c" d="M0 689h${W}v31H0z"/>
</svg>`.replace(/>\n</g, '><');
