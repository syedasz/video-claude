// Lightweight preview player for the HyperFrames composition (preview only — not used when rendering).
// Mirrors what the HyperFrames runtime does: drives the GSAP timeline from a clock, shows clips inside
// their data-start/data-duration window, and keeps <video>/<audio> in sync with data-media-start.
(function () {
  const stage = document.getElementById("stage");
  const id = stage.dataset.compositionId;
  const DUR = parseFloat(stage.dataset.duration);
  const tl = window.__timelines[id];
  const timed = [...stage.querySelectorAll("[data-start]")].filter(el => el !== stage);
  const media = timed.filter(el => el.tagName === "VIDEO" || el.tagName === "AUDIO");
  media.forEach(m => { m.preload = "auto"; m.volume = Math.min(1, parseFloat(m.dataset.volume || "1")); });
  media.forEach(m => m.addEventListener("error", () => { m.dataset.missing = "1"; }));

  let t = 0, playing = false, last = 0;
  const ui = document.getElementById("ui"), btn = document.getElementById("play"),
        bar = document.getElementById("bar"), tc = document.getElementById("tc"),
        big = document.getElementById("bigplay");

  function fit() {
    const pad = 110, s = Math.min((innerHeight - pad) / 1920, (innerWidth - 20) / 1080);
    stage.style.transform = `scale(${s})`; stage.style.transformOrigin = "top left";
    const wrap = document.getElementById("wrap");
    wrap.style.width = 1080 * s + "px"; wrap.style.height = 1920 * s + "px";
  }
  addEventListener("resize", fit); fit();

  function apply(force) {
    tl.seek(t, false);
    for (const el of timed) {
      const s = parseFloat(el.dataset.start), d = parseFloat(el.dataset.duration);
      const on = t >= s && t < s + d;
      if (el.tagName !== "AUDIO") el.style.visibility = on ? "visible" : "hidden";
      if (el.tagName === "VIDEO" || el.tagName === "AUDIO") {
        if (el.dataset.missing) continue;
        const target = parseFloat(el.dataset.mediaStart || "0") + (t - s);
        if (on) {
          if (force || Math.abs(el.currentTime - target) > 0.2) { try { el.currentTime = target; } catch (e) {} }
          if (playing && el.paused) el.play().catch(() => {});
          if (!playing && !el.paused) el.pause();
        } else if (!el.paused) el.pause();
      }
    }
    bar.value = (t / DUR) * 1000;
    tc.textContent = t.toFixed(2) + " / " + DUR.toFixed(2) + " s";
  }

  function loop(now) {
    if (playing) {
      t += (now - last) / 1000; last = now;
      if (t >= DUR) { t = DUR; playing = false; btn.textContent = "▶"; media.forEach(m => m.pause()); }
      apply(false);
    }
    requestAnimationFrame(loop);
  }
  function play() {
    if (t >= DUR - 0.01) t = 0;
    playing = true; last = performance.now(); btn.textContent = "❚❚"; big.style.display = "none"; apply(true);
  }
  function pause() { playing = false; btn.textContent = "▶"; media.forEach(m => m.pause()); }
  btn.onclick = () => (playing ? pause() : play());
  big.onclick = play;
  document.getElementById("restart").onclick = () => { t = 0; apply(true); if (!playing) play(); };
  bar.oninput = () => { t = (bar.value / 1000) * DUR; apply(true); };
  addEventListener("keydown", e => { if (e.code === "Space") { e.preventDefault(); btn.click(); } });
  window.__seek = (x) => { t = x; apply(true); };
  apply(true); requestAnimationFrame(loop);
})();
