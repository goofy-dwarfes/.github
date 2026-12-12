// Builds all goofy dwarfes brand SVGs into brand/.
// Run: pnpm install && pnpm build  (SVGs, then PNGs via render.sh)
import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";

const OUT = path.resolve(import.meta.dirname, "..");
const fontBuf = fs.readFileSync(path.resolve(import.meta.dirname, "fonts/LilitaOne-Regular.ttf"));
const FONT = opentype.parse(fontBuf.buffer.slice(fontBuf.byteOffset, fontBuf.byteOffset + fontBuf.byteLength));

export const C = {
  ink: "#1A1426",
  cave: "#2B1E4F",
  caveDeep: "#1C1236",
  amethyst: "#7B5CFF",
  gold: "#FFC83D",
  goldDeep: "#E89B12",
  ginger: "#F2802E",
  gingerDeep: "#C9581A",
  cream: "#FFF4E0",
  iron: "#9AA8BC",
  ironDark: "#6C7A91",
  skin: "#FFC9A3",
  nose: "#F5876A",
  blush: "#FF7A8A",
  mouth: "#4A1630",
  tongue: "#FF6F8E",
};

// Ink outline attributes. Every shape uses this so line weight stays consistent.
const S = (w = 10) => `stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

// The mascot head, drawn in a 512x512 box. `outline` adds a thick sticker border.
function mascot({ outline = null } = {}) {
  const parts = `
  <!-- horns -->
  <path d="M150 178 C100 170 72 124 76 58 C98 100 132 124 176 132 Z" fill="${C.cream}" ${S()}/>
  <path d="M96 104 C104 118 116 128 130 134" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" opacity=".35"/>
  <path d="M336 132 C392 116 440 152 446 236 C424 204 396 186 360 182 Z" fill="${C.cream}" ${S()}/>
  <!-- bandage on the floppy horn -->
  <g transform="rotate(38 402 168)">
    <rect x="378" y="156" width="50" height="24" rx="8" fill="${C.skin}" ${S(7)}/>
    <circle cx="396" cy="168" r="2.6" fill="${C.ink}"/><circle cx="410" cy="168" r="2.6" fill="${C.ink}"/>
  </g>
  <!-- ears -->
  <circle cx="142" cy="262" r="24" fill="${C.skin}" ${S()}/>
  <circle cx="370" cy="262" r="24" fill="${C.skin}" ${S()}/>
  <!-- face -->
  <ellipse cx="256" cy="252" rx="114" ry="98" fill="${C.skin}" ${S()}/>
  <!-- beard -->
  <path d="M146 262 C132 318 138 370 168 404 Q172 444 214 436 Q232 474 270 462 Q308 474 318 430 Q356 432 352 392 C378 360 384 312 368 262 C340 300 300 312 256 312 C212 312 172 300 146 262 Z" fill="${C.ginger}" ${S()}/>
  <path d="M196 352 C198 380 206 402 220 420 M316 352 C314 380 306 402 292 420 M256 384 L256 440" fill="none" stroke="${C.gingerDeep}" stroke-width="7" stroke-linecap="round"/>
  <!-- mouth: big grin with one tooth -->
  <path d="M214 334 Q256 392 298 334 Q256 350 214 334 Z" fill="${C.mouth}" ${S(8)}/>
  <path d="M240 368 Q256 352 272 368 Q256 380 240 368 Z" fill="${C.tongue}"/>
  <rect x="246" y="340" width="18" height="16" rx="3" fill="#fff" ${S(5)}/>
  <!-- mustache -->
  <path d="M256 304 C236 330 194 338 168 318 C154 306 164 288 178 298 C202 312 230 302 256 290 Z" fill="${C.gingerDeep}" ${S()}/>
  <path d="M256 304 C276 330 318 338 344 318 C358 306 348 288 334 298 C310 312 282 302 256 290 Z" fill="${C.gingerDeep}" ${S()}/>
  <!-- blush -->
  <ellipse cx="184" cy="282" rx="18" ry="11" fill="${C.blush}" opacity=".45"/>
  <ellipse cx="330" cy="282" rx="18" ry="11" fill="${C.blush}" opacity=".45"/>
  <!-- googly eyes, looking two ways -->
  <circle cx="210" cy="240" r="30" fill="#fff" ${S()}/>
  <circle cx="220" cy="248" r="13" fill="${C.ink}"/>
  <circle cx="224" cy="244" r="4" fill="#fff"/>
  <circle cx="304" cy="236" r="23" fill="#fff" ${S()}/>
  <circle cx="296" cy="228" r="10" fill="${C.ink}"/>
  <circle cx="299" cy="225" r="3" fill="#fff"/>
  <!-- nose -->
  <ellipse cx="258" cy="278" rx="31" ry="27" fill="${C.nose}" ${S()}/>
  <ellipse cx="248" cy="268" rx="9" ry="6" fill="#fff" opacity=".55" transform="rotate(-25 248 268)"/>
  <!-- helmet -->
  <path d="M132 192 C130 70 382 70 380 192 Z" fill="${C.iron}" ${S()}/>
  <path d="M168 160 C172 118 206 96 246 92" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".55"/>
  <path d="M238 96 L256 58 L274 96 Z" fill="${C.gold}" ${S()}/>
  <rect x="118" y="176" width="276" height="38" rx="19" fill="${C.gold}" ${S()}/>
  <circle cx="160" cy="195" r="5" fill="${C.goldDeep}"/><circle cx="208" cy="195" r="5" fill="${C.goldDeep}"/>
  <circle cx="256" cy="195" r="5" fill="${C.goldDeep}"/><circle cx="304" cy="195" r="5" fill="${C.goldDeep}"/>
  <circle cx="352" cy="195" r="5" fill="${C.goldDeep}"/>`;

  if (!outline) return parts;
  // Sticker border: draw the same shapes with a fat stroke behind.
  const fat = parts
    .replace(/<!--.*?-->/g, "")
    .replace(/fill="[^"]*"/g, `fill="${outline}"`)
    .replace(/stroke="[^"]*"/g, `stroke="${outline}"`)
    .replace(/stroke-width="[^"]*"/g, 'stroke-width="40"')
    .replace(/opacity="[^"]*"/g, "");
  return `<g>${fat}</g>${parts}`;
}

// Turns text into SVG path data, with a small per-letter bounce so it feels goofy.
function textPaths(text, { size, x = 0, y = 0, bounce = 0, tilt = 0, letterSpacing = 0 }) {
  const glyphs = FONT.stringToGlyphs(text);
  const scale = size / FONT.unitsPerEm;
  let cx = x;
  const out = [];
  glyphs.forEach((g, i) => {
    const adv = g.advanceWidth * scale;
    if (text[i] !== " ") {
      const dy = i % 2 === 0 ? -bounce : bounce;
      const rot = (i % 3 === 0 ? -1 : i % 3 === 1 ? 1 : 0) * tilt;
      const d = g.getPath(0, 0, size).toPathData(2);
      out.push(`<path transform="translate(${(cx).toFixed(1)} ${(y + dy).toFixed(1)}) rotate(${rot} ${(adv / 2).toFixed(1)} ${(-size * 0.35).toFixed(1)})" d="${d}"/>`);
    }
    cx += adv + letterSpacing;
  });
  return { svg: out.join(""), width: cx - x - letterSpacing };
}

// Wordmark with a hard offset shadow. Returns markup and its size.
function wordmark({ size = 120, fill, stroke, shadow }) {
  const opts = { size, x: 12, y: size * 0.95, bounce: size * 0.035, tilt: 4, letterSpacing: size * 0.02 };
  const { svg, width } = textPaths("goofy dwarfes", opts);
  const sw = size * 0.09;
  const h = size * 1.25;
  const body = `
  <g transform="translate(${size * 0.05} ${size * 0.06})" fill="${shadow}" stroke="${shadow}" stroke-width="${sw}" stroke-linejoin="round">${svg}</g>
  <g fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke">${svg}</g>`;
  return { body, width: width + 24 + size * 0.06, height: h };
}

function svgDoc(w, h, inner, title = "goofy dwarfes") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${inner}</svg>\n`;
}

// Sparkles and gems for dark backgrounds.
function sparkle(x, y, r, color) {
  return `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z" fill="${color}"/>`;
}
function gem(x, y, s, color, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path d="M-20 -8 L-10 -20 L10 -20 L20 -8 L0 22 Z" fill="${color}" ${S(5)}/>
    <path d="M-20 -8 L20 -8 M-10 -20 L-4 -8 L0 22 M10 -20 L4 -8" fill="none" stroke="${C.ink}" stroke-width="3" opacity=".5"/>
    <path d="M-10 -14 L-4 -14" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>`;
}

const files = {};

// 1. Mark (transparent)
files["logo/mark.svg"] = svgDoc(512, 512, mascot());
// 2. Mark with sticker outline (transparent)
files["logo/mark-sticker.svg"] = svgDoc(512, 512, `<g transform="translate(26 26) scale(.9)">${mascot({ outline: "#fff" })}</g>`);

// 3. Avatar: square, safe for GitHub's round crop
files["logo/avatar.svg"] = svgDoc(
  512,
  512,
  `<defs><radialGradient id="bg" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="${C.amethyst}"/><stop offset="1" stop-color="${C.cave}"/></radialGradient></defs>
  <rect width="512" height="512" fill="url(#bg)"/>
  ${sparkle(70, 120, 14, C.gold)}${sparkle(440, 90, 10, C.cream)}${sparkle(452, 400, 12, C.gold)}${sparkle(64, 420, 8, C.cream)}
  <g transform="translate(51 62) scale(.8)">${mascot({ outline: C.caveDeep })}</g>`,
);

// 4. Wordmarks
for (const [name, fill, stroke, shadow] of [
  ["wordmark-light", C.gold, C.ink, C.ink], // for light backgrounds
  ["wordmark-dark", C.gold, C.ink, C.caveDeep], // for dark backgrounds
]) {
  const wm = wordmark({ size: 120, fill, stroke, shadow });
  files[`logo/${name}.svg`] = svgDoc(Math.ceil(wm.width), Math.ceil(wm.height), wm.body);
}
// One-color wordmark for stamps, merch and embossing. No outline, no shadow.
{
  const { svg, width } = textPaths("goofy dwarfes", { size: 120, x: 4, y: 114, bounce: 4.2, tilt: 4, letterSpacing: 2.4 });
  files["logo/wordmark-mono.svg"] = svgDoc(Math.ceil(width + 8), 150, `<g fill="${C.ink}">${svg}</g>`);
}

// 5. Horizontal lockup: mark + wordmark
function lockup(shadow, outline) {
  const wm = wordmark({ size: 120, fill: C.gold, stroke: C.ink, shadow });
  const markSize = 200;
  const w = Math.ceil(markSize + 20 + wm.width);
  const inner = `<g transform="scale(${markSize / 512})">${mascot({ outline })}</g>
  <g transform="translate(${markSize + 20} ${(markSize - wm.height) / 2 + 6})">${wm.body}</g>`;
  return svgDoc(w, markSize, inner);
}
files["logo/lockup-light.svg"] = lockup(C.ink, "#fff");
files["logo/lockup-dark.svg"] = lockup(C.caveDeep, C.caveDeep);

// 6. README banner (dark + light)
function banner(dark) {
  const W = 1280, H = 400;
  const bg = dark
    ? `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.cave}"/><stop offset="1" stop-color="${C.caveDeep}"/></linearGradient></defs><rect width="${W}" height="${H}" rx="28" fill="url(#bg)"/>`
    : `<rect width="${W}" height="${H}" rx="28" fill="${C.cream}"/>`;
  const rock = dark ? "#3A2A66" : "#F5E3C2";
  const rocks = `<path d="M0 340 C120 312 220 350 340 334 S560 318 680 338 S900 352 1020 330 S1200 322 1280 336 L1280 372 Q1280 400 1252 400 L28 400 Q0 400 0 372 Z" fill="${rock}"/>`;
  const deco = [
    sparkle(560, 70, 14, C.gold), sparkle(1210, 60, 12, dark ? C.cream : C.amethyst), sparkle(1150, 300, 9, C.gold),
    sparkle(1040, 240, 9, dark ? C.cream : C.amethyst), sparkle(980, 52, 8, C.gold),
    gem(1222, 296, 1.1, C.amethyst, 14), gem(1090, 340, 0.9, C.gold, -12), gem(530, 350, 0.8, "#3DD6A3", 10),
  ].join("");
  const wm = wordmark({ size: 112, fill: C.gold, stroke: C.ink, shadow: dark ? C.caveDeep : C.ink });
  const sub = textPaths("we forge silly games with serious care", { size: 34, x: 0, y: 0 });
  const subColor = dark ? C.cream : C.ink;
  const inner = `${bg}${rocks}${deco}
  <g transform="translate(70 40) scale(.62)">${mascot({ outline: dark ? C.caveDeep : "#fff" })}</g>
  <g transform="translate(420 100)">${wm.body}</g>
  <g transform="translate(440 285)" fill="${subColor}" opacity=".9">${sub.svg}</g>`;
  return svgDoc(W, H, inner, "goofy dwarfes, an indie game studio");
}
files["banner/banner-dark.svg"] = banner(true);
files["banner/banner-light.svg"] = banner(false);

// 7. Social preview card (1280x640) for repos
{
  const W = 1280, H = 640;
  const wm = wordmark({ size: 128, fill: C.gold, stroke: C.ink, shadow: C.caveDeep });
  const sub = textPaths("indie game studio", { size: 44, x: 0, y: 0, letterSpacing: 2 });
  const inner = `<defs><radialGradient id="bg" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="${C.amethyst}"/><stop offset=".55" stop-color="${C.cave}"/><stop offset="1" stop-color="${C.caveDeep}"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  ${sparkle(140, 120, 18, C.gold)}${sparkle(1140, 110, 14, C.cream)}${sparkle(1160, 520, 16, C.gold)}${sparkle(120, 530, 11, C.cream)}
  ${gem(160, 330, 1.2, C.gold, -14)}${gem(1040, 200, 1.4, "#3DD6A3", 12)}
  <g transform="translate(${(W - 300) / 2} 30) scale(${300 / 512})">${mascot({ outline: C.caveDeep })}</g>
  <g transform="translate(${(W - wm.width) / 2} 350)">${wm.body}</g>
  <g transform="translate(${(W - sub.width) / 2} 560)" fill="${C.cream}" opacity=".85">${sub.svg}</g>`;
  files["social/social-preview.svg"] = svgDoc(W, H, inner);
}

for (const [rel, content] of Object.entries(files)) {
  const p = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}
console.log(Object.keys(files).join("\n"));
