"use client";

import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Lightbulb, Quote } from "lucide-react";
import type { SlideState } from "./hourglass";
import DeckShell from "./DeckShell";
import {
  DECK_TITLE,
  TOPICS,
  slides,
  type CaseSlide,
  type CoverSlide,
  type IdeaSlide,
  type Photo,
  type Slide,
  type ThanksSlide,
} from "../decks/selflearn";

/* ------------------------------------------------------------------ */
/* Hourglass poses                                                     */
/* ------------------------------------------------------------------ */

const POSE_INTRO: SlideState = {
  x: -0.55,
  y: 0.1,
  s: 1.1,
  rx: 0.16,
  rz: -0.15,
  o: 0.22,
};
const POSE_THANKS: SlideState = {
  x: 0,
  y: 0.12,
  s: 1.25,
  rx: 0.1,
  rz: 0.08,
  o: 0.16,
};
const POSE_FAINT: SlideState = {
  x: 0.05,
  y: 0,
  s: 1.4,
  rx: 0.06,
  rz: 0.04,
  o: 0.08,
};
const POSE_CORNER: SlideState[] = [
  { x: 0.86, y: 0.6, s: 0.3, rx: 0.3, rz: -0.2, o: 0.5 },
  { x: -0.88, y: -0.6, s: 0.28, rx: -0.28, rz: 0.3, o: 0.5 },
];

const poseFor = (i: number): SlideState => {
  const s = slides[i];
  if (!s) return POSE_FAINT;
  if (s.kind === "cover") return POSE_INTRO;
  if (s.kind === "thanks") return POSE_THANKS;
  if (s.kind === "case") return POSE_CORNER[1];
  return POSE_FAINT;
};

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

const d = (n: number) => ({ "--d": n }) as CSSProperties;
const nn = (i: number) => String(i + 1).padStart(2, "0");

function Title({ html, className = "" }: { html: string; className?: string }) {
  return (
    <h1
      className={`sl-title rv ${className}`}
      style={d(2)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Градиент, гэрэлтэлттэй icon badge */
function Badge({
  icon: Icon,
  tone = "ink",
  size = 54,
  round = false,
  stroke = 1.6,
  className = "",
}: {
  icon: LucideIcon;
  tone?: "ink" | "accent" | "soft" | "glass";
  size?: number;
  round?: boolean;
  stroke?: number;
  className?: string;
}) {
  return (
    <span
      className={`bdg bdg-${tone} ${round ? "round" : ""} ${className}`}
      style={{ "--s": `${size}px` } as CSSProperties}
    >
      <Icon size={Math.round(size * 0.46)} strokeWidth={stroke} />
    </span>
  );
}

/** 6 сэдвийн замын зураг: идэвхтэйг тодруулна */
function Rail({ topic }: { topic: number }) {
  return (
    <ol className="sl-rail rv" style={d(0)} aria-label="Сэдвүүд">
      {TOPICS.map((t, i) => {
        const Icon = t.icon;
        return (
          <li
            key={t.key}
            className={i === topic ? "on" : i < topic ? "done" : ""}
            title={t.name}
          >
            {i === topic ? (
              <Badge icon={Icon} tone="accent" size={40} round stroke={1.8} />
            ) : (
              <Icon size={15} strokeWidth={1.8} />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function PhotoFrame({ p, className = "" }: { p: Photo; className?: string }) {
  return (
    <figure className={`sl-photo ${className}`}>
      <div className="sl-photo-in">
        <img src={p.src} alt={p.alt} />
      </div>
      <span className="sl-photo-badge">{p.badge}</span>
      <figcaption>{p.credit}</figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Slides                                                              */
/* ------------------------------------------------------------------ */

function Cover({ s }: { s: CoverSlide }) {
  return (
    <div className="sl-cover">
      <div className="sl-col">
        <div className="tag rv" style={d(0)}>
          {s.tag}
        </div>
        <Title html={s.title} className="xl" />
        <p className="sl-sub rv" style={d(4)}>
          {s.sub}
        </p>
      </div>
      <div className="sl-mosaic">
        {TOPICS.map((t, i) => {
          const Icon = t.icon;
          return (
            <div className="sl-tile" key={t.key} style={d(i)}>
              <img src={t.img} alt="" />
              <div className="sl-tile-info">
                <span className="sl-tile-n">{nn(i)}</span>
                <Badge
                  icon={Icon}
                  tone="glass"
                  size={40}
                  round
                  className="sl-tile-icon"
                />
                <span className="sl-tile-name">{t.name}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Idea({ s }: { s: IdeaSlide }) {
  const t = TOPICS[s.topic];
  return (
    <div className="sl-idea">
      <div className="sl-col">
        <span className="sl-ghost" aria-hidden="true">
          {nn(s.topic)}
        </span>
        <Rail topic={s.topic} />
        <div className="tag rv" style={d(1)}>
          Өөрөө сурсан · {nn(s.topic)} / 06
        </div>
        <Title html={s.title} className="lg" />
        <p className="sl-sub rv" style={d(3)}>
          {s.idea}
        </p>
        <ul className="sl-chips">
          {s.chips.map((c, i) => {
            const Icon = c.icon;
            return (
              <li className="pop" key={c.text} style={d(4 + i)}>
                <Icon
                  className="sl-chip-wm"
                  size={110}
                  strokeWidth={1}
                  aria-hidden="true"
                />
                <Badge
                  icon={Icon}
                  tone={i === 1 ? "accent" : "ink"}
                  size={56}
                />
                <span>{c.text}</span>
              </li>
            );
          })}
        </ul>
        <div className="sl-example rv" style={d(8)}>
          <Badge icon={Quote} tone="soft" size={42} round />
          <div>
            <b>Жишээ</b>
            <p>{s.example}</p>
          </div>
        </div>
      </div>
      <div className="sl-media">
        <PhotoFrame p={s.photo} className="big" />
        {s.inset && <PhotoFrame p={s.inset} className="inset" />}
        <Badge
          icon={t.icon}
          tone="accent"
          size={78}
          round
          stroke={1.5}
          className="sl-media-icon"
        />
      </div>
    </div>
  );
}

function Case({ s }: { s: CaseSlide }) {
  return (
    <div className="sl-case">
      <div className="sl-media">
        <PhotoFrame p={s.photo} className="big" />
      </div>
      <div className="sl-col">
        <Rail topic={s.topic} />
        <div className="tag rv" style={d(1)}>
          Кейс · {nn(s.topic)}
        </div>
        <ul className="sl-where rv" style={d(2)}>
          {s.where.map((w) => {
            const Icon = w.icon;
            return (
              <li key={w.text}>
                <Icon size={14} strokeWidth={1.9} />
                {w.text}
              </li>
            );
          })}
        </ul>
        <Title html={s.title} className="md" />
        <div className="sl-stats">
          {s.stats.map((st, i) => {
            const Icon = st.icon;
            return (
              <div className="sl-stat rv" key={st.label} style={d(4 + i)}>
                <Badge
                  icon={Icon}
                  tone="soft"
                  size={44}
                  round
                  className="sl-stat-icon"
                />
                <div className="sl-stat-num" data-count={st.num}>
                  {st.num}
                </div>
                <div className="sl-stat-label">{st.label}</div>
              </div>
            );
          })}
        </div>
        <div className="sl-insight rv" style={d(8)}>
          <Badge
            icon={Lightbulb}
            tone="accent"
            size={50}
            round
            className="sl-insight-icon"
          />
          <p>{s.insight}</p>
        </div>
        <p className="sl-src rv" style={d(9)}>
          Эх сурвалж: {s.src}
        </p>
      </div>
    </div>
  );
}

function Thanks({ s }: { s: ThanksSlide }) {
  return (
    <div className="sl-thanks">
      <div className="tag rv" style={d(0)}>
        {s.tag}
      </div>
      <Title html={s.title} className="xl" />
      <p className="sl-sub rv" style={d(3)}>
        {s.sub}
      </p>
      <ul className="sl-orbs">
        {TOPICS.map((t, i) => {
          const Icon = t.icon;
          return (
            <li className="pop" key={t.key} style={d(4 + i)}>
              <span className="sl-orb">
                <img src={t.img} alt="" />
                <Badge
                  icon={Icon}
                  tone="accent"
                  size={38}
                  round
                  stroke={1.8}
                  className="sl-orb-icon"
                />
              </span>
              <span className="sl-orb-name">{t.name}</span>
            </li>
          );
        })}
      </ul>
      <div className="sl-qa rv" style={d(11)}>
        Асуулт байна уу? <ArrowRight size={15} strokeWidth={2} />
      </div>
    </div>
  );
}

function SlideBody({ s }: { s: Slide }) {
  switch (s.kind) {
    case "cover":
      return <Cover s={s} />;
    case "idea":
      return <Idea s={s} />;
    case "case":
      return <Case s={s} />;
    case "thanks":
      return <Thanks s={s} />;
  }
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const names = slides.map((s) => s.name);
const brandSub = (i: number) => {
  const s = slides[i];
  if (s && (s.kind === "idea" || s.kind === "case"))
    return `${nn(s.topic)} · ${TOPICS[s.topic].name}`;
  return s?.kind === "thanks" ? "Төгсгөл" : "Танилцуулга";
};
const renderSlide = (i: number) => <SlideBody s={slides[i]} />;

export default function Home() {
  return (
    <DeckShell
      brand={DECK_TITLE.toUpperCase()}
      names={names}
      brandSub={brandSub}
      poseFor={poseFor}
      renderSlide={renderSlide}
      pptx="/downloads/self-learned-6.pptx"
    />
  );
}
