---
layout: page
title: Segmenting Chiemsee
permalink: /projects/chiemsee-segmentation/
description: A visual comparison of eCognition multiresolution segmentation and ArcGIS Pro Segment Mean Shift on Pléiades imagery over Chiemsee.
nav: false
_styles: |
  :root {
    --chi-paper: #f4f1e7;
    --chi-panel: #e8e4d8;
    --chi-ink: #20342b;
    --chi-muted: #637168;
    --chi-line: #d7d1c3;
    --chi-forest: #1e3b30;
    --chi-clay: #bd6547;
    --global-bg-color: var(--chi-paper);
    --global-text-color: var(--chi-ink);
    --global-text-color-light: var(--chi-muted);
    --global-theme-color: var(--chi-clay);
    --global-divider-color: var(--chi-line);
    --global-card-bg-color: #fbf9f2;
  }
  html[data-theme="dark"] {
    --chi-paper: #141d18;
    --chi-panel: #1e2b24;
    --chi-ink: #edf0e7;
    --chi-muted: #a9b5aa;
    --chi-line: #36463b;
    --chi-forest: #19372c;
    --chi-clay: #e19a76;
    --global-bg-color: var(--chi-paper);
    --global-text-color: var(--chi-ink);
    --global-text-color-light: var(--chi-muted);
    --global-theme-color: var(--chi-clay);
    --global-divider-color: var(--chi-line);
    --global-card-bg-color: var(--chi-panel);
  }
  body { background: var(--chi-paper); color: var(--chi-ink); }
  .post { max-width: 1160px; margin: 0 auto; padding: 1.5rem 1.25rem 4rem; }
  .post-header { display: none; }
  #chiemsee-case, #chiemsee-case * { box-sizing: border-box; }
  #chiemsee-case { color: var(--chi-ink); }
  #chiemsee-case .case-nav { margin-bottom: 1.7rem; }
  #chiemsee-case .case-nav a { color: var(--chi-clay); font-size: .75rem; font-weight: 700; letter-spacing: .06em; text-decoration: none; }
  #chiemsee-case .case-nav a:hover { text-decoration: underline; }
  #chiemsee-case .eyebrow, #chiemsee-case .section-index { color: var(--chi-clay); font-size: .66rem; font-weight: 750; letter-spacing: .14em; line-height: 1.5; text-transform: uppercase; }
  #chiemsee-case .hero { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(235px, .7fr); gap: clamp(2rem, 5vw, 4rem); align-items: end; padding: 0 0 2.4rem; border-bottom: 1px solid var(--chi-line); }
  #chiemsee-case .hero h1 { max-width: 760px; margin: .65rem 0 1.15rem; color: var(--chi-ink); font: 400 clamp(2.8rem, 7vw, 5.7rem)/.98 Georgia, "Times New Roman", serif; letter-spacing: -.055em; }
  #chiemsee-case .hero h1 em { color: var(--chi-clay); font-weight: 400; }
  #chiemsee-case .lede { max-width: 720px; margin: 0; color: var(--chi-muted); font: 400 clamp(1rem, 1.5vw, 1.16rem)/1.75 Georgia, "Times New Roman", serif; }
  #chiemsee-case .hero-note { padding: 1.2rem 0 0 1.2rem; border-left: 1px solid var(--chi-clay); }
  #chiemsee-case .hero-note strong { display: block; margin-bottom: .35rem; color: var(--chi-ink); font: 400 1.35rem/1.2 Georgia, "Times New Roman", serif; }
  #chiemsee-case .hero-note span { color: var(--chi-muted); font-size: .78rem; line-height: 1.65; }
  #chiemsee-case .section { padding: 2.8rem 0; border-bottom: 1px solid var(--chi-line); }
  #chiemsee-case .section-heading { display: grid; grid-template-columns: minmax(220px, .8fr) minmax(0, 1.2fr); gap: 2rem; align-items: end; margin-bottom: 1.6rem; }
  #chiemsee-case .section-heading h2 { margin: .45rem 0 0; color: var(--chi-ink); font: 400 clamp(1.8rem, 3.6vw, 2.75rem)/1.08 Georgia, "Times New Roman", serif; letter-spacing: -.035em; }
  #chiemsee-case .section-heading > p { max-width: 670px; margin: 0; color: var(--chi-muted); font-size: .87rem; line-height: 1.75; }
  #chiemsee-case .method-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
  #chiemsee-case .method-card { padding: 1.35rem; border: 1px solid var(--chi-line); background: var(--global-card-bg-color); }
  #chiemsee-case .method-card h3 { margin: .35rem 0 1rem; color: var(--chi-ink); font: 400 1.4rem/1.2 Georgia, "Times New Roman", serif; }
  #chiemsee-case .method-card dl { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .55rem 1rem; margin: 0; font-size: .78rem; line-height: 1.5; }
  #chiemsee-case .method-card dt { color: var(--chi-muted); }
  #chiemsee-case .method-card dd { margin: 0; color: var(--chi-ink); font-weight: 650; text-align: right; }
  #chiemsee-case .figure-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.2rem; }
  #chiemsee-case figure { min-width: 0; margin: 0; }
  #chiemsee-case .visual { display: grid; min-height: 300px; place-items: center; padding: .5rem; border: 1px solid var(--chi-line); background: #101914; }
  #chiemsee-case .visual img { display: block; width: 100%; max-height: 560px; object-fit: contain; }
  #chiemsee-case .overview-visual { min-height: 0; }
  #chiemsee-case .overview-visual img { max-height: 620px; }
  #chiemsee-case figcaption { display: flex; justify-content: space-between; gap: .85rem; padding: .75rem 0 0; color: var(--chi-muted); font-size: .73rem; line-height: 1.6; }
  #chiemsee-case figcaption strong { flex: 0 0 auto; color: var(--chi-clay); font-size: .65rem; letter-spacing: .08em; text-transform: uppercase; }
  #chiemsee-case .image-link { display: inline-block; margin-top: .5rem; color: var(--chi-clay); font-size: .7rem; font-weight: 700; text-decoration: none; }
  #chiemsee-case .image-link:hover { text-decoration: underline; }
  #chiemsee-case .reading { display: grid; grid-template-columns: minmax(190px, .72fr) minmax(0, 1.28fr); gap: 2rem; padding: clamp(1.5rem, 4vw, 2.5rem); background: var(--chi-forest); color: #f4f1e7; }
  #chiemsee-case .reading .section-index { color: #e6a180; }
  #chiemsee-case .reading h2 { margin: .45rem 0 0; color: #fff8e9; font: 400 clamp(1.65rem, 3vw, 2.25rem)/1.1 Georgia, "Times New Roman", serif; }
  #chiemsee-case .reading p { margin: 0 0 .85rem; color: #d6dfd3; font-size: .85rem; line-height: 1.8; }
  #chiemsee-case .reading p:last-child { margin-bottom: 0; }
  #chiemsee-case .scope-note { margin: 1.2rem 0 0; padding-left: .9rem; border-left: 2px solid var(--chi-clay); color: var(--chi-muted); font-size: .76rem; line-height: 1.7; }
  #chiemsee-case .closing { display: flex; justify-content: space-between; gap: 2rem; align-items: end; padding-top: 2.3rem; }
  #chiemsee-case .closing h2 { max-width: 610px; margin: .45rem 0 0; color: var(--chi-ink); font: 400 clamp(1.65rem, 3vw, 2.35rem)/1.12 Georgia, "Times New Roman", serif; }
  #chiemsee-case .closing p { max-width: 400px; margin: 0; color: var(--chi-muted); font-size: .82rem; line-height: 1.7; }
  @media (max-width: 760px) {
    .post { padding-right: 1rem; padding-left: 1rem; }
    #chiemsee-case .hero, #chiemsee-case .section-heading, #chiemsee-case .reading { grid-template-columns: 1fr; }
    #chiemsee-case .hero-note { max-width: 460px; }
    #chiemsee-case .method-grid, #chiemsee-case .figure-grid { grid-template-columns: 1fr; }
    #chiemsee-case .visual { min-height: 220px; }
    #chiemsee-case .closing { flex-direction: column; align-items: start; }
  }
  @media (prefers-reduced-motion: reduce) { #chiemsee-case a { scroll-behavior: auto; } }
---

<article id="chiemsee-case" aria-labelledby="chiemsee-title">
  <nav class="case-nav" aria-label="Project navigation"><a href="{{ '/projects/' | relative_url }}">← All projects</a></nav>

  <header class="hero">
    <div>
      <p class="eyebrow">Case study 02 &nbsp; / &nbsp; Advanced remote sensing &nbsp; / &nbsp; Chiemsee</p>
      <h1 id="chiemsee-title">Comparing segmentation approaches at <em>Chiemsee.</em></h1>
      <p class="lede">This assignment compares two image segmentation methods using Pléiades imagery over Chiemsee. The objective was to distinguish forest and vegetation areas, with large water bodies as a secondary focus.</p>
    </div>
    <aside class="hero-note" aria-label="Project summary"><strong>Two algorithms.<br>One landscape.</strong><span>A parameter-based visual comparison in eCognition and ArcGIS Pro.</span></aside>
  </header>

  <section class="section" aria-labelledby="overview-title">
    <div class="section-heading">
      <div><span class="section-index">Study area</span><h2 id="overview-title">Chiemsee and its island landscapes.</h2></div>
      <p>This Sentinel-2 L2A true-colour view situates the study area around Chiemsee. The segmentation results below were produced from Pléiades imagery; this image is included for geographic context.</p>
    </div>
    <figure class="overview-figure">
      <div class="visual overview-visual"><img src="{{ '/assets/img/projects/chiemsee-sentinel2-overview.jpg' | relative_url }}" alt="Sentinel-2 L2A true-colour overview of Chiemsee, showing its shoreline, islands and surrounding landscape." loading="lazy"></div>
      <figcaption><strong>Study-area overview</strong><span>Sentinel-2 L2A · True colour · 16 October 2026</span></figcaption>
      <a class="image-link" href="{{ '/assets/img/projects/chiemsee-sentinel2-overview.jpg' | relative_url }}" target="_blank" rel="noopener">Open image full size ↗</a>
    </figure>
  </section>

  <section class="section" aria-labelledby="approach-title">
    <div class="section-heading">
      <div><span class="section-index">01 / Approach</span><h2 id="approach-title">Compare how each method divides the scene.</h2></div>
      <p>The image subset was acquired by the Pléiades satellite over Chiemsee. I used eCognition and ArcGIS Pro to test different segmentation settings and assess which output represented vegetation and forest most effectively.</p>
    </div>
    <div class="method-grid" aria-label="Segmentation methods and parameter settings">
      <article class="method-card">
        <span class="section-index">Method 01</span>
        <h3>eCognition · Multiresolution Segmentation</h3>
        <dl><dt>Scale parameter</dt><dd>300</dd><dt>Shape</dt><dd>0.15</dd><dt>Compactness</dt><dd>0.5</dd></dl>
      </article>
      <article class="method-card">
        <span class="section-index">Method 02</span>
        <h3>ArcGIS Pro · Segment Mean Shift</h3>
        <dl><dt>Spectral detail</dt><dd>15</dd><dt>Spatial detail</dt><dd>4</dd><dt>Minimum segment size</dt><dd>200 pixels</dd><dt>Maximum segment size</dt><dd>No limit</dd></dl>
      </article>
    </div>
  </section>

  <section class="section" aria-labelledby="outputs-title">
    <div class="section-heading">
      <div><span class="section-index">02 / Segmentation outputs</span><h2 id="outputs-title">The same scene, two segmentations.</h2></div>
      <p>The maps below show the selected results from each software workflow. The highlighted regions in the assignment were used to inspect how well forest and vegetation boundaries were represented.</p>
    </div>
    <div class="figure-grid">
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/pleiades_forest_ecogn.png' | relative_url }}" alt="eCognition multiresolution segmentation over Chiemsee, showing blue segment boundaries across forest, fields, and water." loading="lazy"></div>
        <figcaption><strong>eCognition</strong><span>Multiresolution Segmentation · scale 300 · shape 0.15 · compactness 0.5</span></figcaption>
        <a class="image-link" href="{{ '/assets/img/projects/pleiades_forest_ecogn.png' | relative_url }}" target="_blank" rel="noopener">Open image full size ↗</a>
      </figure>
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/pleiades_forest_arc_clr.png' | relative_url }}" alt="ArcGIS Pro Segment Mean Shift result over Chiemsee, showing cyan segment boundaries across forest, fields, and water." loading="lazy"></div>
        <figcaption><strong>ArcGIS Pro</strong><span>Segment Mean Shift · spectral detail 15 · spatial detail 4 · minimum segment size 200 pixels</span></figcaption>
        <a class="image-link" href="{{ '/assets/img/projects/pleiades_forest_arc_clr.png' | relative_url }}" target="_blank" rel="noopener">Open image full size ↗</a>
      </figure>
    </div>
  </section>

  <section class="section" aria-labelledby="comparison-title">
    <div class="reading">
      <div><span class="section-index">03 / Visual comparison</span><h2 id="comparison-title">What changed between the outputs?</h2></div>
      <div>
        <p>After testing parameter settings, the vegetation and forest representation was prioritized, with water bodies as a secondary target. In the submitted comparison, ArcGIS Pro produced more consistent forest segments based on colour characteristics and clearer outlines in the highlighted areas.</p>
        <p>The lake was divided into separate parts in the eCognition result, while ArcGIS Pro represented the water as a more unified area.</p>
      </div>
    </div>
    <p class="scope-note">This is a visual comparison of segmentation outputs. The assignment does not report a quantitative accuracy metric or validation against reference data.</p>
  </section>

  <footer class="closing">
    <div><span class="section-index">Takeaway</span><h2>Parameter choice shaped how clearly the landscape classes emerged.</h2></div>
    <p>The exercise compared two segmentation workflows and selected settings according to the main objective: representing forest and vegetation areas effectively.</p>
  </footer>
</article>

