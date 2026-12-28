/* Interactive flood map for the "Dry, but cut off" case study.
   Draws the author's own results on a canvas: no map library, no outside requests. */
(function () {
  "use strict";

  const root = document.getElementById("flood-map");
  if (!root) return;

  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const $ = (sel) => root.querySelector(sel);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = (n) => Math.round(n).toLocaleString("en-US");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const BANDS = ["0–15 min", "15–30 min", "30–45 min", "45–60 min", "over 60 min"];
  const LIGHT = ["#fff6d8", "#ffdc8c", "#eeb052", "#bd8038", "#4a5f57"];
  const LOST = "#ff5c38";
  const RISEN = 0.6; // up to here the water rises, after it the lights change

  const STEPS = [
    {
      title: "An ordinary day",
      label: "buildings within a 60-minute walk of a hospital",
      text: "Each light is a building. They switch on in the order people can walk to one of the two hospitals: 15, 30, 45, then 60 minutes.",
      walk: 1,
      flood: 0,
      focus: 0,
    },
    {
      title: "The water rises",
      label: "buildings within a 60-minute walk before the routes close",
      text: "The modelled 100-year flood fills in from its deepest parts. Bright blue is deeper than 0.5 m, which this analysis treats as impossible to walk through.",
      walk: 1,
      flood: RISEN,
      focus: 0,
    },
    {
      title: "Access lost",
      label: "buildings still within a 60-minute walk",
      text: "2,881 buildings (red) lose their hospital: deep water reaches the building or closes its route. The solid line is the area people can still walk.",
      walk: 1,
      flood: 1,
      focus: 0,
    },
    {
      title: "Dry, but cut off",
      label: "cut-off buildings outside the deep water",
      text: "1,311 of the 2,881 buildings are outside the deep water, so a flood map alone would miss them. Some have shallow water around them, but what they lose is the way out.",
      walk: 1,
      flood: 1,
      focus: 1,
    },
  ];

  const now = { walk: calm ? 1 : 0, flood: 0, focus: 0 };
  let tween = null;
  let step = 0;
  let playing = false;
  let data = null;
  let view = { x: 0, y: 0, k: 1 };
  let base = view;
  let zoomed = 1;
  let W = 0;
  let H = 0;
  let dpr = 1;
  let visible = true;
  let started = false;
  let dirty = true;
  let lastFrame = 0;

  const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const words = (s) => new Uint16Array(bytes(s).buffer);

  function roadPath(flat) {
    const path = new Path2D();
    for (let i = 0; i < flat.length;) {
      const n = flat[i++];
      for (let j = 0; j < n; j++, i += 2) j ? path.lineTo(flat[i], flat[i + 1]) : path.moveTo(flat[i], flat[i + 1]);
    }
    return path;
  }

  function ringPath(rings) {
    const path = new Path2D();
    rings.forEach((r) => {
      for (let i = 0; i < r.length; i += 2) i ? path.lineTo(r[i], r[i + 1]) : path.moveTo(r[i], r[i + 1]);
      path.closePath();
    });
    return path;
  }

  function prepare(raw) {
    const n = raw.count;
    const xy = words(raw.xy);
    const d = {
      n,
      xy,
      normal: bytes(raw.normal),
      flood: bytes(raw.flood),
      wet: bytes(raw.wet),
      minor: roadPath(words(raw.roads)),
      major: roadPath(words(raw.major)),
      reachNormal: ringPath(raw.reachNormal),
      reachFlood: ringPath(raw.reachFlood),
      hospitals: raw.hospitals,
      on: new Float32Array(n), // when each light comes on
      change: new Float32Array(n), // when each light changes in the flood
    };

    // Order inside a band follows distance to the nearest hospital. It only paces the animation.
    const dist = new Float32Array(n);
    let far = 0;
    for (let i = 0; i < n; i++) {
      dist[i] = Math.min(...raw.hospitals.map((h) => Math.hypot(xy[2 * i] - h.xy[0], xy[2 * i + 1] - h.xy[1])));
      far = Math.max(far, dist[i]);
    }
    for (let b = 0; b < 5; b++) {
      const members = [];
      for (let i = 0; i < n; i++) if (d.normal[i] === b) members.push(i);
      members.sort((p, q) => dist[p] - dist[q]);
      members.forEach((i, r) => (d.on[i] = b === 4 ? 0 : (b + r / members.length) / 4));
    }
    for (let i = 0; i < n; i++) d.change[i] = RISEN + 0.03 + 0.33 * (1 - dist[i] / far);

    // Depth grid, drawn at twice its size with soft edges
    const g = raw.grid;
    const depth = bytes(g.depth);
    const w = g.nx * 2;
    const h = g.ny * 2;
    const fine = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      const gy = clamp((y - 0.5) / 2, 0, g.ny - 1.001);
      const y0 = gy | 0;
      for (let x = 0; x < w; x++) {
        const gx = clamp((x - 0.5) / 2, 0, g.nx - 1.001);
        const x0 = gx | 0;
        const fx = gx - x0;
        const fy = gy - y0;
        const a = depth[y0 * g.nx + x0] * (1 - fx) + depth[y0 * g.nx + x0 + 1] * fx;
        const b = depth[(y0 + 1) * g.nx + x0] * (1 - fx) + depth[(y0 + 1) * g.nx + x0 + 1] * fx;
        fine[y * w + x] = a * (1 - fy) + b * fy;
      }
    }
    const deep = Array.from(depth.filter((v) => v >= 50)).sort((p, q) => q - p);
    d.level = (share) => (share <= 0 ? 256 : deep[Math.min(deep.length - 1, Math.floor(share * deep.length))]);
    d.water = { w, h, fine, cell: g.cell / 2, ox: g.ox, canvas: Object.assign(document.createElement("canvas"), { width: w, height: h }) };
    d.water.ctx = d.water.canvas.getContext("2d");
    d.water.image = d.water.ctx.createImageData(w, h);
    return d;
  }

  function paintWater(time) {
    const { w, h, fine, image } = data.water;
    const share = clamp(now.flood / RISEN, 0, 1);
    const level = data.level(share);
    const shallow = clamp((share - 0.75) / 0.25, 0, 1);
    const px = new Uint32Array(image.data.buffer);
    const wave = calm ? 0 : time / 900;
    const ripple = new Float32Array(64);
    for (let i = 0; i < 64; i++) ripple[i] = Math.sin((i / 64) * Math.PI * 2 + wave) * 4;
    for (let y = 0, i = 0; y < h; y++) {
      for (let x = 0; x < w; x++, i++) {
        const v = fine[i];
        if (v >= level) {
          const edge = v - level < 5 ? 1 : 0;
          const r = ripple[(x + (y >> 1)) & 63] + ripple[(2 * y - (x >> 1)) & 63];
          const dark = Math.min(60, (v - 50) * 0.5);
          const R = edge ? 78 : 44 - dark * 0.25 + r * 0.5;
          const G = edge ? 164 : 134 - dark * 0.7 + r;
          const B = edge ? 196 : 176 - dark * 0.5 + r;
          px[i] = ((edge ? 205 : 190) << 24) | (B << 16) | (G << 8) | (R < 0 ? 0 : R);
        } else if (v > 14 && shallow) {
          px[i] = ((62 * shallow) << 24) | (170 << 16) | (128 << 8) | 60;
        } else px[i] = 0;
      }
    }
    data.water.ctx.putImageData(image, 0, 0);
  }

  function world() {
    ctx.setTransform(dpr * view.k, 0, 0, dpr * view.k, dpr * (W / 2 - view.x * view.k), dpr * (H / 2 - view.y * view.k));
  }
  const screen = (x, y) => [W / 2 + (x - view.x) * view.k, H / 2 + (y - view.y) * view.k];

  function draw(time) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#0b1a17";
    ctx.fillRect(0, 0, W, H);

    world();
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#1d332d";
    ctx.lineWidth = 0.8 / view.k;
    ctx.stroke(data.minor);
    ctx.strokeStyle = "#2f4b43";
    ctx.lineWidth = 1.3 / view.k;
    ctx.stroke(data.major);

    const reach = clamp((now.flood - RISEN) / 0.35, 0, 1);
    ctx.fillStyle = "#ffdc8c";
    ctx.globalAlpha = 0.045 * now.walk * (1 - reach);
    ctx.fill(data.reachNormal);
    ctx.globalAlpha = 0.07 * reach;
    ctx.fill(data.reachFlood);

    if (now.flood > 0) {
      paintWater(time);
      ctx.globalAlpha = 1 - 0.45 * now.focus;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(data.water.canvas, data.water.ox, 0, data.water.w * data.water.cell, data.water.h * data.water.cell);
    }

    ctx.globalAlpha = clamp(now.walk * 3 - 2, 0, 1) * (0.75 - 0.35 * reach);
    ctx.strokeStyle = "#fff6d8";
    ctx.lineWidth = 1.2 / view.k;
    ctx.setLineDash([5 / view.k, 5 / view.k]);
    ctx.stroke(data.reachNormal);
    ctx.setLineDash([]);
    ctx.globalAlpha = reach * 0.95;
    ctx.lineWidth = 1.8 / view.k;
    ctx.stroke(data.reachFlood);

    drawLights();
    drawLabels(time);
  }

  function drawLights() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const groups = { 0: [], 1: [], 2: [], 3: [], 4: [], off: [], lost: [], lostWet: [], flash: [] };
    const counts = [0, 0, 0, 0, 0];
    for (let i = 0; i < data.n; i++) {
      const p = screen(data.xy[2 * i], data.xy[2 * i + 1]);
      const a = data.normal[i];
      const b = data.flood[i];
      let key;
      if (a < 4 && data.on[i] > now.walk) key = "off";
      else if (now.flood >= data.change[i]) {
        const lost = a < 4 && b === 4;
        counts[b]++;
        if (lost) key = now.flood - data.change[i] < 0.03 && now.flood < 1 ? "flash" : data.wet[i] ? "lostWet" : "lost";
        else key = b;
      } else {
        counts[a]++;
        key = a;
      }
      if (p[0] > -8 && p[1] > -8 && p[0] < W + 8 && p[1] < H + 8) groups[key].push(p);
    }
    const s = clamp(1.25 * Math.sqrt(view.k / base.k) * (W < 620 ? 0.95 : 1.15), 1, 5);
    const put = (list, colour, size, alpha) => {
      if (alpha <= 0.01) return;
      ctx.fillStyle = colour;
      ctx.globalAlpha = alpha;
      for (const [x, y] of list) ctx.fillRect(x - size / 2, y - size / 2, size, size);
    };
    const hush = 1 - 0.78 * now.focus;
    put(groups.off, "#33463f", s, 0.8);
    put(groups[4], LIGHT[4], s, 0.9 * hush);
    ctx.globalCompositeOperation = "lighter";
    for (let b = 0; b < 3; b++) put(groups[b], LIGHT[b], s * 3.6, 0.045 * hush);
    ctx.globalCompositeOperation = "source-over";
    for (let b = 3; b >= 0; b--) put(groups[b], LIGHT[b], s, 0.95 * hush);
    put(groups.lostWet, LOST, s * 4, 0.1 * hush);
    put(groups.lostWet, LOST, s * 1.35, now.focus ? 1 - 0.65 * now.focus : 1);
    put(groups.lost, LOST, s * (4 + 2 * now.focus), 0.1 + 0.07 * now.focus);
    put(groups.lost, now.focus > 0.5 ? "#ff8a63" : LOST, s * (1.35 + 0.5 * now.focus), 1);
    put(groups.flash, "#ffffff", s * 2.2, 1);
    ctx.globalAlpha = 1;
    panel(counts);
  }

  function tag(text, x, y, opts = {}) {
    ctx.font = (opts.italic ? "italic " : "") + (opts.weight || 500) + " " + (opts.size || 12) + "px Roboto, system-ui, sans-serif";
    ctx.textAlign = opts.align || "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(11,26,23,.88)";
    ctx.strokeText(text, x, y);
    ctx.fillStyle = opts.colour || "#f4f1e7";
    ctx.fillText(text, x, y);
  }

  function drawLabels(time) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const [mx, my] = screen(2050, 5080);
    const small = W < 620;
    tag("Musile di Piave", mx, my, { size: small ? 11 : 13, italic: true, colour: "#a9bdb4" });
    tag("not in the building data", mx, my + 16, { size: small ? 10 : 11, italic: true, colour: "#a9bdb4" });
    data.hospitals.forEach((h, i) => {
      const [x, y] = screen(...h.xy);
      if (!calm) {
        const t = (((time / 2600 + i * 0.5) % 1) + 1) % 1;
        ctx.globalAlpha = (1 - t) * 0.6;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, 9 + t * 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1e3b30";
      ctx.fillRect(x - 1.75, y - 5.5, 3.5, 11);
      ctx.fillRect(x - 5.5, y - 1.75, 11, 3.5);
      if (small && zoomed < 1.5) return;
      if (i === 0) tag("Ospedale di San Donà", x + 15, y - 9, { align: "left", weight: 600 });
      else tag("Casa di Cura Rizzola", x - 15, y + 9, { align: "right", weight: 600 });
    });
  }

  const bars = Array.from(root.querySelectorAll("[data-band]"));
  const biggest = 6300;
  let shown = "";
  function panel(counts) {
    const inside = counts[0] + counts[1] + counts[2] + counts[3];
    const key = counts.join() + step;
    if (key === shown) return;
    shown = key;
    $(".fm-count").textContent = fmt(step === 3 ? 1311 : inside);
    bars.forEach((el, b) => {
      el.querySelector("i").style.transform = "scaleX(" + Math.min(1, counts[b] / biggest) + ")";
      el.querySelector("b").textContent = fmt(counts[b]);
    });
  }

  function describe(index) {
    step = index;
    shown = "";
    const s = STEPS[index];
    $(".fm-step").textContent = index + 1 + " / 4";
    $(".fm-title").textContent = s.title;
    $(".fm-label").textContent = s.label;
    $(".fm-text").textContent = s.text;
    root.querySelectorAll("[data-step]").forEach((el, i) => el.setAttribute("aria-pressed", String(i === index)));
  }

  function go(index, thenPlay) {
    started = true;
    const s = STEPS[index];
    const from = { ...now };
    if (index === 0 && !calm) from.walk = 0;
    if (index === 1 && from.flood >= RISEN) from.flood = 0;
    if (index === 2 && from.flood >= 1 && step !== 3) from.flood = RISEN;
    from.walk = index === 0 ? from.walk : 1;
    describe(index);
    playing = !!thenPlay;
    label();
    const length = calm ? 1 : [4200, 4200, 3600, 1100][index];
    tween = { from, to: s, t0: performance.now(), length, index };
    dirty = true;
  }

  function label() {
    const el = $(".fm-play");
    el.textContent = playing ? "Pause" : step === 3 ? "Replay the story" : "Play the story";
  }

  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const slider = $("input[type=range]");
  let hold = 0;

  function tick(time) {
    requestAnimationFrame(tick);
    if (!data || !visible) return;
    if (tween) {
      const t = clamp((time - tween.t0) / tween.length, 0, 1);
      const e = tween.index === 0 || tween.index === 1 ? t : ease(t);
      ["walk", "flood", "focus"].forEach((k) => (now[k] = tween.from[k] + (tween.to[k] - tween.from[k]) * e));
      slider.value = Math.round(now.flood * 100);
      dirty = true;
      if (t >= 1) {
        tween = null;
        hold = time + 2600;
      }
    } else if (playing && time > hold) {
      if (step < 3) go(step + 1, true);
      else {
        playing = false;
        label();
      }
    }
    const idle = !calm && time - lastFrame > 70;
    if (dirty || idle) {
      dirty = false;
      lastFrame = time;
      draw(time);
    }
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = box.width;
    H = box.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    // Frame the area that is reachable on an ordinary day, clear of the text panel
    const x0 = 850;
    const x1 = 5420;
    const y0 = 1900;
    const y1 = 6530;
    const side = W >= 900 ? 330 : 0;
    const k = Math.min((W - side) / (x1 - x0), H / (y1 - y0));
    base = { k, x: (x0 + x1) / 2 - side / 2 / k, y: (y0 + y1) / 2 };
    view = { ...base };
    zoomed = 1;
    dirty = true;
  }

  function zoom(factor, sx = W / 2, sy = H / 2) {
    const next = clamp(zoomed * factor, 1, 12);
    const wx = view.x + (sx - W / 2) / view.k;
    const wy = view.y + (sy - H / 2) / view.k;
    zoomed = next;
    if (next === 1) view = { ...base };
    else {
      const k = base.k * next;
      view = { k, x: wx - (sx - W / 2) / k, y: wy - (sy - H / 2) / k };
    }
    canvas.style.touchAction = next > 1 ? "none" : "pan-y";
    canvas.style.cursor = next > 1 ? "grab" : "";
    dirty = true;
  }

  const tip = $(".fm-tip");
  function hover(sx, sy) {
    let best = -1;
    let near = 11 * 11;
    for (let i = 0; i < data.n; i++) {
      const [x, y] = screen(data.xy[2 * i], data.xy[2 * i + 1]);
      const q = (x - sx) ** 2 + (y - sy) ** 2;
      if (q < near) {
        near = q;
        best = i;
      }
    }
    if (best < 0) {
      tip.hidden = true;
      return;
    }
    const a = data.normal[best];
    const b = data.flood[best];
    tip.replaceChildren();
    const add = (name, value) => {
      const row = document.createElement("span");
      row.append(name + " ", Object.assign(document.createElement("strong"), { textContent: value }));
      tip.append(row);
    };
    add("Normal day", BANDS[a]);
    add("Flood", data.wet[best] ? "in deep water" : BANDS[b]);
    if (a < 4 && b === 4 && !data.wet[best]) add("", "Outside the deep water, but cut off");
    tip.hidden = false;
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    tip.style.left = clamp(sx + 14, 4, W - tw - 4) + "px";
    tip.style.top = clamp(sy - th - 12, 4, H - th - 4) + "px";
  }

  function wire() {
    const at = (e) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const fingers = new Map();
    canvas.addEventListener("pointerdown", (e) => {
      fingers.set(e.pointerId, at(e));
      if (zoomed > 1) canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      const p = at(e);
      const was = fingers.get(e.pointerId);
      if (was && zoomed > 1) {
        const others = [...fingers.entries()].filter(([id]) => id !== e.pointerId);
        if (others.length) {
          const o = others[0][1];
          zoom(Math.hypot(p[0] - o[0], p[1] - o[1]) / (Math.hypot(was[0] - o[0], was[1] - o[1]) || 1), (p[0] + o[0]) / 2, (p[1] + o[1]) / 2);
        } else {
          view = { ...view, x: view.x - (p[0] - was[0]) / view.k, y: view.y - (p[1] - was[1]) / view.k };
          dirty = true;
        }
        fingers.set(e.pointerId, p);
        tip.hidden = true;
      } else if (!tween) hover(...p);
    });
    ["pointerup", "pointercancel"].forEach((type) =>
      canvas.addEventListener(type, (e) => {
        fingers.delete(e.pointerId);
        if (e.pointerType === "touch" && type === "pointerup") hover(...at(e));
      })
    );
    canvas.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "touch") tip.hidden = true;
    });
    canvas.addEventListener("dblclick", (e) => zoom(2, ...at(e)));
    root.querySelectorAll("[data-zoom]").forEach((el) => el.addEventListener("click", () => zoom(el.dataset.zoom === "in" ? 1.7 : 1 / 1.7)));
    root.querySelectorAll("[data-step]").forEach((el, i) => el.addEventListener("click", () => go(i, false)));
    $(".fm-play").addEventListener("click", () => {
      if (playing) {
        playing = false;
        label();
      } else go(step === 3 || step === 0 ? 0 : step + 1, true);
    });
    slider.addEventListener("input", () => {
      started = true;
      tween = null;
      playing = false;
      Object.assign(now, { walk: 1, focus: 0, flood: slider.value / 100 });
      describe(now.flood === 0 ? 0 : now.flood <= RISEN ? 1 : 2);
      label();
      dirty = true;
    });
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (entry.intersectionRatio > 0.35 && !started) {
          started = true;
          go(0, !calm);
        }
      },
      { threshold: [0, 0.36] }
    ).observe(canvas);
  }

  fetch(root.dataset.src)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
    .then((raw) => {
      data = prepare(raw);
      root.classList.add("is-ready");
      describe(0);
      resize();
      wire();
      requestAnimationFrame(tick);
    })
    .catch(() => {
      $(".fm-loading").textContent = "The map could not load. The table below has the same results.";
    });
})();
