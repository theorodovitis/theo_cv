/* Interactive map for the Storm Daniel case study.
   Needs assets/leaflet and the layers in assets/img/projects/storm-daniel-map. No API key, no tile server. */
(function () {
  "use strict";
  const root = document.getElementById("storm-map");
  if (!root) return;
  const src = root.dataset.src; // folder that holds the layers, ends with /
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = () => root.clientWidth < 760;

  // What each picture is
  const PICTURES = {
    "optical-0831": "31 August · optical",
    "optical-0910": "10 September · optical",
    "optical-0915": "15 September · optical",
    "radar-0901": "1 September · radar",
    "radar-0913": "13 September · radar",
  };
  const ALL = [
    [39.35, 21.84],
    [39.812, 22.92],
  ];
  const KARLA = [
    [39.4, 22.55],
    [39.68, 22.9],
  ];
  const STEPS = [
    { left: "optical-0831", right: null, view: ALL, mask: "off" },
    { left: "optical-0831", right: "optical-0910", split: 0.03, view: ALL, mask: "model", tour: true, time: 14000 },
    { left: "radar-0901", right: "radar-0913", split: 0.03, view: ALL, mask: "VV" },
    { left: "optical-0910", right: "optical-0915", split: 0.03, view: ALL, mask: "trend", tour: true, time: 17500 },
    { left: "radar-0913", right: null, view: ALL, mask: "both" },
  ];
  // Steps whose picture has the same date as the layer: the layer is only ever drawn there
  const HOME = { VV: [2, 4], VH: [2, 4], both: [4, 2], model: [1] };
  // Bits of the third channel in results.png
  const WET10 = 1,
    WET31 = 2,
    WET15 = 4,
    CLOUD10 = 8,
    CLOUD15 = 16,
    INSIDE = 64,
    VVMASK = 128;
  const BLUE = [0, 190, 255],
    PINK = [255, 92, 170],
    YELLOW = [255, 226, 64],
    DEEP = [0, 72, 214];

  const state = { step: 0, left: null, right: null, mask: "off", split: 0.5, playing: 0 };
  let meta,
    map,
    canvas,
    ctx,
    px,
    model,
    W,
    H,
    ready = false;
  const layers = {};

  start().catch((e) => {
    console.error(e);
    $(".sm-loading").textContent = "The map could not load. Please reload the page.";
  });

  async function pixels(name) {
    const r = await fetch(src + name);
    if (!r.ok) throw new Error(name + " " + r.status);
    const bmp = await createImageBitmap(await r.blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
    const c = Object.assign(document.createElement("canvas"), { width: bmp.width, height: bmp.height });
    const x = c.getContext("2d", { willReadFrequently: true });
    x.drawImage(bmp, 0, 0);
    return x.getImageData(0, 0, c.width, c.height);
  }

  async function start() {
    meta = await (await fetch(src + "meta.json")).json();
    const bounds = L.latLngBounds(meta.bounds);
    map = L.map($(".sm-canvas"), {
      zoomSnap: 0.1,
      zoomDelta: 0.7,
      minZoom: 7.8,
      maxZoom: 14,
      maxBounds: bounds.pad(0.15),
      maxBoundsViscosity: 0.8,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });
    L.control.zoom({ position: "topright" }).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
    map.attributionControl.addAttribution("Contains modified Copernicus Sentinel data 2023");
    ["left", "right", "mask", "lines"].forEach((n, i) => {
      map.createPane(n).style.zIndex = 210 + i * 10;
      map.getPane(n).style.pointerEvents = "none";
    });
    fit(ALL, false);
    // Zoom with the wheel only after a click, so the page can still scroll
    map.on("click", () => map.scrollWheelZoom.enable());
    root.addEventListener("mouseleave", () => map.scrollWheelZoom.disable());

    // Radar study area: a thin line on three wide, faint ones that make a soft shadow
    const line = { pane: "lines", fill: false, interactive: false, noClip: true };
    const lines = [
      ["#04110b", 10, 0.1],
      ["#04110b", 6.5, 0.14],
      ["#04110b", 3.5, 0.22],
      ["#fff", 1.1, 0.62],
    ].map(([color, weight, opacity]) => ({ weight, shape: L.polygon(meta.aoi, { ...line, color, weight, opacity }).addTo(map) }));
    layers.modelBox = L.rectangle(meta.model, { ...line, color: "#ffe240", weight: 1.6, dashArray: "5 5" });
    lines.push({ weight: 1.6, dash: 5, shape: layers.modelBox });
    // Leaflet stretches the drawing while it flies, so keep the lines the same width on screen
    let drawn = map.getZoom();
    const widths = (k) =>
      lines.forEach(({ shape, weight, dash }) => shape.setStyle({ weight: weight / k, ...(dash && { dashArray: `${dash / k} ${dash / k}` }) }));
    map.on("zoom", () => widths(map.getZoomScale(map.getZoom(), drawn)));
    map.on("moveend", () => {
      drawn = map.getZoom();
      widths(1);
    });
    TOWNS.forEach(([n, lat, lon, kind = ""]) =>
      L.marker([lat, lon], {
        pane: "lines",
        interactive: false,
        keyboard: false,
        icon: L.divIcon({ className: "sm-town " + kind, html: "<span>" + n + "</span>", iconSize: [0, 0] }),
      }).addTo(map)
    );
    show(0, false);

    const [a, b] = await Promise.all([pixels("results.png"), pixels("optical-model.png")]);
    px = a.data;
    model = b.data;
    W = a.width;
    H = a.height;
    canvas = Object.assign(document.createElement("canvas"), { width: W, height: H });
    ctx = canvas.getContext("2d");
    L.svgOverlay(canvas, bounds, { pane: "mask", interactive: false }).addTo(map);
    ready = true;
    $(".sm-loading").hidden = true;
    paint();
    map.on("move zoom viewreset resize", clip);
    map.on("mousemove", hover);
    map.on("click", hover);
    map.on("mouseout dragstart zoomstart", () => ($(".sm-tip").hidden = true));
    new ResizeObserver(() => {
      map.invalidateSize();
      clip();
    }).observe($(".sm-canvas"));
    clip();
    const far = () => root.classList.toggle("far", map.getZoom() < 9.3);
    map.on("zoomend", far);
    far();
  }

  const TOWNS = [
    ["Larissa", 39.639, 22.4194, "big"],
    ["Farkadona", 39.5932, 22.0685],
    ["Palamas", 39.4647, 22.0811],
    ["Tyrnavos", 39.7399, 22.2871],
    ["Lake Karla", 39.489, 22.815, "key"],
    ["Stefanovikeio", 39.4656, 22.7408],
    ["Platykampos", 39.6228, 22.5343, "low"],
  ];

  function fit(view, animate) {
    map.fitBounds(view, { animate: animate && !calm, duration: 1.2, padding: small() ? [4, 4] : [12, 12] });
  }

  function picture(side, name) {
    if (state[side] === name) return;
    const old = layers[side];
    state[side] = name;
    layers[side] = null;
    if (name) {
      const img = L.imageOverlay(src + name + ".webp", meta.bounds, { pane: side, opacity: 0, className: "sm-picture" }).addTo(map);
      layers[side] = img;
      const done = () => {
        img.setOpacity(1);
        if (old) setTimeout(() => old.remove(), calm ? 0 : 700);
      };
      img.once("load", done);
      img.once("error", () => {
        if (old) old.remove();
      });
    } else if (old) {
      old.setOpacity(0);
      setTimeout(() => old.remove(), calm ? 0 : 700);
    }
  }

  function show(i, animate = true, layer) {
    const s = STEPS[i];
    endTour();
    cancelAnimationFrame(sweeping);
    state.step = i;
    picture("left", s.left);
    picture("right", s.right);
    $(".sm-handle").hidden = !s.right;
    $(".sm-left").textContent = PICTURES[s.left];
    $(".sm-right").textContent = s.right ? PICTURES[s.right] : "";
    $(".sm-right").hidden = !s.right;
    $$("[data-step]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.step === i)));
    $$(".sm-story").forEach((p, j) => (p.hidden = j !== i));
    choose(layer || s.mask);
    if (layer) {
      // from a layer button: same place, other date
      if (layer === "model" && !map.getBounds().intersects(meta.model)) fit(s.view, true);
      return setSplit(s.right ? s.split : 0);
    }
    if (s.tour && animate) return tour(i);
    fit(s.view, animate);
    if (s.right) sweep(animate);
    else setSplit(0);
  }

  // Two steps move on their own: 10 September goes in to the classified area and back out,
  // Karla shows the trend on the whole plain, goes in to the lake and back out
  let tourTimers = [];
  function tour(i) {
    const fly = (view, duration) => {
      const edge = view === ALL ? (small() ? 4 : 12) : small() ? 10 : 36;
      map.flyToBounds(view, { animate: !calm, duration, padding: [edge, edge] });
    };
    const flood = () => sweep(true, 0),
      layer = () => map.getPane("mask").classList.remove("sm-wait"),
      end = () => (tourTimers = []);
    map.getPane("mask").classList.add("sm-wait");
    setSplit(1);
    fly(i === 1 ? meta.model : ALL, i === 1 ? 1.8 : 1);
    tourTimers = (
      i === 1
        ? [
            [2000, flood],
            [3900, layer],
            [8200, () => fly(ALL, 2.2)],
            [10500, end],
          ]
        : [
            [1100, flood],
            [2900, layer],
            [7000, () => fly(KARLA, 1.8)],
            [12500, () => fly(ALL, 2.2)],
            [14800, end],
          ]
    ).map(([ms, run]) => setTimeout(run, ms));
  }
  // If someone takes over, stay where the map is and show everything
  function endTour(keepDivider) {
    if (!tourTimers.length) return;
    tourTimers.forEach(clearTimeout);
    tourTimers = [];
    cancelAnimationFrame(sweeping);
    map.setView(map.getCenter(), map.getZoom(), { animate: false });
    map.getPane("mask").classList.remove("sm-wait");
    if (!keepDivider) setSplit(STEPS[state.step].split);
  }

  function pick(layer) {
    const home = HOME[layer];
    if (home && !home.includes(state.step)) show(home[0], false, layer);
    else choose(layer);
  }

  function choose(mask) {
    state.mask = mask;
    $$("[data-mask]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mask === mask)));
    const cloud = mask === "cloud",
      right = STEPS[state.step].right;
    $$(".sm-dry").forEach((e) => (e.hidden = cloud));
    $$(".sm-cloud").forEach((e) => (e.hidden = !cloud));
    $(".sm-switch").setAttribute("aria-pressed", String(cloud));
    if (right) $(".sm-right").textContent = PICTURES[right] + (cloud ? " + 13 September radar mask" : "");
    $$("[data-key]").forEach((k) => (k.hidden = !k.dataset.key.split(" ").includes(mask)));
    if (mask === "model") layers.modelBox.addTo(map);
    else layers.modelBox.remove();
    paint();
    clip();
  }

  let queued = 0;
  function paint() {
    if (!ready || queued) return;
    queued = requestAnimationFrame(() => {
      queued = 0;
      const out = ctx.createImageData(W, H),
        d = new Uint32Array(out.data.buffer);
      const c = (rgb, a) => ((a << 24) | (rgb[2] << 16) | (rgb[1] << 8) | rgb[0]) >>> 0;
      const blue = c(BLUE, 225),
        pink = c(PINK, 225),
        yellow = c(YELLOW, 215),
        soft = c(BLUE, 165),
        deep = c(DEEP, 235);
      const m = state.mask;
      for (let i = 0, p = 0; i < d.length; i++, p += 4) {
        const f = px[p + 2];
        if (m === "model") {
          if (model[p] === 160) d[i] = blue;
          continue;
        }
        if (!(f & INSIDE)) continue;
        if (m === "trend") {
          // new water since 31 August, where both pictures are clear
          if (!(f & (WET31 | CLOUD10 | CLOUD15)) && !(f & WET10) !== !(f & WET15)) d[i] = f & WET15 ? blue : yellow;
          continue;
        }
        if (m === "cloud") {
          // dark where the 15 September picture has cloud or haze over the radar mask
          if (f & VVMASK) d[i] = model[p + 1] ? deep : soft;
          continue;
        }
        const vv = f & VVMASK,
          vh = px[p + 1] < 100; // ratio below 0.4
        if (m === "VV" ? vv : m === "VH" && vh) d[i] = blue;
        else if (m === "both") d[i] = vv && vh ? blue : vv || vh ? pink : 0;
      }
      ctx.putImageData(out, 0, 0);
    });
  }

  // The divider between two dates
  function setSplit(v) {
    state.split = Math.min(1, Math.max(0, v));
    clip();
  }
  function clip() {
    const size = map.getSize(),
      x = STEPS[state.step].right ? size.x * state.split : 0;
    const a = map.containerPointToLayerPoint([x, 0]),
      b = map.containerPointToLayerPoint(size);
    const box = `polygon(${a.x}px ${a.y}px, ${b.x}px ${a.y}px, ${b.x}px ${b.y}px, ${a.x}px ${b.y}px)`;
    map.getPane("right").style.clipPath = box;
    map.getPane("mask").style.clipPath = state.mask === "trend" ? "none" : box;
    const h = $(".sm-handle");
    h.style.left = Math.max(22, Math.min(size.x - 22, x)) + "px";
    h.style.setProperty("--line", x - Math.max(22, Math.min(size.x - 22, x)) + 21 + "px");
    h.setAttribute("aria-valuenow", Math.round(state.split * 100));
  }
  let sweeping = 0;
  function sweep(animate, wait = 700) {
    cancelAnimationFrame(sweeping);
    const end = STEPS[state.step].split;
    if (!animate || calm) return setSplit(end);
    const t0 = performance.now() + wait;
    setSplit(1);
    const tick = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 1500)),
        e = 1 - (1 - k) ** 3;
      setSplit(1 + (end - 1) * e);
      if (k < 1) sweeping = requestAnimationFrame(tick);
    };
    sweeping = requestAnimationFrame(tick);
  }
  function glide(end) {
    cancelAnimationFrame(sweeping);
    if (calm) return setSplit(end);
    const from = state.split,
      t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / 900));
      setSplit(end + (from - end) * (1 - k) ** 3);
      if (k < 1) sweeping = requestAnimationFrame(tick);
    };
    sweeping = requestAnimationFrame(tick);
  }
  const handle = $(".sm-handle");
  handle.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    endTour(true);
    stop();
    cancelAnimationFrame(sweeping);
    handle.setPointerCapture(e.pointerId);
    handle.focus();
  });
  handle.addEventListener("pointermove", (e) => {
    if (!handle.hasPointerCapture(e.pointerId)) return;
    const r = $(".sm-canvas").getBoundingClientRect();
    setSplit((e.clientX - r.left) / r.width);
  });
  handle.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: -0.04, ArrowRight: 0.04, Home: -1, End: 1 }[e.key];
    if (d) {
      e.preventDefault();
      endTour(true);
      stop();
      cancelAnimationFrame(sweeping);
      setSplit(state.split + d);
    }
  });

  const view = $(".sm-canvas");
  ["pointerdown", "keydown"].forEach((n) => view.addEventListener(n, () => endTour(), true));
  view.addEventListener(
    "wheel",
    () => {
      if (map.scrollWheelZoom.enabled()) endTour();
    },
    { capture: true, passive: true }
  );

  function hover(e) {
    const tip = $(".sm-tip"),
      b = meta.bounds,
      merc = (l) => Math.log(Math.tan(Math.PI / 4 + (l * Math.PI) / 360));
    const x = Math.floor(((e.latlng.lng - b[0][1]) / (b[1][1] - b[0][1])) * W);
    const y = Math.floor(((merc(b[1][0]) - merc(e.latlng.lat)) / (merc(b[1][0]) - merc(b[0][0]))) * H);
    const p = (y * W + x) * 4,
      f = x >= 0 && y >= 0 && x < W && y < H ? px[p + 2] : 0;
    if (!(f & INSIDE)) return (tip.hidden = true);
    const ratio = (v) => (v === 255 ? "over 0.62" : (v / 250).toFixed(2));
    const day = (wet, cloud) => (cloud ? "cloud" : wet ? "water" : "no water");
    const rows = [
      ["31 August, optical", f & WET31 ? "water" : "no water"],
      ["10 September, optical", day(f & WET10, f & CLOUD10)],
      ["13 September, radar VV", (f & VVMASK ? "candidate water" : "not flagged") + ", ratio " + ratio(px[p])],
      ["13 September, radar VH", (px[p + 1] < 100 ? "candidate water" : "not flagged") + ", ratio " + ratio(px[p + 1])],
      ["15 September, optical", day(f & WET15, f & CLOUD15)],
    ];
    tip.replaceChildren(
      ...rows.map(([k, v]) => {
        const r = document.createElement("p"),
          i = document.createElement("span"),
          s = document.createElement("b");
        i.textContent = k;
        s.textContent = v;
        r.append(i, s);
        return r;
      })
    );
    tip.hidden = false;
    const size = map.getSize(),
      q = e.containerPoint;
    tip.style.left = Math.max(6, Math.min(size.x - tip.offsetWidth - 6, q.x + 16)) + "px";
    tip.style.top = (q.y + tip.offsetHeight + 22 > size.y ? Math.max(6, q.y - tip.offsetHeight - 12) : q.y + 16) + "px";
  }

  function stop() {
    endTour();
    clearTimeout(state.playing);
    state.playing = 0;
    $(".sm-play").textContent = "Play the story";
  }
  function play(i) {
    show(i);
    if (i === STEPS.length - 1) return stop();
    state.playing = setTimeout(() => play(i + 1), STEPS[i].time || 9000);
    $(".sm-play").textContent = "Pause";
  }
  $(".sm-play").addEventListener("click", () =>
    state.playing ? stop() : meta && play(state.step === STEPS.length - 1 ? 0 : state.step + (state.step ? 1 : 0))
  );
  $$("[data-step]").forEach((b) =>
    b.addEventListener("click", () => {
      stop();
      if (meta) show(+b.dataset.step);
    })
  );
  $$("[data-mask]").forEach((b) =>
    b.addEventListener("click", () => {
      stop();
      if (meta) pick(b.dataset.mask);
    })
  );
  // Lake Karla: lay the radar mask over the cloudy 15 September picture
  $(".sm-switch").addEventListener("click", () => {
    stop();
    const on = state.mask !== "cloud";
    choose(on ? "cloud" : "trend");
    fit(on ? KARLA : ALL, true);
    glide(STEPS[state.step].split);
  });
})();
