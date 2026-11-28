// FX: анимации и звуки. Каждый элемент с data-s="<тип>" имеет СВОЙ звук наведения/клика.
// Звуки синтезируются Web Audio (файлов нет), тихие, включаются после первого клика, кнопка 🔊 выключает.
(function () {
  var root = document.documentElement, body = document.body;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  function get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // ======================= ЗВУК =======================
  var ctx = null, master = null, soundOn = get("sound", "on") === "on";
  function ac() {
    if (!ctx) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination); }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function ok() { return soundOn && ctx && ctx.state === "running"; }
  // базовые кирпичики
  function osc(f, o) {
    if (!ok()) return; o = o || {};
    var t = ctx.currentTime + (o.at || 0), d = o.dur || 0.12, g = ctx.createGain(), s = ctx.createOscillator();
    s.type = o.type || "sine"; s.frequency.setValueAtTime(f, t);
    if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d);
    if (o.detune) s.detune.value = o.detune;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.vol || 0.05, t + (o.att || 0.006)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    var out = g;
    if (o.lp) { var fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = o.lp; g.connect(fl); out = fl; }
    s.connect(g); out.connect(master); s.start(t); s.stop(t + d + 0.05);
  }
  function noise(o) {
    if (!ok()) return; o = o || {};
    var t = ctx.currentTime + (o.at || 0), d = o.dur || 0.2, b = ctx.createBuffer(1, Math.max(1, ctx.sampleRate * d | 0), ctx.sampleRate), ch = b.getChannelData(0);
    for (var i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = o.ft || "bandpass"; f.Q.value = o.q || 1;
    f.frequency.setValueAtTime(o.f || 1000, t); if (o.fto) f.frequency.exponentialRampToValueAtTime(o.fto, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.vol || 0.08, t + (o.att || 0.01)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(f).connect(g).connect(master); s.start(t);
  }
  function seq(notes, step, o) { notes.forEach(function (f, i) { osc(f, Object.assign({}, o, { at: i * step })); }); }
  var PENTA = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
  var MAJOR = [262, 294, 330, 349, 392, 440, 494, 523, 587, 659];
  var MARIMBA = [392, 494, 587, 698, 784];
  var last = {};
  function throttle(name, ms) { var n = Date.now(); if (last[name] && n - last[name] < ms) return false; last[name] = n; return true; }

  var S = {
    // наведение — у каждого типа свой
    h_letter: function (i) { osc(PENTA[i % PENTA.length], { type: "triangle", dur: 0.35, vol: 0.05 }); osc(PENTA[i % PENTA.length] * 2, { dur: 0.25, vol: 0.015 }); },
    h_me: function () { noise({ f: 300, fto: 900, dur: 0.6, vol: 0.03, q: 0.6, att: 0.25 }); },
    h_phone: function () { seq([1320, 1760], 0.07, { dur: 0.08, vol: 0.03 }); },
    h_cta: function () { osc(500, { to: 900, dur: 0.12, type: "sine", vol: 0.04 }); },
    h_mq: function () { noise({ f: 2500, fto: 600, dur: 0.08, vol: 0.04, q: 3 }); },
    h_stat: function (i) { osc(1200 + i * 150, { type: "square", dur: 0.04, vol: 0.012, lp: 3000 }); },
    h_reel: function () { osc(90, { to: 50, dur: 0.18, vol: 0.12 }); },
    h_step: function (i) { osc(MAJOR[i % MAJOR.length] * 2, { type: "triangle", dur: 0.22, vol: 0.04 }); },
    h_pill: function () { noise({ f: 1800, dur: 0.03, vol: 0.05, q: 8 }); },
    h_tilev: function () { osc(180, { to: 360, dur: 0.15, type: "sawtooth", vol: 0.015, lp: 900 }); },
    h_tile: function () { noise({ ft: "highpass", f: 4000, dur: 0.06, vol: 0.03 }); },
    h_photo: function () { noise({ ft: "highpass", f: 2500, dur: 0.02, vol: 0.05 }); },
    h_card: function () { osc(2093, { dur: 0.5, vol: 0.02 }); osc(3136, { dur: 0.4, vol: 0.008, at: 0.02 }); },
    h_contact: function (i) { osc(MARIMBA[i % 5], { type: "sine", dur: 0.3, vol: 0.06, att: 0.002 }); osc(MARIMBA[i % 5] * 4, { dur: 0.05, vol: 0.01 }); },
    h_vid: function () { noise({ ft: "highpass", f: 6000, dur: 0.1, vol: 0.02 }); },
    h_plan: function () { noise({ f: 3000, dur: 0.015, vol: 0.06, q: 4 }); osc(140, { dur: 0.03, vol: 0.03 }); },
    h_ai: function () { seq([880, 660], 0.05, { type: "square", dur: 0.05, vol: 0.012, lp: 2500 }); },
    h_nav: function () { osc(3000, { dur: 0.02, vol: 0.015 }); },
    h_back: function () { osc(700, { to: 500, dur: 0.07, vol: 0.03 }); },
    h_ext: function () { osc(600, { to: 1200, dur: 0.06, vol: 0.02 }); },
    h_audio: function () { osc(330, { dur: 0.2, vol: 0.02, type: "triangle" }); },
    // клики — тоже все разные
    c_letter: function (i) { var f = PENTA[i % PENTA.length]; seq([f, f * 1.25, f * 1.5, f * 2], 0.04, { type: "triangle", dur: 0.4, vol: 0.04 }); },
    c_me: function () { noise({ ft: "highpass", f: 1500, dur: 0.04, vol: 0.12 }); noise({ ft: "highpass", f: 1200, dur: 0.06, vol: 0.08, at: 0.09 }); },
    c_phone: function () { seq([523, 659, 784], 0.06, { dur: 0.15, vol: 0.05 }); },
    c_cta: function () { osc(988, { dur: 0.08, type: "square", vol: 0.03, lp: 4000 }); osc(1319, { dur: 0.35, type: "square", vol: 0.03, lp: 4000, at: 0.08 }); },
    c_reel: function () { osc(80, { to: 1200, dur: 0.35, type: "sawtooth", vol: 0.03, lp: 2000 }); },
    c_pill: function (i) { var ch = [[262, 330, 392], [294, 370, 440], [330, 415, 494], [349, 440, 523]][i % 4]; ch.forEach(function (f) { osc(f, { type: "triangle", dur: 0.3, vol: 0.03 }); }); },
    c_card: function () { noise({ f: 800, fto: 3000, dur: 0.25, vol: 0.06, q: 0.8 }); },
    c_back: function () { osc(900, { to: 300, dur: 0.15, vol: 0.05 }); },
    c_contact: function () { osc(400, { to: 1600, dur: 0.2, vol: 0.05 }); noise({ f: 2000, fto: 6000, dur: 0.2, vol: 0.03 }); },
    c_ext: function () { osc(500, { to: 1500, dur: 0.18, type: "triangle", vol: 0.05 }); },
    c_logo: function () { osc(200, { to: 600, dur: 0.1, vol: 0.06 }); osc(600, { to: 250, dur: 0.25, vol: 0.05, at: 0.1 }); },
    c_nav: function () { osc(1500, { dur: 0.04, vol: 0.03 }); },
    c_step: function (i) { seq(MAJOR.slice(0, i + 2).map(function (f) { return f * 2; }), 0.035, { dur: 0.15, vol: 0.025 }); },
    c_stat: function () { osc(1800, { to: 2400, dur: 0.05, type: "square", vol: 0.015, lp: 3500 }); },
    c_tile: function () { noise({ f: 500, fto: 2000, dur: 0.18, vol: 0.05 }); },
    c_photo: function () { S.c_me(); },
    c_default: function () { osc(620, { to: 260, dur: 0.12, type: "triangle", vol: 0.05 }); },
    lang: function (up) { seq(up ? [660, 990] : [990, 660], 0.08, { dur: 0.12, vol: 0.04 }); },
    theme: function (up) { noise({ f: up ? 400 : 2400, fto: up ? 2400 : 400, dur: 0.45, vol: 0.12, q: 1.2, att: 0.12 }); },
    pop: function () { osc(380, { to: 900, dur: 0.16, vol: 0.06 }); },
    lbopen: function () { noise({ f: 600, fto: 4000, dur: 0.3, vol: 0.05 }); seq([1568, 2093, 2637], 0.04, { dur: 0.3, vol: 0.012 }); },
    lbclose: function () { noise({ f: 4000, fto: 600, dur: 0.25, vol: 0.04 }); },
    section: function (i) { osc([523, 587, 659, 698, 784, 880][i % 6] * 2, { dur: 0.6, vol: 0.012, att: 0.05 }); },
    tick: function () { osc(2600, { dur: 0.015, vol: 0.01 }); },
    drop: function () { osc(110, { to: 40, dur: 0.7, vol: 0.18 }); noise({ ft: "lowpass", f: 300, dur: 0.4, vol: 0.06 }); },
    win: function () { seq([523, 659, 784, 1047, 1319], 0.07, { type: "triangle", dur: 0.3, vol: 0.04 }); },
    horn: function () { [0, 0.22].forEach(function (a) { osc(420, { at: a, dur: 0.16, type: "square", vol: 0.04, lp: 1500 }); osc(530, { at: a, dur: 0.16, type: "square", vol: 0.03, lp: 1500 }); }); noise({ ft: "lowpass", f: 200, fto: 600, dur: 1.4, vol: 0.05, at: 0.3, att: 0.4 }); },
    sparkle: function () { for (var i = 0; i < 6; i++) osc(2000 + Math.random() * 2500, { at: i * 0.03, dur: 0.12, vol: 0.012 }); },
    key: function () { noise({ f: 2500, dur: 0.02, vol: 0.05, q: 5 }); },
    toast: function () { seq([784, 1047], 0.09, { dur: 0.15, vol: 0.03 }); },
    wave: function () { seq([392, 440, 523, 587, 659, 784], 0.09, { dur: 0.5, vol: 0.01, att: 0.05 }); },
    play: function () { seq([392, 523], 0.05, { dur: 0.1, vol: 0.04 }); },
    pause: function () { seq([523, 392], 0.05, { dur: 0.1, vol: 0.04 }); },
    page: function () { noise({ f: 300, fto: 1600, dur: 0.35, vol: 0.06, q: 0.7 }); }
  };
  window.SFX = { play: function (n, a) { if (S[n]) S[n](a); }, unlock: ac, osc: osc, noise: noise, seq: seq, on: function () { return ok(); }, enabled: function () { return soundOn; }, setOn: function (v) { soundOn = v; set("sound", v ? "on" : "off"); icons(); ac(); dispatchEvent(new Event("soundchange")); }, ctx: function () { return ctx; }, master: function () { return master; } };

  // ======================= ТОСТ =======================
  function toast(msg) {
    var el = document.createElement("div"); el.className = "toast"; el.textContent = msg; body.appendChild(el);
    S.toast(); setTimeout(function () { el.classList.add("bye"); }, 1800); setTimeout(function () { el.remove(); }, 2300);
  }
  var L = function (uz, ru) { return root.lang === "ru" ? ru : uz; };

  // ======================= ТЕМА / ЗВУК-КНОПКА =======================
  var thm = document.getElementById("thm"), snd = document.getElementById("snd");
  var SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  var ON = '<span class="bars"><i></i><i></i><i></i><i></i></span>';
  var OFF = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
  function icons() {
    if (thm) thm.innerHTML = root.dataset.theme === "light" ? MOON : SUN;
    if (snd) { snd.innerHTML = soundOn ? ON : OFF; snd.classList.toggle("off", !soundOn); }
  }
  icons();
  function toggleTheme(from) {
    var next = root.dataset.theme === "light" ? "dark" : "light";
    var r = (from || thm).getBoundingClientRect();
    root.style.setProperty("--vx", (r.left + r.width / 2) + "px"); root.style.setProperty("--vy", (r.top + r.height / 2) + "px");
    ac(); S.theme(next === "light");
    if (thm) { thm.classList.remove("spin"); void thm.offsetWidth; thm.classList.add("spin"); }
    var apply = function () { root.dataset.theme = next; set("theme", next); icons(); };
    if (document.startViewTransition && !reduce) document.startViewTransition(apply); else apply();
  }
  function toggleSound() { soundOn = !soundOn; set("sound", soundOn ? "on" : "off"); icons(); ac(); S.pop(); toast(soundOn ? L("Ovoz yoqildi 🔊", "Звук включён 🔊") : L("Ovoz o‘chirildi", "Звук выключен")); dispatchEvent(new Event("soundchange")); }
  if (thm) thm.addEventListener("click", function () { toggleTheme(thm); });
  if (snd) snd.addEventListener("click", toggleSound);

  // ======================= ИНТРО =======================
  var loader = document.getElementById("loader");
  var seen = false; try { seen = sessionStorage.getItem("intro") === "1"; } catch (e) {}
  if (loader) {
    if (reduce || seen) { loader.remove(); root.classList.add("ready"); }
    else {
      var num = loader.querySelector("b"), bar = loader.querySelector("i"), t0 = performance.now(), D = 1400, done = false, lastN = -1;
      var finish = function () {
        if (done) return; done = true; num.textContent = "100"; S.drop();
        loader.classList.add("out"); root.classList.add("ready"); try { sessionStorage.setItem("intro", "1"); } catch (e) {}
        setTimeout(function () { loader.remove(); }, 1000);
      };
      setTimeout(finish, D + 500);
      (function step(now) {
        var k = Math.min(1, (now - t0) / D), n = Math.round(100 * (1 - Math.pow(1 - k, 2)));
        num.textContent = n; if (bar) bar.style.transform = "scaleX(" + k + ")";
        if (n !== lastN && n % 10 === 0) S.tick(); lastN = n;
        if (k < 1 && !done) requestAnimationFrame(step); else finish();
      })(t0);
    }
  } else if (!window.GATE) root.classList.add("ready");

  // ======================= КУРСОР + ШЛЕЙФ =======================
  var dot, ring, label, mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  if (fine && !reduce) {
    root.classList.add("has-cur");
    dot = document.createElement("div"); dot.className = "cur";
    ring = document.createElement("div"); ring.className = "cur-ring"; label = document.createElement("span"); ring.appendChild(label);
    body.append(dot, ring);
    var trail = [];
    for (var i = 0; i < 8; i++) { var p = document.createElement("div"); p.className = "trail"; p.style.opacity = (1 - i / 8) * 0.5; body.appendChild(p); trail.push({ el: p, x: mx, y: my }); }
    addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY; dot.style.transform = "translate(" + mx + "px," + my + "px)";
    }, { passive: true });
    var looping = false;
    function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      var px = mx, py = my, moving = Math.abs(mx - rx) + Math.abs(my - ry) > 0.5;
      trail.forEach(function (tp) { tp.x += (px - tp.x) * 0.35; tp.y += (py - tp.y) * 0.35; tp.el.style.transform = "translate(" + tp.x + "px," + tp.y + "px)"; if (Math.abs(px - tp.x) > 0.5) moving = true; px = tp.x; py = tp.y; });
      if (moving) requestAnimationFrame(loop); else looping = false;
    }
    addEventListener("mousemove", function () { if (!looping) { looping = true; requestAnimationFrame(loop); } }, { passive: true });
    document.addEventListener("mouseover", function (e) {
      var el = e.target.closest("a, button, .tile, img[data-full], video, [data-s]");
      ring.classList.toggle("big", !!el);
      var lb = "";
      if (el) {
        if (el.matches(".tile.v, video, [data-s=reel], [data-s=vid]")) lb = "Play";
        else if (el.matches(".tile, img[data-full], [data-s=photo]")) lb = "View";
        else if (el.matches("[data-s=card]")) lb = "Open";
        else if (el.matches("[data-s=letter]")) lb = "Tap";
      }
      label.textContent = lb; ring.classList.toggle("lab", !!lb);
      ring.classList.toggle("inv", !!e.target.closest("img, video"));
    });
    addEventListener("mousedown", function () { ring.classList.add("down"); });
    addEventListener("mouseup", function () { ring.classList.remove("down"); });
  }

  // ======================= ЗВУК НАВЕДЕНИЯ/КЛИКА ПО ТИПАМ =======================
  function idx(el) { var i = +el.dataset.i; if (!isNaN(i)) return i; var p = el.parentNode; return p ? Array.prototype.indexOf.call(p.children, el) : 0; }
  document.addEventListener("mouseover", function (e) {
    if (!fine) return;
    var el = e.target.closest("[data-s], nav a, .lang button, .logo");
    if (!el || el._hov) return; el._hov = 1;
    el.addEventListener("mouseleave", function () { el._hov = 0; }, { once: true });
    var s = el.dataset.s || "nav", fn = S["h_" + s];
    if (fn && throttle("h", 45)) fn(idx(el));
  });
  document.addEventListener("click", function (e) {
    ac();
    if (e.target.closest("#snd, #thm, [data-f], [data-lang], img[data-full]")) {
      var lg = e.target.closest("[data-lang]"); if (lg) S.lang(lg.dataset.lang === "ru");
      var pf = e.target.closest("[data-f]"); if (pf) S.c_pill(idx(pf) - 1);
      return;
    }
    var el = e.target.closest("[data-s], a, button, .logo");
    if (!el) return;
    var s = el.classList.contains("logo") ? "logo" : (el.dataset.s || (el.closest("nav") ? "nav" : "default"));
    (S["c_" + s] || S.c_default)(idx(el));
    if (!fine && navigator.vibrate) { try { navigator.vibrate(8); } catch (x) {} }
    ripple(el, e);
  }, true);

  // ======================= RIPPLE =======================
  function ripple(el, e) {
    if (reduce || !el.getBoundingClientRect || el.matches('.l, .me, .phone, .tile, .gal figure')) return;
    var r = el.getBoundingClientRect(), c = document.createElement("span"); c.className = "ripple";
    var d = Math.max(r.width, r.height) * 2; c.style.width = c.style.height = d + "px";
    c.style.left = (e.clientX - r.left - d / 2) + "px"; c.style.top = (e.clientY - r.top - d / 2) + "px";
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.style.overflow = el.style.overflow || "hidden";
    el.appendChild(c); setTimeout(function () { c.remove(); }, 650);
  }

  // ======================= ДВОЙНОЙ КЛИК: ИСКРЫ =======================
  addEventListener("dblclick", function (e) {
    if (reduce || e.target.closest("video, iframe, input")) return;
    S.sparkle();
    for (var i = 0; i < 14; i++) {
      var sp = document.createElement("i"); sp.className = "spark";
      var a = Math.PI * 2 * i / 14, d = 40 + Math.random() * 50;
      sp.style.left = e.clientX + "px"; sp.style.top = e.clientY + "px";
      sp.style.setProperty("--tx", Math.cos(a) * d + "px"); sp.style.setProperty("--ty", Math.sin(a) * d + "px");
      sp.style.background = ["var(--g1)", "var(--g2)", "var(--g3)"][i % 3];
      body.appendChild(sp); setTimeout(function (s) { s.remove(); }.bind(null, sp), 700);
    }
  });

  // ======================= ГОРЯЧИЕ КЛАВИШИ + ПАСХАЛКА «smart» =======================
  var typed = "";
  addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest("input, textarea")) return;
    var k = (e.key || "").toLowerCase(); ac();
    if (k === "t") { S.key(); toggleTheme(thm); }
    else if (k === "l") { S.key(); var other = document.querySelector('[data-lang]:not(.on)'); if (other) other.click(); }
    typed = (typed + k).slice(-5);
    if (typed === "smart") { carRun(); typed = ""; }
    if (k === "m" && e.shiftKey) toggleSound();
  });
  function carRun() {
    S.horn();
    var c = document.createElement("div"); c.className = "car"; c.innerHTML = '🚗<span>Smart Avto</span>'; body.appendChild(c);
    setTimeout(function () { c.remove(); }, 2600);
  }

  // ======================= СКРОЛЛ: прогресс, скос, наверх, конфетти =======================
  var bar2 = document.querySelector(".progress"), lastY = scrollY, skew = 0, celebrated = false;
  var up = document.createElement("button"); up.className = "totop"; up.setAttribute("aria-label", "Up"); up.dataset.s = "ext";
  up.innerHTML = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17"/><circle class="pr" cx="20" cy="20" r="17"/></svg><b>↑</b>';
  body.appendChild(up); up.addEventListener("click", function () { scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  var prc = up.querySelector(".pr");
  // отрисовка только когда реально скроллят (раньше крутилось каждый кадр)
  var ticking = false;
  function tick() {
    ticking = false;
    var h = document.documentElement.scrollHeight - innerHeight, k = h > 0 ? scrollY / h : 0;
    if (bar2) bar2.style.transform = "scaleX(" + k + ")";
    prc.style.strokeDashoffset = (107 * (1 - k)).toFixed(1);
    up.classList.toggle("show", scrollY > innerHeight);
    var v = scrollY - lastY; lastY = scrollY;
    if (fine) {
      skew += (Math.max(-12, Math.min(12, v * 0.35)) - skew) * 0.12;
      if (Math.abs(skew) < 0.05) skew = 0;
      root.style.setProperty("--skew", skew.toFixed(2) + "deg");
    }
    if (!celebrated && k > 0.985 && h > 600) { celebrated = true; confetti(); S.win(); }
    pipeTick();
    if (skew !== 0) req();
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }
  addEventListener("scroll", req, { passive: true }); addEventListener("resize", req, { passive: true }); req();
  function confetti() {
    if (reduce) return;
    for (var i = 0, N = fine ? 60 : 24; i < N; i++) {
      var c = document.createElement("i"); c.className = "conf";
      c.style.left = Math.random() * 100 + "vw"; c.style.background = ["#ffd23f", "#ff8a1f", "#ff4d3d", "#35d07f", "#6b3cff"][i % 5];
      c.style.setProperty("--r", (Math.random() * 720 - 360) + "deg"); c.style.setProperty("--x", (Math.random() * 200 - 100) + "px");
      c.style.animationDelay = Math.random() * 0.4 + "s"; c.style.animationDuration = 1.6 + Math.random() * 1.2 + "s";
      body.appendChild(c); setTimeout(function (n) { n.remove(); }.bind(null, c), 3400);
    }
  }

  // ======================= ПАЙПЛАЙН: линия рисуется при скролле =======================
  function pipeTick() {
    var pipe = document.querySelector(".pipe"); if (!pipe) return;
    var r = pipe.getBoundingClientRect(), k = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
    pipe.style.setProperty("--fill", k);
    $$(".step", pipe).forEach(function (s) { var sr = s.getBoundingClientRect(); s.classList.toggle("lit", sr.top < innerHeight * 0.6); });
  }

  // ======================= ВКЛАДКА: заголовок, когда ушёл =======================
  var baseTitle = document.title;
  document.addEventListener("visibilitychange", function () { document.title = document.hidden ? L("👀 Qaytib keling!", "👀 Возвращайтесь!") : baseTitle; });

  // ======================= ПРОСТОЙ: волна букв =======================
  var idleT;
  function idle() { clearTimeout(idleT); idleT = setTimeout(function () { var g = document.querySelector(".giant"); if (g && g.getBoundingClientRect().bottom > 0) { g.classList.remove("wave"); void g.offsetWidth; g.classList.add("wave"); S.wave(); } idle(); }, 15000); }
  ["mousemove", "keydown", "scroll", "touchstart"].forEach(function (ev) { addEventListener(ev, idle, { passive: true }); }); idle();

  // ======================= ТЕКСТ: печать, расшифровка, слова =======================
  function typeIn(el) {
    if (el._typed) return; el._typed = 1; var full = el.textContent, i = 0; el.textContent = ""; el.classList.add("caret");
    (function step() { el.textContent = full.slice(0, ++i); if (i % 2 === 0) S.key(); if (i < full.length) setTimeout(step, 28 + Math.random() * 40); else setTimeout(function () { el.classList.remove("caret"); }, 1200); })();
  }
  var GL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*";
  function scramble(el) {
    if (el._scr) return; el._scr = 1; var full = el.textContent, f = 0, total = 22;
    (function step() {
      var k = f / total;
      el.textContent = full.split("").map(function (ch, i) { return ch === " " || i < full.length * k ? ch : GL[Math.random() * GL.length | 0]; }).join("");
      if (++f <= total) requestAnimationFrame(function () { setTimeout(step, 30); }); else el.textContent = full;
    })();
  }
  function splitWords(el) {
    if (el.dataset.split) return; el.dataset.split = 1;
    var i = 0;
    el.innerHTML = el.innerHTML.split(/(<[^>]+>)/).map(function (part) {
      if (part.charAt(0) === "<") return part;
      return part.split(/(\s+)/).map(function (w) { return /^\s+$/.test(w) || !w ? w : '<span class="w"><span style="--d:' + (i++ * 0.05) + 's">' + w + "</span></span>"; }).join("");
    }).join("");
    el.classList.add("split");
  }
  function countUp(b) {
    var m = b.textContent.match(/^(~?)([\d.,]+)([KkM]?)(.*)$/); if (!m || b._c) return; b._c = 1;
    var n = parseFloat(m[2].replace(",", ".")), dec = (m[2].split(/[.,]/)[1] || "").length, t0 = performance.now(), lastV = "";
    if (m[4].indexOf(":") >= 0 || m[2].indexOf(":") >= 0) return;
    (function step(now) {
      var k = Math.min(1, (now - t0) / 1100), v = (n * (1 - Math.pow(1 - k, 3))).toFixed(dec);
      b.textContent = m[1] + v + m[3] + m[4]; if (v !== lastV && throttle("cnt", 60)) S.tick(); lastV = v;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  // ======================= ПИЛЮЛИ: бегущий индикатор + перетасовка =======================
  function movePill(btn) {
    var ind = document.querySelector(".pill-ind"); if (!ind || !btn) return;
    ind.style.width = btn.offsetWidth + "px"; ind.style.transform = "translateX(" + btn.offsetLeft + "px)";
  }
  function pill(btn) {
    movePill(btn);
    $$(".wall .tile").forEach(function (t, i) { if (t.hidden) return; t.classList.remove("shuf"); void t.offsetWidth; t.style.setProperty("--k", i); t.classList.add("shuf"); });
  }

  // ======================= АУДИО-ПЛЕЕР С ВИЗУАЛИЗАТОРОМ =======================
  function player(p) {
    var a = p.querySelector("audio"), btn = p.querySelector(".pp"), cv = p.querySelector("canvas"), g = cv.getContext("2d"), an = null, raf;
    function draw() {
      var w = cv.width, h = cv.height; g.clearRect(0, 0, w, h);
      var data = new Uint8Array(64); if (an) an.getByteFrequencyData(data);
      var st = getComputedStyle(root), c1 = st.getPropertyValue("--g1").trim() || "#ffd23f", c3 = st.getPropertyValue("--g3").trim() || "#ff4d3d";
      var grd = g.createLinearGradient(0, 0, w, 0); grd.addColorStop(0, c1); grd.addColorStop(1, c3); g.fillStyle = grd;
      for (var i = 0; i < 48; i++) {
        var v = an ? data[i] / 255 : 0.12 + 0.08 * Math.sin(Date.now() / 400 + i / 3);
        var bh = Math.max(4, v * h), x = i * (w / 48);
        g.fillRect(x + 2, (h - bh) / 2, w / 48 - 4, bh);
      }
      if (!a.paused) raf = requestAnimationFrame(draw);
    }
    draw();
    a.addEventListener("play", function () { cancelAnimationFrame(raf); draw(); });
    btn.addEventListener("click", function (e) {
      e.stopPropagation(); ac();
      if (!an && ctx) { try { var src = ctx.createMediaElementSource(a); an = ctx.createAnalyser(); an.fftSize = 128; src.connect(an); an.connect(ctx.destination); } catch (x) {} }
      if (a.paused) { a.play(); S.play(); btn.textContent = "❚❚"; p.classList.add("on"); } else { a.pause(); S.pause(); btn.textContent = "▶"; p.classList.remove("on"); }
    });
    a.addEventListener("ended", function () { btn.textContent = "▶"; p.classList.remove("on"); });
  }

  // ======================= ПОСЛЕ КАЖДОЙ ОТРИСОВКИ =======================
  function afterRender() {
    body.classList.remove("wipe"); void body.offsetWidth; if (!reduce) { body.classList.add("wipe"); clearTimeout(window._wipeT); window._wipeT = setTimeout(function () { body.classList.remove("wipe"); }, 750); }
    $$(".player").forEach(player);
    var sr = null;
    if (sr && "IntersectionObserver" in window) new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? sr.play().catch(function () {}) : sr.pause(); }); }).observe(sr);
    movePill(document.querySelector("[data-f].on"));
    if (reduce) return;
    $$(".block h2, .sec, .foot h2, .case h1, .huge").forEach(splitWords);
    var secN = 0;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; var el = e.target; el.classList.add("in"); io.unobserve(el);
        if (el.classList.contains("split")) S.section(secN++);
        if (el.matches(".sub, .kick")) scramble(el);
        if (el.matches("[data-count]")) countUp(el);
      });
    }, { threshold: 0.3 });
    $$(".split, .sub, .kick, [data-count]").forEach(function (el) { io.observe(el); });
    var role = document.querySelector("[data-type]"); if (role) setTimeout(function () { typeIn(role); }, root.classList.contains("ready") ? 300 : 2200);

    if (!fine) return;
    // 3D-наклон + блик
    $$(".tile, .card, .vids figure, .stats div, .aud div, .reel, .step, .gal figure").forEach(function (el) {
      el.classList.add("tilt");
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = "perspective(900px) rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 10) + "deg)";
        el.style.setProperty("--mx", (x + 0.5) * 100 + "%"); el.style.setProperty("--my", (y + 0.5) * 100 + "%");
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
    // магнитные кнопки
    $$(".btn, .links a, .ico, .pills button, .lang, .lnk, .totop").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.3 + "px," + (e.clientY - r.top - r.height / 2) * 0.4 + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
    // параллакс hero + буквы тянутся к курсору
    var hero = document.querySelector(".hero2"), letters = $$(".giant .l"), rects = null, hraf = 0, lastE;
    if (hero) hero.addEventListener("mouseenter", function () { rects = null; });
    if (hero) hero.addEventListener("mousemove", function (ev) { lastE = ev; if (hraf) return; hraf = requestAnimationFrame(function () { hraf = 0; var e = lastE;
      if (!rects) rects = letters.map(function (l) { var r = l.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
      var x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      hero.style.setProperty("--px", x.toFixed(3)); hero.style.setProperty("--py", y.toFixed(3));
      letters.forEach(function (l, i) {
        var d = Math.hypot(e.clientX - rects[i].x, e.clientY - rects[i].y);
        l.style.setProperty("--near", Math.max(0, 1 - d / 400).toFixed(2));
      });
    }); });
    addEventListener("scroll", function () { rects = null; }, { passive: true });
    letters.forEach(function (l) { l.addEventListener("click", function () { l.classList.remove("spin"); void l.offsetWidth; l.classList.add("spin"); }); });
    // фото: вспышка при клике
    var me = document.querySelector(".me");
    if (me) me.addEventListener("click", function () { var f = document.createElement("div"); f.className = "flash"; body.appendChild(f); setTimeout(function () { f.remove(); }, 500); });
    // телефон: включить звук шоурила
    var ph = document.querySelector(".phone");

    // галерея: остальные тускнеют
    $$(".gal").forEach(function (g) {
      g.addEventListener("mouseover", function (e) { var f = e.target.closest("figure"); g.classList.toggle("focus", !!f); $$("figure", g).forEach(function (x) { x.classList.toggle("act", x === f); }); });
      g.addEventListener("mouseleave", function () { g.classList.remove("focus"); });
    });
  }
  window.FX = { afterRender: afterRender, pill: pill };

  // ======================= ТЕЛЕФОН =======================
  // наклон телефона двигает имя, фото и карточку (Android сразу; iPhone — после первого тапа и разрешения)
  if (!fine && !reduce) {
    var tiltOn = false;
    var tiltRaf = 0, tiltE = null;
    function onTilt(ev) {
      tiltE = ev; if (tiltRaf) return;
      tiltRaf = requestAnimationFrame(function () { tiltRaf = 0; applyTilt(tiltE); });
    }
    function applyTilt(e) {
      if (scrollY > innerHeight) return;
      var h = document.querySelector(".hero2"); if (!h || e.gamma == null) return;
      var x = Math.max(-1, Math.min(1, e.gamma / 30)) * 0.5, y = Math.max(-1, Math.min(1, (e.beta - 45) / 30)) * 0.5;
      h.style.setProperty("--px", x.toFixed(3)); h.style.setProperty("--py", y.toFixed(3));
    }
    function startTilt() {
      if (tiltOn) return; tiltOn = true;
      if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === "function") {
        DeviceOrientationEvent.requestPermission().then(function (r) { if (r === "granted") addEventListener("deviceorientation", onTilt); }).catch(function () {});
      } else addEventListener("deviceorientation", onTilt);
    }
    addEventListener("touchend", startTilt, { once: true, passive: true });
    // на телефоне буквы имени по очереди «подпрыгивают» после интро
    setTimeout(function () { var g = document.querySelector(".giant"); if (g) g.classList.add("wave"); }, 2600);
    // звук на iPhone работает только при выключенном беззвучном режиме — подсказка один раз
    setTimeout(function () { var s2 = false; try { s2 = sessionStorage.getItem("mhint") === "1"; sessionStorage.setItem("mhint", "1"); } catch (e) {} if (!s2) toast(L("Ovoz bilan: tegining 🔊", "Со звуком: коснитесь экрана 🔊")); }, 3200);
  }

  // подсказка горячих клавиш (один раз за визит, на ПК)
  if (fine) setTimeout(function () { var s = false; try { s = sessionStorage.getItem("keys") === "1"; sessionStorage.setItem("keys", "1"); } catch (e) {} if (!s) toast(L("T — tema · L — til · «smart» yozing 😉", "T — тема · L — язык · наберите «smart» 😉")); }, 4500);
})();
