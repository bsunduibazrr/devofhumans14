/* «Өөрөө сурсан 6 зүйл» илтгэлийн загвар. DeckShell-д ".b3" класс дээр хэрэглэгдэнэ. */

export const deckCss = `
.b3 main{position:absolute;inset:0;overflow:hidden}
.b3 .slide{
  display:flex;align-items:center;justify-content:center;
  padding:clamp(62px,10vh,96px) clamp(20px,5vw,84px) clamp(62px,10vh,92px);
}
.b3 .slide:not(.on){pointer-events:none}

/* ---------------- motion primitives ---------------- */
.b3{--base:.38s;--step:.075s;--mx:0;--my:0}
.b3 .slide.on .rv{animation:slRise .95s var(--ease) both;animation-delay:calc(var(--base) + var(--d,0) * var(--step))}
.b3 .slide.on .pop{animation:slPop .8s cubic-bezier(.34,1.56,.64,1) both;animation-delay:calc(var(--base) + var(--d,0) * var(--step))}
.b3 .slide.on .mark .scr path{stroke-dasharray:1;animation:slDraw 1.1s var(--ease) both;animation-delay:calc(var(--base) + .55s)}
.b3 .slide.on .sl-photo.big{animation:slClip 1.25s cubic-bezier(.77,0,.18,1) both;animation-delay:var(--base)}
.b3 .slide.on .sl-photo.big img{animation:slKen 11s cubic-bezier(.2,.6,.3,1) both;animation-delay:var(--base)}
.b3 .slide.on .sl-photo.inset{animation:slInset 1s cubic-bezier(.34,1.4,.64,1) both;animation-delay:calc(var(--base) + .75s)}
.b3 .slide.on .sl-ghost{animation:slGhost 1.6s var(--ease) both;animation-delay:calc(var(--base) + .1s)}
.b3 .slide.on .sl-tile{animation:slTile 1.1s cubic-bezier(.77,0,.18,1) both;animation-delay:calc(var(--base) + .2s + var(--d,0) * .09s)}
.b3 .slide.on .sl-tile img{animation:slKen 9s cubic-bezier(.2,.6,.3,1) both;animation-delay:calc(var(--base) + var(--d,0) * .09s)}
.b3 .slide.on .sl-media-icon{animation:slPop .9s cubic-bezier(.34,1.56,.64,1) both;animation-delay:calc(var(--base) + .9s)}

@keyframes slRise{from{opacity:0;transform:translateY(26px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
@keyframes slPop{from{opacity:0;transform:scale(.6) translateY(14px)}to{opacity:1;transform:none}}
@keyframes slDraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes slClip{from{clip-path:inset(100% 0 0 0 round 22px)}to{clip-path:inset(-90px -90px -90px -90px round 22px)}}
@keyframes slKen{from{transform:scale(1.22)}to{transform:scale(1.04)}}
@keyframes slInset{from{opacity:0;transform:translate(-30px,40px) rotate(-14deg) scale(.8)}to{opacity:1;transform:rotate(-5deg)}}
@keyframes slGhost{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:none}}
@keyframes slTile{from{clip-path:inset(100% 0 0 0 round 18px);transform:translateY(30px)}to{clip-path:inset(-60px -60px -60px -60px round 18px);transform:none}}
@keyframes slFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}

@media (prefers-reduced-motion:reduce){
  .b3 .slide.on *{animation:none!important}
}

/* ---------------- shared ---------------- */
.sl-col{position:relative;isolation:isolate;min-width:0;display:flex;flex-direction:column;justify-content:center}
.sl-title{font-family:var(--serif);font-weight:400;color:var(--ink);letter-spacing:-.03em;line-height:1;margin:1.4vh 0 1.8vh;text-wrap:balance}
.sl-title.xl{font-size:clamp(42px,9vh,104px);line-height:.98}
.sl-title.lg{font-size:clamp(44px,10.5vh,120px);line-height:.95}
.sl-title.md{font-size:clamp(32px,6.4vh,70px);line-height:1.02}
.sl-sub{font-family:var(--serif);font-style:italic;color:var(--ink-2);font-size:clamp(18px,2.9vh,28px);line-height:1.35;max-width:620px;margin:0 0 3vh}
.b3 .tag{margin-bottom:0}

/* icon badge */
.bdg{position:relative;display:inline-grid;place-items:center;flex-shrink:0;width:var(--s);height:var(--s);border-radius:calc(var(--s) * .3);
  color:#fff;isolation:isolate;transition:transform .6s cubic-bezier(.34,1.56,.64,1)}
.bdg::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--g);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -3px 8px rgba(0,0,0,.16),0 12px 24px -12px var(--sh)}
.bdg::after{content:"";position:absolute;inset:-5px;border-radius:calc(var(--s) * .38);border:1px solid var(--ring);pointer-events:none}
.bdg.round,.bdg.round::before,.bdg.round::after{border-radius:50%}
.bdg svg{filter:drop-shadow(0 2px 3px rgba(0,0,0,.22))}
.bdg-ink{--g:linear-gradient(150deg,#2f574b 0%,#15312a 55%,#0b1c18 100%);--sh:rgba(21,49,42,.75);--ring:rgba(21,49,42,.14);color:#f3ede2}
.bdg-accent{--g:linear-gradient(150deg,#e6955e 0%,#b8612f 55%,#8a421f 100%);--sh:rgba(184,97,47,.8);--ring:rgba(184,97,47,.28)}
.bdg-soft{--g:linear-gradient(150deg,#fffaf3 0%,#f1e0cd 100%);--sh:rgba(184,97,47,.4);--ring:rgba(184,97,47,.14);color:var(--accent)}
.bdg-soft svg{filter:none}
.bdg-glass{--g:linear-gradient(150deg,rgba(243,237,226,.32),rgba(243,237,226,.1));--sh:transparent;--ring:rgba(243,237,226,.22);color:#fff;backdrop-filter:blur(8px)}
.slide.on .bdg svg{animation:slIcon .9s cubic-bezier(.34,1.56,.64,1) both;animation-delay:calc(var(--base) + .35s + var(--d,0) * var(--step))}
@keyframes slIcon{from{transform:rotate(-35deg) scale(.4);opacity:0}to{transform:none;opacity:1}}
li:hover > .bdg,.bdg:hover{transform:rotate(-8deg) scale(1.08)}

/* rail */
.sl-rail{list-style:none;display:flex;align-items:center;gap:0;margin-bottom:2.2vh}
.sl-rail li{position:relative;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;
  border:1px solid var(--rule);color:var(--mute);background:rgba(243,237,226,.7);transition:all .4s var(--ease)}
.sl-rail li + li{margin-left:18px}
.sl-rail li + li::before{content:"";position:absolute;right:100%;top:50%;width:18px;height:1px;background:var(--rule)}
.sl-rail li.done{border-color:var(--ink-2);color:var(--ink-2)}
.sl-rail li.done + li::before,.sl-rail li.done + li.on::before{background:var(--ink-2)}
.sl-rail li.on{width:40px;height:40px;border:none;background:none}

/* photo */
.sl-media{position:relative;height:100%;min-height:0;display:flex;align-items:center;
  transform:translate3d(calc(var(--mx) * -14px),calc(var(--my) * -10px),0);transition:transform .9s var(--ease)}
.sl-photo{position:relative;margin:0;border-radius:22px;overflow:hidden;background:var(--paper-card)}
.sl-photo.big{width:100%;height:min(100%,76vh);box-shadow:0 40px 80px -36px rgba(21,49,42,.6)}
.sl-photo-in{position:absolute;inset:0;overflow:hidden}
.sl-photo img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(1.02) contrast(1.03);transform-origin:50% 40%}
.sl-photo.big::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(21,49,42,0) 55%,rgba(21,49,42,.6))}
.sl-photo-badge{position:absolute;z-index:2;top:16px;left:16px;font-family:var(--mono);font-size:10.5px;font-weight:600;
  letter-spacing:.12em;padding:7px 12px;border-radius:999px;background:rgba(21,49,42,.78);color:var(--paper);backdrop-filter:blur(8px)}
.sl-photo figcaption{position:absolute;z-index:2;right:16px;bottom:12px;font-family:var(--mono);font-size:9.5px;color:rgba(255,255,255,.78)}
.sl-photo.inset{position:absolute;left:-7%;bottom:4%;width:34%;aspect-ratio:4/3;border-radius:16px;border:6px solid var(--paper);
  transform:rotate(-5deg);box-shadow:0 26px 50px -20px rgba(21,49,42,.6);z-index:3}
.sl-photo.inset .sl-photo-badge{top:10px;left:10px;font-size:9px;padding:5px 9px}
.sl-photo.inset figcaption{display:none}
.sl-media .sl-media-icon{position:absolute;z-index:4;top:-24px;right:-24px}
.sl-media-icon::after{animation:slRing 2.6s ease-out infinite}
@keyframes slRing{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.45);opacity:0}}

/* ---------------- cover ---------------- */
.sl-cover{width:100%;max-width:1440px;height:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(24px,4.5vw,72px);align-items:center}
.sl-cover .sl-sub{max-width:520px}
.sl-hint{display:flex;align-items:center;gap:10px;font-family:var(--mono);font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--mute)}
.sl-hint span{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;border:1px solid var(--rule);color:var(--accent);animation:slFloat 2.4s ease-in-out infinite}
.sl-mosaic{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:1fr 1fr;gap:clamp(10px,1.4vw,18px);height:min(100%,74vh);
  transform:translate3d(calc(var(--mx) * -12px),calc(var(--my) * -8px),0);transition:transform .9s var(--ease)}
.sl-tile{position:relative;border-radius:18px;overflow:hidden;box-shadow:0 24px 50px -28px rgba(21,49,42,.6)}
.sl-tile:nth-child(3n+2){transform:translateY(4vh)}
.slide.on .sl-tile:nth-child(3n+2){animation-name:slTileMid}
@keyframes slTileMid{from{clip-path:inset(100% 0 0 0 round 18px);transform:translateY(calc(4vh + 30px))}to{clip-path:inset(-60px -60px -60px -60px round 18px);transform:translateY(4vh)}}
.sl-tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease)}
.sl-tile:hover img{transform:scale(1.08)!important}
.sl-tile::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,49,42,0) 40%,rgba(21,49,42,.88))}
.sl-tile-info{position:absolute;z-index:1;left:14px;right:14px;bottom:14px;display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;gap:4px 10px;align-items:center;color:var(--paper)}
.sl-tile-n{font-family:var(--serif);font-size:clamp(24px,4vh,40px);line-height:1;color:#e7a477;grid-row:1}
.sl-tile-info .sl-tile-icon{grid-row:1;justify-self:end}
.sl-tile-name{grid-column:1/-1;font-family:var(--serif);font-size:clamp(15px,2.3vh,22px);line-height:1.1}

/* ---------------- idea ---------------- */
.sl-idea{width:100%;max-width:1440px;height:100%;display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:clamp(28px,5vw,84px);align-items:center}
.sl-ghost{position:absolute;z-index:-1;right:-1vw;top:-6vh;font-family:var(--serif);font-size:clamp(160px,40vh,420px);line-height:1;
  letter-spacing:-.06em;color:transparent;-webkit-text-stroke:1.4px rgba(184,97,47,.28);pointer-events:none;user-select:none}
.sl-chips{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(10px,1.2vw,16px);margin-bottom:2.6vh}
.sl-chips li{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:flex-start;gap:1.3vh;padding:clamp(14px,2.2vh,22px) clamp(12px,1.2vw,18px);border-radius:16px;
  background:rgba(255,255,255,.55);border:1px solid var(--rule);backdrop-filter:blur(6px);font-size:clamp(13.5px,1.9vh,17px);font-weight:500;line-height:1.25;color:var(--ink);
  transition:transform .4s var(--ease),box-shadow .4s var(--ease)}
.sl-chips li:hover{transform:translateY(-4px);box-shadow:0 18px 30px -18px rgba(21,49,42,.45)}
.sl-chip-wm{position:absolute;right:-22px;bottom:-26px;color:var(--ink);opacity:.05;pointer-events:none}
.sl-chips li:nth-child(2) .sl-chip-wm{color:var(--accent);opacity:.08}
.sl-chips .bdg{margin:4px 0 0 4px}
.sl-example{display:flex;gap:14px;align-items:flex-start;padding:1.8vh 20px;border-left:3px solid var(--accent);background:var(--accent-soft);border-radius:0 14px 14px 0;max-width:600px}
.sl-example{align-items:center}
.sl-example b{display:block;font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin-bottom:.4vh}
.sl-example p{font-size:clamp(15px,2.1vh,19px);line-height:1.4;color:var(--ink)}

/* ---------------- case ---------------- */
.sl-case{width:100%;max-width:1440px;height:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.02fr);gap:clamp(28px,5vw,84px);align-items:center}
.sl-where{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin-top:1.6vh}
.sl-where li{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:999px;border:1px solid var(--rule);background:rgba(255,255,255,.5);
  font-size:clamp(12px,1.6vh,14px);color:var(--ink-2)}
.sl-where svg{color:var(--accent)}
.sl-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,1.8vw,26px);margin:1vh 0 3vh}
.sl-stat{border-top:1.5px solid var(--ink);padding-top:1.6vh}
.sl-stat .sl-stat-icon{margin:4px 0 1.4vh 4px}
.sl-stat-num{font-family:var(--serif);font-weight:400;font-size:clamp(36px,7.6vh,84px);line-height:.92;color:var(--ink);white-space:nowrap;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.sl-stat-label{font-size:clamp(12.5px,1.75vh,15.5px);color:var(--ink-2);margin-top:.9vh;line-height:1.3}
.sl-insight{display:flex;align-items:center;gap:16px;padding:2vh 22px;border-radius:16px;background:var(--ink);color:var(--paper);
  box-shadow:0 26px 50px -28px rgba(21,49,42,.7);max-width:640px}
.sl-insight .bdg::after{border-color:rgba(231,164,119,.3)}
.sl-insight p{font-family:var(--serif);font-size:clamp(17px,2.6vh,25px);line-height:1.3}
.sl-src{font-family:var(--mono);font-size:10px;letter-spacing:.03em;color:var(--mute);margin-top:2vh}

/* ---------------- thanks ---------------- */
.sl-thanks{width:100%;max-width:1200px;display:flex;flex-direction:column;align-items:center;text-align:center}
.sl-thanks .tag{justify-content:center}
.sl-thanks .tag::before{content:"";height:1px;background:var(--rule);flex:1;max-width:120px}
.sl-thanks .tag::after{max-width:120px}
.sl-thanks .sl-title{max-width:1000px}
.sl-thanks .sl-sub{max-width:none}
.sl-orbs{list-style:none;display:flex;justify-content:center;flex-wrap:wrap;gap:clamp(14px,2.4vw,36px);margin:1vh 0 4vh}
.sl-orbs li{display:flex;flex-direction:column;align-items:center;gap:1.2vh}
.sl-orb{position:relative;display:block;width:clamp(72px,12vh,124px);height:clamp(72px,12vh,124px);border-radius:50%;
  border:4px solid var(--paper);box-shadow:0 20px 36px -18px rgba(21,49,42,.6)}
.sl-orb img{width:100%;height:100%;object-fit:cover;border-radius:50%}
.sl-orb .sl-orb-icon{position:absolute;right:-6px;bottom:-6px}
.sl-orb .sl-orb-icon::after{inset:-3px;border:3px solid var(--paper)}
.sl-orbs li:nth-child(even) .sl-orb{animation:slFloat 4s ease-in-out infinite}
.sl-orbs li:nth-child(odd) .sl-orb{animation:slFloat 4.6s ease-in-out .8s infinite}
.sl-orb-name{font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-2)}
.sl-qa{display:inline-flex;align-items:center;gap:10px;padding:10px 20px;border-radius:999px;background:var(--ink);color:var(--paper);
  font-family:var(--mono);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase}

/* ---------------- small screens ---------------- */
@media (max-width:900px),(max-height:560px){
  .b3 .slide{overflow-y:auto;align-items:flex-start}
  .sl-cover,.sl-idea,.sl-case{display:flex;flex-direction:column;align-items:stretch;height:auto;gap:22px;margin-block:auto}
  .sl-case .sl-media{order:2}
  .sl-media{height:auto;transform:none}
  .sl-photo.big{height:36vh}
  .sl-photo.inset{left:auto;right:4%;bottom:-6%;width:38%}
  .sl-media .sl-media-icon{top:-14px;right:-8px}
  .sl-mosaic{height:auto;grid-template-rows:none;grid-auto-rows:22vh;transform:none}
  .sl-tile:nth-child(3n+2){transform:none}
  .slide.on .sl-tile:nth-child(3n+2){animation-name:slTile}
  .sl-ghost{display:none}
  .sl-chips{grid-template-columns:repeat(3,minmax(0,1fr))}
}

/* PDF хэвлэх */
@media print{
  @page{size:landscape;margin:0}
  html,body{height:auto;overflow:visible}
  .slides-wrapper,.b3 main{position:static;overflow:visible;height:auto}
  .b3 .slide{position:relative!important;visibility:visible!important;opacity:1!important;transform:none!important;
    height:100vh;break-after:page;page-break-after:always}
  canvas,.grain,.curtain,.wipe,.progress,.chrome{display:none!important}
}

/* download */
.deck-right{display:flex;align-items:center;gap:10px;pointer-events:auto}
.deck-dl{display:inline-flex;align-items:center;gap:7px;font-family:var(--mono);font-size:11px;font-weight:600;letter-spacing:.06em;
  padding:7px 13px;border-radius:20px;background:var(--ink);color:var(--paper);text-decoration:none;transition:background .2s}
.deck-dl:hover{background:var(--accent)}
@media (max-width:900px){.deck-dl span{display:none}.deck-dl{padding:7px 9px}}
@media print{.deck-dl{display:none}}
`;
