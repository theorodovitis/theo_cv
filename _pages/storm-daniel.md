---
layout: page
title: Storm Daniel flood study
permalink: /projects/storm-daniel/
description: A multi-sensor study of the September 2023 Thessaly floods.
_styles: |
  :root {
    --fa-paper: #f4f1e7;
    --fa-panel: #e8e4d8;
    --fa-ink: #20342b;
    --fa-muted: #637168;
    --fa-line: #d7d1c3;
    --fa-forest: #1e3b30;
    --fa-clay: #bd6547;
    --global-bg-color: var(--fa-paper);
    --global-text-color: var(--fa-ink);
    --global-text-color-light: var(--fa-muted);
    --global-theme-color: var(--fa-clay);
    --global-hover-color: #99513a;
    --global-divider-color: var(--fa-line);
    --global-card-bg-color: #fbf9f2;
  }
  html[data-theme="dark"] {
    --fa-paper: #141d18; --fa-panel: #1e2b24; --fa-ink: #edf0e7;
    --fa-muted: #a9b5aa; --fa-line: #36463b; --fa-forest: #19372c;
    --fa-clay: #e19a76; --global-bg-color: var(--fa-paper);
    --global-text-color: var(--fa-ink); --global-text-color-light: var(--fa-muted);
    --global-theme-color: var(--fa-clay); --global-hover-color: #f0ad8b;
    --global-divider-color: var(--fa-line); --global-card-bg-color: var(--fa-panel);
  }
  body { background: var(--fa-paper); color: var(--fa-ink); }
  .post { max-width: 1160px; margin: 0 auto; padding: 2rem 1.25rem 4rem; }
  .post-header { display: none; }
  #daniel-case, #daniel-case * { box-sizing: border-box; }
  #daniel-case { color: var(--fa-ink); }
  #daniel-case .case-nav { padding: .2rem 0 1.3rem; }
  #daniel-case .case-nav a { color: var(--fa-muted); font-size: .76rem; font-weight: 700; text-decoration: none; }
  #daniel-case .case-nav a:hover { color: var(--fa-clay); }
  #daniel-case h1, #daniel-case h2, #daniel-case h3, #daniel-case p { margin-top: 0; }
  #daniel-case a { color: inherit; }
  #daniel-case a:focus-visible { outline: 3px solid var(--fa-clay); outline-offset: 4px; }
  #daniel-case .eyebrow, #daniel-case .section-index, #daniel-case .meta-label {
    color: var(--fa-clay); font-size: .68rem; font-weight: 750; letter-spacing: .15em; line-height: 1.5; text-transform: uppercase;
  }
  #daniel-case .hero { display: grid; grid-template-columns: minmax(0, 1fr) 150px; gap: 2rem; align-items: end; padding: 1.5rem 0 2.6rem; border-bottom: 1px solid var(--fa-line); }
  #daniel-case .eyebrow { margin-bottom: 1.15rem; }
  #daniel-case .hero h1 { max-width: 850px; margin-bottom: 1rem; color: var(--fa-ink); font: 400 var(--type-display)/.98 Georgia, "Times New Roman", serif; letter-spacing: -.055em; }
  #daniel-case .hero h1 em { color: var(--fa-clay); font-weight: 400; }
  #daniel-case .lede { max-width: 730px; margin-bottom: 1.5rem; color: var(--fa-muted); font: 400 var(--type-body)/var(--type-body-leading) Georgia, "Times New Roman", serif; }
  #daniel-case .hero-stamp { display: grid; place-items: center; width: 140px; aspect-ratio: 1; margin: 0 0 .4rem auto; border: 1px solid var(--fa-line); border-radius: 50%; color: var(--fa-muted); text-align: center; transform: rotate(7deg); }
  #daniel-case .hero-stamp strong { display: block; color: var(--fa-clay); font: 400 2.1rem/1 Georgia, "Times New Roman", serif; }
  #daniel-case .hero-stamp span { display: block; font-size: .57rem; font-weight: 700; letter-spacing: .12em; line-height: 1.55; text-transform: uppercase; }
  #daniel-case .meta-row { display: flex; flex-wrap: wrap; gap: .75rem 2rem; padding: 1rem 0; border-top: 1px solid var(--fa-line); }
  #daniel-case .meta-item { display: flex; flex-direction: column; gap: .2rem; }
  #daniel-case .meta-label { font-size: .57rem; }
  #daniel-case .meta-value { color: var(--fa-ink); font-size: .78rem; }
  #daniel-case .section { padding: 3.2rem 0; border-bottom: 1px solid var(--fa-line); }
  #daniel-case .section-heading { display: grid; grid-template-columns: minmax(190px, .75fr) minmax(0, 1.25fr); gap: 2rem; align-items: end; margin-bottom: 1.8rem; }
  #daniel-case .context-heading { display: flex; flex-direction: column; align-items: center; gap: 1.25rem; text-align: center; }
  #daniel-case .context-heading > div:first-child { text-align: center; }
  #daniel-case .section-heading h2 { margin: .45rem 0 0; color: var(--fa-ink); font: 400 var(--type-section)/1.08 Georgia, "Times New Roman", serif; letter-spacing: -.035em; }
  #daniel-case .section-heading p { max-width: 540px; margin: 0; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #daniel-case .context-copy { display: grid; width: min(100%, 640px); gap: 1rem; align-self: center; margin: 0 auto; text-align: left; }
  #daniel-case .context-copy p { width: 100%; max-width: none; text-align: left; }
  #daniel-case .timeline { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 2rem 0 .5rem; border-top: 1px solid var(--fa-line); border-bottom: 1px solid var(--fa-line); }
  #daniel-case .timepoint { position: relative; min-height: 128px; padding: 1.1rem 1rem 1.2rem 0; }
  #daniel-case .timepoint + .timepoint { padding-left: 1rem; border-left: 1px solid var(--fa-line); }
  #daniel-case .timepoint::before { position: absolute; top: -.25rem; left: 0; width: .45rem; height: .45rem; border-radius: 50%; background: var(--fa-clay); content: ""; }
  #daniel-case .timepoint + .timepoint::before { left: 1rem; }
  #daniel-case .timepoint:nth-child(4) { padding-left: 0; border-left: 0; }
  #daniel-case .timepoint:nth-child(4)::before { left: 0; }
  #daniel-case .timepoint:nth-child(n+4) { border-top: 1px solid var(--fa-line); }
  #daniel-case .timepoint time { display: block; margin-bottom: .6rem; color: var(--fa-clay); font-size: .72rem; font-weight: 750; letter-spacing: .08em; text-transform: uppercase; }
  #daniel-case .timepoint strong { display: block; margin-bottom: .35rem; font: 400 1.08rem/1.25 Georgia, "Times New Roman", serif; }
  #daniel-case .timepoint span { display: block; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #daniel-case figure { margin: 0; }
  #daniel-case .visual { overflow: hidden; border: 1px solid var(--fa-line); background: var(--fa-panel); }
  #daniel-case .visual img { display: block; width: 100%; height: auto; }
  #daniel-case .geo-scene-pair { display: grid; grid-template-columns: minmax(0, 1.28fr) minmax(0, 2.44fr); gap: 1.1rem; }
  #daniel-case .geo-scene-pair .visual { padding: .45rem; background: #fff; }
  #daniel-case figcaption { display: flex; justify-content: space-between; gap: 1rem; padding: .8rem 0 0; color: var(--fa-muted); font-size: .75rem; line-height: 1.6; }
  #daniel-case .fig-num { flex: 0 0 auto; color: var(--fa-clay); font-size: .65rem; font-weight: 750; letter-spacing: .12em; text-transform: uppercase; }
  #daniel-case .figure-link { flex: 0 0 auto; color: var(--fa-clay); font-size: .7rem; font-weight: 700; text-decoration: none; white-space: nowrap; }
  #daniel-case .figure-link:hover { text-decoration: underline; }
  #daniel-case .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 1.8rem; border-top: 1px solid var(--fa-line); border-bottom: 1px solid var(--fa-line); }
  #daniel-case .stat { padding: 1.1rem 1rem 1.15rem 0; }
  #daniel-case .stat + .stat { padding-left: 1.1rem; border-left: 1px solid var(--fa-line); }
  #daniel-case .stat strong { display: block; margin-bottom: .3rem; color: var(--fa-ink); font: 400 clamp(1.5rem, 3vw, 2.25rem)/1.1 Georgia, "Times New Roman", serif; }
  #daniel-case .stat span { color: var(--fa-muted); font-size: .75rem; line-height: 1.5; }
  #daniel-case .note { margin: 1rem 0 0; padding-left: .9rem; border-left: 2px solid var(--fa-clay); color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #daniel-case .radar-interpretation { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(2rem, 4vw, 3rem); margin-top: 2.5rem; padding-top: 2rem; border-top: 1px solid var(--fa-line); }
  #daniel-case .interpretation-block h3 { margin: .45rem 0 .7rem; color: var(--fa-ink); font: 400 var(--type-subsection)/1.15 Georgia, "Times New Roman", serif; }
  #daniel-case .interpretation-block p { margin: 0; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #daniel-case .method-note { max-width: 930px; margin-top: 1.5rem; }
  #daniel-case .pairing { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(240px, .95fr); gap: clamp(2rem, 5vw, 4.5rem); align-items: start; }
  #daniel-case .pairing-copy { padding-top: .2rem; }
  #daniel-case .pairing-copy h3 { margin: .55rem 0 1rem; color: var(--fa-ink); font: 400 var(--type-subsection)/1.15 Georgia, "Times New Roman", serif; }
  #daniel-case .pairing-copy p { margin-bottom: .9rem; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #daniel-case .readout { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; margin-top: 1.3rem; }
  #daniel-case .readout div { padding: .9rem; border: 1px solid var(--fa-line); background: color-mix(in srgb, var(--fa-panel) 65%, transparent); }
  #daniel-case .readout strong { display: block; margin-bottom: .3rem; color: var(--fa-clay); font-size: .64rem; letter-spacing: .1em; text-transform: uppercase; }
  #daniel-case .readout span { color: var(--fa-ink); font-size: .78rem; line-height: 1.5; }
  #daniel-case .synthesis { display: grid; grid-template-columns: minmax(190px, .75fr) minmax(0, 1.25fr); gap: 2rem; align-items: start; padding: 2.5rem; background: var(--fa-forest); color: #f4f1e7; }
  #daniel-case .synthesis .section-index { color: #e6a180; }
  #daniel-case .synthesis h2 { margin: .5rem 0 0; color: #fff8e9; font: 400 var(--type-section)/1.08 Georgia, "Times New Roman", serif; }
  #daniel-case .synthesis p { margin: 0 0 .8rem; color: #d6dfd3; font-size: var(--type-body); line-height: var(--type-body-leading); }
  #daniel-case .synthesis p:last-child { margin-bottom: 0; }
  #daniel-case .method-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 2rem; border-top: 1px solid var(--fa-line); }
  #daniel-case .method { padding: 1.15rem 1.1rem 0 0; }
  #daniel-case .method + .method { padding-left: 1.1rem; border-left: 1px solid var(--fa-line); }
  #daniel-case .method small { color: var(--fa-clay); font-size: .62rem; font-weight: 750; letter-spacing: .12em; text-transform: uppercase; }
  #daniel-case .method p { margin: .5rem 0 0; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #daniel-case .closing { display: flex; justify-content: space-between; gap: 2rem; align-items: end; padding-top: 2.5rem; }
  #daniel-case .closing h2 { max-width: 560px; margin: .4rem 0 0; font: 400 var(--type-section)/1.12 Georgia, "Times New Roman", serif; }
  #daniel-case .closing p { max-width: 430px; margin: 0; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #storm-map { --sm-button: #a9512f; --sm-button-ink: #fff; isolation: isolate; border: 1px solid var(--fa-line); background: var(--fa-panel); }
  html[data-theme="dark"] #storm-map { --sm-button: #e19a76; --sm-button-ink: #141d18; }
  #storm-map * { min-width: 0; }
  #storm-map [hidden] { display: none !important; }
  #storm-map .sm-stage { display: grid; grid-template-columns: 310px minmax(0, 1fr); background: #10201a; }
  #storm-map .sm-view { position: relative; overflow: hidden; }
  #storm-map .sm-canvas { height: 510px; background: #10201a; font: inherit; }
  #storm-map .leaflet-pane canvas, #storm-map .leaflet-pane svg { max-width: none; }
  #storm-map .sm-loading { position: absolute; right: 14px; bottom: 26px; z-index: 900; margin: 0; padding: .3rem .7rem; background: #10201ae0; color: #fff; font-size: .85rem; }
  #storm-map .sm-panel { padding: 1.2rem 1.2rem 1rem; color: #edf0e7; }
  #storm-map .sm-story h3 { margin: 0 0 .6rem; color: #edf0e7; font: 400 1.45rem/1.12 Georgia, "Times New Roman", serif; letter-spacing: -.02em; }
  #storm-map .sm-story strong { display: block; color: #fff; font: 400 2.5rem/1 Georgia, "Times New Roman", serif; }
  #storm-map .sm-story .what { display: block; margin: .25rem 0 .7rem; color: #c9d3c8; font-size: .88rem; line-height: 1.5; }
  #storm-map .sm-story p { margin: 0 0 .6rem; color: #edf0e7; font-size: .92rem; line-height: 1.5; }
  #storm-map .sm-story .kind { margin: 0; padding-top: .5rem; border-top: 1px solid #ffffff30; color: #c9d3c8; font-size: .82rem; }
  #storm-map .sm-trend { width: 100%; margin: .1rem 0 .7rem; border-collapse: collapse; background: none; color: #edf0e7; font-size: .92rem; font-variant-numeric: tabular-nums; }
  #storm-map .sm-trend th, #storm-map .sm-trend td { padding: .28rem 0; border: 0; border-top: 1px solid #ffffff26; background: none; color: #edf0e7; font-weight: 400; text-align: right; }
  #storm-map .sm-trend th { color: #c9d3c8; text-align: left; }
  #storm-map .sm-trend .down { color: #ffe240; }
  #storm-map .sm-trend .up { color: #4fd2ff; font-weight: 700; }
  #storm-map button { min-height: 44px; padding: .4rem .9rem; border: 1px solid var(--fa-line); border-radius: 0; background: var(--fa-paper); color: var(--fa-ink); cursor: pointer; font: inherit; font-size: .88rem; }
  #storm-map button:hover { border-color: var(--fa-clay); }
  #storm-map button[aria-pressed="true"] { border-color: var(--fa-ink); background: var(--fa-ink); color: var(--fa-paper); }
  #storm-map button:focus-visible, #storm-map a:focus-visible { outline: 3px solid var(--fa-clay); outline-offset: 2px; }
  #storm-map .sm-play { min-width: 9rem; border-color: var(--sm-button); background: var(--sm-button); color: var(--sm-button-ink); font-weight: 600; }
  #storm-map .sm-switch { width: 100%; margin-top: .8rem; border-color: #ffffff70; background: transparent; color: #fff; }
  #storm-map .sm-switch::before { display: inline-block; width: 12px; height: 12px; margin-right: .55rem; border: 1px solid #fff; content: ""; vertical-align: -1px; }
  #storm-map .sm-switch[aria-pressed="true"] { border-color: #edf0e7; background: #edf0e7; color: #20342b; }
  #storm-map .sm-switch[aria-pressed="true"]::before { border-color: #0048d6; background: #0048d6; }
  #storm-map .sm-date { position: absolute; bottom: 28px; z-index: 700; padding: .3rem .65rem; background: #10201ae0; color: #fff; font-size: .82rem; font-weight: 600; line-height: 1.5; pointer-events: none; }
  #storm-map .sm-left { left: 40px; }
  #storm-map .sm-right { right: 12px; }
  #storm-map .sm-handle { position: absolute; top: 0; bottom: 0; z-index: 750; width: 44px; margin-left: -22px; outline: 0; cursor: ew-resize; touch-action: none; }
  #storm-map .sm-handle::before { position: absolute; top: 0; bottom: 0; left: var(--line, 21px); width: 2px; background: #fff; content: ""; }
  #storm-map .sm-handle::after { position: absolute; top: 58%; left: 0; display: grid; width: 44px; height: 44px; place-items: center; border-radius: 50%; background: #fff; color: #20342b; content: "◂ ▸"; font-size: 14px; letter-spacing: 1px; }
  #storm-map .sm-handle:focus-visible::after { box-shadow: 0 0 0 4px #e19a76; }
  #storm-map .sm-tip { position: absolute; z-index: 1010; width: 290px; max-width: calc(100% - 12px); padding: .55rem .7rem; background: #fffdf5; box-shadow: 0 3px 14px #0006; color: #20342b; font-size: .8rem; line-height: 1.35; pointer-events: none; }
  #storm-map .sm-tip p { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; margin: 0; padding: .2rem 0; color: #20342b; }
  #storm-map .sm-tip p + p { border-top: 1px solid #20342b22; }
  #storm-map .sm-picture { transition: opacity .7s; }
  #storm-map .leaflet-mask-pane { transition: opacity .9s; }
  #storm-map .leaflet-mask-pane.sm-wait { opacity: 0; transition: none; }
  #storm-map .leaflet-lines-pane svg { overflow: visible; }
  #storm-map .sm-town span { position: absolute; color: #fff; font: 600 13px/1 system-ui, sans-serif; text-shadow: 0 0 3px #000, 0 0 3px #000, 0 1px 5px #000; transform: translate(-50%, -50%); white-space: nowrap; }
  #storm-map .sm-town.big span { font-size: 16px; }
  #storm-map .sm-town.low span { transform: translate(-25%, 40%); }
  #storm-map .leaflet-control-attribution { background: #fffc; color: #333; font-size: 11px; }
  #storm-map .leaflet-control-attribution a { color: #0b5f86; }
  #storm-map .leaflet-bar a { width: 40px; height: 40px; background: #fff; line-height: 40px; }
  #storm-map .leaflet-bar a, #storm-map .leaflet-bar span, #storm-map .sm-tip span, #storm-map .sm-tip b { color: #20342b; }
  #storm-map .leaflet-control-attribution span { color: #333; }
  #storm-map .sm-controls { display: grid; gap: .9rem; padding: .9rem 1rem 1rem; }
  #storm-map .sm-row { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; }
  #storm-map .sm-lab { margin-right: .2rem; color: var(--fa-muted); font-size: .88rem; }
  #storm-map .sm-key { display: flex; flex-wrap: wrap; gap: .3rem 1.2rem; margin: 0; padding: 0; color: var(--fa-ink); font-size: .85rem; list-style: none; }
  #storm-map .sm-key li { margin: 0; color: var(--fa-ink); }
  #storm-map .sm-key i { display: inline-block; width: 14px; height: 14px; margin-right: .45rem; background: var(--c); vertical-align: -2px; }
  #storm-map .sm-key i.line { border: 2px dashed #d8b800; background: none; }
  #storm-map .sm-key i.aoi { border: 1px solid #ffffffc0; background: #3d5a4c; box-shadow: 0 0 5px #000a; }
  #daniel-case .checks-title { margin: 2.4rem 0 .9rem; color: var(--fa-ink); font: 400 var(--type-subsection)/1.15 Georgia, "Times New Roman", serif; }
  #daniel-case .checks { width: 100%; border-collapse: collapse; background: none; color: var(--fa-ink); font-size: .95rem; line-height: 1.55; }
  #daniel-case .checks th, #daniel-case .checks td { padding: .6rem 1rem .6rem 0; border: 0; border-top: 1px solid var(--fa-line); background: none; color: var(--fa-ink); text-align: left; vertical-align: top; }
  #daniel-case .checks th { width: 27%; font-weight: 600; }
  #daniel-case .checks .n { width: 23%; color: var(--fa-clay); font: 400 1.3rem/1.2 Georgia, "Times New Roman", serif; }
  @media (max-width: 899px) {
    #storm-map .sm-stage { grid-template-columns: minmax(0, 1fr); }
    #storm-map .sm-view { order: -1; }
    #storm-map .sm-canvas { height: clamp(300px, 62vw, 480px); }
  }
  @media (max-width: 760px) {
    #storm-map .sm-date { font-size: .78rem; }
    #storm-map .sm-left { top: 8px; bottom: auto; left: 8px; }
    #storm-map .sm-right { right: 8px; bottom: 26px; }
    #storm-map.far .sm-town:not(.big):not(.key) { visibility: hidden; }
    #storm-map .sm-steps button { flex: 1 1 44%; }
    #daniel-case .checks tr { display: block; padding: .7rem 0; border-top: 1px solid var(--fa-line); }
    #daniel-case .checks th, #daniel-case .checks td, #daniel-case .checks .n { display: block; width: auto; padding: .1rem 0; border: 0; }
    .post { padding-right: 1rem; padding-left: 1rem; }
    #daniel-case .hero { grid-template-columns: 1fr; }
    #daniel-case .hero-stamp { display: none; }
    #daniel-case figcaption { flex-wrap: wrap; }
    #daniel-case figcaption > span:nth-child(2) { flex: 1 1 100%; }
    #daniel-case .section-heading, #daniel-case .pairing, #daniel-case .synthesis, #daniel-case .radar-interpretation, #daniel-case .event-context-copy { grid-template-columns: 1fr; }
    #daniel-case .geo-scene-pair { grid-template-columns: 1fr; }
    #daniel-case .timeline { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    #daniel-case .timepoint:nth-child(even) { padding-left: 1rem; border-left: 1px solid var(--fa-line); }
    #daniel-case .timepoint:nth-child(even)::before { left: 1rem; }
    #daniel-case .timepoint:nth-child(odd) { padding-left: 0; border-left: 0; }
    #daniel-case .timepoint:nth-child(odd)::before { left: 0; }
    #daniel-case .timepoint:nth-child(n+3) { border-top: 1px solid var(--fa-line); }
    #daniel-case .stats { grid-template-columns: 1fr; }
    #daniel-case .stat + .stat { padding-left: 0; border-top: 1px solid var(--fa-line); border-left: 0; }
    #daniel-case .method-row { grid-template-columns: 1fr; }
    #daniel-case .method + .method { padding-left: 0; border-top: 1px solid var(--fa-line); border-left: 0; }
    #daniel-case .closing { flex-direction: column; align-items: start; }
  }
---

<article id="daniel-case" aria-labelledby="daniel-title">
  <nav class="case-nav" aria-label="Project navigation"><a href="{{ '/projects/' | relative_url }}">← All projects</a></nav>
  <header class="hero">
    <div>
      <p class="eyebrow">Case study 01 &nbsp; / &nbsp; Flood response &nbsp; / &nbsp; Thessaly, Greece</p>
      <h1 id="daniel-title">Reading a flood<br>across <em>sensors.</em></h1>
      <p class="lede">These two coursework investigations examine the September 2023 Thessaly floods through radar change detection and optical image classification. I brought them together to compare the information each method provides across different acquisition dates and develop a broader picture of the event.</p>
      <div class="meta-row" aria-label="Project overview">
        <div class="meta-item"><span class="meta-label">Event</span><span class="meta-value">Storm Daniel · September 2023</span></div>
        <div class="meta-item"><span class="meta-label">Sensors</span><span class="meta-value">Sentinel‑1 SAR · Sentinel‑2B</span></div>
        <div class="meta-item"><span class="meta-label">Focus</span><span class="meta-value">Flood-related surface water mapping across two distinct areas of interest (AOIs)</span></div>
      </div>
    </div>
    <div class="hero-stamp" aria-label="Six satellite observation dates, 31 August to 15 September 2023"><span><strong>06</strong> satellite<br>observation dates<br>31 Aug – 15 Sep</span></div>
  </header>

  <section class="section" aria-labelledby="context-title">
    <div class="section-heading context-heading">
      <div><span class="section-index">01 / Event context</span><h2 id="context-title">Storm Daniel<br>in Thessaly.</h2></div>
      <div class="context-copy">
        <p>In this report, we focus on an extreme flood event that occurred in Greece in 2023, specifically in the Thessaly region. The hazard was classified as a once-in-a-1000-year weather event (Storm “Daniel”) that hit the region from 5 to 7 September. Some areas received over 500 mm of rain within 10 hours, submerging villages and leaving hundreds of people in an emergency situation.</p>
        <p>Special attention was given to Lake Karla reservoir because of an observation a week after the initial storm. According to the article by <a href="https://doi.org/10.3390/rs17101750" target="_blank" rel="noopener">Falaras et al. (2025)</a>, a failure in a Pineios River embankment on 12 September 2023 caused inundation in several areas around Lake Karla. Therefore, the Sentinel‑1 acquisition date was set to 13 September to try to spot this change.</p>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="sequence-title">
    <div class="section-heading">
      <div><span class="section-index">02 / Observation sequence</span><h2 id="sequence-title">Satellite observations<br>through time.</h2></div>
      <p>The assignments captured different moments in the event and covered different parts of Thessaly. This sequence gives the work a shared timeline that illuminates the evolution of the flood. The optical images of 31 August and 15 September were added for the interactive map, as a reference before the storm and a check after it.</p>
    </div>
    <div class="timeline" aria-label="Satellite observation timeline">
      <div class="timepoint"><time datetime="2023-08-31">31 August</time><strong>Optical reference</strong><span>Sentinel‑2 image before the storm</span></div>
      <div class="timepoint"><time datetime="2023-09-01">01 September</time><strong>Radar baseline</strong><span>Sentinel‑1 pre-event reference</span></div>
      <div class="timepoint"><time datetime="2023-09-07">07 September</time><strong>Radar observation</strong><span>Sentinel‑1 geohumanitarian assignment</span></div>
      <div class="timepoint"><time datetime="2023-09-10">10 September</time><strong>Optical scene</strong><span>Sentinel‑2B classification in western Thessaly</span></div>
      <div class="timepoint"><time datetime="2023-09-13">13 September</time><strong>Radar response</strong><span>Sentinel‑1 post-event comparison</span></div>
      <div class="timepoint"><time datetime="2023-09-15">15 September</time><strong>Optical check</strong><span>Sentinel‑2 image, partly under cloud and haze</span></div>
    </div>
  </section>

  <section class="section" aria-labelledby="map-title">
    <div class="section-heading">
      <div><span class="section-index">03 / Interactive map</span><h2 id="map-title">Two weeks of water<br>in Thessaly.</h2></div>
      <p>Play the story, drag the divider to compare two dates, or point at any place to read what each satellite saw there.</p>
    </div>
    <link rel="stylesheet" href="{{ '/assets/leaflet/leaflet.min.css' | relative_url }}">
    <div id="storm-map" data-src="{{ '/assets/img/projects/storm-daniel-map/' | relative_url }}">
      <div class="sm-stage">
        <div class="sm-panel" aria-live="polite">
          <section class="sm-story"><h3>Before the storm</h3><strong>41 km²</strong><span class="what">of open water in the study area on 31 August, nearly all of it Lake Karla</span><p>Green and brown fields fill the plain. The thin white line is the 3,264 km² radar study area.</p><p class="kind">Reference: Sentinel‑2 water index</p></section>
          <section class="sm-story" hidden><h3>The plain goes under</h3><strong>466 km²</strong><span class="what">of open water in the study area on 10 September</span><p>The orange is muddy floodwater. In the dashed box, the study’s classifier marks 216 km² of water (blue).</p><p class="kind">Study result: classifier. Reference: Sentinel‑2 water index</p></section>
          <section class="sm-story" hidden><h3>Radar, a week after the rain</h3><strong>245–272 km²</strong><span class="what">of candidate floodwater on 13 September, 7.5–8.3% of the study area</span><p>Calm water looks black to radar. Blue marks places where the signal fell below 0.4 of its 1 September level, a limit chosen by trial and error.</p><p class="kind">Study result: Sentinel‑1, VH and VV masks</p></section>
          <section class="sm-story" hidden><div class="sm-dry"><h3>The plain drains, Karla fills</h3><strong>+23%</strong><span class="what">floodwater around Lake Karla from 10 to 15 September, while the rest of the plain drained</span>
            <table class="sm-trend"><tr><th>West</th><td>201 → 75 km²</td><td class="down">▼ 63%</td></tr><tr><th>Larissa</th><td>38 → 9 km²</td><td class="down">▼ 77%</td></tr><tr><th>Karla</th><td>86 → 105 km²</td><td class="up">▲ 23%</td></tr></table>
            <p>Only here did the water rise, over land that was dry on 10 September. This fits the river embankment failure reported on the 12th.</p><p class="kind">Sentinel‑2, places clear of cloud in both images</p></div>
            <div class="sm-cloud" hidden><h3>What radar adds here</h3><strong>26 km²</strong><span class="what">of the radar flood mask around Lake Karla is behind cloud or haze on 15 September</span><p>That is 20% of the 127 km² that radar marks here: 9 km² behind thick cloud, 17 km² behind thin haze. Radar passes through both.</p><p>Sentinel‑2 also has no image of this flood between 10 and 15 September. Radar fills that gap.</p><p class="kind">Study result: Sentinel‑1 VV mask, 13 September. Check: Sentinel‑2</p></div>
            <button type="button" class="sm-switch" aria-pressed="false">Add the radar flood mask</button></section>
          <section class="sm-story" hidden><h3>How sure is the mask?</h3><strong>93%</strong><span class="what">of the VV mask is water in a Sentinel‑2 image from 10 or 15 September</span><p>For VH it is 78%. Where both agree (blue), it is 96%. Places marked only by VH are rarely confirmed (16%).</p><p class="kind">Study result: Sentinel‑1, 13 September. Check: Sentinel‑2, cloud-free places</p></section>
        </div>
        <div class="sm-view">
        <div class="sm-canvas" role="application" aria-label="Satellite map of the Thessaly plain. The five story steps give the main results in text."></div>
        <p class="sm-loading">Loading the map…</p>
        <div class="sm-handle" role="slider" tabindex="0" aria-label="Divider between the two dates" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" hidden></div>
        <span class="sm-date sm-left"></span><span class="sm-date sm-right"></span>
        <div class="sm-tip" hidden></div>
        </div>
      </div>
      <div class="sm-controls">
        <div class="sm-row sm-steps" role="group" aria-label="Steps of the story">
          <button type="button" class="sm-play">Play the story</button>
          <button type="button" data-step="0" aria-pressed="true">Before</button>
          <button type="button" data-step="1" aria-pressed="false">10 September</button>
          <button type="button" data-step="2" aria-pressed="false">13 September</button>
          <button type="button" data-step="3" aria-pressed="false">Karla fills</button>
          <button type="button" data-step="4" aria-pressed="false">How sure?</button>
        </div>
        <div class="sm-row" role="group" aria-label="Water layer"><span class="sm-lab">Show</span>
          <button type="button" data-mask="VV" aria-pressed="false">Radar VV</button>
          <button type="button" data-mask="VH" aria-pressed="false">Radar VH</button>
          <button type="button" data-mask="both" aria-pressed="false">VV and VH together</button>
          <button type="button" data-mask="model" aria-pressed="false">Optical classifier</button>
          <button type="button" data-mask="off" aria-pressed="true">Images only</button>
        </div>
        <ul class="sm-key" aria-label="Map key">
          <li data-key="VV VH"><i style="--c:#00beff"></i>Candidate floodwater, 13 September</li>
          <li data-key="both"><i style="--c:#00beff"></i>Marked by VV and VH, 13 September</li>
          <li data-key="both"><i style="--c:#ff5caa"></i>Marked by only one, 13 September</li>
          <li data-key="trend"><i style="--c:#ffe240"></i>Water on 10 September, gone by the 15th</li>
          <li data-key="trend"><i style="--c:#00beff"></i>New water by 15 September</li>
          <li data-key="cloud"><i style="--c:#0048d6"></i>Radar flood mask of 13 September, behind cloud or haze on the 15th</li>
          <li data-key="cloud"><i style="--c:#00beffb0"></i>Rest of the radar flood mask</li>
          <li data-key="model"><i style="--c:#00beff"></i>Water in the optical classifier, 10 September</li>
          <li data-key="model"><i class="line"></i>Classifier study area</li>
          <li data-key="off VV VH both trend cloud model"><i class="aoi"></i>Radar study area</li>
        </ul>
      </div>
    </div>
    <h3 class="checks-title" id="checks-title">How reliable is this?</h3>
    <table class="checks" aria-labelledby="checks-title">
    <tbody>
    <tr><th>Can the areas be recalculated?</th><td class="n">272.13 and 245.17 km²</td><td>A recount from the original VV and VH ratio files matches the study exactly.</td></tr>
    <tr><th>Is there really water there?</th><td class="n">93% VV, 78% VH</td><td>Share of each mask that Sentinel‑2 also shows as water on 10 or 15 September.</td></tr>
    <tr><th>Does it mark dry land?</th><td class="n">1.5%</td><td>Share of the land that was dry on 10 September. Part of it is the real rise beside Karla.</td></tr>
    <tr><th>Does it take lakes for floods?</th><td class="n">1 km²</td><td>Overlap with the water of 31 August. Lake Karla is correctly left out.</td></tr>
    <tr><th>Does it miss floodwater?</th><td class="n">162 km²</td><td>Water of 10 September that VV does not mark on the 13th. Only 12% of it was still there on the 15th, so most had probably drained.</td></tr>
    </tbody>
    </table>
    <p class="note"><strong>Limits.</strong> The map shows water at the time of each image, not the peak of the flood or its depth. Radar can miss water under trees, crops and between buildings, and smooth bare ground can look like water. There are no field observations, so the areas remain candidate floodwater.</p>
  </section>

  <section class="section" aria-labelledby="ratio-title">
    <div class="section-heading">
      <div><span class="section-index">04 / Sentinel‑1 ratio and mask · 01–13 September</span><h2 id="ratio-title">From backscatter<br>ratio to mask.</h2></div>
      <p>VV and VH are complementary radar observations. For each polarization, I calculated the 13 September to 01 September backscatter ratio and applied a threshold below 0.4, chosen by trial and error, to map candidate inundation. The 13 September step of the map shows both masks on the radar image of that day, and pointing at a place gives its ratio.</p>
    </div>
    <div class="stats" aria-label="Radar candidate inundation area results">
      <div class="stat"><strong>245–272 km²</strong><span>Candidate inundation range across the two polarization masks</span></div>
      <div class="stat"><strong>7.5–8.3%</strong><span>Share of the 3,264.27 km² study area within that range</span></div>
      <div class="stat"><strong>VV + VH</strong><span>Complementary views of the 01–13 September change</span></div>
    </div>
    <p class="note">The range summarizes the two threshold-derived candidate masks. It is not a validated flood boundary or a statistical confidence interval.</p>
    <div class="radar-interpretation">
      <section class="interpretation-block" aria-labelledby="spatial-context-title">
        <span class="section-index">Reading the mapped footprint</span>
        <h3 id="spatial-context-title">Spatial context</h3>
        <p>The candidate-water pattern is concentrated across low-lying cultivated plains and follows the area's drainage corridors. The east contains the largest and most continuous cluster, crossing agricultural land and reaching settlements and roads. Around Larissa, candidate inundation appears along the city's northern outskirts. In the southeast, around Lake Karla, new floodwater grew by 23% between 10 and 15 September while the rest of the plain drained. This rise fits the Pineios River embankment failure reported on 12 September. A western cluster between Palamas and Farkadona aligns with overflow from the Pineios and its tributaries, the Enipeas and Kalentzis.</p>
      </section>
      <section class="interpretation-block" aria-labelledby="implications-title">
        <span class="section-index">Exposure and recovery</span>
        <h3 id="implications-title">Implications</h3>
        <p>The mapped pattern highlights exposure across agricultural lowlands and the vulnerability of roads linking rural communities with Larissa. Water remains visible in multiple locations in the 13 September acquisition, more than a week after the storm began, consistent with slow drainage across the low-relief plain. This has implications for crop recovery, soil conditions, access and drainage planning. The mask maps candidate water extent; it does not measure crop loss, soil damage or infrastructure impacts.</p>
      </section>
    </div>
    <p class="note method-note"><strong>Methodological implications.</strong> Sentinel‑1 supports rapid flood mapping when cloud cover limits optical observations. The VV and VH masks provide a candidate-area range that is useful to communicate when field validation is unavailable; it remains an unvalidated mapping result. In this AOI, VV produces a more continuous candidate pattern over flat agricultural land and standing water.</p>
  </section>

  <section class="section" aria-labelledby="geohum-title">
    <div class="section-heading">
      <div><span class="section-index">05 / Closer look · western floodplain</span><h2 id="geohum-title">A closer look<br>at the western cluster.</h2></div>
      <p>The western radar cluster between Palamas and Farkadona follows overflow from the Pineios River and its tributaries, including the Enipeas and Kalentzis. The smaller western Thessaly AOI, the dashed box in the map’s 10 September step, brings this floodplain into closer view. A Sentinel‑1 observation from 07 September and Sentinel‑2B imagery from 10 September add radar and optical detail to the regional pattern.</p>
    </div>
    <div class="section-heading">
      <div><span class="section-index">Scene and classification · 10 September</span><h3>Two views of the optical scene</h3></div>
      <p>The false-colour rendering highlights the contrast between inundated lowlands and surrounding cultivated fields. The comparison view places the RGB image beside all three classes of the classifier output. It shows modelled classes, not ground-truth validation.</p>
    </div>
    <div class="geo-scene-pair">
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-geo-false-colour.png' | relative_url }}" alt="False-colour rendering of Sentinel‑2 imagery over the western Thessaly study area." loading="lazy"></div>
        <figcaption><span class="fig-num">Figure 01 · False colour</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-geo-false-colour.png' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
      </figure>
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-geo-comparison.png' | relative_url }}" alt="Side-by-side RGB composite and model classification for the western Thessaly study area, with land, water and cloud classes shown in the legend." loading="lazy"></div>
        <figcaption><span class="fig-num">Figure 02 · Classification</span><span>RGB context and model classes from the Geohumanitarian assignment.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-geo-comparison.png' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
      </figure>
    </div>
    <p class="note">In the exported classification, class 1 is land, class 2 is water and class 3 is cloud; 0 is NoData. These labels describe the classifier output and do not establish ground truth.</p>
    <p class="note"><strong>Image selection.</strong> The initial image search accepted scenes with up to 90% cloud cover.</p>
    <p class="note"><strong>Observation limits.</strong> During this September 2023 case, Sentinel‑2A/B had a nominal five-day revisit. Cloudier acquisitions during the active flood were unusable over this AOI, so the clear 10 September imagery represents post-storm conditions. The model uses 10 m bands (B2, B3, B4, B8) and 20 m bands (B11, B12); small or narrow inundated features may be unresolved. <a href="https://sentinels.copernicus.eu/web/sentinel/sentinel-data-access/sentinel-products/sentinel-2-data-products/collection-0-level-2a" target="_blank" rel="noopener">ESA resolution and revisit details</a>.</p>
  </section>

  <section class="section" aria-labelledby="synthesis-title">
    <div class="synthesis">
      <div><span class="section-index">06 / What the pairing adds</span><h2 id="synthesis-title">A broader view<br>of the event.</h2></div>
      <div>
        <p>The broad Larissa radar maps establish the regional pattern. The closer western Thessaly view adds optical detail around the Palamas–Farkadona flood cluster. Together, the two scales and sensors show complementary parts of the September 2023 event.</p>
        <p>The AOIs, acquisition dates and methods differ, so I do not compare their total mapped areas directly. Each set of outputs is interpreted within its own study area and data limits.</p>
      </div>
    </div>
    <div class="method-row" aria-label="Project workflow">
      <div class="method"><small>01 / Radar</small><p>Compared Sentinel‑1 VV and VH backscatter and mapped candidate inundation from the 13 September to 01 September ratio.</p></div>
      <div class="method"><small>02 / Optical</small><p>Reviewed Sentinel‑2 imagery and the land, water and cloud classification for the smaller western Thessaly AOI.</p></div>
      <div class="method"><small>03 / Communicate</small><p>Compared mapped patterns and area totals, then documented dates, study-area limits and uncertainty in the interpretation.</p></div>
    </div>
  </section>

  <footer class="closing">
    <div><span class="section-index">Methods &amp; reflection</span><h2>Make the map useful.<br>Make its limits visible.</h2></div>
    <p>Coursework case study combining radar remote sensing and geohumanitarian mapping. Candidate extents are exploratory outputs and have not been independently validated against ground truth.</p>
  </footer>
</article>

<script defer src="{{ '/assets/leaflet/leaflet.min.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/storm-daniel.js' | relative_url }}"></script>
