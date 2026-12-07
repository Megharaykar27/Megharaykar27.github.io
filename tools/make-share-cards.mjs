// Makes a share card (1200 x 627) and a small share page for each project.
// LinkedIn and other sites read the card from the page's og:image, then the page sends people on to the code.
// Run: node tools/make-share-cards.mjs <folder with playwright-core installed>
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(path.join(process.argv[2] || root, "x.js"));
const { chromium } = require("playwright-core");
const b64 = (f, type) => `data:${type};base64,` + fs.readFileSync(path.join(root, f)).toString("base64");
const SITE = "https://megharaykar27.github.io";
const GH = "https://github.com/Megharaykar27/";

const projects = [
  { slug: "mytwin", name: "MyTwin", repo: "MyTwin", line: "Miu, my AI twin, answers recruiters from my real resume and shows its sources.", tech: ["React", "Node.js", "RAG", "Gemini API"] },
  { slug: "neurocheck", name: "NeuroCheck", repo: "NeuroCheck", line: "Explainable stroke-risk assessment with honest, leak-safe testing (ROC-AUC 0.84).", tech: ["Python", "Flask", "scikit-learn", "React"] },
  { slug: "snapprice", name: "SnapPrice", repo: "SnapPrice", line: "Snap a product and find it cheaper across Indian stores, with fake discounts flagged.", tech: ["React", "Node.js", "Gemini vision", "SerpApi"] },
  { slug: "skinscan", name: "SkinScan", repo: "SkinScan", line: "Selfie skin analysis that is fair across skin tones, plus an ingredient checker.", tech: ["Python", "OpenCV", "FastAPI", "React"] },
  { slug: "styletwin", name: "StyleTwin", repo: "StyleTwin", line: "An AI fitting room: virtual try-on, a smart wardrobe and an outfit planner.", tech: ["React", "Node.js", "Gemini API", "IDM-VTON"] },
  { slug: "habit-tracker", name: "Habit Tracker", repo: "HabitTracker", line: "An Android habit app with streaks, progress stats and a mood journal. Team project.", tech: ["Kotlin", "Jetpack Compose", "Room"] },
];

const fonts = `@font-face{font-family:B;src:url(${b64("assets/fonts/bodoni.woff2", "font/woff2")})}@font-face{font-family:B;font-style:italic;src:url(${b64("assets/fonts/bodoni-italic.woff2", "font/woff2")})}@font-face{font-family:J;src:url(${b64("assets/fonts/jost.woff2", "font/woff2")})}`;
const petal = "M0 0C-14 -20 -13 -58 0 -70C13 -58 14 -20 0 0Z";
const bloom = [0, 45, 90, 135, 180, 225, 270, 315].map((r) => `<path transform="rotate(${r})" d="${petal}" fill="#EFC3C6" stroke="#B9576A" stroke-opacity=".3"/>`).join("")
  + [22, 112, 202, 292].map((r) => `<path transform="rotate(${r}) scale(.7)" d="${petal}" fill="#D98C99"/>`).join("") + `<circle r="9" fill="#C6A15F"/>`;

const card = (p) => `<!doctype html><meta charset="utf-8"><style>${fonts}
html,body{margin:0;width:1200px;height:627px;overflow:hidden}
.c{position:relative;width:1200px;height:627px;background:linear-gradient(135deg,#F8F2E7,#FBEFEA);font-family:J;color:#1E3A2D}
.l{position:absolute;left:64px;top:70px;width:470px}
.k{font:500 15px J;letter-spacing:4px;color:#4B6B55}
.n{font:400 84px/1 B;font-variation-settings:"opsz" 34;letter-spacing:-2px;margin:26px 0 22px}.n i{color:#B9576A}
.d{font:400 25px/1.4 B;font-variation-settings:"opsz" 18;color:#2F4A3C}
.t{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}.t span{font:500 15px J;letter-spacing:.5px;color:#1E3A2D;background:#FFFCF6;border:1px solid #E2D5C3;border-radius:99px;padding:7px 15px}
.f{position:absolute;left:64px;bottom:44px;font:500 16px J;letter-spacing:1px;color:#B9576A}
.shot{position:absolute;right:56px;top:60px;width:560px;height:507px;border-radius:26px 26px 18px 18px;overflow:hidden;background:#FFFCF6;border:1px solid #E2D5C3;box-shadow:0 24px 60px -24px rgba(30,58,45,.35)}
.shot .bar{height:34px;background:#FFFCF6;border-bottom:1px solid #EFE6D8;display:flex;align-items:center;gap:8px;padding-left:16px}.shot .bar i{width:10px;height:10px;border-radius:50%;background:#EFC3C6}.shot .bar i+i{background:#E2D5C3}.shot .bar i+i+i{background:#C9D8C5}
.shot img{width:100%;height:473px;object-fit:cover;object-position:left top}
svg{position:absolute}
</style><div class="c">
<svg width="200" height="200" style="right:-6px;bottom:-34px;opacity:.9"><g transform="translate(100 110) scale(.85)">${bloom}</g></svg>
<div class="l"><div class="k">PROJECT · MEGHA RAYKAR</div>
<div class="n" style="font-size:${p.name.length > 10 ? 68 : 84}px">${p.name.includes(" ") ? p.name.replace(/ (\w+)$/, " <i>$1</i>") : p.name}</div>
<div class="d">${p.line.replace(/-/g, "<span style=\"font-family:J\">-</span>")}</div>
<div class="t">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div></div>
<div class="f">megharaykar27.github.io</div>
<div class="shot"><div class="bar"><i></i><i></i><i></i></div><img style="object-position:${p.slug === "habit-tracker" ? "center" : "center top"}" src="${b64(`assets/work/${p.slug}.jpg`, "image/jpeg")}"></div>
</div>`;

const page = (p) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${p.name} · Megha Raykar</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${p.line}">
<meta property="og:type" content="website">
<meta property="og:title" content="${p.name} · Megha Raykar">
<meta property="og:description" content="${p.line}">
<meta property="og:url" content="${SITE}/share/${p.slug}/">
<meta property="og:image" content="${SITE}/assets/share/${p.slug}-card.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="627">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../../assets/favicon.svg">
<meta http-equiv="refresh" content="0; url=${GH}${p.repo}">
</head><body style="font-family:sans-serif;background:#F8F2E7;color:#1E3A2D;padding:40px">
<p>Taking you to <a href="${GH}${p.repo}">${p.name} on GitHub</a>…</p>
</body></html>
`;

fs.mkdirSync(path.join(root, "assets", "share"), { recursive: true });
const b = await chromium.launch({ channel: "msedge" });
const pg = await b.newPage({ viewport: { width: 1200, height: 627 } });
for (const p of projects) {
  await pg.setContent(card(p)); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(200);
  await pg.screenshot({ path: path.join(root, "assets", "share", `${p.slug}-card.jpg`), type: "jpeg", quality: 90 });
  fs.mkdirSync(path.join(root, "share", p.slug), { recursive: true });
  fs.writeFileSync(path.join(root, "share", p.slug, "index.html"), page(p));
  console.log("made", p.slug);
}
await b.close();
