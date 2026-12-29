---
layout: page
title: Projects
permalink: /projects/
description: Selected case studies in Earth observation, remote sensing, and geospatial analysis.
nav: true
nav_order: 3
_styles: |
  :root {
    --fa-paper: #f4f1e7; --fa-panel: #e8e4d8; --fa-ink: #20342b;
    --fa-muted: #637168; --fa-line: #d7d1c3; --fa-forest: #1e3b30;
    --fa-clay: #bd6547; --global-bg-color: var(--fa-paper);
    --global-text-color: var(--fa-ink); --global-text-color-light: var(--fa-muted);
    --global-theme-color: var(--fa-clay); --global-hover-color: #99513a;
    --global-divider-color: var(--fa-line); --global-card-bg-color: #fbf9f2;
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
  #project-index, #project-index * { box-sizing: border-box; }
  #project-index { color: var(--fa-ink); }
  #project-index .eyebrow { margin: 0; color: var(--fa-clay); font-size: var(--type-label); font-weight: 750; letter-spacing: .15em; line-height: 1.5; text-transform: uppercase; }
  #project-index .intro { padding: 1.25rem 0 2.2rem; border-bottom: 1px solid var(--fa-line); }
  #project-index .intro-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(260px, .7fr); gap: 2rem; align-items: end; padding-top: .75rem; }
  #project-index h1 { margin: 0; color: var(--fa-ink); font: 400 var(--type-display)/.98 Georgia, "Times New Roman", serif; letter-spacing: -.055em; }
  #project-index h1 span { color: var(--fa-clay); }
  #project-index .intro-copy { max-width: 440px; margin: 0 0 .35rem; color: var(--fa-muted); font: 400 var(--type-body)/var(--type-body-leading) Georgia, "Times New Roman", serif; }
  #project-index .collection-line { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem; padding-top: 1.1rem; color: var(--fa-muted); font-size: .7rem; letter-spacing: .08em; text-transform: uppercase; }
  #project-index .collection-line strong { color: var(--fa-ink); }
  #project-index .collection-note { margin-left: auto; font-size: .72rem; letter-spacing: 0; text-transform: none; }
  #project-index .project-list { display: grid; gap: 1.25rem; padding-top: 2rem; }
  #project-index .project-card { display: grid; grid-template-columns: minmax(0, .92fr) minmax(0, 1.08fr); overflow: hidden; border: 1px solid var(--fa-line); background: var(--global-card-bg-color); color: var(--fa-ink); text-decoration: none; transition: border-color .2s ease, transform .2s ease; }
  #project-index .project-card:hover { border-color: var(--fa-clay); transform: translateY(-2px); }
  #project-index .project-card:focus-visible { outline: 3px solid var(--fa-clay); outline-offset: 4px; }
  #project-index .project-image { position: relative; z-index: 0; min-height: 320px; aspect-ratio: 1.55; margin: 0; overflow: hidden; background: var(--fa-forest); }
  #project-index .project-card--chiemsee .project-image { background: #0c2024; }
  #project-index .project-media { display: flex; min-width: 0; flex-direction: column; background: var(--global-card-bg-color); }
  #project-index .project-image img { display: block; width: 100%; height: 100%; object-fit: contain; }
  #project-index .project-image figcaption { position: absolute; right: 0; bottom: 0; left: 0; padding: 2.2rem 1.1rem .85rem; background: linear-gradient(transparent, rgba(13, 23, 18, .8)); color: #fff; font-size: var(--type-label); letter-spacing: .04em; }
  #project-index .project-institution { display: flex; min-height: 76px; align-items: center; padding: .8rem 1.1rem; border-top: 1px solid var(--fa-line); background: var(--global-card-bg-color); }
  #project-index .project-institution img { display: block; width: 165px; max-width: 100%; height: auto; }
  #project-index .project-copy { position: relative; z-index: 1; display: flex; min-width: 0; flex-direction: column; align-items: flex-start; justify-content: center; padding: clamp(1.5rem, 4vw, 3.2rem); background: var(--global-card-bg-color); }
  #project-index .project-copy h2 { margin: .8rem 0 1rem; color: var(--fa-ink); font: 400 var(--type-section)/1.08 Georgia, "Times New Roman", serif; letter-spacing: -.035em; }
  #project-index .project-copy h2 em { color: var(--fa-clay); font-weight: 400; }
  #project-index .project-copy p { max-width: 470px; margin: 0; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #project-index .project-tags { display: flex; flex-wrap: wrap; gap: .45rem; margin: 1.3rem 0 1.5rem; padding: 0; list-style: none; }
  #project-index .project-tags li { padding: .38rem .55rem; border: 1px solid var(--fa-line); color: var(--fa-muted); font-size: var(--type-label); line-height: 1.4; }
  #project-index .project-cta { display: inline-flex; align-items: center; gap: .65rem; margin-top: auto; color: var(--fa-clay); font-size: .72rem; font-weight: 750; letter-spacing: .1em; text-transform: uppercase; }
  #project-index .project-cta span { transition: transform .2s ease; }
  #project-index .project-card:hover .project-cta span { transform: translateX(4px); }
  @media (max-width: 760px) {
    .post { padding-right: 1rem; padding-left: 1rem; }
    #project-index .intro-grid, #project-index .project-card { grid-template-columns: 1fr; }
    #project-index .intro-grid { gap: 1rem; }
    #project-index .project-image { aspect-ratio: 1.45; }
    #project-index .project-copy { padding: 1.5rem; }
    #project-index .collection-note { flex-basis: 100%; margin-left: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
  #project-index .project-card, #project-index .project-cta span { transition: none; }
  }
---

<main id="project-index" aria-labelledby="projects-title">
  <header class="intro">
    <p class="eyebrow">Selected work · Earth observation</p>
    <div class="intro-grid">
      <h1 id="projects-title">Projects<span>.</span></h1>
      <p class="intro-copy">Research and applied mapping across remote sensing and geospatial analysis. Each case study brings its data, methods and mapped results together in context.</p>
    </div>
    <div class="collection-line"><strong>03</strong><span>Detailed case studies</span><span class="collection-note">More projects will be added as they are ready.</span></div>
  </header>

  <section class="project-list" aria-label="Selected projects">
    <!-- Add another project card here when its case-study page is ready. -->
    <a class="project-card" href="{{ '/projects/storm-daniel/' | relative_url }}" aria-label="Read the Storm Daniel flood mapping case study">
      <div class="project-media">
        <figure class="project-image">
          <img src="{{ '/assets/img/projects/storm-daniel-thumbnail.jpg' | relative_url }}" alt="Sentinel‑2 true-colour image of Thessaly around Larissa and the western floodplain, acquired on 10 September 2023." loading="lazy">
          <figcaption>Sentinel‑2 true colour · Thessaly · 10 September 2023</figcaption>
        </figure>
        <div class="project-institution"><img src="{{ '/assets/img/affiliations/university-of-salzburg.png' | relative_url }}" alt="University of Salzburg" loading="lazy"></div>
      </div>
      <div class="project-copy">
        <span class="eyebrow">Case study 01 · Flood response · Thessaly, Greece</span>
        <h2>Reading a flood<br>across <em>sensors.</em></h2>
        <p>A paired investigation of the September 2023 floods. Sentinel‑1 change detection maps candidate inundation across the Larissa area; Sentinel‑2 classification adds a closer look at the western floodplain near Palamas and Farkadona.</p>
        <ul class="project-tags" aria-label="Project details">
          <li>Storm Daniel · 2023</li>
          <li>Sentinel‑1 SAR</li>
          <li>Sentinel‑2B</li>
        </ul>
        <span class="project-cta">Explore case study <span aria-hidden="true">↗</span></span>
      </div>
    </a>
    <a class="project-card" href="{{ '/projects/flood-access/' | relative_url }}" aria-label="Read the San Donà di Piave flood access case study">
      <div class="project-media">
        <figure class="project-image">
          <img src="{{ '/assets/img/projects/flood-access-thumbnail.jpg' | relative_url }}" alt="Night-style map of San Donà di Piave: buildings glow by walking time to a hospital, flood water covers the outskirts, and buildings that lose access are red." loading="lazy">
          <figcaption>Walking access in a modelled 100-year flood</figcaption>
        </figure>
        <div class="project-institution"><img src="{{ '/assets/img/affiliations/university-of-salzburg.png' | relative_url }}" alt="University of Salzburg" loading="lazy"></div>
      </div>
      <div class="project-copy">
        <span class="eyebrow">Case study 03 · Health access · San Donà di Piave, Italy</span>
        <h2>Dry, but<br><em>cut off.</em></h2>
        <p>An interactive map of who can still walk to a hospital when a 100-year flood closes the streets. Almost half of the buildings that lose access are outside the deep water.</p>
        <ul class="project-tags" aria-label="Project details">
          <li>OpenStreetMap</li>
          <li>GloFAS flood depth</li>
          <li>QGIS · ORS Tools</li>
        </ul>
        <span class="project-cta">Explore case study <span aria-hidden="true">↗</span></span>
      </div>
    </a>
    <a class="project-card project-card--chiemsee" href="{{ '/projects/chiemsee-segmentation/' | relative_url }}" aria-label="Read the Chiemsee image segmentation case study">
      <div class="project-media">
        <figure class="project-image">
          <img src="{{ '/assets/img/projects/chiemsee-pleiades-thumbnail.png' | relative_url }}" alt="Pléiades satellite image of Chiemsee with Herreninsel and inset detail areas." loading="lazy">
          <figcaption>Pléiades imagery · Chiemsee</figcaption>
        </figure>
        <div class="project-institution"><img src="{{ '/assets/img/affiliations/university-of-salzburg.png' | relative_url }}" alt="University of Salzburg" loading="lazy"></div>
      </div>
      <div class="project-copy">
        <span class="eyebrow">Case study 02 · Advanced remote sensing · Chiemsee</span>
        <h2>Comparing segmentation<br>approaches at <em>Chiemsee.</em></h2>
        <p>A visual comparison of eCognition multiresolution segmentation and ArcGIS Pro Segment Mean Shift on Pléiades imagery, focused on delineating forest and vegetation before large water bodies.</p>
        <ul class="project-tags" aria-label="Project details">
          <li>Pléiades imagery</li>
          <li>eCognition MRS</li>
          <li>ArcGIS Pro</li>
        </ul>
        <span class="project-cta">Explore case study <span aria-hidden="true">↗</span></span>
      </div>
    </a>
  </section>
</main>
