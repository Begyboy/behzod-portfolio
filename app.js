(function () {
  var UI = {
    nav_own: { uz: "Smart Avto", ru: "Smart Avto" },
    nav_cases: { uz: "Test topshiriqlar", ru: "Тестовые" },
    nav_contact: { uz: "Aloqa", ru: "Контакты" },
    cases: { uz: "Test topshiriqlar", ru: "Тестовые задания" },
    cases_s: { uz: "Har bir TZ — alohida papka: vazifa, jarayon, natija. Ish beruvchilar topshiriqni qanday bajarishimni ko‘rsin.", ru: "Каждое ТЗ — отдельная папка: задача, процесс, результат. Чтобы работодатели видели, как я выполняю задания." },
    works: { uz: "TZ bo‘yicha barcha ishlar", ru: "Все работы по ТЗ" },
    explore: { uz: "Smart Avto ↓", ru: "Smart Avto ↓" },
    open: { uz: "Papkani ochish →", ru: "Открыть папку →" },
    back: { uz: "← Bosh sahifa", ru: "← На главную" },
    tz: { uz: "TEST TOPSHIRIQ", ru: "ТЕСТОВОЕ ЗАДАНИЕ" },
    own: { uz: "O‘Z LOYIHAM · ASOSCHI", ru: "МОЙ ПРОЕКТ · ОСНОВАТЕЛЬ" },
    top: { uz: "Ish namunalari", ru: "Примеры работ" },
    reach_d: { uz: "Kunlik qamrov — ikki reels «uchgan» kunlar ko‘rinib turibdi", ru: "Охват по дням — видно дни, когда «залетели» reels" },
    top_s: { uz: "To‘rt yondashuv — to‘rt xil natija. Videoni bosing, u shu yerda ochiladi.", ru: "Четыре подхода — четыре разных результата. Нажмите на ролик, он откроется прямо здесь." },
    views: { uz: "ko‘rish", ru: "просмотров" }, shares: { uz: "ulashish", ru: "репостов" },
    cycle: { uz: "Bitta video qanday tug‘iladi", ru: "Как рождается один ролик" },
    cycle_s: { uz: "To‘liq sikl — hammasini o‘zim qilaman, AI bilan tezlashtiraman.", ru: "Полный цикл — всё делаю сам, ускоряю с AI." },
    ig: { uz: "Instagram’da ochish ↗", ru: "Открыть в Instagram ↗" },
    f_all: { uz: "Hammasi", ru: "Все" }, f_reels: { uz: "Video", ru: "Видео" }, f_posts: { uz: "Postlar", ru: "Посты" }, f_photos: { uz: "Foto", ru: "Фото" },
    contact_t: { uz: "Birga ishlaymizmi?", ru: "Поработаем вместе?" },
    contact_s: { uz: "Test topshiriq yoki loyiha bo‘lsa — yozing.", ru: "Есть тестовое задание или проект — пишите." },
    nda: { uz: "Test topshiriqlar buyurtmachi ruxsati bilan ko‘rsatilgan. Ichki ma’lumotlar e’lon qilinmaydi.", ru: "Тестовые задания показаны с разрешения заказчика. Внутренние данные не публикуются." },
    soon: { uz: "Keyingi TZ shu yerda bo‘ladi", ru: "Здесь будет следующее ТЗ" }
  };
  var lang = "uz";
  try { lang = localStorage.getItem("lang") || "uz"; } catch (e) {}
  var app = document.getElementById("app");
  var P = window.PROFILE, O = window.OWN;

  function t(v) { return v && typeof v === "object" ? (v[lang] || v.uz) : (v || ""); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function stats(arr) { return '<div class="stats">' + arr.map(function (x) { return '<div data-s="stat"><b data-count>' + esc(x.value) + "</b><span>" + t(x.label) + "</span></div>"; }).join("") + "</div>"; }

  function works() {
    var out = [];
    window.CASES.forEach(function (c) {
      c.sections.forEach(function (s) {
        if (s.type === "videos") s.items.forEach(function (v) { out.push({ kind: "reels", c: c, v: v }); });
        if (s.type === "gallery") s.items.forEach(function (g) { out.push({ kind: "posts", c: c, g: g }); });
        if (s.type === "photos") s.items.forEach(function (g) { out.push({ kind: "photos", c: c, g: g }); });
      });
    });
    return out;
  }

  function reelCards() {
    var k = 0;
    return '<div class="sc-list">' + (O.showcase || []).map(function (g, gi) {
      var reels = g.reels.map(function (r) {
        var i = k++;
        return '<button class="reel" data-s="reel" data-reel="' + esc(r.id) + '" style="--k:' + i + ';--hue:' + (i * 37 % 360) + '">' + (r.nocover ? '<span class="rcov rph"><span class="rtop">' + esc(t(g.tag)) + '</span></span>' : '<img class="rcov" src="assets/smartavto/r_' + esc(r.id) + '.webp" alt="" loading="lazy" decoding="async">') + '<span class="rplay">▶</span>' +
          '<span class="rinfo">' + (r.views ? '<b>' + esc(r.views) + '</b><em>' + t(UI.views) + "</em>" : '<b>♥ ' + esc(r.likes) + '</b><em>' + t({ uz: "layk", ru: "лайков" }) + "</em>") +
          '<small class="rmeta">' + (r.views ? "<span>♥ " + esc(r.likes) + "</span>" : "") + "<span>💬 " + esc(r.comments) + "</span>" + (r.shares ? "<span>↗ " + esc(r.shares) + "</span>" : "") + "</small></span></button>";
      }).join("");
      return '<article class="shc reveal' + (g.reels.length > 1 ? " multi" : "") + '"><div class="shc-txt"><p class="shc-n">' + String(gi + 1).padStart(2, "0") + " · " + esc(t(g.tag)) + '</p><h4>' + t(g.t) + '</h4><p class="shc-d">' + t(g.d) + '</p><ul class="tags">' +
        g.tools.map(function (x) { return "<li>" + esc(t(x)) + "</li>"; }).join("") + '</ul></div><div class="reels">' + reels + "</div></article>";
    }).join("") + "</div>";
  }

  function pipeline() {
    return '<ol class="pipe">' + O.pipeline.map(function (p, i) {
      return '<li class="step" data-s="step" style="--n:' + i + '"><span class="num">' + String(i + 1).padStart(2, "0") + '</span><div><h3>' + t(p.t) + "</h3><p>" + t(p.d) + '</p><code>' + esc(p.tools) + "</code></div></li>";
    }).join("") + "</ol>";
  }

  function galleries(arr) {
    return (arr || []).map(function (g) {
      var wide = g.ratio === "16/9";
      return '<h3 class="sub reveal">' + t(g.title) + '</h3><div class="gal pg' + (wide ? " wide" : " tall") + '" style="--ar:' + g.ratio + '">' + g.items.map(function (it, i) {
        var src = t(it.src); return '<figure data-s="photo" style="--k:' + i + '"><img src="' + src + '" data-full="' + src + '" alt="' + esc(t(it.caption)) + '" loading="lazy" decoding="async"><figcaption>' + t(it.caption) + "</figcaption></figure>";
      }).join("") + "</div>";
    }).join("");
  }

  function projectsBlock() {
    return (window.PROJECTS || []).map(function (pr) {
      return '<section id="' + pr.id + '" class="own wrap proj"><div class="ownhead reveal"><p class="badge own-b">' + t(pr.badge) + '</p><h2 class="huge">' + esc(pr.title) + '</h2><p class="tag">' + t(pr.lead) + "</p></div>" + galleries(pr.galleries) + "</section>";
    }).join("");
  }

  function monthBlock() {
    var M = O.month; if (!M) return "";
    var mx = Math.max.apply(null, M.reach), n = M.reach.length, w = 600, h = 120, bw = w / n;
    var bars = M.reach.map(function (v, i) { var bh = Math.max(2, v / mx * (h - 6)); return '<rect x="' + (i * bw + 1).toFixed(1) + '" y="' + (h - bh).toFixed(1) + '" width="' + (bw - 2).toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="2" style="--d:' + (i * 25) + 'ms"><title>' + v.toLocaleString("ru-RU") + "</title></rect>"; }).join("");
    return '<h3 class="sub reveal">' + t(M.title) + '</h3>' + stats(M.stats) +
      '<figure class="chart reveal"><figcaption>' + t(UI.reach_d) + '</figcaption><svg viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" role="img" aria-label="reach">' + bars + '</svg><div class="axis"><span>' + M.from + "</span><span>" + M.to + "</span></div></figure>";
  }

  function ownBlock(full) {
    return '<section id="own" class="own wrap"><div class="ownhead reveal"><p class="badge own-b">' + t(UI.own) + '</p><h2 class="huge">' + esc(O.title) + '</h2><p class="tag">' + t(O.lead) +
      '</p><a class="lnk" data-s="ext" href="' + O.url + '" target="_blank" rel="noopener">' + esc(O.handle) + " ↗</a></div>" + stats(O.stats) + monthBlock() +
      '<h3 class="sub reveal">' + t(UI.top) + '</h3><p class="note">' + t(UI.top_s) + "</p>" + reelCards() + galleries(O.galleries) +
      '<h3 class="sub reveal">' + t(UI.cycle) + '</h3><p class="note">' + t(UI.cycle_s) + "</p>" + pipeline() + "</section>";
  }

  function home() {
    var name = esc(P.name).toUpperCase();
    var h = '<section class="hero2">' +
      '<p class="status"><i></i>' + t(P.status) + '</p>' +
      '<div class="stage"><h1 class="giant" aria-label="' + esc(P.name) + '"><span aria-hidden="true">' + name.split("").map(function (ch, i) { return '<span class="l" data-s="letter" data-i="' + i + '" style="--i:' + i + '">' + ch + "</span>"; }).join("") + '</span></h1>' +
      (P.photo ? '<img class="me" data-s="me" src="' + P.photo + '" alt="" onerror="this.remove()">' : "") +
      (P.showreel ? '<a class="phone" data-s="phone" href="' + P.showreel.href + '"><img src="' + P.showreel.img + '" alt="" decoding="async"><span>Smart Avto</span><b>' + esc(P.showreel.views) + ' ▶</b></a>' : "") +
      '</div><div class="intro"><p class="role" data-type>' + t(P.role) + '</p><p class="tag">' + t(P.tagline) + '</p>' +
      '<a class="btn" data-s="cta" href="#own">' + t(UI.explore) + '</a></div></section>';
    if (P.marquee) { var m = P.marquee.map(function (x) { return '<span data-s="mq">' + esc(x) + "</span>"; }).join("<b>✦</b>"); h += '<div class="marquee"><div>' + m + "<b>✦</b>" + m + "<b>✦</b></div></div>"; }
    if (window.SHOW) h += window.SHOW.html(lang);
    h += ownBlock() + projectsBlock();
    var W = works();
    h += '<section id="cases" class="wrap tzsec"><p class="badge">' + t(UI.tz) + '</p><h2 class="sec">' + t(UI.cases) + ' <span>' + window.CASES.length + '</span></h2><p class="note lead">' + t(UI.cases_s) + '</p><div class="grid">';
    window.CASES.forEach(function (c, i) {
      h += '<a class="card folder" data-s="card" style="--k:' + i + '" href="#case/' + c.id + '"><span class="tab">TZ-' + String(i + 1).padStart(2, "0") + '</span><div class="cimg"><img src="' + c.cover + '" alt="" loading="lazy" decoding="async"></div>' +
        '<div class="cbody"><p class="meta">' + esc(c.client) + " · " + c.year + '</p><h3>' + t(c.title) + '</h3>' + (c.short ? '<p>' + t(c.short) + '</p>' : '') +
        '<ul class="tags">' + c.tags.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><span class="go">' + t(UI.open) + "</span></div></a>";
    });
    h += "</div></section>";
    app.innerHTML = h;

  }

  function section(s, i) {
    var h = '<section class="block reveal" id="sec-' + i + '"><p class="kick">' + t(s.kicker) + '</p><h2>' + t(s.title) + "</h2>";
    if (s.type === "text") h += '<div class="txt">' + t(s.body) + "</div>";
    if (s.type === "audience") {
      h += '<div class="aud">' + s.items.map(function (i) { return '<div data-s="stat"><b>' + t(i.big) + "</b><span>" + t(i.small) + "</span></div>"; }).join("") + "</div>";
      if (s.note) h += '<p class="note">' + t(s.note) + "</p>";
    }
    if (s.type === "videos") h += '<div class="vids">' + s.items.map(function (v) {
      return '<figure data-s="vid"><video src="' + v.src + '" poster="' + v.poster + '" controls playsinline preload="none"></video><figcaption>' + t(v.caption) + "</figcaption></figure>";
    }).join("") + "</div>";
    if (s.type === "gallery" || s.type === "photos") h += '<div class="gal' + (s.type === "photos" ? " ph" : "") + (s.cls ? " " + s.cls : "") + '">' + s.items.map(function (g) {
      var src = t(g.src); return '<figure data-s="' + (s.type === "photos" ? "photo" : "tile") + '"><img src="' + src + '" alt="' + esc(t(g.caption)) + '" loading="lazy" decoding="async" data-full="' + src + '"><figcaption>' + t(g.caption) + "</figcaption></figure>";
    }).join("") + "</div>";
    if (s.type === "audio") h += '<div class="player" data-s="audio"><button class="pp" aria-label="Play">▶</button><canvas class="viz" width="600" height="90"></canvas><audio src="' + s.src + '" preload="none"></audio><p class="note">' + t(s.caption) + "</p></div>";
    if (s.type === "plan") {
      if (s.note) h += '<p class="txt">' + t(s.note) + "</p>";
      h += '<div class="plan">' + s.rows.map(function (r) { return '<div data-s="plan"><b>' + t(r.day) + "</b><span>" + t(r.items) + "</span></div>"; }).join("") + "</div>";
      if (s.links) h += '<div class="dl">' + s.links.map(function (l) { return '<a data-s="ext" href="' + l.href + '"' + (l.download ? " download" : ' target="_blank" rel="noopener"') + ">" + (l.download ? "⬇ " : "") + esc(t(l.label)) + "</a>"; }).join("") + "</div>";
    }
    if (s.type === "ai") {
      h += '<div class="ai">' + s.rows.map(function (r) { return '<div data-s="ai"><b>' + esc(r.tool) + "</b><span>" + t(r.what) + "</span></div>"; }).join("") + "</div>";
      if (s.totals) h += stats(s.totals);
    }
    return h + "</section>";
  }

  function casePage(id) {
    var c = window.CASES.filter(function (x) { return x.id === id; })[0];
    if (!c) return home();
    var h = '<article class="case"><a class="back" data-s="back" href="#cases">' + t(UI.back) + '</a><header class="chead"><p class="badge">' + t(UI.tz) + '</p><p class="meta">' + esc(c.client) + " · " + c.year +
      "</p><h1>" + t(c.title) + '</h1><p class="tag">' + t(c.summary) + "</p>" + stats(c.stats) + "</header>";
    h += '<nav class="secnav">' + c.sections.map(function (x, i) { return '<a data-s="nav" href="#sec-' + i + '">' + t(x.kicker) + "</a>"; }).join("") + "</nav>";
    h += c.sections.map(section).join("");
    app.innerHTML = h + '<p class="note nda">' + t(UI.nda) + "</p></article>";
    window.scrollTo(0, 0);
  }

  function footer() {
    var c = P.contacts, tg = c[0], rest = c.slice(1);
    document.getElementById("contact").innerHTML = '<div class="fwrap"><p class="badge">' + t(UI.nav_contact) + '</p><h2>' + t(UI.contact_t) + "</h2><p>" + t(UI.contact_s) + '</p>' +
      '<a class="fmain" data-s="contact" href="' + tg.href + '" target="_blank" rel="noopener">' + esc(t(tg.label)) + ' ↗</a>' +
      '<ul class="flist">' + rest.map(function (x) { return '<li><a data-s="contact" href="' + x.href + '" target="_blank" rel="noopener">' + esc(t(x.label)) + "</a></li>"; }).join("") + "</ul>" +
      '<small>© ' + new Date().getFullYear() + " " + esc(P.name) + " · " + t(P.role) + "</small></div>";
  }

  function render() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(UI[el.dataset.i18n]); });
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); });
    var m = location.hash.match(/^#case\/(.+)$/);
    m ? casePage(m[1]) : home();
    footer();
    var anchor = location.hash.match(/^#(cases|contact|works|own)$/);
    if (anchor) { var el = document.getElementById(anchor[1]); if (el) el.scrollIntoView(); }
    var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: "0px 0px -40px 0px" }) : null;
    document.querySelectorAll(".reveal, .tile, .card, .step, .reel, .stats div, .gal figure").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
    clearTimeout(window._revealT); window._revealT = setTimeout(function () { document.querySelectorAll(".reveal, .tile, .card, .step, .reel, .stats div, .gal figure, .split, .chart, .kick, .sub").forEach(function (el) { el.classList.add("in"); }); }, 3000);
    var touch = matchMedia("(hover: none)").matches;
    document.querySelectorAll(".tile.v video").forEach(function (v) {
      if (!touch) { v.parentNode.addEventListener("mouseenter", function () { v.play().catch(function () {}); }); v.parentNode.addEventListener("mouseleave", function () { v.pause(); }); }
      else if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? v.play().catch(function () {}) : v.pause(); }); }, { threshold: 0.6 }).observe(v);
    });
    if (window.FX) window.FX.afterRender();
    if (window.SHOW) window.SHOW.mount(lang);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (b) { lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch (x) {} render(); return; }
    var f = e.target.closest("[data-f]");
    if (f) {
      document.querySelectorAll("[data-f]").forEach(function (x) { x.classList.toggle("on", x === f); });
      document.querySelectorAll(".wall .tile").forEach(function (x) { x.hidden = f.dataset.f !== "all" && x.dataset.k !== f.dataset.f; });
      if (window.FX) window.FX.pill(f);
      return;
    }
    var r = e.target.closest("[data-reel]");
    if (r) {
      var id = r.dataset.reel, rv = document.createElement("div"), close = function () { rv.classList.add("bye"); document.documentElement.classList.remove("rv-open"); removeEventListener("keydown", esc_); setTimeout(function () { rv.remove(); }, 300); };
      var esc_ = function (ev) { if (ev.key === "Escape") close(); };
      rv.className = "rv";
      rv.innerHTML = '<div class="rv-box"><button class="rv-x" aria-label="Close">✕</button><div class="rv-fr"><iframe src="https://www.instagram.com/reel/' + id + '/embed/" allowfullscreen scrolling="no" title="Smart Avto reel"></iframe></div><a class="rv-ig" href="https://www.instagram.com/reel/' + id + '/" target="_blank" rel="noopener">' + t(UI.ig) + "</a></div>";
      rv.addEventListener("click", function (ev) { if (ev.target === rv || ev.target.closest(".rv-x")) close(); });
      addEventListener("keydown", esc_);
      document.body.appendChild(rv); document.documentElement.classList.add("rv-open");
      if (window.SFX) SFX.play("lbopen");
      return;
    }
    var img = e.target.closest("img[data-full]");
    if (img) { var lb = document.createElement("div"); lb.className = "lb"; lb.innerHTML = '<img src="' + img.dataset.full + '" alt="">'; lb.onclick = function () { lb.classList.add("bye"); if (window.SFX) SFX.play("lbclose"); setTimeout(function () { lb.remove(); }, 300); }; document.body.appendChild(lb); if (window.SFX) SFX.play("lbopen"); }
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest(".secnav a"); if (!a) return;
    e.preventDefault(); var el = document.querySelector(a.getAttribute("href")); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  window.addEventListener("hashchange", render);
  render();
})();
