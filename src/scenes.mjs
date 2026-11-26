// Nine original vector scenes for 26 November 2026, one per illustrated story.
// Each function takes the region colour and returns a complete <svg>. Big ones are 416x170 / 290x170, small ones 160x70.
const frame = (w, hgt, bg, inner) =>
  `<svg viewBox="0 0 ${w} ${hgt}" preserveAspectRatio="xMidYMid slice"><rect width="${w}" height="${hgt}" fill="${bg}"/>${inner}</svg>`;
const say = (x, y, size, str, more = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-family="Segoe UI,Arial,sans-serif" font-weight="800" ${more}>${str}</text>`;

const flame = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">
  <path d="M0 0c-14-10-16-26-6-38 1 8 5 11 9 12-2-14 4-26 14-32-2 14 6 20 10 30 4-4 5-9 4-14 10 12 8 32-5 42z" fill="#e8501f"/>
  <path d="M3 0c-8-6-8-15-3-22 1 5 4 7 6 7 0-8 3-13 8-16 0 8 5 12 6 18 6 6 1 12-3 13z" fill="#ffc531"/></g>`;
const smoke = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#3d4148" opacity=".8">
  <circle cx="0" cy="0" r="14"/><circle cx="14" cy="-14" r="18"/><circle cx="36" cy="-28" r="22"/><circle cx="64" cy="-38" r="26"/></g>`;
const mine = (x, y) => `<g transform="translate(${x} ${y})" stroke="#1b1d21" stroke-width="3">
  ${[0, 45, 90, 135].map((a) => `<line x1="-13" y1="0" x2="13" y2="0" transform="rotate(${a})"/>`).join('')}
  <circle r="8.5" fill="#1b1d21" stroke="none"/><line x1="0" y1="8" x2="0" y2="40" stroke-width="1.5" stroke-dasharray="3 3"/></g>`;
// a long tanker seen side-on; x,y is the waterline at the stern
const tanker = (x, y, len, hull) => `<g transform="translate(${x} ${y})">
  <path d="M0 -16h${len}l-12 16h-${len - 20}z" fill="${hull}"/>
  <rect x="6" y="-36" width="26" height="20" fill="#f1ede3"/><rect x="12" y="-44" width="9" height="8" fill="#c2452d"/>
  <rect x="38" y="-21" width="${len - 62}" height="5" fill="#8b2f1f"/></g>`;

export const SCENES = {
  // LEAD: two tankers burning over mines in the strait
  hormuz: () => frame(416, 170, '#f4d9b0', `
    <path d="M0 62 l40-22 34 12 46-26 52 20 44-16 60 22 50-14 90 24v20H0z" fill="#d9b382"/>
    ${smoke(92, 60, 1)}${smoke(282, 66, .85)}
    ${flame(92, 100, 1.25)}${flame(140, 102, .8)}${flame(288, 104, 1.05)}
    ${tanker(40, 116, 170, '#30343b')}${tanker(240, 116, 140, '#4a4f58')}
    <rect y="116" width="416" height="54" fill="#1f6f95"/>
    <path d="M0 116q13-7 26 0t26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0v6H0z" fill="#3d93b8"/>
    ${mine(128, 142)}${mine(214, 150)}${mine(300, 140)}
    ${say(12, 163, 14, 'STRAIT OF HORMUZ', 'fill="#fff" letter-spacing="1"')}
    ${say(404, 163, 14, '2 TANKERS · SEA MINES', 'text-anchor="end" fill="#ffd23f"')}`),

  // LEAD: the summit table, 27 seats, three of them asking out
  summit: (c) => {
    let seats = '';
    for (let i = 0; i < 27; i++) {
      const a = (i / 27) * Math.PI * 2 - Math.PI / 2;
      const out = i >= 12 && i <= 14;
      seats += `<circle cx="${(139 + Math.cos(a) * 116).toFixed(1)}" cy="${(78 + Math.sin(a) * 60).toFixed(1)}" r="8.5" fill="${out ? '#e8501f' : '#ffd23f'}" stroke="#0d2a5c" stroke-width="2"/>`;
    }
    return frame(278, 170, '#12357a', `<ellipse cx="139" cy="78" rx="94" ry="40" fill="#0d2a5c" stroke="${c}" stroke-width="2"/>${seats}
      ${say(139, 84, 34, '€45bn', 'text-anchor="middle" fill="#fff"')}
      ${say(139, 102, 12, 'LOAN FOR UKRAINE', 'text-anchor="middle" fill="#ffd23f" letter-spacing="1"')}
      ${say(139, 163, 12, '27 AT THE TABLE · 3 WANT OUT', 'text-anchor="middle" fill="#fff"')}`);
  },

  // LEAD: the thread-like virus and the day's two figures
  ebola: () => frame(278, 170, '#3a1210', `
    <path d="M22 132c40 24 86 8 84-30s-44-46-66-22 0 52 28 46 34-34 16-44" fill="none" stroke="#e8501f" stroke-width="11" stroke-linecap="round"/>
    <path d="M22 132c40 24 86 8 84-30s-44-46-66-22 0 52 28 46 34-34 16-44" fill="none" stroke="#ffb199" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9"/>
    ${say(268, 56, 44, '12,021', 'text-anchor="end" fill="#fff"')}
    ${say(268, 74, 13, 'CONFIRMED CASES', 'text-anchor="end" fill="#ffb199" letter-spacing="1"')}
    ${say(268, 120, 34, '5,904', 'text-anchor="end" fill="#ffd23f"')}
    ${say(268, 138, 13, 'DEATHS', 'text-anchor="end" fill="#ffb199" letter-spacing="1"')}`),

  // interest rate stepping up
  rate: (c) => frame(160, 70, '#efe7f6', `
    <path d="M8 56h52v-16h46v-18h46" fill="none" stroke="${c}" stroke-width="5"/>
    <path d="M140 12l14 10-14 10z" fill="${c}"/>
    ${say(10, 30, 22, '3.25%', 'fill="#3c2259"')}${say(10, 68, 9, '3.00', 'fill="#3c2259"')}`),

  // storage tanks, fire and smoke
  depot: () => frame(160, 70, '#fbe3c8', `
    ${smoke(70, 26, .7)}
    <rect x="8" y="36" width="34" height="28" rx="3" fill="#aab1ba"/><rect x="46" y="30" width="38" height="34" rx="3" fill="#c7ccd3"/>
    <rect x="112" y="16" width="9" height="48" fill="#8a919b"/><rect x="126" y="26" width="26" height="38" rx="3" fill="#aab1ba"/>
    ${flame(66, 34, .75)}${flame(96, 60, .6)}
    <rect y="64" width="160" height="6" fill="#6b5a45"/>`),

  // a ship going down by the stern
  sinking: (c) => frame(160, 70, '#dcecf5', `
    <g transform="rotate(-24 80 44)"><path d="M30 30h96l-10 18H38z" fill="#30343b"/><rect x="38" y="14" width="22" height="16" fill="#f1ede3"/>
      <rect x="64" y="25" width="50" height="5" fill="#8b2f1f"/></g>
    <path d="M0 46q10-7 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0v24H0z" fill="${c}"/>
    <path d="M0 58q10-6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/>
    ${say(6, 66, 10, '7,000 t DIESEL', 'fill="#fff"')}`),

  // a parade balloon straining in the wind under a storm cloud
  parade: (c) => frame(160, 70, '#dfe5ea', `
    <g fill="#6f7a86"><circle cx="34" cy="16" r="13"/><circle cx="52" cy="12" r="15"/><circle cx="72" cy="17" r="12"/><rect x="24" y="16" width="58" height="12" rx="6"/></g>
    <path d="M6 40h34M2 50h46M10 60h30M92 14h30M100 24h22" stroke="#6f7a86" stroke-width="2.5" stroke-linecap="round"/>
    <g transform="rotate(24 112 40)"><ellipse cx="112" cy="36" rx="24" ry="17" fill="#e8501f"/><path d="M106 52h12l-3 6h-6z" fill="#e8501f"/>
      <path d="M100 30l12 8 12-8" fill="none" stroke="#fff" stroke-width="3"/></g>
    <path d="M100 56l8 14M106 57l12 13" stroke="#333" stroke-width="1.2"/>
    ${say(154, 66, 10, '100th', 'text-anchor="end" fill="${c}"')}`),

  // Beijing, Tokyo and Singapore answer Washington
  reply: (c) => {
    const b = (x, w, name) => `<rect x="${x}" y="8" width="${w}" height="26" rx="6" fill="#fff" stroke="${c}" stroke-width="2"/>
      <path d="M${x + 12} 34l4 9 7-9z" fill="#fff" stroke="${c}" stroke-width="2"/><rect x="${x + 11}" y="31" width="13" height="4" fill="#fff"/>
      ${say(x + w / 2, 26, 11, name, 'text-anchor="middle" fill="#222"')}`;
    return frame(160, 70, '#f3ecf8', `${b(4, 50, 'CHINA')}${b(58, 48, 'JAPAN')}${b(110, 46, 'S’PORE')}
      ${say(80, 63, 15, 'NO TO US TARIFFS', 'text-anchor="middle" fill="#c2452d"')}`);
  },

  // green bars back above the line
  rebound: () => {
    const bars = [['TPE', 2.5], ['DAX', 2.14], ['FTSE', 1.8], ['HK', 1.19]];
    return frame(160, 70, '#e7f3ea', `<line x1="6" y1="56" x2="154" y2="56" stroke="#333" stroke-width="1.5"/>` + bars.map(([n, v], i) => {
      const x = 12 + i * 37, t = v * 16;
      return `<rect x="${x}" y="${56 - t}" width="24" height="${t}" fill="#2f8f5b"/>${say(x + 12, 67, 9, n, 'text-anchor="middle" fill="#333"')}
        ${say(x + 12, 52 - t, 10, '+' + v, 'text-anchor="middle" fill="#1d6b40"')}`;
    }).join(''));
  },
};
