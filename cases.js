// ЕДИНЫЙ ФАЙЛ ДАННЫХ САЙТА.
// OWN — свой проект (Smart Avto). CASES — тестовые задания (ТЗ), каждое — отдельная «папка» на сайте.
// Новое ТЗ = скопировать объект в CASES, медиа положить в assets/<id>/.
// Тексты: { uz: "...", ru: "..." }. Сырые данные заказчиков сюда не класть.

window.PROFILE = {
  name: "Behzod",
  role: { uz: "Marketolog · SMM · kontent-meyker", ru: "Маркетолог · SMM · контент-мейкер" },
  tagline: {
    uz: "Smart Avto asoschisi: g‘oya, ssenariy, suratga olish, AI-vizual, montaj va tahlil — hammasini o‘zim qilaman. Har bir fakt — manbadan.",
    ru: "Основатель Smart Avto: идея, сценарий, съёмка, AI-визуал, монтаж и аналитика — всё делаю сам. Каждый факт — из источника."
  },
  status: { uz: "Ishga ochiqman · Toshkent", ru: "Открыт к работе · Ташкент" },
  photo: "assets/me.webp",
  // на главной в «телефоне» — лучший ролик Smart Avto
  showreel: { img: "assets/smartavto/r_Dfj5MQmuHpI.webp", views: "810K", href: "#own" },
  marquee: ["Reels", "Instagram", "Telegram", "Remotion", "Blender 3D", "ComfyUI", "Suno", "Copywriting UZ / RU", "Kontent-reja", "Claude Code", "Motion"],
  contacts: [
    { label: "Telegram", href: "https://t.me/begyboy" },
    { label: "+998 50 070 77 44", href: "tel:+998500707744" },
    { label: "Email", href: "mailto:begyboy.umarov@gmail.com" },
    { label: "Instagram · Smart Avto", href: "https://www.instagram.com/avtokredit_smartavto/" }
  ]
};

// ---------- Свой проект: Smart Avto ----------
// Цифры — из Instagram API, 28.11.2026 (get_account_insights 30 дней + get_media_insights). Обложки reels: assets/smartavto/r_<id>.webp. Обновлять: get_recent_media_insights account=smartavto.
window.OWN = {
  id: "smartavto",
  title: "Smart Avto",
  handle: "@avtokredit_smartavto",
  url: "https://www.instagram.com/avtokredit_smartavto/",
  lead: {
    uz: "Avtokredit loyihasi — o‘zimning akkauntim. Noldan ko‘tardim va har bir videoni o‘zim yarataman: trenddan tortib tahlilgacha.",
    ru: "Проект автокредита — мой собственный аккаунт. Поднял с нуля и каждый ролик делаю сам: от тренда до аналитики."
  },
  stats: [
    { value: "33.1K", label: { uz: "obunachi", ru: "подписчиков" } },
    { value: "2.1M", label: { uz: "eng yaxshi reels", ru: "лучший reels" } },
    { value: "4.3M", label: { uz: "ko‘rish — top-8 reels", ru: "просмотров — топ-8 reels" } },
    { value: "372", label: { uz: "post", ru: "публикации" } }
  ],
  month: {
    title: { uz: "Oxirgi 30 kun (29.10 – 27.11)", ru: "Последние 30 дней (29.10 – 27.11)" },
    stats: [
      { value: "5.0M", label: { uz: "ko‘rish", ru: "просмотров" } },
      { value: "2.65M", label: { uz: "qamrov (noyob akkaunt)", ru: "охват (уникальные аккаунты)" } },
      { value: "+9.5K", label: { uz: "yangi obunachi", ru: "новых подписчиков" } },
      { value: "111K", label: { uz: "ulashish", ru: "репостов" } },
      { value: "131K", label: { uz: "faol akkaunt", ru: "вовлечённых аккаунтов" } },
      { value: "95%", label: { uz: "ko‘rishlar obuna bo‘lmaganlardan — tavsiyalar", ru: "просмотров от неподписчиков — рекомендации" } }
    ],
    reach: [39620,42964,21594,19858,13755,11364,10048,24829,25240,22372,18414,31560,559635,421112,629088,240707,156822,144852,135929,159344,140905,86325,105023,150507,71119,32548,30529,33987,30750,228436],
    from: "29.10", to: "27.11"
  },
  // Примеры работ по подходам. id = код из ссылки instagram.com/reel/<id>/ ; обложка assets/smartavto/r_<id>.webp
  showcase: [
    { tag: "CapCut", t: { uz: "Dinamik montaj", ru: "Динамичный монтаж" },
      d: { uz: "MrBeast uslubidagi montaj, CapCut’da qo‘lda yig‘ilgan: tez kadr almashinuvi, zum, ovozli urg‘ular va ekrandagi matn. Montaj sur’ati va nutq taqdimoti birgalikda tomoshabinni ushlab turadi — shu hisobiga videolar Reels tavsiyalariga chiqadi.",
           ru: "Монтаж в стиле MrBeast, собранный вручную в CapCut: частая смена кадров, зумы, звуковые акценты и текст на экране. Темп монтажа вместе с подачей речи удерживает зрителя — за счёт этого ролики попадают в рекомендации Reels." },
      tools: ["CapCut", { uz: "qo‘lda montaj", ru: "ручной монтаж" }, { uz: "sound design", ru: "саунд-дизайн" }],
      reels: [{ id: "DaYfIkMOJ8j", views: "479K", likes: "4.6K", comments: "65" }, { id: "DavSxcjNpfG", views: "36.4K", likes: "44", comments: "2" }, { id: "DadRzZ3iDyx", views: "31.4K", likes: "277", comments: "8" }] },
    { tag: { uz: "Kamera + matn", ru: "Камера + текст" }, t: { uz: "Matn bilan ushlab turish", ru: "Удержание через текст" },
      d: { uz: "Video o‘zim tomonidan kameraga suratga olingan. Murakkab grafikasiz ham u yaxshi ko‘rish yig‘adi: diqqat ekrandagi matn orqali ushlab turiladi — qisqa iboralar nutq ritmida paydo bo‘lib, tomoshabinni oxirigacha olib boradi.",
           ru: "Ролик снят мной на камеру. Даже без сложной графики он набирает хорошие просмотры: внимание удерживается текстом на экране — короткие фразы появляются в ритме речи и ведут зрителя до конца." },
      tools: [{ uz: "kamera", ru: "съёмка" }, { uz: "ekrandagi matn", ru: "текст на экране" }, { uz: "montaj", ru: "монтаж" }],
      reels: [{ id: "DfrUx0csloh", views: "13K", likes: "218", comments: "20", shares: "28" }] },
    { tag: "AI", t: { uz: "To‘liq AI bilan yaratilgan video", ru: "Ролик, полностью созданный с ИИ" },
      d: { uz: "2 milliondan ortiq ko‘rish. Jarayon: g‘oya, hook va ssenariy — Claude; asosiy kadrlar lokal kompyuterda ComfyUI (Z-Image) orqali generatsiya qilingan; kadrlar Wan 2.2 va Higgsfield yordamida jonlantirilgan; ovoz — AI-ovoz; montaj, so‘zma-so‘z subtitrlar va tovush — Remotion’da.",
           ru: "Более 2 млн просмотров. Как сделано: идея, хук и сценарий — Claude; ключевые кадры сгенерированы локально в ComfyUI (Z-Image); анимация кадров — Wan 2.2 и Higgsfield; озвучка — AI-голос; монтаж, пословные субтитры и звук — в Remotion." },
      tools: ["Claude", "ComfyUI · Z-Image", "Wan 2.2", "Higgsfield", "Remotion"],
      reels: [{ id: "DfleaL_hz61", views: "2.1M", likes: "37.5K", comments: "515", shares: "75K" }] },
    { tag: { uz: "Kamera + nutq", ru: "Камера + речь" }, t: { uz: "Nutq va taqdimot", ru: "Речь и подача" },
      d: { uz: "Kameraga o‘zim suratga oldim, ssenariyni yozdim va montaj qildim. Video tavsiyalarga nutq hisobiga chiqdi: aniq taqdimot, mavzuga tez kirish va birinchi soniyalardayoq tomoshabin uchun tushunarli foyda.",
           ru: "Снял на камеру, написал сценарий и смонтировал сам. В рекомендации ролик вывела речь: чёткая подача, быстрый заход в тему и понятная польза для зрителя уже в первые секунды." },
      tools: [{ uz: "ssenariy", ru: "сценарий" }, { uz: "kamera", ru: "съёмка" }, { uz: "montaj", ru: "монтаж" }],
      reels: [{ id: "Dey3SRgOrte", views: "217K", likes: "3.6K", comments: "332", shares: "864" }] }
  ],
  pipeline: [
    { t: { uz: "Trend tahlili", ru: "Анализ трендов" }, d: { uz: "Instagram qidiruvi bo‘yicha o‘z skriptim: layk, izoh, sana. Avto-auditoriya og‘riqlari xotirasi.", ru: "Свой скрипт поиска по Instagram: лайки, комменты, даты. Память болей авто-аудитории." }, tools: "Instagram · Claude" },
    { t: { uz: "G‘oya va hook", ru: "Идея и хук" }, d: { uz: "Hook formulalari, birinchi 1–3 soniya, ziddiyat va «A yoki B» yakun.", ru: "Формулы хуков, первые 1–3 секунды, спор и финал «A или Б»." }, tools: "Claude" },
    { t: { uz: "Ssenariy va ovoz", ru: "Сценарий и голос" }, d: { uz: "O‘zbekcha jonli til, taymkodlar, subtitr matni. Ovoz — o‘zim yoki AI-ovoz.", ru: "Живой узбекский, таймкоды, текст субтитров. Голос — свой или AI." }, tools: "Claude · AI voice" },
    { t: { uz: "Vizual", ru: "Визуал" }, d: { uz: "Telefonda suratga olish + AI kadrlar va animatsiya lokal kompyuterda (RTX 3060 Ti), 3D sahnalar.", ru: "Съёмка на телефон + AI-кадры и анимация локально на ПК (RTX 3060 Ti), 3D-сцены." }, tools: "ComfyUI · Z-Image · Wan 2.2 · Higgsfield · Blender" },
    { t: { uz: "Montaj", ru: "Монтаж" }, d: { uz: "Kod bilan montaj: so‘zma-so‘z subtitr, bit ostida kesish, plashkalar, ovoz balansi.", ru: "Монтаж кодом: пословные субтитры, нарезка под бит, плашки, баланс звука." }, tools: "Remotion · Whisper · ffmpeg" },
    { t: { uz: "Musiqa", ru: "Музыка" }, d: { uz: "Brend jingllari va treklar AI bilan.", ru: "Джинглы и треки бренда через AI." }, tools: "Suno" },
    { t: { uz: "Muqova va kartochkalar", ru: "Обложки и карточки" }, d: { uz: "Reels muqovalari, to‘lov kartochkalari, karusellar — yagona uslubda.", ru: "Обложки reels, карточки платежей, карусели — в одном стиле." }, tools: "HTML · Pillow" },
    { t: { uz: "Sotuv voronkasi", ru: "Воронка продаж" }, d: { uz: "Telegram-kanal (1000+ mashina), bot, izohga avtomatik javob.", ru: "Telegram-канал (1000+ машин), бот, автоответ на комментарии." }, tools: "Telegram bot · ChatPlace" },
    { t: { uz: "Tahlil", ru: "Аналитика" }, d: { uz: "Instagram API: ko‘rish, qamrov, skip rate, ulashish → keyingi video shunga qarab.", ru: "Instagram API: просмотры, охват, skip rate, репосты → по ним следующий ролик." }, tools: "Instagram Graph API" }
  ]
};

// ---------- Другие свои проекты (каждый — свой раздел на главной) ----------
window.PROJECTS = [];

// ---------- Тестовые задания ----------
window.CASES = [
  {
    id: "elcab-turon",
    kind: "tz",
    year: "2026",
    client: "ELCAB / Quvvat + Turon Kabel",
    title: { uz: "Elektr tovarlari do‘konlari va kabel zavodi uchun kontent", ru: "Контент для магазинов электротоваров и кабельного завода" },
    short: { uz: "2 video · 7 post · kontent-reja · suratga olish", ru: "2 видео · 7 постов · контент-план · съёмка" },
    summary: { uz: "Test topshiriq: 2 ta video, 7 ta post, 1 haftalik kontent-reja, do‘konda suratga olish — 3 kunda, AI yordamida.", ru: "Тестовое задание: 2 видео, 7 постов, недельный контент-план, съёмка в магазине — за 3 дня, с AI." },
    cover: "assets/elcab-turon/elcab-reels.jpg",
    tags: ["Reels", "Instagram", "Telegram", "UZ / RU", "Blender", "Remotion"],
    stats: [
      { value: "2", label: { uz: "video", ru: "видео" } },
      { value: "7", label: { uz: "post UZ/RU", ru: "постов UZ/RU" } },
      { value: "16", label: { uz: "reja punkti", ru: "пунктов плана" } },
      { value: "~6", label: { uz: "soat, AI bilan", ru: "часов с AI" } }
    ],
    sections: [
      { type: "text", kicker: { uz: "Vazifa", ru: "Задача" }, title: { uz: "Ikki brend — ikki maqsad", ru: "Два бренда — две цели" },
        body: { uz: "<b>Quvvat (ELCAB)</b> — 11 ta elektr tovarlari do‘koni. Maqsad: odamlar do‘konga kelsin. Reels 30–45 s, 3 ta post, 1 haftalik reja.<br><b>Turon Kabel</b> — Angrendagi kabel zavodi. Maqsad: elektrik, quruvchi va do‘kon egalari kabelga ishonsin. Foydali video 45–60 s va 2 ta post.",
                ru: "<b>Quvvat (ELCAB)</b> — 11 магазинов электротоваров. Цель: люди приходят в магазин. Reels 30–45 с, 3 поста, план на неделю.<br><b>Turon Kabel</b> — кабельный завод в Ангрене. Цель: электрики, строители и владельцы магазинов доверяют кабелю. Полезное видео 45–60 с и 2 поста." } },
      { type: "audience", kicker: { uz: "Auditoriya", ru: "Аудитория" }, title: { uz: "Kimga gapiramiz", ru: "С кем говорим" },
        items: [
          { big: { uz: "Erkaklar", ru: "Мужчины" }, small: { uz: "do‘kon mijozlarining aksariyati", ru: "основная часть покупателей магазина" } },
          { big: "36–55", small: { uz: "asosiy yosh — ustalar va uy egalari", ru: "основной возраст — мастера и хозяева домов" } },
          { big: "11–12", small: { uz: "do‘kondagi eng gavjum soat → postlar 1–3 soat oldin", ru: "пиковый час в магазине → посты за 1–3 часа до него" } },
          { big: "B2B", small: { uz: "Turon: elektrik, prorab, ulgurji mijoz", ru: "Turon: электрик, прораб, оптовый клиент" } }
        ],
        note: { uz: "Jomiy-1 do‘koni statistikasi asosida (umumlashtirilgan).", ru: "По статистике магазина Jomiy-1 (в обобщённом виде)." } },
      { type: "text", kicker: { uz: "G‘oya", ru: "Идея" }, title: { uz: "Reklama emas — ustaning hikoyasi", ru: "Не реклама — история мастера" },
        body: { uz: "Quvvat reels: «Ertaga to‘y, uyda svet yo‘q» — usta bir kechada do‘kondan kabel, avtomat va stabilizator olib, to‘ygacha ulguradi.<br>Turon video: «Ikkita bir xil 2,5 lik kabelda katta farq bo‘lishi mumkin» — tomoshabin o‘zi tekshira oladigan 5 belgi, 3D sxemalar bilan.<br><b>Qoida:</b> har bir raqam va texnik fakt — buyurtmachi materiallaridan, taxmin yo‘q.",
                ru: "Reels Quvvat: «Завтра свадьба, а в доме нет света» — мастер за вечер берёт в магазине кабель, автомат и стабилизатор и успевает к свадьбе.<br>Видео Turon: «У двух одинаковых кабелей 2,5 может быть большая разница» — 5 признаков, которые зритель проверит сам, с 3D-схемами.<br><b>Правило:</b> каждая цифра и технический факт — из материалов заказчика, без догадок." } },
      { type: "videos", kicker: { uz: "Natija", ru: "Результат" }, title: { uz: "Videolar", ru: "Видео" },
        items: [
          { src: "assets/elcab-turon/elcab-reels.mp4", poster: "assets/elcab-turon/elcab-reels.jpg", caption: { uz: "Quvvat Reels · 38 s · hikoya, so‘zma-so‘z subtitr", ru: "Reels Quvvat · 38 с · история, пословные субтитры" } },
          { src: "assets/elcab-turon/turon-video.mp4", poster: "assets/elcab-turon/turon-video.jpg", caption: { uz: "Turon Kabel · 48 s · sifatli kabelni ajratish, Blender 3D", ru: "Turon Kabel · 48 с · как отличить качественный кабель, Blender 3D" } }
        ] },
      { type: "gallery", kicker: { uz: "Natija", ru: "Результат" }, title: { uz: "Postlar", ru: "Посты" },
        items: [
          { src: "assets/elcab-turon/elcab-post1_klemma.jpg", caption: { uz: "Quvvat · mahsulot", ru: "Quvvat · товар" } },
          { src: "assets/elcab-turon/elcab-post2_aksiya.jpg", caption: { uz: "Quvvat · aksiya", ru: "Quvvat · акция" } },
          { src: "assets/elcab-turon/elcab-post3_dokon.jpg", caption: { uz: "Quvvat · do‘kon", ru: "Quvvat · магазин" } },
          { src: { uz: "assets/elcab-turon/turon-post1_uz.jpg", ru: "assets/elcab-turon/turon-post1_ru.jpg" }, caption: { uz: "Turon · maslahat", ru: "Turon · совет" } },
          { src: { uz: "assets/elcab-turon/turon-post2_uz.jpg", ru: "assets/elcab-turon/turon-post2_ru.jpg" }, caption: { uz: "Turon · zavod", ru: "Turon · завод" } }
        ] },
      { type: "photos", kicker: { uz: "Suratga olish", ru: "Съёмка" }, title: { uz: "Do‘konda o‘zim suratga oldim — 12 kadr", ru: "Снимал сам в магазине — 12 кадров" },
        items: [
          { src: "assets/elcab-turon/s01.webp", caption: { uz: "Quvvat · kirish", ru: "Quvvat · вход" } },
          { src: "assets/elcab-turon/s02.webp", caption: { uz: "Andijon Kabel · Turon Kabel", ru: "Andijon Kabel · Turon Kabel" } },
          { src: "assets/elcab-turon/s03.webp", caption: { uz: "Balance stabilizatori", ru: "Стабилизатор Balance" } },
          { src: "assets/elcab-turon/s04.webp", caption: { uz: "Balance · yaqindan", ru: "Balance · крупно" } },
          { src: "assets/elcab-turon/s05.webp", caption: { uz: "Rozetka va vyklyuchatellar", ru: "Розетки и выключатели" } },
          { src: "assets/elcab-turon/s06.webp", caption: { uz: "Klemmalar (shinalar)", ru: "Клеммы (шины)" } },
          { src: "assets/elcab-turon/s07.webp", caption: { uz: "Kabel kesimi", ru: "Срез кабеля" } },
          { src: "assets/elcab-turon/s08.webp", caption: { uz: "Kabel tomirlari", ru: "Жилы кабеля" } },
          { src: "assets/elcab-turon/s09.webp", caption: { uz: "Turon Kabel bobinalari", ru: "Бухты Turon Kabel" } },
          { src: "assets/elcab-turon/s10.webp", caption: { uz: "Javondagi bobinalar", ru: "Бухты на стеллаже" } },
          { src: "assets/elcab-turon/s11.webp", caption: { uz: "Polda kabel", ru: "Кабель на полу" } },
          { src: "assets/elcab-turon/s12.webp", caption: { uz: "Oq kabel bobinalari", ru: "Белые бухты" } }
        ] },
      { type: "plan", kicker: { uz: "Kontent-reja", ru: "Контент-план" }, title: { uz: "1 haftalik kontent-reja (IG + TG)", ru: "Контент-план на неделю (IG + TG)" },
        links: [ { label: { uz: "To‘liq rejani yuklab olish (Excel)", ru: "Скачать полный план (Excel)" }, href: "assets/elcab-turon/Quvvat_kontent_reja.xlsx", download: true } ],
        note: { uz: "Mantiq: Telegram 09:00 va lenta 10:00 — do‘kondagi eng gavjum soatdan oldin; reels 19:30 — kechki tomosha.", ru: "Логика: Telegram 09:00 и лента 10:00 — до пикового часа в магазине; reels 19:30 — вечерний просмотр." },
        rows: [
          { day: { uz: "Du", ru: "Пн" }, items: { uz: "Aksiya posti · stories-taymer", ru: "Пост-акция · stories-таймер" } },
          { day: { uz: "Se", ru: "Вт" }, items: { uz: "TG so‘rovnoma · Reels «Nega aynan Quvvat?»", ru: "Опрос в TG · Reels «Nega aynan Quvvat?»" } },
          { day: { uz: "Ch", ru: "Ср" }, items: { uz: "TG narxlar · karusel «kabel markirovkasi»", ru: "Прайс в TG · карусель «маркировка кабеля»" } },
          { day: { uz: "Pa", ru: "Чт" }, items: { uz: "Mahsulot posti · stories-viktorina", ru: "Пост-товар · stories-квиз" } },
          { day: { uz: "Ju", ru: "Пт" }, items: { uz: "2025 g‘oliblari — ishonch", ru: "Победители 2025 — доверие" } },
          { day: { uz: "Sh", ru: "Сб" }, items: { uz: "Do‘kon posti + geolokatsiya", ru: "Пост-магазин + геолокация" } },
          { day: { uz: "Ya", ru: "Вс" }, items: { uz: "So‘rovnoma natijasi · savol-javob", ru: "Итог опроса · вопрос-ответ" } }
        ] },
      { type: "ai", kicker: { uz: "Jarayon", ru: "Процесс" }, title: { uz: "AI vositalar va vaqt", ru: "AI-инструменты и время" },
        rows: [
          { tool: "Claude Code", what: { uz: "materiallar tahlili, ssenariylar, matnlar UZ/RU, faktlarni tekshirish", ru: "анализ материалов, сценарии, тексты UZ/RU, проверка фактов" } },
          { tool: "Remotion + Claude", what: { uz: "Reels montaji, subtitrlar, animatsion plashkalar", ru: "монтаж Reels, субтитры, анимированные плашки" } },
          { tool: "Blender 4.5", what: { uz: "5 ta 3D sahna: shtangensirkul, pichoq, izolyatsiya kesimi", ru: "5 3D-сцен: штангенциркуль, нож, срез изоляции" } },
          { tool: "faster-whisper", what: { uz: "ovozdan so‘z tayminglari → subtitrlar", ru: "тайминг слов из голоса → субтитры" } },
          { tool: "HTML + Pillow", what: { uz: "post maketlari 1080×1350 brend-gayd bo‘yicha", ru: "макеты постов 1080×1350 по бренд-гайду" } },
          { tool: "Instagram trend tahlili", what: { uz: "raqobatchilar reelsi, mavzu takrorlanmasligi", ru: "reels конкурентов, чтобы не повторять темы" } }
        ],
        totals: [
          { value: "2:12", label: { uz: "Quvvat Reels", ru: "Reels Quvvat" } },
          { value: "1:20", label: { uz: "Quvvat postlar + reja", ru: "Посты Quvvat + план" } },
          { value: "1:53", label: { uz: "Turon video", ru: "Видео Turon" } },
          { value: "0:27", label: { uz: "Turon postlar", ru: "Посты Turon" } }
        ] }
    ]
  },
  {
    id: "butcoin",
    kind: "tz",
    year: "2026",
    client: "Butcoin · BUTCOFF",
    short: { uz: "Musiqa · reklama video · klip · kontent-reja", ru: "Музыка · рекламное видео · клип · контент-план" },
    title: { uz: "24/7 qahvaxona uchun qo‘shiq, klip va kontent-reja", ru: "Песня, клип и контент-план для кофейни 24/7" },
    summary: { uz: "Test topshiriq: qahva reklamasi uchun musiqa (Claude + Suno), o‘zim suratga olgan va montaj qilgan reklama video, multfilm-klip va kontent-reja.", ru: "Тестовое задание: музыка для рекламы кофе (Claude + Suno), рекламное видео — сам снял и смонтировал, мультклип и контент-план." },
    cover: "assets/butcoin/ad.jpg",
    tags: ["Suno", "Claude", "Suratga olish", "Montaj", "AI-klip", "Kontent-reja"],
    stats: [
      { value: "2", label: { uz: "video: reklama + klip", ru: "видео: реклама + клип" } },
      { value: "129", label: { uz: "BPM, drop 17,5 s", ru: "BPM, дроп 17,5 с" } },
      { value: "5", label: { uz: "reels g‘oyasi", ru: "идей reels" } },
      { value: "18", label: { uz: "kadr storiboard", ru: "кадров раскадровки" } }
    ],
    sections: [
      { type: "text", kicker: { uz: "G‘oya", ru: "Идея" }, title: { uz: "Tungi soat 3 — qahvaxona uyg‘oq", ru: "3 часа ночи — кофейня не спит" },
        body: { uz: "Klip bitta hikoya: kechasi uyqusiz yigit pijamada qahvaxonaga keladi — espresso, shirinliklar, drop paytida hamma raqsga tushadi. Har bir kadr bitga tushadi: 1,86 s qadam, drop 17,5 s da.",
                ru: "Клип — одна история: ночью парень в пижаме идёт в кофейню — эспрессо, сладости, на дропе все танцуют. Каждый кадр ложится в бит: шаг 1,86 с, дроп на 17,5 с." } },
      { type: "audio", kicker: { uz: "Musiqa", ru: "Музыка" }, title: { uz: "Qahva reklamasi uchun musiqa", ru: "Музыка для рекламы кофе" },
        src: "assets/butcoin/chorus.mp3", caption: { uz: "Naqorat · 21 s · matn va prompt — Claude, musiqa — Suno. Hammasini o‘zim qildim.", ru: "Припев · 21 с · текст и промпт — Claude, музыка — Suno. Всё сделал сам." } },
      { type: "videos", kicker: { uz: "Video", ru: "Видео" }, title: { uz: "Reklama video — o‘zim suratga oldim va montaj qildim", ru: "Рекламное видео — сам снял и смонтировал" },
        items: [ { src: "assets/butcoin/ad.mp4", poster: "assets/butcoin/ad.jpg", caption: { uz: "9:16 · 33 s · suratga olish + montaj", ru: "9:16 · 33 с · съёмка + монтаж" } } ] },
      { type: "videos", kicker: { uz: "Klip", ru: "Клип" }, title: { uz: "Lyric-klip (AI-animatsiya)", ru: "Лирик-клип (AI-анимация)" },
        items: [ { src: "assets/butcoin/clip.mp4", poster: "assets/butcoin/clip.jpg", caption: { uz: "9:16 · AI-animatsiya + matn bit ostida", ru: "9:16 · AI-анимация + текст под бит" } } ] },
      { type: "photos", cls: "sheets", kicker: { uz: "Jarayon", ru: "Процесс" }, title: { uz: "Storiboard → 3D previz → brend", ru: "Раскадровка → 3D-превиз → бренд" },
        items: [
          { src: "assets/butcoin/kf_sheet.jpg", caption: { uz: "Kalit kadrlar", ru: "Ключевые кадры" } },
          { src: "assets/butcoin/pv_sheet.jpg", caption: { uz: "Blender previz", ru: "Превиз в Blender" } },
          { src: "assets/butcoin/brand_sheet.jpg", caption: { uz: "Brend kadrlari", ru: "Брендовые кадры" } }
        ] },
      { type: "plan", kicker: { uz: "Kontent-reja", ru: "Контент-план" }, title: { uz: "Reels g‘oyalari (trend asosida)", ru: "Идеи reels (на основе трендов)" },
        note: { uz: "Har bir g‘oya uchun — real referens va uning ko‘rishlari, maqsad, ssenariy va kutilgan natija.", ru: "У каждой идеи — реальный референс с просмотрами, цель, сценарий и ожидаемый результат." },
        links: [
          { label: { uz: "Google Sheets’da ochish ↗", ru: "Открыть в Google Sheets ↗" }, href: "https://docs.google.com/spreadsheets/d/1w4y3S0tetYOG532nXobqL9xnj-Nu3x-f-2S5rgUOjO8/edit?gid=673312559#gid=673312559" },
          { label: { uz: "Jadvalni yuklab olish (Excel)", ru: "Скачать таблицу (Excel)" }, href: "assets/butcoin/Butcoin_kontent_reja.xlsx", download: true } ],
        rows: [
          { day: "1", items: { uz: "«Bu Butcoin-ku?» — kassadagi hazil", ru: "«Это же Butcoin?» — шутка у кассы" } },
          { day: "2", items: { uz: "Yashirin kamera: barista-sommelye", ru: "Скрытая камера: бариста-сомелье" } },
          { day: "3", items: { uz: "Tanlay olmaslik — achchiqmi, yengilmi", ru: "Не могу выбрать — крепкий или лёгкий" } },
          { day: "4", items: { uz: "POV: birinchi marta pafosli qahvaxonada", ru: "POV: первый раз в пафосной кофейне" } },
          { day: "5", items: { uz: "Uxlamaydigan qahvaxona — tungi holatlar", ru: "Кофейня, которая не спит — ночные ситуации" } }
        ] }
    ]
  },
  {
    id: "redteam",
    kind: "tz",
    year: "2026",
    client: "Red Team",
    short: { uz: "Motion grafika · dizayn · montaj", ru: "Моушен-графика · дизайн · монтаж" },
    title: { uz: "Avtomobilni ovoz bilan boshqarish (AI) — motion grafika va montaj", ru: "Голосовое AI-управление авто — моушен-графика и монтаж" },
    summary: { uz: "Test topshiriq: buyurtmachi kameraga olingan oddiy videoni yubordi. Men uning ustiga motion grafika qildim, dizaynni ularning profili uslubiga moslab, montaj qildim.", ru: "Тестовое задание: заказчик прислал простое видео, снятое на камеру. Я сделал поверх моушен-графику, дизайн под стиль их профиля и монтаж." },
    cover: "assets/redteam/motion.jpg",
    tags: ["Motion", "Dizayn", "Montaj", "AI"],
    stats: [
      { value: "30", label: { uz: "soniya video", ru: "секунд видео" } },
      { value: "9:16", label: { uz: "Reels format", ru: "формат Reels" } },
      { value: "1", label: { uz: "oddiy xom video → tayyor reklama", ru: "простое сырое видео → готовая реклама" } }
    ],
    sections: [
      { type: "text", kicker: { uz: "Vazifa", ru: "Задача" }, title: { uz: "Oddiy videodan — brend roligi", ru: "Из простого видео — ролик бренда" },
        body: { uz: "Buyurtmachi kameraga olingan oddiy videoni yubordi: mashinani ovoz bilan boshqarish (AI). Vazifa — buni ko‘zni tortadigan rolikka aylantirish.<br><b>Nima qildim:</b> ovozli buyruqlarni ko‘rsatadigan motion grafika, ularning profili uslubidagi dizayn va to‘liq montaj.",
                ru: "Заказчик прислал простое видео, снятое на камеру: голосовое AI-управление машиной. Задача — превратить его в цепляющий ролик.<br><b>Что сделал:</b> моушен-графику, которая показывает голосовые команды, дизайн в стиле их профиля и полный монтаж." } },
      { type: "videos", kicker: { uz: "Natija", ru: "Результат" }, title: { uz: "Tayyor rolik", ru: "Готовый ролик" },
        items: [ { src: "assets/redteam/motion.mp4", poster: "assets/redteam/motion.jpg", caption: { uz: "9:16 · 30 s · motion grafika + montaj", ru: "9:16 · 30 с · моушен-графика + монтаж" } } ] }
    ]
  }
];
