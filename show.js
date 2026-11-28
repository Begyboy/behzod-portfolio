// Кинематографичный вход + закреплённая сцена «что я умею» (навык → инструмент → живая демо).
(function () {
  var root = document.documentElement, body = document.body;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function lg() { var l = root.lang; if (!l || l === "uz") { try { l = localStorage.getItem("lang") || "uz"; } catch (e) { l = "uz"; } } return l === "ru" ? "ru" : "uz"; }
  function T(o) { return o && typeof o === "object" ? o[lg()] || o.uz : o; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  // ---------- звук (движок из fx.js, грузится позже — берём лениво) ----------
  function X() { return window.SFX || {}; }
  function o(f, p) { var s = X(); if (s.osc) s.osc(f, p); }
  function n(p) { var s = X(); if (s.noise) s.noise(p); }
  var SC = [262, 330, 392, 494, 587, 659, 784, 988];
  var snd = {
    whoosh: function () { n({ f: 180, fto: 3200, dur: 0.45, vol: 0.07, q: 0.8, att: 0.15 }); },
    out: function () { n({ f: 2800, fto: 250, dur: 0.3, vol: 0.04, q: 0.8 }); },
    hit: function () { o(72, { to: 32, dur: 0.9, vol: 0.25 }); n({ ft: "lowpass", f: 500, dur: 0.5, vol: 0.1 }); o(36, { dur: 1.2, vol: 0.12, type: "sine" }); },
    rise: function (d) { o(55, { to: 220, dur: d, type: "sawtooth", vol: 0.035, lp: 700, att: d * 0.85 }); n({ f: 300, fto: 6000, dur: d, vol: 0.035, q: 0.6, att: d * 0.9 }); },
    note: function (i) { var f = SC[i % SC.length]; o(f, { type: "triangle", dur: 0.6, vol: 0.05 }); o(f * 1.5, { dur: 0.5, vol: 0.02, at: 0.06 }); },
    key: function () { n({ f: 2200 + Math.random() * 1800, dur: 0.02, vol: 0.035, q: 5 }); },
    blip: function (i) { o(700 + (i || 0) * 110, { type: "square", dur: 0.03, vol: 0.012 }); },
    glitch: function () { n({ ft: "highpass", f: 3000, dur: 0.08, vol: 0.05 }); o(1800, { type: "square", to: 300, dur: 0.06, vol: 0.015 }); },
    shimmer: function () { [1568, 2093, 2637, 3136, 4186].forEach(function (f, i) { o(f, { dur: 0.7, vol: 0.012, at: i * 0.05 }); }); },
    kick: function () { o(120, { to: 45, dur: 0.18, vol: 0.12 }); }
  };

  // ---------- фоновая музыка (пианино, бесшовный повтор) ----------
  var BG = { buf: null, src: null, gain: null, want: false, vol: 0.11 };
  function bgVol(v) { BG.vol = v; if (BG.gain) BG.gain.gain.setTargetAtTime(v, X().ctx().currentTime, 0.8); }
  function bgStart() {
    var s = X(), ctx = s.ctx && s.ctx(); if (!ctx || !(s.enabled && s.enabled())) return;
    if (BG.done) return; BG.want = true; if (BG.src) return;
    var go = function () { if (BG.src || !BG.want) return; var g = ctx.createGain(), src = ctx.createBufferSource();
      g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(BG.vol, ctx.currentTime + 2.5); g.connect(s.master());
      src.buffer = BG.buf; src.connect(g); src.onended = function () { if (BG.src === src) { BG.src = null; BG.done = true; } }; src.start(); BG.src = src; BG.gain = g; };
    if (BG.buf) go(); else fetch("assets/bg/piano.mp3").then(function (r) { return r.arrayBuffer(); })
      .then(function (a) { return new Promise(function (res, rej) { ctx.decodeAudioData(a, res, rej); }); })
      .then(function (b) { BG.buf = b; go(); }).catch(function () {});
  }
  function bgStop() { BG.want = false; if (!BG.src) return; var c = X().ctx(), g = BG.gain, src = BG.src; BG.src = null;
    g.gain.setTargetAtTime(0.0001, c.currentTime, 0.3); setTimeout(function () { try { src.stop(); } catch (e) {} }, 1500); }
  function bgDuck(on) { if (BG.gain) BG.gain.gain.setTargetAtTime(on ? 0.02 : BG.vol, X().ctx().currentTime, 0.4); }
  addEventListener("soundchange", function () { var s = X(); if (s.enabled && s.enabled()) bgStart(); else bgStop(); });
  // повторный визит без входа: музыка стартует с первого касания/клика
  function firstTouch() { ["pointerdown", "keydown", "touchstart"].forEach(function (e) { removeEventListener(e, firstTouch, true); });
    if (!window.GATE || !document.getElementById("gate")) { var s = X(); if (s.unlock) s.unlock(); bgStart(); } }
  ["pointerdown", "keydown", "touchstart"].forEach(function (e) { addEventListener(e, firstTouch, true); });

  // ---------- «бип-бип, Smart Avto» + вспышка фар ----------
  var BIP = { buf: null, busy: false, auto: false };
  function bipSound() {
    var s = X(), ctx = s.ctx && s.ctx(); if (!ctx || !(s.enabled && s.enabled())) return;
    var play = function () { var g = ctx.createGain(), src = ctx.createBufferSource(); g.gain.value = 0.9; g.connect(s.master()); src.buffer = BIP.buf; src.connect(g); src.start();
      bgDuck(true); setTimeout(function () { bgDuck(false); }, 2500); };
    if (BIP.buf) play(); else fetch("assets/bg/bipbip.mp3").then(function (r) { return r.arrayBuffer(); })
      .then(function (a) { return new Promise(function (res, rej) { ctx.decodeAudioData(a, res, rej); }); }).then(function (b) { BIP.buf = b; play(); }).catch(function () {});
  }
  function smartAvto() {
    if (BIP.busy || reduce) return; BIP.busy = true; bipSound();
    var h = document.createElement("div"); h.className = "headl"; h.innerHTML = "<i></i><i></i>"; body.appendChild(h);
    var own = document.getElementById("own");
    setTimeout(function () { if (own) own.classList.add("lit"); }, 550);
    setTimeout(function () { h.remove(); }, 1600);
    setTimeout(function () { if (own) own.classList.remove("lit"); BIP.busy = false; }, 3200);
  }
  document.addEventListener("click", function (e) { if (e.target.closest('a[href="#own"], .ownhead')) setTimeout(smartAvto, 350); });

  // ---------- таймеры, которые можно разом отменить ----------
  function Timeline() { var ids = [], raf = []; return {
    at: function (ms, fn) { ids.push(setTimeout(fn, ms)); },
    every: function (ms, fn) { ids.push(setInterval(fn, ms)); },
    frame: function (fn) { var on = true, id; raf.push(function () { on = false; cancelAnimationFrame(id); }); (function loop(t) { if (!on) return; if (fn(t) !== false) id = requestAnimationFrame(loop); })(performance.now()); },
    clear: function () { ids.forEach(function (i) { clearTimeout(i); clearInterval(i); }); raf.forEach(function (f) { f(); }); ids = []; raf = []; }
  }; }
  function count(el, to, ms, tl, suf) {
    var t0 = performance.now(), dec = to < 100 && to % 1 ? 1 : 0, last = -1;
    tl.frame(function (t) { var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3), v = to * e;
      el.textContent = v.toFixed(dec) + (suf || ""); var step = Math.floor(k * 12); if (step !== last) { last = step; snd.blip(step % 8); } return k < 1; });
  }
  function split(text) { return text.split(" ").map(function (w) { return '<span class="wd' + (/\d/.test(w) ? " hl" : "") + '">' + w.split("").map(function (c, i) { return '<span class="ch" style="--c:' + i + '">' + c + "</span>"; }).join("") + "</span>"; }).join(" "); }

  // ======================= ВХОД (gate) =======================
  var seen = false; try { seen = sessionStorage.getItem("intro") === "1"; } catch (e) {}
  if (!reduce && !seen) {
    window.GATE = true;
    try { history.scrollRestoration = "manual"; } catch (e) {}
    scrollTo(0, 0); root.classList.add("gated");
    var LINES = {
      uz: ["Reels’ning birinchi 3 soniyasi — hook.", "Hook ushlamasa — video o‘tkazib yuboriladi.", "Keyin — ushlab turish: har 2–3 soniyada yangi kadr, savol yoki burilish.", "Oxirida — sabab: ulashish, izoh yoki saqlash.", "Tanishing."],
      ru: ["Первые 3 секунды рилса — это хук.", "Не зацепил — ролик пролистнут.", "Дальше — удержание: каждые 2–3 секунды новый кадр, вопрос или поворот.", "В конце — повод: репост, комментарий или сохранение.", "Знакомьтесь."]
    };
    var g = document.createElement("div"); g.id = "gate";
    g.innerHTML = '<canvas class="g-fx"></canvas><div class="g-start"><p class="g-kick">BEHZOD · PORTFOLIO · 2026</p>' +
      '<button class="g-btn" aria-label="Enter"><span>▶</span><i></i><i></i></button>' +
      '<p class="g-hint">' + T({ uz: "🎧 Ovoz bilan ko‘ring", ru: "🎧 Смотрите со звуком" }) + '</p>' +
      '<button class="g-mute">' + T({ uz: "Ovozsiz kirish", ru: "Войти без звука" }) + '</button></div>' +
      '<div class="g-line"></div><button class="g-skip">Skip →</button>';
    body.appendChild(g);
    // живой шум/звёзды на фоне входа
    var cv = $(".g-fx", g), cx = cv.getContext("2d"), pts = [], gon = true;
    function rs() { cv.width = innerWidth; cv.height = innerHeight; }
    rs(); addEventListener("resize", rs);
    for (var i = 0; i < 90; i++) pts.push({ x: Math.random(), y: Math.random(), z: Math.random() });
    var warp = 0;
    (function draw() { if (!gon) return; cx.fillStyle = "rgba(5,5,8,.35)"; cx.fillRect(0, 0, cv.width, cv.height);
      var w = cv.width, h = cv.height; pts.forEach(function (p) { p.z -= 0.002 + warp; if (p.z <= 0.01) { p.z = 1; p.x = Math.random(); p.y = Math.random(); }
        var sx = (p.x - 0.5) / p.z * w * 0.5 + w / 2, sy = (p.y - 0.5) / p.z * h * 0.5 + h / 2, r = (1 - p.z) * 2.2;
        cx.fillStyle = "rgba(255," + (200 - p.z * 80 | 0) + ",80," + (1 - p.z) + ")"; cx.fillRect(sx, sy, r + warp * 300, r); });
      requestAnimationFrame(draw); })();

    var gt = Timeline(), finished = false;
    function finish() {
      if (finished) return; finished = true; gt.clear();
      g.classList.add("open"); snd.hit(); bgVol(0.11); root.classList.add("ready"); root.classList.remove("gated"); scrollTo(0, 0);
      try { sessionStorage.setItem("intro", "1"); } catch (e) {}
      setTimeout(function () { gon = false; g.remove(); }, 1300);
    }
    function run(withSound) {
      var s = X(); if (s.setOn) s.setOn(withSound);
      if (withSound) { BG.vol = 0.22; bgStart(); }
      g.classList.add("go"); snd.rise(10);
      var lines = LINES[lg()], box = $(".g-line", g), t0 = 400;
      lines.forEach(function (txt, k) {
        var dur = 1800 + txt.length * 38, st = Math.min(40, 900 / txt.length);
        gt.at(t0, function () { box.style.setProperty("--st", st + "ms");
          box.innerHTML = split(txt);
          $$(".ch", box).forEach(function (c) { c.style.setProperty("--x", (Math.random() * 400 - 200) + "px"); c.style.setProperty("--y", (Math.random() * 300 - 150) + "px"); c.style.setProperty("--r", (Math.random() * 120 - 60) + "deg"); });
          box.className = "g-line"; void box.offsetWidth; box.classList.add("in");
          snd.whoosh(); if (/\d/.test(txt)) setTimeout(snd.shimmer, 300);
          warp = k === lines.length - 1 ? 0.03 : 0.004 * (k + 1);
          if (k < lines.length - 1) gt.at(dur - 550, function () { box.classList.add("out"); snd.glitch(); });
        });
        t0 += k < lines.length - 1 ? dur : 2300;
      });
      gt.at(t0, finish);
    }
    $(".g-btn", g).addEventListener("click", function () { run(true); });
    $(".g-mute", g).addEventListener("click", function () { run(false); });
    $(".g-skip", g).addEventListener("click", function () { var s = X(); if (s.unlock) s.unlock(); bgStart(); finish(); });
  }

  // ======================= СЦЕНЫ =======================
  var IMG = "assets/smartavto/r_";
  var SCENES = [
    { k: "Trend", t: { uz: "Trendni topaman", ru: "Нахожу тренд" }, d: { uz: "O‘z skriptim Instagram’dan nima «uchayotganini» topadi: layk, izoh, sana.", ru: "Свой скрипт ищет в Instagram, что «залетает»: лайки, комменты, даты." }, tools: ["Instagram", "Python", "Claude"], win: "trend-scan.py", demo: "trend" },
    { k: "Hook", t: { uz: "Hook yozaman", ru: "Пишу хук" }, d: { uz: "Birinchi 3 soniya hammasini hal qiladi. Misol — 2.1M ko‘rish yig‘gan video tahlili.", ru: "Первые 3 секунды решают всё. Пример — разбор ролика, набравшего 2.1M." }, tools: ["Hook", { uz: "Ushlab turish", ru: "Удержание" }, { uz: "Izohlarda bahs", ru: "Спор в комментариях" }], win: "Case · 2.1M", demo: "case" },
    { k: "AI-vizual", t: { uz: "Kadr yarataman", ru: "Создаю кадры" }, d: { uz: "Kadrlar o‘z kompyuterimda generatsiya qilinadi — RTX 3060 Ti, pulsiz.", ru: "Кадры генерирую локально на своём ПК — RTX 3060 Ti, бесплатно." }, tools: ["ComfyUI", "Z-Image"], win: "ComfyUI", demo: "comfy" },
    { k: { uz: "Animatsiya", ru: "Анимация" }, t: { uz: "Jonlantiraman", ru: "Оживляю" }, d: { uz: "Bitta rasm — jonli videoga aylanadi.", ru: "Одна картинка превращается в живое видео." }, tools: ["Wan 2.2", "Higgsfield"], win: "Wan 2.2 · image → video", demo: "wan" },
    { k: "Motion", t: { uz: "Motion va 3D", ru: "Моушн и 3D" }, d: { uz: "Grafika, HUD, 3D sahnalar — brend uchun «qimmat» ko‘rinish.", ru: "Графика, HUD, 3D-сцены — «дорогой» вид для бренда." }, tools: ["Blender", "Remotion"], win: "Blender · Remotion", demo: "motion" },
    { k: { uz: "Montaj", ru: "Монтаж" }, t: { uz: "Montaj qilaman", ru: "Монтирую" }, d: { uz: "So‘zma-so‘z subtitr, bit ostida kesish, ovoz balansi — kod bilan.", ru: "Пословные субтитры, нарезка под бит, баланс звука — кодом." }, tools: ["Remotion", "Whisper", "ffmpeg"], win: "Remotion Studio", demo: "edit" },
    { k: { uz: "Musiqa", ru: "Музыка" }, t: { uz: "Musiqa yarataman", ru: "Делаю музыку" }, d: { uz: "Brend uchun qo‘shiq va jingl — AI bilan. Ovozni yoqing 🔊", ru: "Песня и джингл для бренда — с AI. Включите звук 🔊" }, tools: ["Suno"], win: "Suno", demo: "music" },
    { k: { uz: "Natija", ru: "Результат" }, t: { uz: "Natijani o‘lchayman", ru: "Измеряю результат" }, d: { uz: "Har bir video raqamlarda: ko‘rish, qamrov, ulashish → keyingi video aniqroq.", ru: "Каждый ролик в цифрах: просмотры, охват, репосты → следующий точнее." }, tools: ["Instagram API"], win: "Instagram Insights", demo: "stats" }
  ];

  // разметка демо
  var DH = {
    trend: function () { return '<div class="d-search"><b>⌕</b><span class="q"></span><i class="caret"></i></div><div class="d-res">' +
      [["Df8lBvruUll", 810], ["DgOqg5lBk-X", 358], ["DeqzYEPuwCy", 285]].map(function (r) { return '<figure><img src="' + IMG + r[0] + '.webp" alt="" loading="lazy"><figcaption>▶ <b data-to="' + r[1] + '">0</b>K</figcaption></figure>'; }).join("") + '</div><p class="d-tag">🔥 <span>' + T({ uz: "trend topildi", ru: "тренд найден" }) + "</span></p>"; },
    case: function () { var st = [
        ["0–2 s · Hook", { uz: "«Ertalab 10 daqiqa qizdirasizmi?» — har bir haydovchining o‘z javobi bor savol.", ru: "«Прогреваете 10 минут утром?» — вопрос, на который у каждого водителя свой ответ." }],
        [{ uz: "Keyin · Ushlab turish", ru: "Дальше · Удержание" }, { uz: "Doskada yozib tushuntiraman — tomoshabin fikr qanday rivojlanishini ko‘rib boradi.", ru: "Объясняю, записывая на доске, — зритель следит, как разворачивается мысль." }],
        ["Final", { uz: "Aniq javob va bahsga sabab — izohlarda muhokama boshlanadi.", ru: "Чёткий ответ и повод поспорить — в комментариях начинается обсуждение." }]];
      return '<div class="d-case"><div class="cph"><img src="' + IMG + 'DfleaL_hz61.webp" alt=""><span class="cbadge">2.1M ▶</span></div><div class="csteps">' +
        st.map(function (s) { return '<div class="cst"><b>' + T(s[0]) + "</b><p>" + T(s[1]) + "</p></div>"; }).join("") +
        '<div class="cres"><span><b data-to="2.1" data-s="M">0</b>' + T({ uz: "ko‘rish", ru: "просм." }) + '</span><span><b data-to="37.5" data-s="K">0</b>♥</span><span><b data-to="515">0</b>💬</span><span><b data-to="75" data-s="K">0</b>↗</span></div></div></div>'; },
    comfy: function () { return '<div class="d-graph"><svg viewBox="0 0 400 260" preserveAspectRatio="none"><path d="M120 60 C170 60 150 130 200 130"/><path d="M120 200 C170 200 150 130 200 130"/><path d="M290 130 C300 130 300 130 310 130"/></svg>' +
      '<div class="nd n1"><b>Prompt</b><span>uzbek cafe, neon, 9:16</span></div><div class="nd n2"><b>Z-Image</b><span>steps 8 · cfg 1</span></div><div class="nd n3"><b>KSampler</b><span class="st">0/8</span></div>' +
      '<div class="nd out"><div class="gen"><img src="assets/butcoin/clip.jpg" alt=""><canvas width="64" height="96"></canvas></div></div></div>'; },
    wan: function () { return '<div class="d-vid"><img class="vbg" src="assets/butcoin/clip.jpg" alt=""><video src="assets/butcoin/clip.mp4" poster="assets/butcoin/clip.jpg" muted loop playsinline preload="none"></video><div class="ov"><span>image → video</span><div class="bar"><i></i></div><b>0%</b></div></div>'; },
    motion: function () { return '<div class="d-vid"><img class="vbg" src="assets/redteam/motion.jpg" alt=""><video src="assets/redteam/motion.mp4" poster="assets/redteam/motion.jpg" muted loop playsinline preload="none"></video><div class="cube"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="hud"><span>REC ●</span><span class="tc">00:00:00</span></div></div>'; },
    edit: function () { var w = T({ uz: "BU MASHINANI OLISHDAN OLDIN KO‘RING", ru: "СМОТРИ ДО ТОГО КАК КУПИШЬ МАШИНУ" }).split(" ");
      return '<div class="d-edit"><div class="ph"><img src="' + IMG + 'DgOqg5lBk-X.webp" alt=""><p class="subs">' + w.map(function (x) { return "<span>" + x + "</span>"; }).join(" ") + '</p></div>' +
        '<div class="tlx"><div class="tr"><i style="--a:0;--b:34"></i><i style="--a:36;--b:30"></i><i style="--a:68;--b:32"></i></div><div class="tr t2"><i style="--a:0;--b:100"></i></div><div class="tr t3">' +
        [8, 22, 37, 51, 66, 80, 94].map(function (x) { return '<u style="--a:' + x + '"></u>'; }).join("") + '</div><div class="head"></div></div></div>'; },
    music: function () { return '<div class="d-music"><p class="pr">♪ <span>uzbek pop · coffee · 24/7 · jingle</span></p><canvas width="600" height="200"></canvas><div class="pl"><b class="tt">Butcoin — chorus</b><span class="tm">0:00</span></div><audio src="assets/butcoin/chorus.mp3" preload="none"></audio></div>'; },
    stats: function () { return '<div class="d-stats"><div class="kp"><b data-to="2.1" data-s="M">0</b><span>' + T({ uz: "top reels", ru: "топ reels" }) + '</span></div><div class="kp"><b data-to="5" data-s="M">0</b><span>' + T({ uz: "30 kun ko‘rish", ru: "просмотров за 30 дней" }) + '</span></div><div class="kp"><b data-to="33.1" data-s="K">0</b><span>' + T({ uz: "obunachi", ru: "подписчиков" }) + '</span></div><div class="bars"></div></div>'; }
  };

  // запуск демо (возвращает stop)
  var DS = {
    trend: function (el, tl) { var q = $(".q", el), txt = "avtokredit toshkent", i = 0;
      tl.every(70, function () { if (i <= txt.length) { q.textContent = txt.slice(0, i++); snd.key(); } });
      $$("figure", el).forEach(function (f, k) { tl.at(1500 + k * 260, function () { f.classList.add("on"); snd.kick(); count($("b", f), +$("b", f).dataset.to, 900, tl); }); });
      tl.at(2600, function () { $(".d-tag", el).classList.add("on"); snd.shimmer(); }); },
    case: function (el, tl) { tl.at(100, function () { $(".cph", el).classList.add("on"); snd.kick(); });
      $$(".cst", el).forEach(function (s, k) { tl.at(600 + k * 900, function () { s.classList.add("on"); snd.note(k + 2); }); });
      tl.at(3400, function () { var r = $(".cres", el); r.classList.add("on"); snd.whoosh(); $$("b", r).forEach(function (b) { count(b, +b.dataset.to, 1100, tl, b.dataset.s); }); });
      tl.at(4600, snd.shimmer); },
    comfy: function (el, tl) { var cv = $("canvas", el), c = cv.getContext("2d"), st = $(".st", el), img = $(".gen img", el), step = 0;
      $$(".nd", el).forEach(function (nd, k) { tl.at(k * 220, function () { nd.classList.add("on"); snd.blip(k * 2); }); });
      tl.at(500, function () { el.classList.add("wire"); snd.whoosh(); });
      tl.frame(function () { var d = c.createImageData(64, 96); for (var p = 0; p < d.data.length; p += 4) { var v = Math.random() * 255; d.data[p] = v; d.data[p + 1] = v * 0.8; d.data[p + 2] = v * 0.6; d.data[p + 3] = 255; } c.putImageData(d, 0, 0); return step < 8; });
      tl.at(1000, function () { tl.every(230, function () { if (step < 8) { step++; st.textContent = step + "/8"; cv.style.opacity = 1 - step / 8; img.style.filter = "blur(" + (16 - step * 2) + "px) saturate(" + step / 8 + ")"; snd.blip(step); if (step === 8) snd.shimmer(); } }); }); },
    wan: function (el, tl) { var v = $("video", el), bar = $(".bar i", el), pc = $(".ov b", el), t0 = performance.now(), last = -1;
      tl.frame(function (t) { var k = Math.min(1, (t - t0) / 1800); bar.style.transform = "scaleX(" + k + ")"; var p = Math.round(k * 100); pc.textContent = p + "%"; if (p % 10 === 0 && p !== last) { last = p; snd.blip(p / 10); }
        if (k >= 1) { el.classList.add("done"); v.play().catch(function () {}); snd.shimmer(); } return k < 1; });
      return function () { v.pause(); v.currentTime = 0; }; },
    motion: function (el, tl) { var v = $("video", el), tc = $(".tc", el), t0 = performance.now(); v.play().catch(function () {}); snd.glitch();
      tl.frame(function (t) { var s = (t - t0) / 1000; tc.textContent = "00:" + String(Math.floor(s) % 60).padStart(2, "0") + ":" + String(Math.floor(s * 25) % 25).padStart(2, "0"); });
      return function () { v.pause(); v.currentTime = 0; }; },
    edit: function (el, tl) { var w = $$(".subs span", el), i = 0; el.classList.add("play");
      tl.every(380, function () { w.forEach(function (x) { x.classList.remove("now"); }); if (i < w.length) { w[i].classList.add("on", "now"); snd.blip(i); if (i % 2 === 0) snd.kick(); i++; } else { w.forEach(function (x) { x.classList.remove("on"); }); i = 0; } }); },
    music: function (el, tl) { var au = $("audio", el), cv = $("canvas", el), c = cv.getContext("2d"), tm = $(".tm", el), s = X(), ctx = s.ctx && s.ctx(), an = null, data;
      if (s.on && s.on() && ctx) { if (!au._src) { au._src = ctx.createMediaElementSource(au); au._an = ctx.createAnalyser(); au._an.fftSize = 128; au._src.connect(au._an); au._an.connect(s.master()); }
        an = au._an; data = new Uint8Array(an.frequencyBinCount); au.volume = 0; bgDuck(true); au.currentTime = 0; au.play().catch(function () {});
        var vf = 0; tl.every(60, function () { vf = Math.min(0.55, vf + 0.04); au.volume = vf; }); }
      var t0 = performance.now(), acc = getComputedStyle(root).getPropertyValue("--acc").trim() || "#ffd23f";
      tl.frame(function (t) { c.clearRect(0, 0, 600, 200); var N = 48, bw = 600 / N;
        if (an) an.getByteFrequencyData(data);
        for (var k = 0; k < N; k++) { var v;
          if (an) { v = data[Math.floor(k * data.length / N * 0.8)] / 255; } else v = (Math.sin(t / 180 + k * 0.5) * 0.5 + 0.5) * (0.35 + 0.4 * Math.sin(t / 700 + k * 0.17) ** 2);
          var h = 6 + v * 180; c.fillStyle = k % 6 === 0 ? "#ff4d3d" : acc; c.globalAlpha = 0.35 + v * 0.65; c.fillRect(k * bw + 2, (200 - h) / 2, bw - 4, h); }
        c.globalAlpha = 1; var sec = an ? au.currentTime : (t - t0) / 1000; tm.textContent = "0:" + String(Math.floor(sec) % 60).padStart(2, "0"); });
      return function () { if (!an) return; bgDuck(false); var v = au.volume, id = setInterval(function () { v = Math.max(0, v - 0.06); au.volume = v; if (v <= 0) { clearInterval(id); au.pause(); } }, 40); }; },
    stats: function (el, tl) { var b = $(".bars", el), R = (window.OWN && window.OWN.month && window.OWN.month.reach) || [], mx = Math.max.apply(null, R.concat([1]));
      b.innerHTML = R.map(function (v, i) { return '<i style="--h:' + (v / mx * 100).toFixed(1) + '%;--i:' + i + '"></i>'; }).join("");
      $$(".kp", el).forEach(function (k, i) { tl.at(i * 250, function () { k.classList.add("on"); var e = $("b", k); count(e, +e.dataset.to, 1200, tl, e.dataset.s); }); });
      tl.at(500, function () { b.classList.add("on"); snd.whoosh(); }); tl.at(1900, snd.shimmer); }
  };

  var cur = { onScroll: null, stop: null, tl: null };
  window.SHOW = {
    html: function () {
      var N = SCENES.length;
      return '<section class="sk" id="skills" style="--n:' + N + '"><div class="sk-pin"><div class="sk-num" aria-hidden="true">01</div>' +
        '<div class="sk-head"><p class="badge">' + T({ uz: "NIMA QILA OLAMAN", ru: "ЧТО Я УМЕЮ" }) + '</p><p class="sk-count"><b>01</b> / ' + String(N).padStart(2, "0") + '</p></div><div class="sk-scenes">' +
        SCENES.map(function (s, i) { return '<article class="sc" data-i="' + i + '"><div class="sc-txt"><p class="sc-kick">' + String(i + 1).padStart(2, "0") + " · " + T(s.k) + '</p><h2 class="sc-t">' + split(T(s.t)) + '</h2><p class="sc-d">' + T(s.d) + '</p><ul class="sc-tools">' +
          s.tools.map(function (x) { return "<li>" + T(x) + "</li>"; }).join("") + '</ul></div><div class="sc-win"><div class="win"><div class="win-bar"><i></i><i></i><i></i><span>' + s.win + '</span></div><div class="win-body w-' + s.demo + '">' + DH[s.demo]() + "</div></div></div></article>"; }).join("") +
        '</div><div class="sk-rail">' + SCENES.map(function (s, i) { return '<button data-go="' + i + '" aria-label="' + (i + 1) + '"></button>'; }).join("") + '</div><div class="sk-bar"><i></i></div>' +
        '<p class="sk-hint">' + T({ uz: "Pastga aylantiring ↓", ru: "Листайте вниз ↓" }) + "</p></div></section>";
    },
    mount: function () {
      if (cur.onScroll) { removeEventListener("scroll", cur.onScroll); removeEventListener("resize", cur.onScroll); }
      if (cur.stop) cur.stop(); if (cur.tl) cur.tl.clear();
      var oh = document.querySelector("#own .ownhead");
      if (oh && !BIP.auto && "IntersectionObserver" in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting && !BIP.auto) { BIP.auto = true; io.disconnect(); smartAvto(); } }, { threshold: 0.6 }); io.observe(oh); }
      var sec = document.getElementById("skills"); if (!sec) return;
      var sc = $$(".sc", sec), N = sc.length, num = $(".sk-num", sec), cnt = $(".sk-count b", sec), bar = $(".sk-bar i", sec), dots = $$(".sk-rail button", sec), idx = -1, ticking = false;
      function go(i) {
        if (i === idx) return; var prev = idx; idx = i;
        if (cur.stop) cur.stop(); if (cur.tl) cur.tl.clear(); cur.stop = null;
        sc.forEach(function (el, k) { el.classList.toggle("on", k === i); el.classList.toggle("out", k === prev); el.classList.toggle("back", k === prev && prev > i); });
        if (prev >= 0) setTimeout(function () { if (sc[prev] && idx !== prev) sc[prev].classList.remove("out", "back"); }, 900);
        dots.forEach(function (d, k) { d.classList.toggle("on", k === i); d.classList.toggle("past", k < i); });
        var lbl = String(i + 1).padStart(2, "0"); cnt.textContent = lbl; num.textContent = lbl; num.classList.remove("pop"); void num.offsetWidth; num.classList.add("pop");
        if (prev >= 0) { snd.whoosh(); snd.note(i); }
        var el = $(".win-body", sc[i]), tl = Timeline(), name = SCENES[i].demo;
        $$(".on", el).forEach(function (x) { x.classList.remove("on"); }); el.classList.remove("wire", "done", "play");
        cur.tl = tl; tl.at(420, function () { var st = DS[name](el, tl); if (st) cur.stop = st; });
      }
      function upd() {
        ticking = false; var r = sec.getBoundingClientRect(), total = r.height - innerHeight;
        var p = Math.min(1, Math.max(0, -r.top / total)), f = p * N, i = Math.min(N - 1, Math.floor(f));
        bar.style.transform = "scaleX(" + p + ")"; sec.style.setProperty("--lp", (f - i).toFixed(3));
        var vis = r.top < innerHeight && r.bottom > 0;
        if (vis) go(i); else if (idx >= 0) { if (cur.stop) cur.stop(); cur.stop = null; if (cur.tl) cur.tl.clear(); idx = -1; sc.forEach(function (e) { e.classList.remove("on"); }); }
      }
      cur.onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } };
      addEventListener("scroll", cur.onScroll, { passive: true }); addEventListener("resize", cur.onScroll);
      dots.forEach(function (d) { d.addEventListener("click", function () { var r = sec.getBoundingClientRect(), total = r.height - innerHeight; scrollTo({ top: scrollY + r.top + total * (+d.dataset.go + 0.5) / N, behavior: "smooth" }); }); });
      upd();
    }
  };
})();
