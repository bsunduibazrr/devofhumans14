/**
 * «Өөрөө сурсан 6 зүйл» илтгэлийг засварлах боломжтой PowerPoint (.pptx) болгон гаргана.
 * Агуулгыг вэбтэй ижил src/decks/selflearn.ts файлаас уншина.
 * Слайд бүрт шилжилт (push), элемент бүрт гарч ирэх анимэйшн (Ascend / Fade) нэмнэ.
 *
 *   node scripts/build-pptx.mjs   →   public/downloads/self-learned-6.pptx
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pptxgen from "pptxgenjs";
import JSZip from "jszip";
import sharp from "sharp";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ArrowRight, Lightbulb, Quote } from "lucide-react";
import * as D from "../src/decks/selflearn.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/downloads");
const ASSETS = path.join(ROOT, "scripts/pptx-assets");
const FILE = "self-learned-6";

/* ------------------------------------------------------------------ */
/* Design tokens (globals.css-тэй ижил)                                */
/* ------------------------------------------------------------------ */

const C = {
  paper: "EDE6DC",
  ink: "15312A",
  ink2: "3C524A",
  mute: "7F8C83",
  rule: "D6CDBB",
  accent: "B8612F",
  accentSoft: "F0E2D3",
  accentLight: "E7A477",
  ghost: "E6D3BF",
  card: "F7F3EC",
  white: "FFFFFF",
};
const SERIF = "Georgia";
const SANS = "Arial";
const W = 13.333;
const H = 7.5;
const MX = 0.75;

/* ------------------------------------------------------------------ */
/* Text helpers                                                        */
/* ------------------------------------------------------------------ */

const clean = (t) =>
  String(t ?? "")
    .replace(/\s+/g, " ")
    .trim();

function lineCount(text, pt, w, k = 0.56) {
  const per = Math.max(1, Math.floor(w / ((pt / 72) * k)));
  let lines = 1;
  let cur = 0;
  for (const word of clean(text).split(" ")) {
    const len = word.length + (cur ? 1 : 0);
    if (cur + len > per && cur > 0) {
      lines++;
      cur = word.length;
    } else cur += len;
  }
  return lines;
}

/** Гарчгийн HTML → runs (mark хийсэн үгийг налуу, accent өнгөөр) */
function titleRuns(html, o = {}) {
  const out = [];
  const re = /<em class='mark'>(.*?)<svg[\s\S]*?<\/svg><\/em>/g;
  let last = 0;
  let m;
  while ((m = re.exec(html))) {
    if (m.index > last)
      out.push({ text: html.slice(last, m.index), options: { ...o } });
    out.push({ text: m[1], options: { ...o, italic: true, color: C.accent } });
    last = re.lastIndex;
  }
  if (last < html.length)
    out.push({ text: html.slice(last), options: { ...o } });
  return out
    .map((r) => ({ ...r, text: r.text.replace(/\s+/g, " ") }))
    .filter((r) => r.text.length);
}
const plainTitle = (html) =>
  clean(html.replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, ""));

/* ------------------------------------------------------------------ */
/* Image helpers                                                       */
/* ------------------------------------------------------------------ */

const iconCache = new Map();
async function icon(Comp, color, sw = 1.7) {
  const key = `${Comp.displayName}-${color}-${sw}`;
  if (iconCache.has(key)) return iconCache.get(key);
  const svg = renderToStaticMarkup(
    createElement(Comp, { size: 256, color: "#" + color, strokeWidth: sw }),
  );
  const buf = await sharp(Buffer.from(svg), { density: 300 })
    .resize(256, 256)
    .png()
    .toBuffer();
  const data = "image/png;base64," + buf.toString("base64");
  iconCache.set(key, data);
  return data;
}

const DPI = 170;
/** Зургийг хүрээнд тааруулж тайрч, градиент, бөөрөнхий булан, (сонголтоор) хүрээ нэмнэ. PNG (тунгалаг булан). */
async function photo(
  src,
  w,
  h,
  { radius = 0.22, grad = 0.6, border = 0, circle = false } = {},
) {
  const pw = Math.round(w * DPI);
  const ph = Math.round(h * DPI);
  const r = circle ? pw / 2 : Math.round(radius * DPI);
  const b = Math.round(border * DPI);
  const file = path.join(ROOT, "public", src);
  const overlay = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#15312a" stop-opacity="0"/><stop offset="1" stop-color="#15312a" stop-opacity="${grad}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
  );
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}"><rect width="${pw}" height="${ph}" rx="${r}" ry="${r}" fill="#fff"/></svg>`,
  );
  let img = await sharp(file)
    .resize(pw - 2 * b, ph - 2 * b, { fit: "cover", position: "attention" })
    .composite(
      grad
        ? [
            {
              input: await sharp(overlay)
                .resize(pw - 2 * b, ph - 2 * b)
                .toBuffer(),
            },
          ]
        : [],
    )
    .toBuffer();
  if (b)
    img = await sharp(img)
      .extend({
        top: b,
        bottom: b,
        left: b,
        right: b,
        background: "#" + C.paper,
      })
      .toBuffer();
  const rounded = await sharp(img)
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
  // булангуудыг дэвсгэрийн өнгөөр дүүргэж JPEG болгоно (файлын хэмжээ бага)
  const flat = await sharp({
    create: { width: pw, height: ph, channels: 3, background: "#" + C.paper },
  })
    .composite([{ input: rounded }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();
  return "image/jpeg;base64," + flat.toString("base64");
}

const bgData = (name) =>
  "image/jpeg;base64," +
  fs.readFileSync(path.join(ASSETS, name)).toString("base64");

/* ------------------------------------------------------------------ */
/* Drawing kit. `g` = анимэйшний бүлэг (0,1,2…): objectName-д бичигдэнэ  */
/* ------------------------------------------------------------------ */

let UID = 0;
const nm = (g, fx = "rise") =>
  g === undefined ? undefined : `g${g}_${fx}_${++UID}`;

function makeKit(pres) {
  const S = pres.shapes;
  const text = (sl, t, { g, fx, ...o }) =>
    sl.addText(t, {
      margin: 0,
      valign: "top",
      fontFace: SANS,
      color: C.ink,
      isTextBox: true,
      objectName: nm(g, fx),
      ...o,
    });
  const rrect = (
    sl,
    x,
    y,
    w,
    h,
    {
      fill = C.card,
      line,
      lineW = 0.75,
      r = 0.16,
      transparency,
      shadow,
      g,
      fx,
    } = {},
  ) =>
    sl.addShape(S.ROUNDED_RECTANGLE, {
      x,
      y,
      w,
      h,
      rectRadius: r,
      objectName: nm(g, fx),
      fill: fill
        ? { color: fill, transparency: transparency ?? 0 }
        : { type: "none" },
      line: line ? { color: line, width: lineW } : { type: "none" },
      shadow: shadow
        ? {
            type: "outer",
            color: C.ink,
            opacity: 0.3,
            blur: 20,
            offset: 8,
            angle: 90,
          }
        : undefined,
    });
  const circle = (sl, x, y, d, fill, { line, g, fx, shadow } = {}) =>
    sl.addShape(S.OVAL, {
      x,
      y,
      w: d,
      h: d,
      objectName: nm(g, fx),
      fill: fill ? { color: fill } : { type: "none" },
      line: line ? { color: line, width: 1 } : { type: "none" },
      shadow: shadow
        ? {
            type: "outer",
            color: C.accent,
            opacity: 0.35,
            blur: 14,
            offset: 5,
            angle: 90,
          }
        : undefined,
    });
  const hline = (sl, x, y, w, color = C.rule, width = 0.75, g) =>
    sl.addShape(S.LINE, {
      x,
      y,
      w,
      h: 0,
      line: { color, width },
      objectName: nm(g),
    });
  const image = (sl, data, x, y, w, h, { g, fx = "fade", rotate } = {}) =>
    sl.addImage({ data, x, y, w, h, rotate, objectName: nm(g, fx) });
  const iconAt = async (
    sl,
    Comp,
    x,
    y,
    s,
    color = C.accent,
    { g, sw = 1.8, fx = "fade" } = {},
  ) =>
    sl.addImage({
      data: await icon(Comp, color, sw),
      x,
      y,
      w: s,
      h: s,
      objectName: nm(g, fx),
    });
  /** дугуй/дөрвөлжин дотор icon (нэг бүлэгт) */
  const iconDisc = async (
    sl,
    Comp,
    x,
    y,
    d,
    {
      bg = C.accentSoft,
      fg = C.accent,
      sw = 1.6,
      ratio = 0.5,
      square = false,
      g,
      line,
      shadow,
    } = {},
  ) => {
    if (square) rrect(sl, x, y, d, d, { fill: bg, r: d * 0.26, g, fx: "pop" });
    else circle(sl, x, y, d, bg, { line, g, fx: "pop", shadow });
    const s = d * ratio;
    await iconAt(sl, Comp, x + (d - s) / 2, y + (d - s) / 2, s, fg, {
      g,
      sw,
      fx: "pop",
    });
  };
  const label = (sl, t, x, y, w, color = C.accent, o = {}) =>
    text(sl, clean(t).toUpperCase(), {
      x,
      y,
      w,
      h: 0.24,
      fontSize: 9,
      bold: true,
      color,
      charSpacing: 2,
      ...o,
    });
  return { text, rrect, circle, hline, image, iconAt, iconDisc, label };
}

/* ------------------------------------------------------------------ */
/* Frame pieces                                                        */
/* ------------------------------------------------------------------ */

const nn = (i) => String(i + 1).padStart(2, "0");

function chrome(K, sl, i, n, sub, name) {
  K.text(
    sl,
    [
      {
        text: D.DECK_TITLE.toUpperCase(),
        options: { bold: true, color: C.accent },
      },
      { text: "  ·  ", options: { color: C.mute } },
      { text: sub.toUpperCase(), options: { color: C.ink2 } },
    ],
    { x: MX, y: 0.3, w: 8, h: 0.22, fontSize: 8, charSpacing: 1.5 },
  );
  K.text(
    sl,
    [
      { text: nn(i), options: { bold: true, color: C.ink } },
      { text: ` / ${String(n).padStart(2, "0")}`, options: { color: C.mute } },
      { text: `   ${name.toUpperCase()}`, options: { color: C.ink2 } },
    ],
    { x: MX, y: H - 0.42, w: 8, h: 0.22, fontSize: 8, charSpacing: 1.2 },
  );
  // доод прогресс зураас
  K.hline(sl, 0, H - 0.02, W, C.rule, 1.5);
  if (i > 0) K.hline(sl, 0, H - 0.02, (W * i) / (n - 1), C.accent, 1.5);
}

/** 6 сэдвийн зам */
async function rail(K, sl, x, y, topic, g = 0) {
  let cx = x;
  for (let i = 0; i < D.TOPICS.length; i++) {
    const on = i === topic;
    const done = i < topic;
    const d = on ? 0.42 : 0.32;
    const cy = y + (0.42 - d) / 2;
    if (i > 0)
      K.hline(
        sl,
        cx - 0.16,
        y + 0.21,
        0.16,
        done || on ? C.ink2 : C.rule,
        0.75,
        g,
      );
    await K.iconDisc(sl, D.TOPICS[i].icon, cx, cy, d, {
      bg: on ? C.accent : C.paper,
      fg: on ? C.white : done ? C.ink2 : C.mute,
      line: on ? undefined : done ? C.ink2 : C.rule,
      ratio: 0.5,
      sw: 1.9,
      g,
      shadow: on,
    });
    cx += d + 0.16;
  }
}

/** Гарчиг: өндрийг тооцоолж зурна, өндрийг буцаана */
function title(K, sl, html, x, y, w, pt, g = 2, ls = 1.0, align = "left") {
  const lines = lineCount(plainTitle(html), pt, w, 0.5);
  const h = (lines * pt * 1.08 * ls) / 72 + 0.08;
  K.text(sl, titleRuns(html), {
    x,
    y,
    w,
    h,
    fontFace: SERIF,
    fontSize: pt,
    color: C.ink,
    lineSpacingMultiple: ls,
    align,
    g,
  });
  return h;
}

function italic(K, sl, t, x, y, w, pt, g, color = C.ink2) {
  const h = (lineCount(t, pt, w, 0.5) * pt * 1.3) / 72 + 0.06;
  K.text(sl, t, {
    x,
    y,
    w,
    h,
    fontFace: SERIF,
    italic: true,
    fontSize: pt,
    color,
    g,
  });
  return h;
}

/* ------------------------------------------------------------------ */
/* Slides                                                              */
/* ------------------------------------------------------------------ */

async function coverSlide(K, sl, s) {
  const x = MX;
  const w = 5.5;
  K.label(sl, s.tag, x, 1.75, w, C.accent, { g: 0 });
  K.hline(sl, x, 2.08, 1.4, C.rule, 0.75, 0);
  const th = title(K, sl, s.title, x, 2.3, w, 46, 1, 0.95);
  const sh = italic(K, sl, s.sub, x, 2.3 + th + 0.15, 5.0, 17, 2);
  const hy = 2.3 + th + 0.15 + sh + 0.35;
  await K.iconDisc(sl, ArrowRight, x, hy, 0.36, {
    bg: C.paper,
    fg: C.accent,
    line: C.rule,
    g: 3,
  });
  K.label(sl, " ", x + 0.5, hy + 0.07, 3, C.mute, { g: 3 });

  // мозайк
  const mx = 6.65;
  const mw = W - MX - mx;
  const my = 0.85;
  const mh = 5.75;
  const gap = 0.16;
  const tw = (mw - 2 * gap) / 3;
  const thh = (mh - gap) / 2;
  for (let i = 0; i < D.TOPICS.length; i++) {
    const t = D.TOPICS[i];
    const col = i % 3;
    const row = Math.floor(i / 3);
    const tx = mx + col * (tw + gap);
    const ty =
      my + row * (thh + gap) + (col === 1 ? 0.22 : 0) - (col === 1 ? 0 : 0.05);
    const g = 4 + i;
    K.image(
      sl,
      await photo(t.img, tw, thh, { radius: 0.18, grad: 0.85 }),
      tx,
      ty,
      tw,
      thh,
      { g, fx: "zoom" },
    );
    K.text(sl, nn(i), {
      x: tx + 0.16,
      y: ty + thh - 0.95,
      w: 1,
      h: 0.42,
      fontFace: SERIF,
      fontSize: 24,
      color: C.accentLight,
      g,
    });
    await K.iconDisc(sl, t.icon, tx + tw - 0.54, ty + thh - 0.92, 0.38, {
      bg: "3A5049",
      fg: C.paper,
      g,
    });
    K.text(sl, t.name, {
      x: tx + 0.16,
      y: ty + thh - 0.5,
      w: tw - 0.3,
      h: 0.34,
      fontFace: SERIF,
      fontSize: 14,
      color: C.paper,
      g,
    });
  }
}

async function ideaSlide(K, sl, s) {
  const t = D.TOPICS[s.topic];
  const x = MX;
  const w = 5.45;
  // ghost дугаар
  K.text(sl, nn(s.topic), {
    x: x - 0.25,
    y: 0.9,
    w: 6,
    h: 3.6,
    fontFace: SERIF,
    fontSize: 250,
    color: C.ghost,
    g: 0,
    fx: "fade",
  });
  await rail(K, sl, x, 1.0, s.topic, 0);
  K.label(sl, `Өөрөө сурсан · ${nn(s.topic)} / 06`, x, 1.68, w, C.accent, {
    g: 1,
  });
  let y = 1.98;
  y += title(K, sl, s.title, x, y, w, 50, 2, 0.95) + 0.08;
  y += italic(K, sl, s.idea, x, y, w, 17, 3) + 0.22;

  // chips
  const cw = (w - 0.3) / 3;
  const ch = 1.38;
  for (let i = 0; i < s.chips.length; i++) {
    const c = s.chips[i];
    const cx = x + i * (cw + 0.15);
    const g = 4 + i;
    K.rrect(sl, cx, y, cw, ch, {
      fill: C.white,
      transparency: 35,
      line: C.rule,
      r: 0.14,
      g,
      fx: "pop",
    });
    await K.iconDisc(sl, c.icon, cx + 0.16, y + 0.16, 0.52, {
      square: true,
      bg: i === 1 ? C.accent : C.ink,
      fg: i === 1 ? C.white : C.paper,
      ratio: 0.52,
      g,
    });
    K.text(sl, c.text, {
      x: cx + 0.16,
      y: y + 0.78,
      w: cw - 0.28,
      h: 0.5,
      fontSize: 11.5,
      bold: true,
      color: C.ink,
      g,
      fx: "pop",
    });
  }
  y += ch + 0.25;

  // жишээ
  const eh =
    0.3 + (lineCount(s.example, 13, w - 0.85, 0.52) * 13 * 1.3) / 72 + 0.2;
  K.rrect(sl, x, y, w, eh, { fill: C.accentSoft, r: 0.1, g: 8 });
  K.rrect(sl, x, y, 0.05, eh, { fill: C.accent, r: 0, g: 8 });
  await K.iconAt(sl, Quote, x + 0.22, y + 0.18, 0.3, C.accent, { g: 8 });
  K.label(sl, "Жишээ", x + 0.66, y + 0.16, 2, C.accent, { g: 8, fontSize: 8 });
  K.text(sl, s.example, {
    x: x + 0.66,
    y: y + 0.42,
    w: w - 0.85,
    h: eh - 0.5,
    fontSize: 13,
    color: C.ink,
    g: 8,
  });

  // зураг
  const px = 6.75;
  const pw = W - MX - px;
  const py = 0.9;
  const ph = 5.8;
  K.image(sl, await photo(s.photo.src, pw, ph), px, py, pw, ph, {
    g: 0,
    fx: "wipe",
  });
  K.rrect(sl, px + 0.2, py + 0.2, 0.25 + s.photo.badge.length * 0.085, 0.32, {
    fill: C.ink,
    transparency: 18,
    r: 0.16,
    g: 1,
  });
  K.text(sl, s.photo.badge, {
    x: px + 0.2,
    y: py + 0.2,
    w: 0.25 + s.photo.badge.length * 0.085,
    h: 0.32,
    fontSize: 8,
    bold: true,
    color: C.paper,
    align: "center",
    valign: "middle",
    charSpacing: 1.5,
    g: 1,
  });
  K.text(sl, s.photo.credit, {
    x: px + pw - 4.2,
    y: py + ph - 0.32,
    w: 4.0,
    h: 0.2,
    fontSize: 7,
    color: "E8E2D8",
    align: "right",
    g: 1,
  });
  if (s.inset) {
    const iw = 2.15;
    const ih = 1.62;
    K.image(
      sl,
      await photo(s.inset.src, iw, ih, {
        radius: 0.16,
        grad: 0.4,
        border: 0.06,
      }),
      px - 0.45,
      py + ph - ih - 0.15,
      iw,
      ih,
      { g: 9, fx: "zoom", rotate: -5 },
    );
  }
  await K.iconDisc(sl, t.icon, px + pw - 0.55, py - 0.22, 0.8, {
    bg: C.accent,
    fg: C.white,
    ratio: 0.46,
    g: 9,
    shadow: true,
  });
}

async function caseSlide(K, sl, s) {
  // зураг (зүүн)
  const px = MX;
  const pw = 5.65;
  const py = 0.9;
  const ph = 5.8;
  K.image(sl, await photo(s.photo.src, pw, ph), px, py, pw, ph, {
    g: 0,
    fx: "wipe",
  });
  const bw = 0.25 + s.photo.badge.length * 0.085;
  K.rrect(sl, px + 0.2, py + 0.2, bw, 0.32, {
    fill: C.ink,
    transparency: 18,
    r: 0.16,
    g: 1,
  });
  K.text(sl, s.photo.badge, {
    x: px + 0.2,
    y: py + 0.2,
    w: bw,
    h: 0.32,
    fontSize: 8,
    bold: true,
    color: C.paper,
    align: "center",
    valign: "middle",
    charSpacing: 1.5,
    g: 1,
  });
  K.text(sl, s.photo.credit, {
    x: px + pw - 4.2,
    y: py + ph - 0.32,
    w: 4.0,
    h: 0.2,
    fontSize: 7,
    color: "E8E2D8",
    align: "right",
    g: 1,
  });

  // текст (баруун)
  const x = 6.95;
  const w = W - MX - x;
  await rail(K, sl, x, 0.95, s.topic, 0);
  K.label(sl, `Кейс · ${nn(s.topic)}`, x, 1.6, w, C.accent, { g: 1 });
  // байршил, он
  let wx = x;
  for (const it of s.where) {
    const ww = 0.5 + it.text.length * 0.075;
    K.rrect(sl, wx, 1.92, ww, 0.34, {
      fill: C.white,
      transparency: 40,
      line: C.rule,
      r: 0.17,
      g: 2,
    });
    await K.iconAt(sl, it.icon, wx + 0.12, 2.0, 0.18, C.accent, { g: 2 });
    K.text(sl, it.text, {
      x: wx + 0.36,
      y: 1.92,
      w: ww - 0.4,
      h: 0.34,
      fontSize: 10,
      color: C.ink2,
      valign: "middle",
      g: 2,
    });
    wx += ww + 0.1;
  }
  let y = 2.42;
  y += title(K, sl, s.title, x, y, w, 36, 3, 0.95) + 0.2;

  // статистик
  const sw = (w - 0.4) / 3;
  for (let i = 0; i < s.stats.length; i++) {
    const st = s.stats[i];
    const sx = x + i * (sw + 0.2);
    const g = 4 + i;
    K.hline(sl, sx, y, sw, C.ink, 1.25, g);
    await K.iconAt(sl, st.icon, sx, y + 0.16, 0.28, C.accent, { g });
    const npt = st.num.length > 5 ? 34 : 42;
    K.text(sl, st.num, {
      x: sx,
      y: y + 0.5,
      w: sw + 0.1,
      h: 0.72,
      fontFace: SERIF,
      fontSize: npt,
      color: C.ink,
      valign: "bottom",
      g,
    });
    K.text(sl, st.label, {
      x: sx,
      y: y + 1.28,
      w: sw,
      h: 0.5,
      fontSize: 10.5,
      color: C.ink2,
      g,
    });
  }
  y += 1.95;

  // дүгнэлт
  const ih = Math.max(
    0.85,
    (lineCount(s.insight, 15, w - 1.05, 0.5) * 15 * 1.25) / 72 + 0.4,
  );
  K.rrect(sl, x, y, w, ih, { fill: C.ink, r: 0.14, shadow: true, g: 8 });
  await K.iconDisc(sl, Lightbulb, x + 0.2, y + (ih - 0.5) / 2, 0.5, {
    bg: "34493F",
    fg: C.accentLight,
    g: 8,
  });
  K.text(sl, s.insight, {
    x: x + 0.88,
    y: y + 0.1,
    w: w - 1.05,
    h: ih - 0.2,
    fontFace: SERIF,
    fontSize: 15,
    color: C.paper,
    valign: "middle",
    g: 8,
  });
  y += ih + 0.2;
  K.text(sl, "Эх сурвалж: " + s.src, {
    x,
    y,
    w,
    h: 0.22,
    fontSize: 8,
    color: C.mute,
    g: 9,
  });
}

async function thanksSlide(K, sl, s) {
  K.label(sl, s.tag, 0, 1.15, W, C.accent, { align: "center", g: 0 });
  const th = title(K, sl, s.title, 1.4, 1.5, W - 2.8, 50, 1, 0.95, "center");
  const sy = 1.5 + th + 0.1;
  K.text(sl, s.sub, {
    x: 1.5,
    y: sy,
    w: W - 3,
    h: 0.45,
    fontFace: SERIF,
    italic: true,
    fontSize: 18,
    color: C.ink2,
    align: "center",
    g: 2,
  });

  // 6 тойрог зураг
  const d = 1.25;
  const gap = 0.55;
  const total = D.TOPICS.length * d + (D.TOPICS.length - 1) * gap;
  let ox = (W - total) / 2;
  const oy = sy + 0.85;
  for (let i = 0; i < D.TOPICS.length; i++) {
    const t = D.TOPICS[i];
    const g = 3 + i;
    K.image(
      sl,
      await photo(t.img, d, d, { circle: true, grad: 0, border: 0.05 }),
      ox,
      oy,
      d,
      d,
      { g, fx: "zoom" },
    );
    await K.iconDisc(sl, t.icon, ox + d - 0.38, oy + d - 0.38, 0.42, {
      bg: C.accent,
      fg: C.white,
      g,
    });
    K.text(sl, t.name.toUpperCase(), {
      x: ox - 0.3,
      y: oy + d + 0.14,
      w: d + 0.6,
      h: 0.3,
      fontSize: 8,
      bold: true,
      color: C.ink2,
      align: "center",
      charSpacing: 1,
      g,
    });
    ox += d + gap;
  }
  const qw = 2.6;
  K.rrect(sl, (W - qw) / 2, oy + d + 0.75, qw, 0.46, {
    fill: C.ink,
    r: 0.23,
    g: 10,
  });
  K.text(sl, "АСУУЛТ БАЙНА УУ?", {
    x: (W - qw) / 2,
    y: oy + d + 0.75,
    w: qw,
    h: 0.46,
    fontSize: 10,
    bold: true,
    color: C.paper,
    align: "center",
    valign: "middle",
    charSpacing: 2,
    g: 10,
  });
}

/* ------------------------------------------------------------------ */
/* Animation XML (PowerPoint timing)                                   */
/* ------------------------------------------------------------------ */

/** Слайдын XML-д push шилжилт ба бүлэглэсэн гарч ирэх анимэйшн нэмнэ */
function animateSlideXml(xml) {
  const shapes = [];
  const re =
    /<p:(sp|pic)>\s*<p:nv(?:Sp|Pic)Pr>\s*<p:cNvPr id="(\d+)" name="g(\d+)_(\w+)_\d+"/g;
  let m;
  while ((m = re.exec(xml)))
    shapes.push({ kind: m[1], id: m[2], g: Number(m[3]), fx: m[4] });

  let ctn = 2;
  const id = () => ++ctn;
  const tgt = (spid) => `<p:tgtEl><p:spTgt spid="${spid}"/></p:tgtEl>`;
  const set = (spid) =>
    `<p:set><p:cBhvr><p:cTn id="${id()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>${tgt(spid)}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>`;
  const anim = (spid, attr, from, to, dur, extra = "") =>
    `<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="${id()}" dur="${dur}" fill="hold"${extra}/>${tgt(spid)}<p:attrNameLst><p:attrName>${attr}</p:attrName></p:attrNameLst></p:cBhvr><p:tavLst><p:tav tm="0"><p:val><p:strVal val="${from}"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="${to}"/></p:val></p:tav></p:tavLst></p:anim>`;
  const fade = (spid, dur) =>
    `<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="${id()}" dur="${dur}"/>${tgt(spid)}</p:cBhvr></p:animEffect>`;
  const wipe = (spid, dur) =>
    `<p:animEffect transition="in" filter="wipe(up)"><p:cBhvr><p:cTn id="${id()}" dur="${dur}"/>${tgt(spid)}</p:cBhvr></p:animEffect>`;

  const effects = shapes.map((s, k) => {
    const delay = s.g * 110;
    const node = k === 0 ? "afterEffect" : "withEffect";
    const grp = s.kind === "sp" ? ' grpId="0"' : "";
    let preset;
    let body;
    if (s.fx === "rise") {
      preset = 'presetID="47" presetClass="entr" presetSubtype="0"';
      body =
        set(s.id) +
        fade(s.id, 700) +
        anim(s.id, "ppt_x", "#ppt_x", "#ppt_x", 700) +
        anim(s.id, "ppt_y", "#ppt_y+.06", "#ppt_y", 700, ' decel="100000"');
    } else if (s.fx === "zoom" || s.fx === "pop") {
      preset = 'presetID="53" presetClass="entr" presetSubtype="16"';
      body =
        set(s.id) +
        anim(s.id, "ppt_w", "0", "#ppt_w", s.fx === "pop" ? 450 : 650) +
        anim(s.id, "ppt_h", "0", "#ppt_h", s.fx === "pop" ? 450 : 650) +
        fade(s.id, s.fx === "pop" ? 450 : 650);
    } else if (s.fx === "wipe") {
      preset = 'presetID="22" presetClass="entr" presetSubtype="4"';
      body = set(s.id) + wipe(s.id, 900);
    } else {
      preset = 'presetID="10" presetClass="entr" presetSubtype="0"';
      body = set(s.id) + fade(s.id, 600);
    }
    return `<p:par><p:cTn id="${id()}" ${preset} fill="hold"${grp} nodeType="${node}"><p:stCondLst><p:cond delay="${delay}"/></p:stCondLst><p:childTnLst>${body}</p:childTnLst></p:cTn></p:par>`;
  });

  // cTn id-г дарааллаар нь зөв өгөхийн тулд эхний гурвыг тусад нь тоолно
  const transition = `<p:transition spd="slow"><p:push dir="u"/></p:transition>`;
  let timing = "";
  if (shapes.length) {
    const bld = shapes
      .filter((s) => s.kind === "sp")
      .map((s) => `<p:bldP spid="${s.id}" grpId="0" animBg="1"/>`)
      .join("");
    timing =
      `<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>` +
      `<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>` +
      `<p:par><p:cTn id="${ctn + 1000}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>` +
      `<p:par><p:cTn id="${ctn + 1001}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>` +
      effects.join("") +
      `</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>` +
      `</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>` +
      `</p:childTnLst></p:cTn></p:par></p:tnLst>` +
      (bld ? `<p:bldLst>${bld}</p:bldLst>` : "") +
      `</p:timing>`;
  }
  // хуучин transition/timing байвал арилгаад clrMapOvr-ийн дараа оруулна
  xml = xml
    .replace(/<p:transition[\s\S]*?<\/p:transition>/, "")
    .replace(/<p:timing>[\s\S]*?<\/p:timing>/, "");
  if (xml.includes("</p:clrMapOvr>"))
    return xml.replace(
      "</p:clrMapOvr>",
      "</p:clrMapOvr>" + transition + timing,
    );
  return xml.replace("</p:cSld>", "</p:cSld>" + transition + timing);
}

/* ------------------------------------------------------------------ */
/* Build                                                               */
/* ------------------------------------------------------------------ */

async function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "Хэн ч заагаагүй, өөрөө сурсан 6 зүйл";
  pres.author = "Бие даалт";
  pres.theme = { headFontFace: SERIF, bodyFontFace: SANS };
  pres.defineSlideMaster({
    title: "PAPER",
    background: { data: bgData("bg-faint.jpg") },
  });
  pres.defineSlideMaster({
    title: "PAPER_INTRO",
    background: { data: bgData("bg-intro.jpg") },
  });
  const K = makeKit(pres);
  const n = D.slides.length;

  for (let i = 0; i < n; i++) {
    const s = D.slides[i];
    const sl = pres.addSlide({
      masterName:
        s.kind === "cover" || s.kind === "thanks" ? "PAPER_INTRO" : "PAPER",
    });
    const sub =
      s.kind === "idea" || s.kind === "case"
        ? `${nn(s.topic)} · ${D.TOPICS[s.topic].name}`
        : s.kind === "thanks"
          ? "Төгсгөл"
          : "Танилцуулга";
    chrome(K, sl, i, n, sub, s.name);
    if (s.kind === "cover") await coverSlide(K, sl, s);
    else if (s.kind === "idea") await ideaSlide(K, sl, s);
    else if (s.kind === "case") await caseSlide(K, sl, s);
    else await thanksSlide(K, sl, s);
  }
  return pres;
}

fs.mkdirSync(OUT, { recursive: true });
const pres = await build();
const file = path.join(OUT, `${FILE}.pptx`);
await pres.writeFile({ fileName: file });

const zip = await JSZip.loadAsync(fs.readFileSync(file));
// Холбоосын өнгийг илтгэлийн өнгөөр
const tp = "ppt/theme/theme1.xml";
zip.file(
  tp,
  (await zip.file(tp).async("string"))
    .replace(
      /<a:hlink>[\s\S]*?<\/a:hlink>/,
      `<a:hlink><a:srgbClr val="${C.ink}"/></a:hlink>`,
    )
    .replace(
      /<a:folHlink>[\s\S]*?<\/a:folHlink>/,
      `<a:folHlink><a:srgbClr val="${C.accent}"/></a:folHlink>`,
    ),
);
// Шилжилт + анимэйшн
for (const name of Object.keys(zip.files)) {
  if (/^ppt\/slides\/slide\d+\.xml$/.test(name))
    zip.file(name, animateSlideXml(await zip.file(name).async("string")));
}
// ZIP доторх хавтасны бичлэгийг арилгана (OneDrive/Google Drive-д нээгдэхгүй байх асуудлаас сэргийлж)
for (const name of Object.keys(zip.files))
  if (zip.files[name].dir) delete zip.files[name];
fs.writeFileSync(
  file,
  await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }),
);
console.log(
  "✓",
  path.relative(ROOT, file),
  (fs.statSync(file).size / 1e6).toFixed(1) + " MB",
);
