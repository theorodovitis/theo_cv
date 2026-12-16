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
  #daniel-case .context-figure { margin-top: .25rem; }
  #daniel-case .context-figure .visual { padding: .45rem; background: #fff; }
  #daniel-case .context-figure figcaption { flex-wrap: wrap; }
  #daniel-case .context-figure figcaption span:nth-child(2) { flex: 1 1 350px; }
  #daniel-case .timeline { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 2rem 0 .5rem; border-top: 1px solid var(--fa-line); border-bottom: 1px solid var(--fa-line); }
  #daniel-case .timepoint { position: relative; min-height: 128px; padding: 1.1rem 1rem 1.2rem 0; }
  #daniel-case .timepoint + .timepoint { padding-left: 1rem; border-left: 1px solid var(--fa-line); }
  #daniel-case .timepoint::before { position: absolute; top: -.25rem; left: 0; width: .45rem; height: .45rem; border-radius: 50%; background: var(--fa-clay); content: ""; }
  #daniel-case .timepoint + .timepoint::before { left: 1rem; }
  #daniel-case .timepoint time { display: block; margin-bottom: .6rem; color: var(--fa-clay); font-size: .72rem; font-weight: 750; letter-spacing: .08em; text-transform: uppercase; }
  #daniel-case .timepoint strong { display: block; margin-bottom: .35rem; font: 400 1.08rem/1.25 Georgia, "Times New Roman", serif; }
  #daniel-case .timepoint span { display: block; color: var(--fa-muted); font-size: var(--type-body); line-height: var(--type-body-leading); }
  #daniel-case figure { margin: 0; }
  #daniel-case .visual { overflow: hidden; border: 1px solid var(--fa-line); background: var(--fa-panel); }
  #daniel-case .visual img { display: block; width: 100%; height: auto; }
  #daniel-case .scene-stack { display: grid; gap: 1.5rem; }
  #daniel-case .scene-stack .visual { padding: .55rem; background: #fff; }
  #daniel-case .geo-scene-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.1rem; }
  #daniel-case .geo-scene-pair .visual, #daniel-case .geo-aoi .visual, #daniel-case .geo-output-stack .visual { padding: .45rem; background: #fff; }
  #daniel-case .geo-scene-pair .visual { display: grid; place-items: center; aspect-ratio: 4 / 3; }
  #daniel-case .geo-scene-pair .visual img { width: 100%; height: 100%; object-fit: contain; }
  #daniel-case .geo-aoi { margin-bottom: 1.8rem; }
  #daniel-case .geo-output-stack { display: grid; gap: 1.5rem; }
  #daniel-case .radar-context-map { margin-top: 1.7rem; }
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
  @media (max-width: 760px) {
    .post { padding-right: 1rem; padding-left: 1rem; }
    #daniel-case .hero { grid-template-columns: 1fr; }
    #daniel-case .hero-stamp { display: none; }
    #daniel-case figcaption { flex-wrap: wrap; }
    #daniel-case figcaption > span:nth-child(2) { flex: 1 1 100%; }
    #daniel-case .section-heading, #daniel-case .pairing, #daniel-case .synthesis, #daniel-case .radar-interpretation, #daniel-case .event-context-copy { grid-template-columns: 1fr; }
    #daniel-case .geo-scene-pair { grid-template-columns: 1fr; }
    #daniel-case .timeline { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    #daniel-case .timepoint:nth-child(3) { border-left: 0; padding-left: 0; }
    #daniel-case .timepoint:nth-child(3)::before { left: 0; }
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
    <div class="hero-stamp" aria-label="Four satellite observation dates in September 2023"><span><strong>04</strong> satellite<br>observation dates<br>in September 2023</span></div>
  </header>

  <section class="section" aria-labelledby="context-title">
    <div class="section-heading context-heading">
      <div><span class="section-index">01 / Event context</span><h2 id="context-title">Storm Daniel<br>in Thessaly.</h2></div>
      <div class="context-copy">
        <p>In this report, we focus on an extreme flood event that occurred in Greece in 2023, specifically in the Thessaly region. The hazard was classified as a once-in-a-1000-year weather event (Storm “Daniel”) that hit the region from 5 to 7 September. Some areas received over 500 mm of rain within 10 hours, submerging villages and leaving hundreds of people in an emergency situation.</p>
        <p>Special attention was given to Lake Karla reservoir because of an observation a week after the initial storm. According to the article by Falaras et al. (2025), a failure in a Pineios River embankment on 12 September 2023 caused inundation in several areas around Lake Karla. Therefore, the Sentinel‑1 acquisition date was set to 13 September to try to spot this change.</p>
      </div>
    </div>
    <figure class="context-figure">
      <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-thumbnail.jpg' | relative_url }}" alt="Sentinel‑2 true-colour composite of Thessaly around Larissa and the western floodplain, acquired on 10 September 2023." loading="lazy"></div>
      <figcaption><span class="fig-num">Image details</span><span>Sentinel‑2B · Level‑2A · Copernicus · 10 September 2023 · 2 scenes · about 4% mean cloud cover.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-thumbnail.jpg' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
    </figure>
  </section>

  <section class="section" aria-labelledby="sequence-title">
    <div class="section-heading">
      <div><span class="section-index">02 / Observation sequence</span><h2 id="sequence-title">Satellite observations<br>through time.</h2></div>
      <p>The assignments captured different moments in the event and covered different parts of Thessaly. This sequence gives the work a shared timeline that illuminates the evolution of the flood.</p>
    </div>
    <div class="timeline" aria-label="Satellite observation timeline">
      <div class="timepoint"><time datetime="2023-09-01">01 September</time><strong>Radar baseline</strong><span>Sentinel‑1 pre-event reference</span></div>
      <div class="timepoint"><time datetime="2023-09-07">07 September</time><strong>Radar observation</strong><span>Sentinel‑1 geohumanitarian assignment</span></div>
      <div class="timepoint"><time datetime="2023-09-10">10 September</time><strong>Optical scene</strong><span>Sentinel‑2B classification in western Thessaly</span></div>
      <div class="timepoint"><time datetime="2023-09-13">13 September</time><strong>Radar response</strong><span>Sentinel‑1 post-event comparison</span></div>
    </div>
  </section>

  <section class="section" aria-labelledby="scenes-title">
    <div class="section-heading">
      <div><span class="section-index">03 / Sentinel‑1 backscatter · VV and VH</span><h2 id="scenes-title">Backscatter before<br>and after the storm.</h2></div>
      <p>These Sentinel‑1 scenes show the broad Larissa area of interest on 01 September, before the event, and 13 September, after it. VV and VH are included as complementary radar observations and provide context for the ratio-derived candidate inundation maps that follow.</p>
    </div>
    <div class="scene-stack">
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-backscatter-vv.png' | relative_url }}" alt="Sentinel‑1 VV backscatter comparison over Larissa. The 1 September 2023 pre-event scene is on the left and the 13 September post-event scene is on the right; the red line outlines the AOI." loading="lazy"></div>
        <figcaption><span class="fig-num">Figure 01A · VV</span><span>Pre-event reference on the left; post-event acquisition on the right. Red outline marks the Larissa AOI.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-backscatter-vv.png' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
      </figure>
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-backscatter-vh.png' | relative_url }}" alt="Sentinel‑1 VH backscatter comparison over Larissa. The 1 September 2023 pre-event scene is on the left and the 13 September post-event scene is on the right; the red line outlines the AOI." loading="lazy"></div>
        <figcaption><span class="fig-num">Figure 01B · VH</span><span>The same pre/post acquisition dates and study area, shown in VH polarization.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-backscatter-vh.png' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
      </figure>
    </div>
  </section>

  <section class="section" aria-labelledby="ratio-title">
    <div class="section-heading">
      <div><span class="section-index">04 / Sentinel‑1 ratio and mask · 01–13 September</span><h2 id="ratio-title">From backscatter<br>ratio to mask.</h2></div>
      <p>For each polarization, I calculated the 13 September to 01 September backscatter ratio and applied a threshold below 0.4 to map candidate inundation. The figures show the ratio surface and binary mask for both VV and VH; together, they provide two views of the same event across the broad Larissa AOI.</p>
    </div>
    <div class="scene-stack">
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-ratio-mask-vv.png' | relative_url }}" alt="Sentinel‑1 VV backscatter ratio from 13 September divided by 1 September, beside the corresponding candidate flood extent mask using a threshold below 0.4, within the Larissa AOI." loading="lazy"></div>
        <figcaption><span class="fig-num">Figure 02A · VV</span><span>Backscatter ratio and candidate extent mask for VV polarization. Candidate pixels meet the ratio threshold below 0.4.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-ratio-mask-vv.png' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
      </figure>
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-ratio-mask-vh.png' | relative_url }}" alt="Sentinel‑1 VH backscatter ratio from 13 September divided by 1 September, beside the corresponding candidate flood extent mask using a threshold below 0.4, within the Larissa AOI." loading="lazy"></div>
        <figcaption><span class="fig-num">Figure 02B · VH</span><span>Backscatter ratio and candidate extent mask for VH polarization, using the same threshold.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-ratio-mask-vh.png' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
      </figure>
    </div>
    <div class="stats" aria-label="Radar candidate inundation area results">
      <div class="stat"><strong>245–272 km²</strong><span>Candidate inundation range across the two polarization masks</span></div>
      <div class="stat"><strong>7.5–8.3%</strong><span>Share of the 3,264.27 km² study area within that range</span></div>
      <div class="stat"><strong>VV + VH</strong><span>Complementary views of the 01–13 September change</span></div>
    </div>
    <p class="note">The range summarizes the two threshold-derived candidate masks. It is not a validated flood boundary or a statistical confidence interval.</p>
    <figure class="radar-context-map">
      <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-radar-map.jpg' | relative_url }}" alt="Candidate flood mask mapped over satellite basemap across the broad Larissa study area. Blue areas show the candidate mask and the red outline marks the AOI." loading="lazy"></div>
      <figcaption><span class="fig-num">Figure 03 · Radar map</span><span>Geographic overview of the Sentinel‑1 candidate mask across the broad Larissa AOI.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-radar-map.jpg' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
    </figure>
    <div class="radar-interpretation">
      <section class="interpretation-block" aria-labelledby="spatial-context-title">
        <span class="section-index">Reading the mapped footprint</span>
        <h3 id="spatial-context-title">Spatial context</h3>
        <p>The candidate-water pattern is concentrated across low-lying cultivated plains and follows the area's drainage corridors. The eastern map contains the largest and most continuous cluster, crossing agricultural land and reaching settlements and roads. Around Larissa, candidate inundation appears along the city's northern outskirts. In the southeast, the mapped zone corresponds to the reported Pineios River embankment failure. A western cluster between Palamas and Farkadona aligns with overflow from the Pineios and its tributaries, the Enipeas and Kalentzis.</p>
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
      <p>The western radar cluster between Palamas and Farkadona follows overflow from the Pineios River and its tributaries, including the Enipeas and Kalentzis. The smaller western Thessaly AOI brings this floodplain into closer view. A Sentinel‑1 observation from 07 September and Sentinel‑2B imagery from 10 September add radar and optical detail to the regional pattern.</p>
    </div>
    <figure class="geo-aoi">
      <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-geo-aoi.png' | relative_url }}" alt="Sentinel‑2 scene-selection view over Thessaly, with a blue rectangle marking the smaller Geohumanitarian study area in western Thessaly." loading="lazy"></div>
      <figcaption><span class="fig-num">Figure 04 · AOI</span><span>Scene-selection view introducing the smaller western Thessaly area of interest.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-geo-aoi.png' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
    </figure>
    <p class="note"><strong>Image selection.</strong> The initial image search accepted scenes with up to 90% cloud cover.</p>
    <div class="section-heading">
      <div><span class="section-index">Scene visualizations · Sentinel‑2</span><h3>Two views of the optical scene</h3></div>
      <p>The RGB mosaic gives scene context; the false-colour rendering highlights the contrast between inundated lowlands and surrounding cultivated fields. Both frames show the same western Thessaly AOI.</p>
    </div>
    <div class="geo-scene-pair">
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-geo-mosaic.png' | relative_url }}" alt="Sentinel‑2 optical mosaic of the western Thessaly study area, as prepared for the assignment." loading="lazy"></div>
        <figcaption><span class="fig-num">Figure 05A · Mosaic</span><span>Optical mosaic covering the smaller study area.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-geo-mosaic.png' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
      </figure>
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-geo-false-colour.png' | relative_url }}" alt="False-colour rendering of Sentinel‑2 imagery over the western Thessaly study area." loading="lazy"></div>
        <figcaption><span class="fig-num">Figure 05B · False colour</span><span>False-colour rendering of the optical scene.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-geo-false-colour.png' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
      </figure>
    </div>
    <div class="section-heading">
      <div><span class="section-index">Classification output · 10 September</span><h3>Modelled land, water and cloud classes</h3></div>
      <p>The comparison view places the RGB image beside the classifier output. It shows modelled classes, not ground-truth validation.</p>
    </div>
    <div class="geo-output-stack">
      <figure>
        <div class="visual"><img src="{{ '/assets/img/projects/storm-daniel-geo-comparison.png' | relative_url }}" alt="Side-by-side RGB composite and model classification for the western Thessaly study area, with land, water and cloud classes shown in the legend." loading="lazy"></div>
        <figcaption><span class="fig-num">Figure 06 · Classification</span><span>RGB context and model classes from the Geohumanitarian assignment.</span><a class="figure-link" href="{{ '/assets/img/projects/storm-daniel-geo-comparison.png' | relative_url }}" target="_blank" rel="noopener">Open full size ↗</a></figcaption>
      </figure>
    </div>
    <p class="note">In the exported classification, class 1 is land, class 2 is water and class 3 is cloud; 0 is NoData. These labels describe the classifier output and do not establish ground truth.</p>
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
