/**
 * Generates the illustrated studio artwork used for seed listings, categories and the hero.
 * Output: public/images/{hero,categories,studios}/*.svg   (run: npm run art)
 *
 * These are original, lightweight illustrations. Swap any file for real photography —
 * the app only cares about the URL stored on the studio document.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");
for (const d of ["hero", "categories", "studios"]) mkdirSync(join(root, d), { recursive: true });

const f = (n) => Math.round(n * 10) / 10;

/* ---------- shared pieces ---------- */
const defs = (id, p) => `
<defs>
  <linearGradient id="${id}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.wall1}"/><stop offset="1" stop-color="${p.wall2}"/></linearGradient>
  <linearGradient id="${id}floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.floor1}"/><stop offset="1" stop-color="${p.floor2}"/></linearGradient>
  <radialGradient id="${id}glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${p.glow}" stop-opacity=".85"/><stop offset=".45" stop-color="${p.glow}" stop-opacity=".25"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient>
  <radialGradient id="${id}glow2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${p.glow2}" stop-opacity=".8"/><stop offset="1" stop-color="${p.glow2}" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.glow}" stop-opacity=".55"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></linearGradient>
  <linearGradient id="${id}beam2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.glow2}" stop-opacity=".5"/><stop offset="1" stop-color="${p.glow2}" stop-opacity="0"/></linearGradient>
  <radialGradient id="${id}vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${p.vig}"/></radialGradient>
  <filter id="${id}blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${p.blur ?? 18}"/></filter>
  <filter id="${id}grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter>
</defs>`;

const stand = (x, y, h, u, c = "#1b2026") =>
  `<g stroke="${c}" stroke-width="${f(7 * u)}" stroke-linecap="round" fill="none"><path d="M${f(x)} ${f(y)} V${f(y + h)}"/><path d="M${f(x)} ${f(y + h)} l${f(-60 * u)} ${f(46 * u)} M${f(x)} ${f(y + h)} l${f(60 * u)} ${f(46 * u)} M${f(x)} ${f(y + h)} v${f(52 * u)}"/></g>`;

const softbox = (id, x, y, u, c = "#23272b") =>
  `<circle cx="${f(x)}" cy="${f(y)}" r="${f(190 * u)}" fill="url(#${id}glow)"/>
   ${stand(x, y + 90 * u, 330 * u, u)}
   <rect x="${f(x - 70 * u)}" y="${f(y - 90 * u)}" width="${f(140 * u)}" height="${f(180 * u)}" rx="${f(10 * u)}" fill="${c}"/>
   <rect x="${f(x - 58 * u)}" y="${f(y - 78 * u)}" width="${f(116 * u)}" height="${f(156 * u)}" rx="${f(6 * u)}" fill="#fff6e0"/>`;

const tripodCam = (x, y, u, c = "#14181c") =>
  `<g stroke="${c}" stroke-width="${f(6 * u)}" stroke-linecap="round" fill="none"><path d="M${f(x)} ${f(y)} l${f(-70 * u)} ${f(330 * u)} M${f(x)} ${f(y)} l${f(70 * u)} ${f(330 * u)} M${f(x)} ${f(y)} v${f(340 * u)}"/></g>
   <rect x="${f(x - 52 * u)}" y="${f(y - 62 * u)}" width="${f(104 * u)}" height="${f(66 * u)}" rx="${f(8 * u)}" fill="${c}"/>
   <circle cx="${f(x + 56 * u)}" cy="${f(y - 30 * u)}" r="${f(26 * u)}" fill="#0b0e11"/><circle cx="${f(x + 56 * u)}" cy="${f(y - 30 * u)}" r="${f(13 * u)}" fill="#2d4a58"/>`;

/* ---------- scenes (W x H canvas; u = unit scale) ---------- */
const scenes = {
  photo(id, W, H, p) {
    const u = H / 900;
    return `<rect width="${W}" height="${H}" fill="url(#${id}wall)"/>
    <path d="M0 ${f(H * 0.64)} C${f(W * 0.25)} ${f(H * 0.69)} ${f(W * 0.75)} ${f(H * 0.69)} ${f(W)} ${f(H * 0.64)} V${H} H0Z" fill="url(#${id}floor)"/>
    <rect x="${f(W * 0.17)}" y="${f(H * 0.09)}" width="${f(W * 0.66)}" height="${f(16 * u)}" rx="8" fill="#2b2f33"/>
    <path d="M${f(W * 0.2)} ${f(H * 0.1)} H${f(W * 0.8)} V${f(H * 0.6)} Q${f(W * 0.8)} ${f(H * 0.76)} ${f(W * 0.7)} ${f(H * 0.76)} H${f(W * 0.3)} Q${f(W * 0.2)} ${f(H * 0.76)} ${f(W * 0.2)} ${f(H * 0.6)}Z" fill="#faf8f3"/>
    <ellipse cx="${f(W * 0.5)}" cy="${f(H * 0.78)}" rx="${f(W * 0.3)}" ry="${f(H * 0.05)}" fill="#000" opacity=".12" filter="url(#${id}blur)"/>
    ${softbox(id, W * 0.12, H * 0.34, u * 1.05)}${softbox(id, W * 0.88, H * 0.3, u * 0.95)}
    ${tripodCam(W * 0.42, H * 0.46, u)}
    <g transform="translate(${f(W * 0.62)} ${f(H * 0.7)})"><ellipse cx="0" cy="${f(70 * u)}" rx="${f(48 * u)}" ry="${f(10 * u)}" fill="#000" opacity=".15"/><rect x="${f(-40 * u)}" y="0" width="${f(80 * u)}" height="${f(16 * u)}" rx="6" fill="${p.accent}"/><path d="M${f(-26 * u)} ${f(16 * u)} l${f(-8 * u)} ${f(58 * u)} M${f(26 * u)} ${f(16 * u)} l${f(8 * u)} ${f(58 * u)}" stroke="#2b2f33" stroke-width="${f(6 * u)}" stroke-linecap="round"/></g>`;
  },

  film(id, W, H, p) {
    const u = H / 900;
    const lamp = (x, c, a) => `<g><polygon points="${f(x - 14 * u)},${f(H * 0.16)} ${f(x + 14 * u)},${f(H * 0.16)} ${f(x + a + 150 * u)},${f(H * 0.78)} ${f(x + a - 150 * u)},${f(H * 0.78)}" fill="url(#${id}${c})"/><rect x="${f(x - 26 * u)}" y="${f(H * 0.12)}" width="${f(52 * u)}" height="${f(34 * u)}" rx="${f(6 * u)}" fill="#151c23"/><circle cx="${f(x)}" cy="${f(H * 0.16)}" r="${f(9 * u)}" fill="#fff4d6"/></g>`;
    return `<rect width="${W}" height="${H}" fill="url(#${id}wall)"/>
    <rect y="${f(H * 0.66)}" width="${W}" height="${f(H * 0.34)}" fill="url(#${id}floor)"/>
    <rect x="${f(W * 0.3)}" y="${f(H * 0.26)}" width="${f(W * 0.4)}" height="${f(H * 0.4)}" fill="#1d7a55" opacity=".85"/>
    <rect x="${f(W * 0.05)}" y="${f(H * 0.07)}" width="${f(W * 0.9)}" height="${f(9 * u)}" rx="4" fill="#2a3641"/><rect x="${f(W * 0.05)}" y="${f(H * 0.09)}" width="${f(W * 0.9)}" height="${f(6 * u)}" fill="#202a33"/>
    ${lamp(W * 0.18, "beam", 60 * u)}${lamp(W * 0.38, "beam2", -40 * u)}${lamp(W * 0.58, "beam", 40 * u)}${lamp(W * 0.8, "beam2", -70 * u)}
    <ellipse cx="${f(W * 0.5)}" cy="${f(H * 0.8)}" rx="${f(W * 0.4)}" ry="${f(H * 0.07)}" fill="url(#${id}glow)" opacity=".6"/>
    <g transform="translate(${f(W * 0.42)} ${f(H * 0.7)})">
      <rect x="${f(-110 * u)}" y="${f(60 * u)}" width="${f(220 * u)}" height="${f(24 * u)}" rx="${f(6 * u)}" fill="#10161c"/>
      <circle cx="${f(-80 * u)}" cy="${f(100 * u)}" r="${f(18 * u)}" fill="#0a0e12"/><circle cx="${f(80 * u)}" cy="${f(100 * u)}" r="${f(18 * u)}" fill="#0a0e12"/>
      <rect x="${f(-20 * u)}" y="${f(-6 * u)}" width="${f(40 * u)}" height="${f(66 * u)}" fill="#161d24"/>
      <rect x="${f(-90 * u)}" y="${f(-66 * u)}" width="${f(150 * u)}" height="${f(70 * u)}" rx="${f(8 * u)}" fill="#1b242c"/>
      <rect x="${f(60 * u)}" y="${f(-52 * u)}" width="${f(60 * u)}" height="${f(42 * u)}" rx="${f(5 * u)}" fill="#0d1318"/><circle cx="${f(124 * u)}" cy="${f(-31 * u)}" r="${f(18 * u)}" fill="#26465a"/>
    </g>
    <g transform="translate(${f(W * 0.75)} ${f(H * 0.78)})" fill="#10161c"><rect x="${f(-26 * u)}" y="${f(-70 * u)}" width="${f(52 * u)}" height="${f(8 * u)}"/><rect x="${f(-26 * u)}" y="${f(-70 * u)}" width="${f(8 * u)}" height="${f(70 * u)}"/><rect x="${f(18 * u)}" y="${f(-70 * u)}" width="${f(8 * u)}" height="${f(70 * u)}"/><rect x="${f(-26 * u)}" y="${f(-30 * u)}" width="${f(52 * u)}" height="${f(24 * u)}" fill="${p.accent}"/></g>`;
  },

  podcast(id, W, H, p) {
    const u = H / 900;
    let panels = "";
    const cols = 9, rows = 4, pw = (W * 0.84) / cols, ph = (H * 0.34) / rows;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const tone = (c + r) % 3 === 0 ? p.panelA : (c + r) % 3 === 1 ? p.panelB : p.panelC;
        panels += `<rect x="${f(W * 0.08 + c * pw + 3)}" y="${f(H * 0.1 + r * ph + 3)}" width="${f(pw - 6)}" height="${f(ph - 6)}" rx="${f(5 * u)}" fill="${tone}"/>`;
      }
    const mic = (x) => `<g><path d="M${f(x)} ${f(H * 0.5)} q${f(30 * u)} ${f(-120 * u)} ${f(-10 * u)} ${f(-200 * u)}" stroke="#15181c" stroke-width="${f(7 * u)}" fill="none" stroke-linecap="round"/><rect x="${f(x - 20 * u)}" y="${f(H * 0.5 - 285 * u)}" width="${f(40 * u)}" height="${f(86 * u)}" rx="${f(20 * u)}" fill="#20262c"/><rect x="${f(x - 14 * u)}" y="${f(H * 0.5 - 276 * u)}" width="${f(28 * u)}" height="${f(60 * u)}" rx="${f(14 * u)}" fill="#3a444d"/><circle cx="${f(x)}" cy="${f(H * 0.5 - 168 * u)}" r="${f(10 * u)}" fill="${p.accent}"/></g>`;
    return `<rect width="${W}" height="${H}" fill="url(#${id}wall)"/>${panels}
    <rect y="${f(H * 0.72)}" width="${W}" height="${f(H * 0.28)}" fill="url(#${id}floor)"/>
    <path d="M${f(W * 0.12)} ${f(H * 0.6)} h${f(120 * u)}" stroke="${p.accent}" stroke-width="${f(7 * u)}" stroke-linecap="round" opacity=".95"/><circle cx="${f(W * 0.15)}" cy="${f(H * 0.6)}" r="${f(120 * u)}" fill="url(#${id}glow)"/>
    <circle cx="${f(W * 0.8)}" cy="${f(H * 0.28)}" r="${f(210 * u)}" fill="url(#${id}glow2)"/>
    <rect x="${f(W * 0.26)}" y="${f(H * 0.5)}" width="${f(W * 0.48)}" height="${f(24 * u)}" rx="${f(10 * u)}" fill="#2b2420"/>
    <rect x="${f(W * 0.3)}" y="${f(H * 0.5 + 24 * u)}" width="${f(12 * u)}" height="${f(H * 0.22)}" fill="#1b1613"/><rect x="${f(W * 0.7 - 12 * u)}" y="${f(H * 0.5 + 24 * u)}" width="${f(12 * u)}" height="${f(H * 0.22)}" fill="#1b1613"/>
    ${mic(W * 0.38)}${mic(W * 0.62)}
    <rect x="${f(W * 0.04)}" y="${f(H * 0.62)}" width="${f(W * 0.18)}" height="${f(H * 0.2)}" rx="${f(26 * u)}" fill="${p.sofa}"/>
    <ellipse cx="${f(W * 0.5)}" cy="${f(H * 0.93)}" rx="${f(W * 0.32)}" ry="${f(H * 0.04)}" fill="#000" opacity=".25" filter="url(#${id}blur)"/>`;
  },

  music(id, W, H, p) {
    const u = H / 900;
    let foam = "";
    for (let r = 0; r < 6; r++)
      for (let c = 0; c < 14; c++)
        foam += `<path d="M${f(W * 0.02 + c * (W * 0.07))} ${f(H * 0.08 + r * H * 0.075 + H * 0.0375)} l${f(W * 0.0175)} ${f(-H * 0.0375)} l${f(W * 0.0175)} ${f(H * 0.0375)} l${f(-W * 0.0175)} ${f(H * 0.0375)}Z" fill="${(r + c) % 2 ? p.panelA : p.panelB}"/>`;
    let knobs = "";
    for (let r = 0; r < 3; r++) for (let c = 0; c < 18; c++) knobs += `<circle cx="${f(W * 0.2 + c * W * 0.034)}" cy="${f(H * 0.72 + r * 26 * u)}" r="${f(6 * u)}" fill="${c % 5 === 0 ? p.accent : "#5b6a75"}"/>`;
    const spk = (x) => `<rect x="${f(x - 70 * u)}" y="${f(H * 0.34)}" width="${f(140 * u)}" height="${f(230 * u)}" rx="${f(14 * u)}" fill="#161c22"/><circle cx="${f(x)}" cy="${f(H * 0.34 + 150 * u)}" r="${f(48 * u)}" fill="#0c1014"/><circle cx="${f(x)}" cy="${f(H * 0.34 + 150 * u)}" r="${f(22 * u)}" fill="#26323b"/><circle cx="${f(x)}" cy="${f(H * 0.34 + 48 * u)}" r="${f(18 * u)}" fill="#0c1014"/>`;
    return `<rect width="${W}" height="${H}" fill="url(#${id}wall)"/>${foam}
    <rect y="${f(H * 0.78)}" width="${W}" height="${f(H * 0.22)}" fill="url(#${id}floor)"/>
    <circle cx="${f(W * 0.5)}" cy="${f(H * 0.5)}" r="${f(H * 0.42)}" fill="url(#${id}glow)" opacity=".55"/>
    ${spk(W * 0.2)}${spk(W * 0.8)}
    <path d="M${f(W * 0.15)} ${f(H * 0.68)} H${f(W * 0.85)} l${f(60 * u)} ${f(150 * u)} H${f(W * 0.15 - 60 * u)}Z" fill="#1e2830"/>
    <rect x="${f(W * 0.15)}" y="${f(H * 0.66)}" width="${f(W * 0.7)}" height="${f(14 * u)}" fill="#2b3944"/>${knobs}
    <g transform="translate(${f(W * 0.92)} ${f(H * 0.5)}) rotate(14)"><ellipse cx="0" cy="${f(60 * u)}" rx="${f(50 * u)}" ry="${f(60 * u)}" fill="#a8672f"/><rect x="${f(-9 * u)}" y="${f(-150 * u)}" width="${f(18 * u)}" height="${f(190 * u)}" fill="#6b4220"/><circle cx="0" cy="${f(60 * u)}" r="${f(16 * u)}" fill="#1a1410"/></g>`;
  },

  workshop(id, W, H, p) {
    const u = H / 900;
    const easel = (x, y, s, c1, c2) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" stroke="#4a3426" stroke-width="${f(8 * u)}" stroke-linecap="round" fill="none"><path d="M0 0 L${f(-70 * u)} ${f(380 * u)} M0 0 L${f(70 * u)} ${f(380 * u)} M0 0 V${f(400 * u)}"/><path d="M${f(-110 * u)} ${f(250 * u)} H${f(110 * u)}"/></g>
      <g transform="translate(${f(x)} ${f(y)}) scale(${s})"><rect x="${f(-95 * u)}" y="${f(-120 * u)}" width="${f(190 * u)}" height="${f(250 * u)}" fill="#fffdf8" stroke="#d9cdb8" stroke-width="${f(3 * u)}"/><circle cx="${f(-20 * u)}" cy="${f(-30 * u)}" r="${f(52 * u)}" fill="${c1}"/><rect x="${f(-10 * u)}" y="${f(20 * u)}" width="${f(86 * u)}" height="${f(70 * u)}" fill="${c2}"/><path d="M${f(-80 * u)} ${f(100 * u)} q${f(60 * u)} ${f(-60 * u)} ${f(130 * u)} ${f(-20 * u)}" stroke="${p.accent}" stroke-width="${f(10 * u)}" fill="none"/></g>`;
    return `<rect width="${W}" height="${H}" fill="url(#${id}wall)"/>
    <rect x="${f(W * 0.3)}" y="${f(H * 0.08)}" width="${f(W * 0.4)}" height="${f(H * 0.5)}" fill="#fff7de"/>
    <polygon points="${f(W * 0.3)},${f(H * 0.58)} ${f(W * 0.7)},${f(H * 0.58)} ${f(W * 0.92)},${f(H * 0.98)} ${f(W * 0.08)},${f(H * 0.98)}" fill="url(#${id}beam)" opacity=".55"/>
    <g stroke="#e6d7b8" stroke-width="${f(8 * u)}"><path d="M${f(W * 0.5)} ${f(H * 0.08)} V${f(H * 0.58)}"/><path d="M${f(W * 0.3)} ${f(H * 0.33)} H${f(W * 0.7)}"/></g>
    <rect x="${f(W * 0.3)}" y="${f(H * 0.08)}" width="${f(W * 0.4)}" height="${f(H * 0.5)}" fill="none" stroke="#3b2f26" stroke-width="${f(10 * u)}"/>
    <rect y="${f(H * 0.7)}" width="${W}" height="${f(H * 0.3)}" fill="url(#${id}floor)"/>
    ${easel(W * 0.16, H * 0.3, 1, p.accent, "#4FA6A0")}${easel(W * 0.84, H * 0.34, 0.9, "#4FA6A0", p.accent)}
    <rect x="${f(W * 0.3)}" y="${f(H * 0.72)}" width="${f(W * 0.4)}" height="${f(18 * u)}" rx="${f(6 * u)}" fill="#6a4a34"/>
    <g>${[0, 1, 2, 3].map((i) => `<rect x="${f(W * 0.34 + i * 58 * u)}" y="${f(H * 0.72 - 54 * u)}" width="${f(34 * u)}" height="${f(54 * u)}" rx="${f(6 * u)}" fill="${["#E9A75B", "#4FA6A0", "#b55a3c", "#d9c9a8"][i]}"/>`).join("")}</g>`;
  },

  loft(id, W, H, p) {
    const u = H / 900;
    const arch = (x) => `<path d="M${f(x - 90 * u)} ${f(H * 0.62)} V${f(H * 0.3)} a${f(90 * u)} ${f(90 * u)} 0 0 1 ${f(180 * u)} 0 V${f(H * 0.62)}Z" fill="#fdf6e3"/><path d="M${f(x - 90 * u)} ${f(H * 0.62)} V${f(H * 0.3)} a${f(90 * u)} ${f(90 * u)} 0 0 1 ${f(180 * u)} 0 V${f(H * 0.62)}Z" fill="none" stroke="#3b2f26" stroke-width="${f(8 * u)}"/><path d="M${f(x)} ${f(H * 0.2)} V${f(H * 0.62)}" stroke="#3b2f26" stroke-width="${f(5 * u)}"/>`;
    return `<rect width="${W}" height="${H}" fill="url(#${id}wall)"/>
    ${arch(W * 0.26)}${arch(W * 0.5)}${arch(W * 0.74)}
    <polygon points="${f(W * 0.2)},${f(H * 0.62)} ${f(W * 0.8)},${f(H * 0.62)} ${f(W * 0.96)},${f(H)} ${f(W * 0.04)},${f(H)}" fill="url(#${id}beam)" opacity=".6"/>
    <rect y="${f(H * 0.62)}" width="${W}" height="${f(H * 0.38)}" fill="url(#${id}floor)" opacity=".85"/>
    <rect x="${f(W * 0.3)}" y="${f(H * 0.66)}" width="${f(W * 0.4)}" height="${f(H * 0.17)}" rx="${f(30 * u)}" fill="${p.sofa}"/>
    <rect x="${f(W * 0.3)}" y="${f(H * 0.62)}" width="${f(W * 0.4)}" height="${f(H * 0.08)}" rx="${f(26 * u)}" fill="${p.sofa}" opacity=".85"/>
    <g transform="translate(${f(W * 0.1)} ${f(H * 0.62)})"><rect x="${f(-26 * u)}" y="${f(60 * u)}" width="${f(52 * u)}" height="${f(70 * u)}" rx="${f(8 * u)}" fill="#8a5a3c"/>${[-70, -30, 0, 30, 70].map((a) => `<ellipse cx="0" cy="${f(10 * u)}" rx="${f(18 * u)}" ry="${f(70 * u)}" fill="#3f7a52" transform="rotate(${a} 0 ${f(60 * u)})"/>`).join("")}</g>
    <g transform="translate(${f(W * 0.9)} ${f(H * 0.62)})"><rect x="${f(-26 * u)}" y="${f(60 * u)}" width="${f(52 * u)}" height="${f(70 * u)}" rx="${f(8 * u)}" fill="#c7b28f"/>${[-60, -20, 20, 60].map((a) => `<ellipse cx="0" cy="${f(10 * u)}" rx="${f(16 * u)}" ry="${f(62 * u)}" fill="#4a8a5d" transform="rotate(${a} 0 ${f(60 * u)})"/>`).join("")}</g>`;
  },
};

/* ---------- palettes ---------- */
const P = {
  photo: { wall1: "#d9d3c6", wall2: "#f2efe7", floor1: "#e6e0d3", floor2: "#c9c1b0", glow: "#ffd9a0", glow2: "#ffffff", accent: "#E9A75B", vig: 0.28 },
  film: { wall1: "#0a1118", wall2: "#1a2a36", floor1: "#16212b", floor2: "#0a1016", glow: "#E9A75B", glow2: "#4FA6A0", accent: "#E9A75B", vig: 0.55 },
  podcast: { wall1: "#2b2019", wall2: "#40302a", floor1: "#2a211c", floor2: "#17110e", glow: "#E9A75B", glow2: "#4FA6A0", accent: "#E9A75B", panelA: "#3d4b4a", panelB: "#5a463b", panelC: "#2f3b3c", sofa: "#7a4a3a", vig: 0.5 },
  music: { wall1: "#0f171d", wall2: "#18242d", floor1: "#1a242c", floor2: "#0b1116", glow: "#4FA6A0", glow2: "#E9A75B", accent: "#E9A75B", panelA: "#1d2a34", panelB: "#26363f", vig: 0.5 },
  workshop: { wall1: "#efe6d6", wall2: "#f7f1e5", floor1: "#d7c6a8", floor2: "#bfa882", glow: "#ffe3a8", glow2: "#ffffff", accent: "#c4623b", vig: 0.2 },
  loft: { wall1: "#e9e1d1", wall2: "#f5efe3", floor1: "#cdb994", floor2: "#a88f65", glow: "#fff0c8", glow2: "#ffffff", accent: "#E9A75B", sofa: "#2d4a55", vig: 0.22 },
};

function svg(kind, W, H, { hue = 0, mirror = false, zoom = 1, shiftX = 0, shiftY = 0, id = "s" } = {}) {
  const p = P[kind];
  const body = scenes[kind](id, W, H, p);
  const t = mirror ? `translate(${W} 0) scale(-1 1)` : "";
  const z = zoom !== 1 ? `translate(${f(-(W * (zoom - 1)) / 2 + shiftX)} ${f(-(H * (zoom - 1)) / 2 + shiftY)}) scale(${zoom})` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a ${kind} space">
${defs(id, p)}
<g ${hue ? `filter="url(#${id}hue)"` : ""}>
  ${hue ? `<filter id="${id}hue"><feColorMatrix type="hueRotate" values="${hue}"/></filter>` : ""}
  <g transform="${t} ${z}">${body}</g>
</g>
<rect width="${W}" height="${H}" fill="url(#${id}vig)"/>
<rect width="${W}" height="${H}" filter="url(#${id}grain)" opacity=".07"/>
</svg>`;
}

const write = (rel, content) => writeFileSync(join(root, rel), content);

/* hero: 16:9 */
write("hero/photo.svg", svg("photo", 1600, 900, { id: "h1" }));
write("hero/film.svg", svg("film", 1600, 900, { id: "h2" }));
write("hero/podcast.svg", svg("podcast", 1600, 900, { id: "h3" }));

/* categories: 4:3 */
const cat = { "photo-studio": "photo", "sound-stage": "film", "podcast-lounge": "podcast", "music-suite": "music", "art-workshop": "workshop", other: "loft" };
for (const [slug, kind] of Object.entries(cat)) write(`categories/${slug}.svg`, svg(kind, 1200, 900, { id: "c" }));

/* studios: three views each */
const studios = [
  ["whitebox-cyclorama", "photo", 0], ["daylight-garden", "photo", 20], ["noir-portrait", "photo", -25],
  ["stage-nine", "film", 0], ["blackbox-virtual", "film", 150],
  ["pod-lounge", "podcast", 0], ["quietcast", "podcast", 160],
  ["soundtree-suite", "music", 0], ["rehearsal-a", "music", 35], ["mix-master", "music", -30], ["rehearsal-b", "music", 70],
  ["creative-loft", "workshop", 0], ["clay-canvas", "workshop", -20],
];
for (const [slug, kind, hue] of studios) {
  write(`studios/${slug}-1.svg`, svg(kind, 1200, 900, { id: "a", hue }));
  write(`studios/${slug}-2.svg`, svg(kind, 1200, 900, { id: "b", hue, mirror: true, zoom: 1.25, shiftX: 40 }));
  write(`studios/${slug}-3.svg`, svg(kind, 1200, 900, { id: "d", hue: hue + 18, zoom: 1.45, shiftX: -140, shiftY: 20 }));
}
write("studios/placeholder.svg", svg("loft", 1200, 900, { id: "p", hue: 0 }));
console.log("Artwork generated.");
