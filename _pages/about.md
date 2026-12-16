---
layout: page
title: About
permalink: /
description: Forestry, geospatial analysis, and a wider view of the changing Earth.
nav: false
nav_order: 1
map: true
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
    --global-footer-bg-color: var(--fa-forest);
    --global-footer-text-color: #edf0e7;
    --global-footer-link-color: #f4c8ad;
  }

  html[data-theme="dark"] {
    --fa-paper: #141d18;
    --fa-panel: #1e2b24;
    --fa-ink: #edf0e7;
    --fa-muted: #a9b5aa;
    --fa-line: #36463b;
    --fa-forest: #19372c;
    --fa-clay: #e19a76;
    --global-bg-color: var(--fa-paper);
    --global-text-color: var(--fa-ink);
    --global-text-color-light: var(--fa-muted);
    --global-theme-color: var(--fa-clay);
    --global-hover-color: #f0ad8b;
    --global-divider-color: var(--fa-line);
    --global-card-bg-color: var(--fa-panel);
    --global-footer-bg-color: #101914;
    --global-footer-text-color: var(--fa-ink);
    --global-footer-link-color: #f0ad8b;
  }

  body { background: var(--fa-paper); color: var(--fa-ink); }
  .post { max-width: 1080px; margin: 0 auto; padding: 2.5rem 1.25rem 3rem; }
  .post-header { display: none; }
  #field-atlas { color: var(--fa-ink); }
  #field-atlas *, #field-atlas *::before, #field-atlas *::after { box-sizing: border-box; }
  #field-atlas a { text-decoration: none; }
  #field-atlas a:focus-visible { outline: 3px solid var(--fa-clay); outline-offset: 4px; }

  #field-atlas .atlas-hero {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(280px, 0.92fr);
    gap: clamp(2rem, 5vw, 5rem);
    align-items: center;
    padding: 0.5rem 0 4rem;
    border-bottom: 1px solid var(--fa-line);
  }

  #field-atlas .atlas-kicker, #field-atlas .section-label, #field-atlas .map-meta, #field-atlas .map-scale, #field-atlas .location-label {
    color: var(--fa-muted);
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.15em;
    line-height: 1.5;
    text-transform: uppercase;
  }

  #field-atlas .atlas-kicker { display: flex; align-items: center; gap: 0.65rem; margin: 0 0 1.4rem; }
  #field-atlas .atlas-kicker::before { width: 0.55rem; height: 0.55rem; border-radius: 50%; background: var(--fa-clay); content: ""; }
  #field-atlas .atlas-name {
    margin: 0 0 1.15rem;
    color: var(--fa-ink);
    font: 400 var(--type-display)/.98 Georgia, "Times New Roman", serif;
    letter-spacing: -0.065em;
  }
  #field-atlas .atlas-name span { display: block; color: var(--fa-clay); font-style: italic; }
  #field-atlas .atlas-role { margin: 0 0 1.4rem; color: var(--fa-muted); font-size: 0.78rem; font-weight: 700; letter-spacing: 0.12em; line-height: 1.8; text-transform: uppercase; }
  #field-atlas .atlas-lede { max-width: 34rem; margin: 0; color: var(--fa-ink); font: 400 var(--type-body)/var(--type-body-leading) Georgia, "Times New Roman", serif; }

  #field-atlas .actions { display: flex; flex-wrap: wrap; gap: 0.8rem; margin: 2rem 0 2.2rem; }
  #field-atlas .button { display: inline-flex; align-items: center; gap: 0.65rem; min-height: 2.9rem; padding: 0.75rem 1.1rem; border: 1px solid var(--fa-forest); font-size: var(--type-body); font-weight: 700; transition: 160ms ease; }
  #field-atlas .button:hover { transform: translateY(-2px); }
  #field-atlas .button-primary { background: var(--fa-forest); color: #fbf8ef; }
  #field-atlas .button-primary:hover { border-color: var(--fa-clay); background: var(--fa-clay); color: #fffaf3; }
  #field-atlas .button-secondary { border-color: var(--fa-line); color: var(--fa-ink); }
  #field-atlas .button-secondary:hover { border-color: var(--fa-clay); color: var(--fa-clay); }

  #field-atlas .location { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.5rem 0.9rem; padding-top: 1.1rem; border-top: 1px solid var(--fa-line); }
  #field-atlas .location-item { display: inline-flex; align-items: baseline; gap: 0.35rem; white-space: nowrap; }
  #field-atlas .location strong { color: var(--fa-ink); font-size: 0.875rem; }
  #field-atlas .location-label { font-size: 0.62rem; }

  #field-atlas .map-card { position: relative; min-height: 430px; margin: 0; overflow: hidden; border-radius: 3px; background: var(--fa-forest); color: #f5f0e2; }
  #field-atlas .map-meta { position: absolute; z-index: 1; top: 1.2rem; right: 1.25rem; left: 1.25rem; display: flex; justify-content: space-between; color: #c4cfbd; font-size: 0.62rem; }
  #field-atlas .map-card > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  #field-atlas .contour { fill: none; stroke: #b5c5a5; stroke-width: 1.15; opacity: 0.68; vector-effect: non-scaling-stroke; }
  #field-atlas .contour-accent { stroke: #d48a63; opacity: 0.82; }
  #field-atlas .map-marker { fill: #f0c58f; stroke: #1e3b30; stroke-width: 6; vector-effect: non-scaling-stroke; }
  #field-atlas .map-caption { position: absolute; right: 1.3rem; bottom: 3.35rem; left: 1.3rem; display: flex; flex-direction: column; gap: 0.45rem; }
  #field-atlas .map-caption span { color: #c4cfbd; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; }
  #field-atlas .map-caption strong { color: #fff8e9; font: 400 var(--type-subsection)/1.05 Georgia, "Times New Roman", serif; }
  #field-atlas .map-scale { position: absolute; right: 1.3rem; bottom: 1.25rem; left: 1.3rem; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0.75rem; color: #c4cfbd; font-size: 0.58rem; }
  #field-atlas .map-scale span:nth-child(2) { height: 1px; background: linear-gradient(90deg, #d48a63, #b5c5a5); }

  #field-atlas .portrait-card { position: relative; min-height: 420px; margin: 0; isolation: isolate; }
  #field-atlas .portrait-card::before {
    position: absolute;
    z-index: -1;
    inset: 1.2rem 3.2rem 4.7rem 3.2rem;
    border-radius: 48% 48% 3px 3px;
    background: var(--fa-clay);
    content: "";
    transform: rotate(4deg);
  }
  #field-atlas .portrait-frame {
    position: absolute;
    top: 0;
    bottom: 4.25rem;
    left: 50%;
    overflow: hidden;
    width: min(68%, 230px);
    border: 1px solid var(--fa-line);
    border-radius: 48% 48% 3px 3px;
    background: #fff;
    box-shadow: 0 16px 36px rgba(0, 0, 0, 0.16);
    transform: translateX(-50%);
  }
  #field-atlas .portrait-frame img { display: block; width: 100%; height: 100%; object-fit: contain; object-position: center; }
  #field-atlas .portrait-index {
    position: absolute;
    top: 0.6rem;
    right: 0;
    color: var(--fa-clay);
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    writing-mode: vertical-rl;
  }
  #field-atlas .portrait-caption { position: absolute; right: 0; bottom: 0.8rem; left: 0.8rem; display: flex; align-items: center; gap: 0.75rem; }
  #field-atlas .portrait-caption::before { width: 2rem; height: 1px; background: var(--fa-clay); content: ""; }
  #field-atlas .portrait-caption span { color: var(--fa-muted); font-size: 0.65rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; }

  #field-atlas .map-feature {
    display: grid;
    grid-template-columns: minmax(190px, 0.65fr) minmax(0, 1.35fr);
    gap: clamp(2rem, 5vw, 5rem);
    align-items: center;
    padding: 3.5rem 0;
    border-bottom: 1px solid var(--fa-line);
  }
  #field-atlas .map-feature h2 { margin: 0; color: var(--fa-ink); font: 400 var(--type-section)/1.07 Georgia, "Times New Roman", serif; letter-spacing: -0.04em; }
  #field-atlas .map-feature-note { margin: 1rem 0 0; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #field-atlas .map-feature .map-card { min-height: 340px; }
  #field-atlas .map-feature .map-meta, #field-atlas .map-feature .map-caption, #field-atlas .map-feature .map-scale { z-index: 2; }
  #field-atlas .places-card { min-height: 430px; }
  #field-atlas .places-map { position: absolute; inset: 0; background: var(--fa-forest); font: inherit; }
  #field-atlas .places-legend { display: grid; gap: 0.55rem; margin: 1.6rem 0 0; padding: 1.1rem 0 0; border-top: 1px solid var(--fa-line); list-style: none; }
  #field-atlas .places-legend li { display: flex; align-items: center; gap: 0.6rem; color: var(--fa-muted); font-size: 0.78rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; }
  #field-atlas .places-dot { flex: 0 0 auto; width: 0.7rem; height: 0.7rem; border: 2px solid var(--fa-forest); border-radius: 50%; }
  #field-atlas .places-dot--study { background: #d48a63; }
  #field-atlas .places-dot--work { background: #f0c58f; }
  #field-atlas .places-dot--case { background: #b5c5a5; }
  #field-atlas .places-map .leaflet-popup-content-wrapper, #field-atlas .places-map .leaflet-popup-tip { background: #fff8e9; color: #20342b; border-radius: 3px; }
  #field-atlas .places-map .leaflet-popup-content { margin: 0.85rem 1rem; color: #3f5148; font-size: 0.9rem; line-height: 1.5; }
  #field-atlas .places-map .leaflet-popup-content strong { display: block; margin-bottom: 0.2rem; color: #20342b; font: 400 1.1rem/1.2 Georgia, "Times New Roman", serif; }
  #field-atlas .places-map .leaflet-popup-content a { color: #a8532d; font-weight: 700; }
  #field-atlas .places-map .leaflet-bar { border: 0; }
  #field-atlas .places-map .leaflet-bar a { border-bottom-color: #d8d2c2; background: #fff8e9; color: #20342b; }
  #field-atlas .places-map .leaflet-control-layers { border: 0; border-radius: 3px; background: #fff8e9; color: #20342b; font-size: 0.78rem; }

  #field-atlas .intro, #field-atlas .section-heading { display: grid; grid-template-columns: minmax(210px, 0.8fr) minmax(0, 1.2fr); gap: clamp(2rem, 5vw, 5rem); align-items: end; }
  #field-atlas .intro { align-items: center; padding: 4rem 0; border-bottom: 1px solid var(--fa-line); }
  #field-atlas .section-label { display: block; margin: 0 0 1rem; color: var(--fa-clay); }
  #field-atlas .section-title-line { display: flex; align-items: baseline; gap: 0.85rem; }
  #field-atlas .section-title-line .section-label { flex: 0 0 auto; margin: 0; color: var(--fa-clay); font-size: 0.78rem; }
  #field-atlas .intro h2, #field-atlas .contact h2 {
    margin: 0; color: var(--fa-ink); font: 400 var(--type-section)/1.07 Georgia, "Times New Roman", serif; letter-spacing: -0.04em;
  }
  #field-atlas .intro .section-title-line h2 { margin: 0; color: var(--fa-clay); font: 400 var(--type-section)/1 Georgia, "Times New Roman", serif; letter-spacing: -0.055em; }
  #field-atlas .section h2 { margin: 0; color: var(--fa-clay); font: 400 var(--type-section)/1 Georgia, "Times New Roman", serif; letter-spacing: -0.055em; }
  #field-atlas .section-tagline { margin: .55rem 0 0; color: var(--fa-muted); font: italic 400 var(--type-body)/var(--type-body-leading) Georgia, "Times New Roman", serif; }
  #field-atlas .intro-copy p { margin: 0 0 1rem; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #field-atlas .intro-copy p:last-child { margin-bottom: 0; }
  #field-atlas .section { padding: 4rem 0; border-bottom: 1px solid var(--fa-line); }
  #field-atlas .section-heading { margin-bottom: 2.4rem; }
  #field-atlas .section-note { max-width: 32rem; margin: 0; color: var(--fa-muted); line-height: 1.7; }

  #field-atlas .timeline { display: grid; grid-template-columns: minmax(160px, 0.8fr) minmax(0, 1.2fr); gap: 1rem clamp(2rem, 5vw, 5rem); padding: 1.5rem 0; border-top: 1px solid var(--fa-line); }
  #field-atlas .timeline:last-child { border-bottom: 1px solid var(--fa-line); }
  #field-atlas .timeline-date { color: var(--fa-clay); font-size: 0.82rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
  #field-atlas .timeline-place { display: block; margin-top: 0.4rem; color: var(--fa-ink); font-size: var(--type-body); font-weight: 600; letter-spacing: 0; line-height: 1.4; text-transform: none; }
  #field-atlas .timeline h3, #field-atlas .study h3, #field-atlas .method h3 { margin: 0 0 0.45rem; color: var(--fa-ink); font: 400 var(--type-subsection)/1.2 Georgia, "Times New Roman", serif; }
  #field-atlas .organization { margin: 0 0 0.9rem; color: var(--fa-muted); font-size: var(--type-body); font-weight: 700; }
  #field-atlas .detail { margin: 0 0 0.5rem; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }

  #field-atlas .study-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
  #field-atlas .study { padding: 1.5rem; border: 1px solid var(--fa-line); background: var(--fa-panel); }
  #field-atlas .study-date { display: block; margin-bottom: 1.5rem; color: var(--fa-clay); font-size: 0.78rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; }
  #field-atlas .study p, #field-atlas .method p { margin: 0; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #field-atlas .methods { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 1px solid var(--fa-line); border-bottom: 1px solid var(--fa-line); }
  #field-atlas .method { min-height: 145px; padding: 1.3rem 1.3rem 1.3rem 0; }
  #field-atlas .method + .method { padding-left: 1.3rem; border-left: 1px solid var(--fa-line); }
  #field-atlas .method-number { color: var(--fa-clay); font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; }
  #field-atlas .method h3 { margin-top: 0.7rem; }

  #field-atlas .contact { display: flex; justify-content: space-between; align-items: end; gap: 2rem; margin-top: 4rem; padding: 2.2rem; background: var(--fa-forest); color: #f5f0e2; }
  #field-atlas .contact .section-label { color: #d48a63; }
  #field-atlas .contact h2 { max-width: 30rem; color: #fff8e9; }
  #field-atlas .contact p { margin: 0.8rem 0 0; color: #d4dfd1; font-size: var(--type-body); line-height: var(--type-body-leading); }
  #field-atlas .contact-link { display: inline-flex; flex: 0 0 auto; align-items: center; gap: 0.75rem; padding: 0.9rem 1.1rem; border: 1px solid #d6e0d0; color: #fff8e9; font-size: var(--type-body); font-weight: 700; }
  #field-atlas .contact-links { display: flex; flex-wrap: wrap; gap: 0.7rem; }
  #field-atlas .contact-link:hover { border-color: #d48a63; color: #f0bd9b; }
  #field-atlas .contact-link--quiet { border-color: #698074; color: #d4dfd1; }

  @media (max-width: 760px) {
    .post { padding-top: 2rem; }
    #field-atlas .atlas-hero, #field-atlas .intro, #field-atlas .map-feature, #field-atlas .section-heading { grid-template-columns: 1fr; }
    #field-atlas .atlas-hero { gap: 2.5rem; }
    #field-atlas .portrait-card { min-height: 420px; max-width: 390px; width: 100%; justify-self: center; }
    #field-atlas .section-note { justify-self: start; }
    #field-atlas .map-card { min-height: 360px; }
    #field-atlas .contact { align-items: flex-start; flex-direction: column; }
  }

  @media (max-width: 540px) {
    .post { padding-right: 1rem; padding-left: 1rem; }
    #field-atlas .study-grid, #field-atlas .methods { grid-template-columns: 1fr; }
    #field-atlas .method { min-height: auto; padding: 1.2rem 0; }
    #field-atlas .method + .method { padding-left: 0; border-top: 1px solid var(--fa-line); border-left: 0; }
    #field-atlas .contact { padding: 1.5rem; }
  }

  @media (prefers-reduced-motion: reduce) { #field-atlas .button { transition: none; } }
---

<div id="field-atlas">
  <section class="atlas-hero" aria-labelledby="atlas-name">
    <div>
      <p class="atlas-kicker">LANDSCAPES · DATA · DECISIONS</p>
      <h1 class="atlas-name" id="atlas-name">Theodoros <span>Rodovitis</span></h1>
      <p class="atlas-role">Forester <span aria-hidden="true">·</span> Geospatial analyst <span aria-hidden="true">·</span> Digital Earth MSc student</p>
      <p class="atlas-lede">I work between field observations, forest mapping, and satellite imagery to make landscape data clearer and more useful.</p>
      <div class="actions">
        <a class="button button-primary" href="{{ '/assets/pdf/theodoros-rodovitis-cv.pdf' | relative_url }}">Explore my CV <span aria-hidden="true">↗</span></a>
        <a class="button button-secondary" href="mailto:theorodovitis@gmail.com">Get in touch</a>
      </div>
      <div class="location">
        <span class="location-item"><span class="location-label">Based in</span><strong>Salzburg, Austria</strong></span>
        <span class="location-item"><span class="location-label">Working across</span><strong>Forestry · GIS · Earth observation</strong></span>
      </div>
    </div>

      <figure class="portrait-card" aria-labelledby="portrait-caption">
      <span class="portrait-index">PROFILE / 01</span>
      <div class="portrait-frame">
        <img src="{{ '/assets/img/Firefly_Resize.jpg' | relative_url }}" alt="Portrait of Theodoros Rodovitis" />
      </div>
      <figcaption class="portrait-caption" id="portrait-caption"><span>Forester · Geospatial analyst · Digital Earth MSc student</span></figcaption>
    </figure>

  </section>

  <section class="intro" aria-labelledby="perspective">
    <div>
      <div class="section-title-line"><p class="section-label">01</p><h2 id="perspective">Perspective</h2></div>
      <p class="section-tagline">Curious about the changes ahead.</p>
    </div>
    <div class="intro-copy">
      <p>My training in forestry taught me to understand landscapes through both maps and field observation. Geospatial analysis lets me connect that ground-level knowledge with broader patterns seen in spatial data and satellite imagery.</p>
      <p>I am currently pursuing the <strong>Copernicus Master in Digital Earth</strong>, an Erasmus Mundus programme delivered by the University of Salzburg and Palacký University Olomouc. Before that, I completed an integrated master’s degree in Forestry and Management of Environment and Natural Resources at Democritus University of Thrace.</p>
      <p>I am especially interested in bringing practical environmental knowledge together with GIS, remote sensing, and data-driven methods to understand and manage natural landscapes, and to contribute to international academic and technical collaboration.</p>
    </div>
  </section>



  <section class="section" id="experience" aria-labelledby="experience-title">
    <div class="section-heading">
      <div><div class="section-title-line"><p class="section-label">02</p><h2 id="experience-title">Experience</h2></div><p class="section-tagline">Work shaped by place.</p></div>
      <p class="section-note">A practice built around spatial data, field checks, and careful attention to landscape boundaries.</p>
    </div>
    <article class="timeline">
      <div class="timeline-date">2023 — 2026<span class="timeline-place">Edessa, Greece</span></div>
      <div>
        <h3>Forester &amp; GIS Analyst</h3>
        <p class="organization">Pella Forestry Directorate · Land Registry Department</p>
        <p class="detail">Maintained and improved forest-map accuracy through spatial analysis and data correction.</p>
        <p class="detail">Updated geospatial datasets and analyzed forest boundaries using field assessments and satellite imagery.</p>
        <p class="detail">Public service and communication: Responded to public enquiries and requests related to forest-map information.</p>
      </div>
    </article>
    <article class="timeline">
      <div class="timeline-date">2019<span class="timeline-place">Edessa, Greece</span></div>
      <div>
        <h3>Forestry Intern</h3>
        <p class="organization">Pella Development S.A. OTA</p>
        <p class="detail">Completed a forestry internship.</p>
      </div>
    </article>
  </section>

  <section class="section" id="education" aria-labelledby="education-title">
    <div class="section-heading">
      <div><div class="section-title-line"><p class="section-label">03</p><h2 id="education-title">Education</h2></div><p class="section-tagline">Learning the Earth at multiple scales.</p></div>
      <p class="section-note">Forestry training followed by an Erasmus Mundus master’s programme in Digital Earth.</p>
    </div>
    <div class="study-grid">
      <article class="study"><span class="study-date">2026 — Present</span><h3>Copernicus Master in Digital Earth</h3><p>Erasmus Mundus programme · University of Salzburg (PLUS) and Palacký University Olomouc (UPOL)</p></article>
      <article class="study"><span class="study-date">2015 — 2022</span><h3>Integrated Master’s in Forestry</h3><p>Forestry and Management of Environment and Natural Resources · Democritus University of Thrace</p></article>
    </div>
  </section>

  <section class="section" id="methods" aria-labelledby="methods-title">
    <div class="section-heading">
      <div><div class="section-title-line"><p class="section-label">04</p><h2 id="methods-title">Methods</h2></div><p class="section-tagline">Tools for reading landscapes.</p></div>
      <p class="section-note">Practical GIS, Earth observation techniques and field methods.</p>
    </div>
    <div class="methods">
      <article class="method"><span class="method-number">01</span><h3>Toolset</h3><p>ArcGIS Pro · QGIS · Ecognition · Snap </p></article>
      <article class="method"><span class="method-number">02</span><h3>Observe</h3><p> Satellite Imagery Analysis & Remote Sensing · Orthophotography analysis · Field assessment</p></article>
      <article class="method"><span class="method-number">03</span><h3>Improve</h3><p>Spatial data correction · Geospatial data validation · GIS analysis</p></article>
    </div>
  </section>

  <section class="map-feature" aria-labelledby="map-feature-title">
    <div class="map-feature-heading">
      <p class="section-label">FIELD NOTE / 01</p>
      <h2 id="map-feature-title">Places that shaped the work.</h2>
      <p class="map-feature-note">Where I have studied and worked, and the landscapes behind my case studies. Select a point to read more.</p>
      <ul class="places-legend">
        <li><span class="places-dot places-dot--study" aria-hidden="true"></span>Studied</li>
        <li><span class="places-dot places-dot--work" aria-hidden="true"></span>Worked</li>
        <li><span class="places-dot places-dot--case" aria-hidden="true"></span>Case study</li>
      </ul>
    </div>
    <figure class="map-card places-card">
      <div class="places-map" id="places-map" role="region" aria-label="Interactive map of places where Theodoros has studied and worked, and his case study sites"></div>
    </figure>
  </section>

  <script>
    (function () {
      var places = [
        { kind: "study", name: "Orestiada, Greece", lat: 41.503, lng: 26.531, text: "Democritus University of Thrace · Forestry and Management of Environment and Natural Resources, 2015–2022" },
        { kind: "work", name: "Edessa, Greece", lat: 40.802, lng: 22.045, text: "Pella Forestry Directorate · Forester &amp; GIS Analyst, 2023–2026 · Forestry intern, 2019" },
        { kind: "study", name: "Salzburg, Austria", lat: 47.809, lng: 13.055, text: "University of Salzburg · Copernicus Master in Digital Earth, 2026–present" },
        { kind: "study", name: "Olomouc, Czech Republic", lat: 49.594, lng: 17.251, text: "Palacký University Olomouc · Copernicus Master in Digital Earth partner university" },
        { kind: "case", name: "Thessaly, Greece", lat: 39.64, lng: 22.42, text: "Case study 01 · Storm Daniel flood response, 2023", url: "{{ '/projects/storm-daniel/' | relative_url }}" },
        { kind: "case", name: "Chiemsee, Germany", lat: 47.87, lng: 12.43, text: "Case study 02 · Comparing segmentation approaches", url: "{{ '/projects/chiemsee-segmentation/' | relative_url }}" }
      ];
      var colours = { study: "#d48a63", work: "#f0c58f", case: "#b5c5a5" };
      var journey = [[41.503, 26.531], [40.802, 22.045], [47.809, 13.055]];
      function init() {
        var el = document.getElementById("places-map");
        if (!el || !window.L || el._leaflet_id) return;
        var map = L.map(el, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
        var esri = "https://server.arcgisonline.com/ArcGIS/rest/services/";
        var mapTiles = L.layerGroup([
          L.tileLayer(esri + "Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, attribution: "Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors" }),
          L.tileLayer(esri + "Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16 })
        ]);
        var satellite = L.tileLayer(esri + "World_Imagery/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 18,
          attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics"
        });
        mapTiles.addTo(map);
        L.control.layers({ Map: mapTiles, Satellite: satellite }, null, { position: "topright" }).addTo(map);
        L.polyline(journey, { color: "#d48a63", weight: 1.5, opacity: 0.8, dashArray: "4 6" }).addTo(map);
        var bounds = [];
        places.forEach(function (p) {
          var html = "<strong>" + p.name + "</strong>" + p.text;
          if (p.url) html += '<br><a href="' + p.url + '">Read the case study →</a>';
          L.circleMarker([p.lat, p.lng], { radius: 7, color: "#1e3b30", weight: 2, fillColor: colours[p.kind], fillOpacity: 1 })
            .bindPopup(html)
            .bindTooltip(p.name, { direction: "top", offset: [0, -6] })
            .addTo(map);
          bounds.push([p.lat, p.lng]);
        });
        map.fitBounds(bounds, { padding: [36, 36] });
      }
      if (document.readyState === "complete") init();
      else window.addEventListener("load", init);
    })();
  </script>

  <section class="contact" aria-labelledby="contact-title">
    <div>
      <p class="section-label">NEXT CONVERSATION</p>
      <h2 id="contact-title">Let’s map the next question.</h2>
      <p>For research, geospatial, or environmental collaboration, get in touch.</p>
    </div>
    <div class="contact-links"><a class="contact-link" href="mailto:theorodovitis@gmail.com">Email Theodoros <span aria-hidden="true">↗</span></a><a class="contact-link contact-link--quiet" href="https://github.com/theorodovitis" rel="noopener" target="_blank">GitHub profile <span aria-hidden="true">↗</span></a><a class="contact-link contact-link--quiet" href="https://www.linkedin.com/in/theo-rodovitis-0ab44321a/" rel="noopener" target="_blank">LinkedIn profile <span aria-hidden="true">↗</span></a></div>
  </section>
</div>

