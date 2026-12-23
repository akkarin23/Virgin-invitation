/* Comp$ Rewards · Virgin Voyages 2027 invitation */
(function () {
  "use strict";
  var body = document.body;
  var gate = document.getElementById("gate");
  var btn = document.getElementById("openBtn");
  var hint = document.getElementById("gateHint");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touch = window.matchMedia("(hover: none)").matches;

  /* ---- envelope ---- */
  body.classList.add("locked");
  function ready() {
    btn.disabled = false;
    hint.textContent = touch ? "Tap the seal to open" : "Click the seal to open";
  }
  var heroImg = document.querySelector(".arch__slides img");
  if (heroImg && !heroImg.complete) {
    heroImg.addEventListener("load", function () { setTimeout(ready, 400); }, { once: true });
    heroImg.addEventListener("error", ready, { once: true });
    setTimeout(ready, 2500);
  } else {
    setTimeout(ready, 700);
  }
  function openInvite() {
    if (gate.classList.contains("open")) return;
    gate.classList.add("open");
    gate.setAttribute("aria-hidden", "true");
    setTimeout(function () {
      body.classList.remove("locked");
      body.classList.add("opened");
      startCountdown();
      document.getElementById("main").focus({ preventScroll: true });
    }, reduce ? 0 : 1100);
  }
  btn.addEventListener("click", openInvite);
  gate.addEventListener("click", function (e) { if (!btn.disabled && e.target !== btn) openInvite(); });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && !btn.disabled) openInvite();
  });
  document.getElementById("main").setAttribute("tabindex", "-1");

  /* ---- countdown to the first sailing: 7 March 2027, Miami ---- */
  var target = new Date("2027-03-07T16:00:00-05:00").getTime();
  var cells = {};
  ["d", "h", "m", "s"].forEach(function (k) { cells[k] = document.querySelector('[data-u="' + k + '"]'); });
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var left = Math.max(0, target - Date.now());
    var s = Math.floor(left / 1000);
    cells.d.textContent = Math.floor(s / 86400);
    cells.h.textContent = pad(Math.floor(s / 3600) % 24);
    cells.m.textContent = pad(Math.floor(s / 60) % 60);
    cells.s.textContent = pad(s % 60);
  }
  var started = false;
  function startCountdown() { if (started) return; started = true; tick(); setInterval(tick, 1000); }
  tick();

  /* ---- scroll reveals and number count-up ---- */
  function countUp(el) {
    var end = parseInt(el.getAttribute("data-count"), 10), t0 = null;
    if (reduce) return;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / 1200);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = "0";
    requestAnimationFrame(step);
  }
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        en.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- voyage rail arrows ---- */
  var rail = document.getElementById("rail");
  function by(dir) {
    var card = rail.querySelector(".voyage");
    var w = card ? card.getBoundingClientRect().width + 18 : 320;
    rail.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" });
  }
  document.querySelector(".rail__btn--prev").addEventListener("click", function () { by(-1); });
  document.querySelector(".rail__btn--next").addEventListener("click", function () { by(1); });

  /* ---- gold sparkles ---- */
  var cv = document.getElementById("sparkles");
  if (!cv || reduce || !cv.getContext) return;
  var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), W, H, dots = [];
  function size() {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(60, W * H / 22000));
    dots = [];
    for (var i = 0; i < n; i++) {
      dots.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + .4,
                  v: Math.random() * .25 + .08, p: Math.random() * 6.28, s: Math.random() * .02 + .01 });
    }
  }
  size();
  window.addEventListener("resize", size);
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      d.y -= d.v; d.p += d.s;
      if (d.y < -4) { d.y = H + 4; d.x = Math.random() * W; }
      var a = .25 + .55 * (0.5 + 0.5 * Math.sin(d.p));
      ctx.beginPath();
      ctx.fillStyle = "rgba(238,214,160," + a.toFixed(3) + ")";
      ctx.arc(d.x, d.y, d.r, 0, 6.283);
      ctx.fill();
      if (d.r > 1.5) {
        ctx.fillStyle = "rgba(238,214,160," + (a * .35).toFixed(3) + ")";
        ctx.fillRect(d.x - d.r * 3, d.y - .3, d.r * 6, .6);
        ctx.fillRect(d.x - .3, d.y - d.r * 3, .6, d.r * 6);
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
