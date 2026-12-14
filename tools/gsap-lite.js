/*
 * gsap-lite: a tiny, seek-only stand-in for GSAP used ONLY by tools/preview.py
 * when the real GSAP CDN can't be reached. It implements the subset that
 * index.html uses: timeline({paused}), to / from / fromTo / set, position
 * parameter, stagger, repeat + yoyo, and the eases power1-4, sine, expo, back,
 * elastic. The real HyperFrames render always uses real GSAP.
 */
(function () {
  function pw(p) {
    return {
      in: t => Math.pow(t, p),
      out: t => 1 - Math.pow(1 - t, p),
      inOut: t => (t < 0.5 ? Math.pow(2 * t, p) / 2 : 1 - Math.pow(2 * (1 - t), p) / 2),
    };
  }
  function parseEase(e) {
    if (e === undefined) e = "power1.out";
    if (typeof e === "function") return e;
    const m = String(e).match(/^(\w+)(?:\.(in|out|inOut))?(?:\(([^)]*)\))?$/);
    if (!m) return t => t;
    const name = m[1], dir = m[2] || "out";
    const args = m[3] ? m[3].split(",").map(Number) : [];
    if (name === "none" || name === "linear") return t => t;
    if (/^power\d$/.test(name)) return pw(+name.slice(5) + 1)[dir];
    if (name === "sine") return { in: t => 1 - Math.cos((t * Math.PI) / 2), out: t => Math.sin((t * Math.PI) / 2), inOut: t => -(Math.cos(Math.PI * t) - 1) / 2 }[dir];
    if (name === "expo") return { in: t => (t === 0 ? 0 : Math.pow(2, 10 * t - 10)), out: t => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)), inOut: t => (t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2) }[dir];
    if (name === "back") {
      const s = args.length ? args[0] : 1.70158;
      const i = t => (s + 1) * t * t * t - s * t * t;
      const o = t => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
      return { in: i, out: o, inOut: t => (t < 0.5 ? i(2 * t) / 2 : 0.5 + o(2 * t - 1) / 2) }[dir];
    }
    if (name === "elastic") {
      const a = Math.max(args[0] || 1, 1), p = args[1] || 0.3;
      const s = (p / (2 * Math.PI)) * Math.asin(1 / a);
      const o = t => (t === 0 || t === 1 ? t : a * Math.pow(2, -10 * t) * Math.sin(((t - s) * (2 * Math.PI)) / p) + 1);
      return { out: o, in: t => 1 - o(1 - t), inOut: t => (t < 0.5 ? (1 - o(1 - 2 * t)) / 2 : (1 + o(2 * t - 1)) / 2) }[dir];
    }
    return t => t;
  }

  const TF = { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotation: 0 };
  const RESERVED = new Set(["duration", "ease", "stagger", "repeat", "yoyo", "delay", "immediateRender", "overwrite"]);

  function targets(t) {
    if (t == null) return [];
    if (typeof t === "string") return Array.from(document.querySelectorAll(t));
    if (t instanceof Element) return [t];
    if (Array.isArray(t) || t instanceof NodeList) return Array.from(t);
    return []; // plain objects ({}) are only used to pad the duration
  }
  function state(el) {
    if (!el.__gl) {
      const cs = getComputedStyle(el);
      el.__gl = { base: { ...TF, opacity: parseFloat(cs.opacity) }, chain: {} };
    }
    return el.__gl;
  }
  function baseOf(el, prop) {
    const s = state(el);
    if (prop in s.chain) return s.chain[prop];
    if (prop in s.base) return s.base[prop];
    const v = parseFloat(getComputedStyle(el)[prop]);
    s.base[prop] = isNaN(v) ? 0 : v;
    return s.base[prop];
  }
  function resolve(v, cur) {
    if (typeof v === "string") {
      const m = v.match(/^([+-])=(-?[\d.]+)$/);
      if (m) return cur + (m[1] === "+" ? 1 : -1) * parseFloat(m[2]);
      return parseFloat(v);
    }
    return v;
  }

  function Timeline() {
    this.tweens = [];
    this._dur = 0;
  }
  Timeline.prototype._add = function (type, tgt, fromV, toV, pos) {
    const els = targets(tgt);
    const vars = toV || fromV || {};
    const dur = type === "set" ? 0 : vars.duration !== undefined ? vars.duration : 0.5;
    const ease = parseEase(vars.ease);
    const stagger = vars.stagger || 0;
    const repeat = vars.repeat || 0;
    const yoyo = !!vars.yoyo;
    let start = pos === undefined ? this._dur : typeof pos === "number" ? pos : this._dur;
    start += vars.delay || 0;
    const props = Object.keys(type === "from" ? fromV : toV).filter(k => !RESERVED.has(k));
    els.forEach((el, i) => {
      const st = state(el);
      const s0 = start + i * stagger;
      props.forEach(p => {
        const cur = baseOf(el, p);
        let f, t;
        if (type === "to" || type === "set") { f = cur; t = resolve(toV[p], cur); st.chain[p] = t; }
        else if (type === "from") { f = resolve(fromV[p], cur); t = cur; }
        else { f = resolve(fromV[p], cur); t = resolve(toV[p], cur); st.chain[p] = t; }
        this.tweens.push({ el, p, start: s0, dur, f, t, ease, repeat, yoyo });
      });
      this._dur = Math.max(this._dur, s0 + dur * (repeat + 1));
    });
    if (!els.length) this._dur = Math.max(this._dur, start + dur);
    return this;
  };
  Timeline.prototype.to = function (t, v, p) { return this._add("to", t, null, v, p); };
  Timeline.prototype.from = function (t, v, p) { return this._add("from", t, v, null, p); };
  Timeline.prototype.fromTo = function (t, f, v, p) { return this._add("fromTo", t, f, v, p); };
  Timeline.prototype.set = function (t, v, p) { return this._add("set", t, null, v || {}, p); };
  Timeline.prototype.duration = function () { return this._dur; };
  Timeline.prototype.play = Timeline.prototype.pause = function () { return this; };
  Timeline.prototype.time = Timeline.prototype.seek = function (time) {
    const groups = new Map();
    for (const tw of this.tweens) {
      const k = tw.el;
      if (!groups.has(k)) groups.set(k, {});
      const g = groups.get(k);
      (g[tw.p] = g[tw.p] || []).push(tw);
    }
    groups.forEach((byProp, el) => {
      const vals = {};
      for (const p in byProp) {
        const list = byProp[p].slice().sort((a, b) => a.start - b.start);
        let active = null;
        for (const tw of list) if (tw.start <= time + 1e-9) active = tw;
        if (!active) { vals[p] = list[0].f; continue; }
        const total = active.dur * (active.repeat + 1);
        let local = time - active.start;
        if (active.dur === 0 || local >= total) {
          const endsReversed = active.yoyo && active.repeat % 2 === 1;
          vals[p] = endsReversed ? active.f : active.t;
          continue;
        }
        const cycle = Math.floor(local / active.dur);
        let prog = (local - cycle * active.dur) / active.dur;
        if (active.yoyo && cycle % 2 === 1) prog = 1 - prog;
        vals[p] = active.f + (active.t - active.f) * active.ease(prog);
      }
      const s = el.__gl;
      s.now = Object.assign({}, s.base, s.now || {}, vals);
      const n = s.now;
      const sx = ("scaleX" in vals ? n.scaleX : 1) * n.scale, sy = ("scaleY" in vals ? n.scaleY : 1) * n.scale;
      el.style.transform = `translate(${n.x}px, ${n.y}px) rotate(${n.rotation}deg) scale(${sx}, ${sy})`;
      if ("opacity" in vals) el.style.opacity = n.opacity;
    });
    this._t = time;
    return this;
  };

  window.gsap = { timeline: () => new Timeline(), registerPlugin() {}, version: "lite" };
})();
