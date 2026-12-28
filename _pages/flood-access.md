---
layout: page
title: Flood access study
permalink: /projects/flood-access/
description: How a 100-year flood changes walking access to hospitals in San Donà di Piave, Italy.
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
  #flood-case, #flood-case * { box-sizing: border-box; }
  #flood-case { color: var(--fa-ink); }
  #flood-case .case-nav { padding: .2rem 0 1.3rem; }
  #flood-case .case-nav a { color: var(--fa-muted); font-size: .76rem; font-weight: 700; text-decoration: none; }
  #flood-case .case-nav a:hover { color: var(--fa-clay); }
  #flood-case h1, #flood-case h2, #flood-case h3, #flood-case p { margin-top: 0; }
  #flood-case a { color: inherit; }
  #flood-case a:focus-visible { outline: 3px solid var(--fa-clay); outline-offset: 4px; }
  #flood-case .eyebrow, #flood-case .section-index, #flood-case .meta-label {
    color: var(--fa-clay); font-size: .68rem; font-weight: 750; letter-spacing: .15em; line-height: 1.5; text-transform: uppercase;
  }
  #flood-case .hero { display: grid; grid-template-columns: minmax(0, 1fr) 150px; gap: 2rem; align-items: end; padding: 1.5rem 0 2.6rem; border-bottom: 1px solid var(--fa-line); }
  #flood-case .eyebrow { margin-bottom: 1.15rem; }
  #flood-case .hero h1 { max-width: 850px; margin-bottom: 1rem; color: var(--fa-ink); font: 400 var(--type-display)/.98 Georgia, "Times New Roman", serif; letter-spacing: -.055em; }
  #flood-case .hero h1 em { color: var(--fa-clay); font-weight: 400; }
  #flood-case .lede { max-width: 730px; margin-bottom: 1.5rem; color: var(--fa-muted); font: 400 var(--type-body)/var(--type-body-leading) Georgia, "Times New Roman", serif; }
  #flood-case .hero-stamp { display: grid; place-items: center; width: 140px; aspect-ratio: 1; margin: 0 0 .4rem auto; border: 1px solid var(--fa-line); border-radius: 50%; color: var(--fa-muted); text-align: center; transform: rotate(7deg); }
  #flood-case .hero-stamp strong { display: block; color: var(--fa-clay); font: 400 2.1rem/1 Georgia, "Times New Roman", serif; }
  #flood-case .hero-stamp span { display: block; font-size: .57rem; font-weight: 700; letter-spacing: .12em; line-height: 1.55; text-transform: uppercase; }
  #flood-case .meta-row { display: flex; flex-wrap: wrap; gap: .75rem 2rem; padding: 1rem 0; border-top: 1px solid var(--fa-line); }
  #flood-case .meta-item { display: flex; flex-direction: column; gap: .2rem; }
  #flood-case .meta-label { font-size: .57rem; }
  #flood-case .meta-value { color: var(--fa-ink); font-size: .78rem; }
  #flood-case .section { padding: 3.2rem 0; border-bottom: 1px solid var(--fa-line); }
  #flood-case .section-heading { display: grid; grid-template-columns: minmax(190px, .75fr) minmax(0, 1.25fr); gap: 2rem; align-items: end; margin-bottom: 1.8rem; }
  #flood-case .section-heading h2 { margin: .45rem 0 0; color: var(--fa-ink); font: 400 var(--type-section)/1.08 Georgia, "Times New Roman", serif; letter-spacing: -.035em; }
  #flood-case .section-heading p { max-width: 540px; margin: 0; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #flood-case figure { margin: 0; }
  #flood-case figcaption { display: flex; justify-content: space-between; gap: 1rem; padding: .8rem 0 0; color: var(--fa-muted); font-size: .75rem; line-height: 1.6; }
  #flood-case .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 1.8rem; border-top: 1px solid var(--fa-line); border-bottom: 1px solid var(--fa-line); }
  #flood-case .stat { padding: 1.1rem 1rem 1.15rem 0; }
  #flood-case .stat + .stat { padding-left: 1.1rem; border-left: 1px solid var(--fa-line); }
  #flood-case .stat strong { display: block; margin-bottom: .3rem; color: var(--fa-ink); font: 400 clamp(1.5rem, 3vw, 2.25rem)/1.1 Georgia, "Times New Roman", serif; }
  #flood-case .stat span { color: var(--fa-muted); font-size: .75rem; line-height: 1.5; }
  #flood-case .note { margin: 1rem 0 0; padding-left: .9rem; border-left: 2px solid var(--fa-clay); color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #flood-case .synthesis { display: grid; grid-template-columns: minmax(190px, .75fr) minmax(0, 1.25fr); gap: 2rem; align-items: start; padding: 2.5rem; background: var(--fa-forest); color: #f4f1e7; }
  #flood-case .synthesis .section-index { color: #e6a180; }
  #flood-case .synthesis h2 { margin: .5rem 0 0; color: #fff8e9; font: 400 var(--type-section)/1.08 Georgia, "Times New Roman", serif; }
  #flood-case .synthesis p { margin: 0 0 .8rem; color: #d6dfd3; font-size: var(--type-body); line-height: var(--type-body-leading); }
  #flood-case .synthesis p:last-child { margin-bottom: 0; }
  #flood-case .method-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 2rem; border-top: 1px solid var(--fa-line); }
  #flood-case .method { padding: 1.15rem 1.1rem 0 0; }
  #flood-case .method + .method { padding-left: 1.1rem; border-left: 1px solid var(--fa-line); }
  #flood-case .method small { color: var(--fa-clay); font-size: .62rem; font-weight: 750; letter-spacing: .12em; text-transform: uppercase; }
  #flood-case .method p { margin: .5rem 0 0; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #flood-case .closing { display: flex; justify-content: space-between; gap: 2rem; align-items: end; padding-top: 2.5rem; }
  #flood-case .closing h2 { max-width: 560px; margin: .4rem 0 0; font: 400 var(--type-section)/1.12 Georgia, "Times New Roman", serif; }
  #flood-case .closing p { max-width: 430px; margin: 0; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #flood-map { --night: #0b1a17; --lamp: #ffdc8c; --cut: #ff5c38; position: relative; border: 1px solid #203831; background: var(--night); color: #f4f1e7; }
  #flood-map .fm-stage { position: relative; overflow: hidden; user-select: none; }
  #flood-map canvas { display: block; user-select: none; width: 100%; height: 700px; touch-action: pan-y; }
  #flood-map .fm-loading { position: absolute; inset: 0; display: grid; place-items: center; padding: 2rem; color: #c6d2cb; text-align: center; }
  #flood-map.is-ready .fm-loading { display: none; }
  #flood-map .fm-panel { position: absolute; top: 0; bottom: 0; left: 0; display: flex; width: 330px; flex-direction: column; justify-content: center; padding: 1.6rem; background: linear-gradient(90deg, rgba(11, 26, 23, .97) 86%, rgba(11, 26, 23, 0)); pointer-events: none; }
  #flood-map .fm-step { margin: 0 0 .5rem; color: var(--lamp); font-size: .72rem; font-weight: 700; letter-spacing: .08em; }
  #flood-map .fm-title { margin: 0 0 1rem; color: #fff8e9; font: 400 1.75rem/1.1 Georgia, "Times New Roman", serif; letter-spacing: -.02em; }
  #flood-map .fm-count { display: block; color: var(--lamp); font: 400 3.1rem/1 Georgia, "Times New Roman", serif; font-variant-numeric: tabular-nums; }
  #flood-map .fm-label { display: block; max-width: 230px; margin: .4rem 0 1rem; color: #c6d2cb; font-size: .82rem; line-height: 1.45; }
  #flood-map .fm-text { max-width: 265px; min-height: 8.2em; margin: 0 0 1.1rem; color: #e4eae4; font-size: .9rem; line-height: 1.6; }
  #flood-map .fm-bars { display: grid; max-width: 265px; gap: .42rem; margin: 0; padding: 0; list-style: none; }
  #flood-map .fm-bars li { display: grid; grid-template-columns: 5.3rem 1fr 2.9rem; gap: .5rem; align-items: center; color: #c6d2cb; font-size: .76rem; }
  #flood-map .fm-bars span { overflow: hidden; height: 7px; background: rgba(255, 255, 255, .07); }
  #flood-map .fm-bars i { display: block; height: 100%; background: var(--c); transform: scaleX(0); transform-origin: left; }
  #flood-map .fm-bars b { color: #f4f1e7; font-weight: 500; font-variant-numeric: tabular-nums; text-align: right; }
  #flood-map .fm-zoom { position: absolute; top: 1rem; right: 1rem; display: grid; gap: .35rem; }
  #flood-map button { border: 1px solid #3a564d; border-radius: 0; background: rgba(11, 26, 23, .85); color: #f4f1e7; cursor: pointer; font: inherit; }
  #flood-map button:hover { border-color: var(--lamp); }
  #flood-map button:focus-visible, #flood-map input:focus-visible { outline: 3px solid var(--lamp); outline-offset: 2px; }
  #flood-map .fm-zoom button { width: 40px; height: 40px; font-size: 1.2rem; line-height: 1; }
  #flood-map .fm-tip { position: absolute; display: grid; gap: .1rem; padding: .55rem .7rem; border: 1px solid #3a564d; background: #0b1a17; color: #c6d2cb; font-size: .78rem; line-height: 1.5; pointer-events: none; }
  #flood-map .fm-tip[hidden] { display: none; }
  #flood-map .fm-tip strong { color: #fff8e9; font-weight: 600; }
  #flood-map .fm-controls { display: grid; grid-template-columns: auto 1fr; gap: 1rem 1.6rem; align-items: center; padding: 1.1rem 1.6rem; border-top: 1px solid #203831; }
  #flood-map .fm-play { min-width: 150px; min-height: 44px; padding: .5rem 1rem; border-color: var(--lamp); background: var(--lamp); color: #14251f; font-size: .85rem; font-weight: 600; }
  #flood-map .fm-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: .4rem; }
  #flood-map .fm-steps button { min-height: 44px; padding: .4rem .5rem; font-size: .82rem; }
  #flood-map .fm-steps button[aria-pressed="true"] { border-color: var(--lamp); color: var(--lamp); }
  #flood-map .fm-water { display: grid; grid-column: 1 / -1; grid-template-columns: auto 1fr auto; gap: .9rem; align-items: center; margin: 0; color: #c6d2cb; font-size: .82rem; }
  #flood-map .fm-water span, #flood-map .fm-tip span { color: #c6d2cb; }
  #flood-map .fm-water input { width: 100%; height: 28px; margin: 0; accent-color: #5fb2cf; cursor: ew-resize; }
  #flood-map .fm-key { display: flex; grid-column: 1 / -1; flex-wrap: wrap; gap: .4rem 1.3rem; margin: 0; padding: 0; color: #c6d2cb; font-size: .78rem; list-style: none; }
  #flood-map .fm-key li { display: flex; align-items: center; gap: .45rem; color: #c6d2cb; }
  #flood-map .fm-key i { display: inline-block; width: 12px; height: 12px; background: var(--c); }
  #flood-map .fm-key i.line { height: 0; width: 20px; border-top: 2px solid #fff6d8; background: none; }
  #flood-map .fm-key i.dash { border-top-style: dashed; }
  #flood-case .map-credit { margin: .8rem 0 0; color: var(--fa-muted); font-size: .75rem; line-height: 1.6; }
  #flood-case .result-table { width: 100%; margin-top: 2rem; border-collapse: collapse; color: var(--fa-ink); font-size: .95rem; font-variant-numeric: tabular-nums; }
  #flood-case .result-table caption { padding-bottom: .7rem; color: var(--fa-muted); caption-side: top; font-size: .85rem; text-align: left; }
  #flood-case .result-table th, #flood-case .result-table td { padding: .7rem .4rem; border-bottom: 1px solid var(--fa-line); text-align: right; }
  #flood-case .result-table th:first-child { text-align: left; }
  #flood-case .result-table thead th { color: var(--fa-muted); font-size: .78rem; font-weight: 600; }
  #flood-case .result-table tbody th { font-weight: 400; }
  #flood-case .result-table tr:last-child th, #flood-case .result-table tr:last-child td { color: var(--fa-clay); font-weight: 600; }
  @media (max-width: 899px) {
    #flood-map .fm-panel { position: static; width: auto; padding: 1.3rem 1.1rem .4rem; background: none; }
    #flood-map .fm-label, #flood-map .fm-text, #flood-map .fm-bars { max-width: none; }
    #flood-map .fm-text { min-height: 6.5em; }
    #flood-map canvas { height: min(112vw, 620px); }
    #flood-map .fm-controls { grid-template-columns: 1fr; padding: 1.1rem; }
    #flood-map .fm-steps { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 760px) {
    .post { padding-right: 1rem; padding-left: 1rem; }
    #flood-case .hero { grid-template-columns: 1fr; }
    #flood-case .hero-stamp { display: none; }
    #flood-case figcaption { flex-wrap: wrap; }
    #flood-case figcaption > span:nth-child(2) { flex: 1 1 100%; }
    #flood-case .section-heading, #flood-case .synthesis { grid-template-columns: 1fr; }
    #flood-case .stats { grid-template-columns: 1fr; }
    #flood-case .stat + .stat { padding-left: 0; border-top: 1px solid var(--fa-line); border-left: 0; }
    #flood-case .method-row { grid-template-columns: 1fr; }
    #flood-case .method + .method { padding-left: 0; border-top: 1px solid var(--fa-line); border-left: 0; }
    #flood-case .closing { flex-direction: column; align-items: start; }
  }
---

<article id="flood-case" aria-labelledby="flood-title">
  <nav class="case-nav" aria-label="Project navigation"><a href="{{ '/projects/' | relative_url }}">← All projects</a></nav>
  <header class="hero">
    <div>
      <p class="eyebrow">Case study 03 &nbsp; / &nbsp; Health access &nbsp; / &nbsp; San Donà di Piave, Italy</p>
      <h1 id="flood-title">Dry, but<br><em>cut off.</em></h1>
      <p class="lede">A flood can take away a hospital without touching your house. In this coursework study I mapped who can walk to a hospital in San Donà di Piave on an ordinary day, and who still can during a 100-year flood.</p>
      <div class="meta-row" aria-label="Project overview">
        <div class="meta-item"><span class="meta-label">Scenario</span><span class="meta-value">Flood with a 100-year return period</span></div>
        <div class="meta-item"><span class="meta-label">Data</span><span class="meta-value">OpenStreetMap · Copernicus GloFAS</span></div>
        <div class="meta-item"><span class="meta-label">Tools</span><span class="meta-value">QGIS · ORS Tools · ArcGIS Pro</span></div>
      </div>
    </div>
    <div class="hero-stamp" aria-label="60 minutes on foot to a hospital"><span><strong>60</strong> minutes<br>on foot to<br>a hospital</span></div>
  </header>

  <section class="section" aria-labelledby="map-title">
    <div class="section-heading">
      <div><span class="section-index">01 / Interactive map</span><h2 id="map-title">Watch the town<br>lose its hospital.</h2></div>
      <p>Play the story, or drag the slider to raise the water yourself. Zoom in and point at a building to see its walking time before and during the flood.</p>
    </div>
    <div id="flood-map" data-src="{{ '/assets/json/flood-access.json' | relative_url }}">
      <div class="fm-stage">
        <canvas role="img" aria-label="Animated map of San Donà di Piave. Buildings light up by walking time to a hospital, then the flood rises and 2,881 buildings lose access within 60 minutes. The table below gives the same results."></canvas>
        <p class="fm-loading">Loading the map…</p>
        <div class="fm-zoom"><button type="button" data-zoom="in" aria-label="Zoom in">+</button><button type="button" data-zoom="out" aria-label="Zoom out">−</button></div>
        <div class="fm-tip" hidden></div>
        <div class="fm-panel">
          <p class="fm-step">1 / 4</p>
          <h3 class="fm-title">An ordinary day</h3>
          <strong class="fm-count">11,800</strong>
          <span class="fm-label">buildings within a 60-minute walk of a hospital</span>
          <p class="fm-text"></p>
          <ul class="fm-bars" aria-label="Buildings by walking time to a hospital">
            <li data-band="0" style="--c: #fff6d8">0–15 min <span><i></i></span><b></b></li>
            <li data-band="1" style="--c: #ffdc8c">15–30 min <span><i></i></span><b></b></li>
            <li data-band="2" style="--c: #eeb052">30–45 min <span><i></i></span><b></b></li>
            <li data-band="3" style="--c: #bd8038">45–60 min <span><i></i></span><b></b></li>
            <li data-band="4" style="--c: #71887f">out of reach <span><i></i></span><b></b></li>
          </ul>
        </div>
      </div>
      <div class="fm-controls">
        <button type="button" class="fm-play">Play the story</button>
        <div class="fm-steps" role="group" aria-label="Steps of the story">
          <button type="button" data-step="0" aria-pressed="true">Ordinary day</button>
          <button type="button" data-step="1" aria-pressed="false">Water rises</button>
          <button type="button" data-step="2" aria-pressed="false">Access lost</button>
          <button type="button" data-step="3" aria-pressed="false">Dry, but cut off</button>
        </div>
        <label class="fm-water"><span>Ordinary day</span><input type="range" min="0" max="100" value="0" aria-label="Raise the flood"><span>Full flood</span></label>
        <ul class="fm-key" aria-label="Map key">
          <li><i style="--c: #ff5c38"></i>Loses 60-minute access</li>
          <li><i style="--c: #2c86b0"></i>Water deeper than 0.5 m</li>
          <li><i style="--c: #234e5e"></i>Shallower water</li>
          <li><i class="line dash"></i>60-minute reach, ordinary day</li>
          <li><i class="line"></i>60-minute reach, flood</li>
        </ul>
      </div>
    </div>
    <p class="map-credit">The animation shows the final modelled flood filling from its deepest parts. It is not a timeline of a real event. Water edges are smoothed for display. Buildings and roads © OpenStreetMap contributors. Walking areas by openrouteservice, HeiGIT. Flood depth from Copernicus GloFAS.</p>
  </section>

  <section class="section" aria-labelledby="results-title">
    <div class="section-heading">
      <div><span class="section-index">02 / Results</span><h2 id="results-title">An hour’s walk<br>gets much shorter.</h2></div>
      <p>On an ordinary day, 11,800 of the 15,155 mapped buildings are within an hour’s walk of a hospital. In the flood, almost one in four of them loses that access. Another 1,191 stay within the hour but move to a slower band.</p>
    </div>
    <div class="stats" aria-label="Main results">
      <div class="stat"><strong>2,881</strong><span>Buildings that lose access to a hospital within 60 minutes</span></div>
      <div class="stat"><strong>1,311</strong><span>Of those, buildings outside water deeper than 0.5 m</span></div>
      <div class="stat"><strong>−64%</strong><span>Area within a 60-minute walk, from 53.9 to 19.5 km²</span></div>
    </div>
    <table class="result-table">
      <caption>Buildings by walking time to the nearest of the two hospitals</caption>
      <thead><tr><th scope="col">Walking time</th><th scope="col">Ordinary day</th><th scope="col">Flood</th><th scope="col">Change</th></tr></thead>
      <tbody>
        <tr><th scope="row">0–15 min</th><td>4,715</td><td>4,263</td><td>−452</td></tr>
        <tr><th scope="row">15–30 min</th><td>3,731</td><td>2,434</td><td>−1,297</td></tr>
        <tr><th scope="row">30–45 min</th><td>1,856</td><td>1,595</td><td>−261</td></tr>
        <tr><th scope="row">45–60 min</th><td>1,498</td><td>627</td><td>−871</td></tr>
        <tr><th scope="row">Over 60 min, or in deep water</th><td>3,355</td><td>6,236</td><td>+2,881</td></tr>
      </tbody>
    </table>
  </section>

  <section class="section" aria-labelledby="meaning-title">
    <div class="synthesis">
      <div><span class="section-index">03 / What it means</span><h2 id="meaning-title">The way out<br>fails too.</h2></div>
      <div>
        <p>A flood map usually answers one question: which buildings are under water? Here it shows 1,570 buildings in deep water that used to be within an hour’s walk of a hospital. The access map adds 1,311 more. The deep water does not reach them, but it closes their way out.</p>
        <p>Mapping access next to depth shows where people may need a boat, a temporary clinic or an early evacuation, even where homes are not badly flooded.</p>
      </div>
    </div>
    <div class="method-row" aria-label="Project workflow">
      <div class="method"><small>01 / Collect</small><p>Buildings, streets and health facilities from OpenStreetMap, and the 100-year flood depth layer from GloFAS. The two hospitals count as critical facilities.</p></div>
      <div class="method"><small>02 / Route</small><p>Walking areas of 15, 30, 45 and 60 minutes with ORS Tools in QGIS, first on the normal network, then avoiding water deeper than 0.5 m.</p></div>
      <div class="method"><small>03 / Count</small><p>Each building gets its fastest walking time to either hospital. A building that touches deep water counts as cut off. Buildings stand in for people, as the assignment asked.</p></div>
    </div>
    <p class="note"><strong>Limits.</strong> The 0.5 m limit decides the result: people may already be unable to walk through shallower water, so the number cut off could be higher. Some buildings outside the deep water still have shallow water around them. The flood layer has cells of roughly 90 m and is a model, not an observed event, so buildings near the water’s edge are uncertain. Counting only buildings whose centre is in deep water gives 2,741 instead of 2,881. The building data stops at the municipal border, so Musile di Piave is not counted.</p>
  </section>

  <footer class="closing">
    <div><span class="section-index">Methods &amp; reflection</span><h2>Ask who is wet.<br>Then ask who is stuck.</h2></div>
    <p>Coursework case study for GeoHumanitarian Action. The original assignment has since been modified to improve the results.</p>
  </footer>
</article>

<script defer src="{{ '/assets/js/flood-access.js' | relative_url }}"></script>
