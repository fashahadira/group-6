/* Group 6 - website script: BM/EN text, language popup (AR / 3D), mobile menu, menu highlight */
(() => {
  "use strict";
  // ---- where the buttons go (change here if the folders move) ----
  const AR_PAGE = { en: "coding/English/index.html", ms: "coding/Malay/index.html", kdz: "coding/Kadazandusun/index.html" };
  const VIEWER_PAGE = "coding/Viewer/index.html";

  // ---- website text in two languages (data-i18n="key" in index.html) ----
  const TEXT = {
    en: {
      skip: "Skip to content", nav_home: "Home", nav_about: "About",
      nav_synopsis: "Synopsis", nav_characters: "Characters", brand_sub: "AR Storybook", hero_eyebrow: "Sabah folklore · Augmented Reality",
      syn_eyebrow: "Synopsis", syn_title: "The legend of Tamparuli Bridge", v1: "Honesty", v2: "Forgiveness", v3: "Love & compassion",
      syn1: "This story follows Robinson, a British officer in Tamparuli who falls in love with Solungkoi, a beautiful village girl. But Intang is consumed by jealousy because his love for Solungkoi is not returned.",
      syn2: "Meanwhile, the construction of Tamparuli Bridge keeps collapsing under the strong river current. Odu, the village bomoh, says the river spirit demands the sacrifice of a beautiful girl. Intang's evil plan begins: he forces Odu to send a letter to Robinson naming Solungkoi as the sacrifice.",
      syn3: "Afraid of being scolded by his superior and losing his job, Robinson makes the heartbreaking decision to sacrifice Solungkoi. Before sinking into the water, Solungkoi vows that the bridge will never stand firm until Robinson is united with her.",
      syn4: "Overcome by grief and guilt, Robinson finally leaps into the river. At once the water grows calm and the bridge is built strong at last. Intang's wicked deed is exposed and he is arrested by the police.",
      syn5: "Today, Tamparuli Bridge stands proudly, and the story of Solungkoi's sacrifice is remembered to this day.",
      syn6: "May this story teach us all to always be honest, to let go of grudges, and to cherish the value of love and compassion in life.",
      ch_eyebrow: "Characters", ch_title: "Meet the people of the legend", ch_lead: "Five characters shape the story. Each one also appears in 3D in the AR experience.",
      r_sol: "Main character", r_rob: "Main character", r_int: "Antagonist", r_odu: "Bobolian (priestess)", r_tom: "River spirit",
      d_sol: "A kind and faithful young Kadazandusun woman in traditional Sinuangga and Tapi. Her tragic sacrifice lies at the heart of the legend.",
      d_rob: "A responsible and ambitious British officer who loves Solungkoi, yet struggles to stand firm under pressure from his superiors.",
      d_int: "A jealous and vengeful young villager. He bribes Odu so that Solungkoi is chosen as the sacrifice.",
      d_odu: "The wise village priestess who relays the river spirit's demand, but lets greed sway her judgment.",
      d_tom: "A mysterious and unforgiving water spirit who stops the bridge from being built until a sacrifice is offered.",
 nav_ar: "AR Experience", nav_guide: "Guide",
      hero_desc: "Discover the legend of Tamparuli Bridge through an interactive and exciting AR experience!",
      btn_ar: "Start scanning (AR)", btn_3d: "No book? View in 3D",
      badge1: "Ages 5–10", badge2: "12 illustrated pages", badge3: "3 languages",
      about_eyebrow: "About the book", about_title: "A Sabah legend that comes alive",
      about_p1: "Kisah Legenda Jambatan Tamparuli is an augmented reality children's folklore storybook inspired by the legend of the Tamparuli Bridge in Sabah, Borneo.",
      about_p2: "Read the printed book, then scan its pictures with your phone to see the characters appear in 3D, hear the story narrated, and discover Borneo heritage in a fun way.",
      stat1: "Illustrated pages", stat2: "Languages", stat3: "AR characters", stat4: "Age group (years)",
      ar_eyebrow: "AR experience", ar_title: "Three simple steps",
      s1_t: "Choose your language", s1_p: "Pick English, Bahasa Melayu or Kadazandusun. You can change it again at any time inside the AR screen.",
      s2_t: "Scan a picture", s2_p: "Allow the camera and point it at any illustrated page of the book. Keep the whole picture on the screen.",
      s3_t: "Play and learn", s3_p: "The character appears in 3D and the narrator tells the story. Drag to turn it and pinch to zoom in and out.",
      f1: "3D animated characters", f2: "Narrator voice in 3 languages", f3: "Background sounds for each page", f4: "Mute and language buttons inside AR", f5: "Works in your phone browser, no app needed",
      g_eyebrow: "Guide", g_title: "Before you start",
      g1: "A phone or tablet with a camera", g2: "An internet connection", g3: "Allow camera access when your browser asks", g4: "Chrome on Android or Safari on iPhone", g5: "Good light, and hold the phone steady about 20–30 cm from the page",
      faq_t: "Questions and answers",
      q1: "The camera does not start", a1: "Allow camera access for this website, and make sure the address starts with https://.",
      q2: "The 3D character does not appear", a2: "Keep the whole picture inside the screen, in good light and without glare, then hold still for a moment.",
      q3: "I cannot hear anything", a3: "Turn up the phone volume, switch off silent mode, and check that the speaker button inside the AR screen is not muted.",
      q4: "How do I change the language?", a4: "Tap the globe button inside the AR screen. The text and the narrator voice change straight away.",
      q5: "I do not have the book", a5: "Choose “No book? View in 3D” to explore the characters on your screen.",
      foot_p: "An augmented reality folklore storybook for children, rooted in Borneo heritage.", foot_g: "Group 6 · Augmented Reality project",
      m_title: "Choose AR Language",
    },
    ms: {
      skip: "Langkau ke kandungan", nav_home: "Laman Utama", nav_about: "Tentang",
      nav_synopsis: "Sinopsis", nav_characters: "Watak", brand_sub: "Buku Cerita AR", hero_eyebrow: "Cerita rakyat Sabah · Realiti Tambahan",
      syn_eyebrow: "Sinopsis", syn_title: "Legenda Jambatan Tamparuli", v1: "Kejujuran", v2: "Tidak berdendam", v3: "Kasih sayang",
      syn1: "Kisah ini mengisahkan tentang Robinson, seorang pegawai British di Tamparuli yang jatuh hati kepada Solungkoi, seorang gadis kampung yang jelita. Namun, Intang berasa sangat cemburu kerana cintanya kepada Solungkoi tidak dibalas.",
      syn2: "Pada masa yang sama, pembinaan Jambatan Tamparuli sering roboh akibat arus sungai yang deras. Odu, seorang bomoh kampung, memberitahu bahawa penunggu sungai meminta korban seorang gadis cantik. Niat jahat Intang bermula dan dia memaksa Odu menghantar surat kepada Robinson untuk memilih Solungkoi sebagai korban.",
      syn3: "Kerana takut dimarahi ketua dan kehilangan pekerjaannya, Robinson membuat keputusan sedih dengan mengorbankan Solungkoi. Sebelum tenggelam ke dalam air, Solungkoi bersumpah bahawa jambatan itu tidak akan berdiri kukuh selagi Robinson tidak bersatu dengannya.",
      syn4: "Oleh sebab terlalu sedih dan rasa bersalah, Robinson akhirnya terjun ke dalam sungai. Serta-merta, air sungai menjadi tenang dan jambatan akhirnya berjaya dibina dengan kukuh. Perbuatan jahat Intang pula terbongkar lalu dia ditangkap oleh pihak polis.",
      syn5: "Kini, Jambatan Tamparuli berdiri megah dan kisah pengorbanan Solungkoi terus diingati sehingga ke hari ini.",
      syn6: "Semoga kisah ini dapat memberikan pengajaran kepada kita semua untuk sentiasa bersikap jujur, tidak berdendam, dan menghargai nilai kasih sayang dalam kehidupan.",
      ch_eyebrow: "Watak", ch_title: "Kenali watak dalam legenda", ch_lead: "Lima watak membentuk kisah ini. Setiap satu turut muncul dalam 3D melalui pengalaman AR.",
      r_sol: "Watak utama", r_rob: "Watak utama", r_int: "Antagonis", r_odu: "Bobolian (bomoh wanita)", r_tom: "Penunggu sungai",
      d_sol: "Gadis Kadazandusun yang baik hati dan setia, berpakaian tradisional Sinuangga dan Tapi. Pengorbanannya yang tragis menjadi inti legenda ini.",
      d_rob: "Pegawai British yang bertanggungjawab dan bercita-cita tinggi. Dia mencintai Solungkoi tetapi sukar berpendirian apabila ditekan oleh atasannya.",
      d_int: "Pemuda kampung yang cemburu dan berdendam. Dia merasuah Odu supaya Solungkoi dipilih sebagai korban.",
      d_odu: "Bomoh kampung yang arif tentang adat dan kepercayaan, menyampaikan permintaan penunggu sungai tetapi tewas kepada tamak.",
      d_tom: "Roh air yang misteri dan tidak mengenal belas kasihan, menghalang pembinaan jambatan sehingga korban diberikan.",
 nav_ar: "Pengalaman AR", nav_guide: "Panduan",
      hero_desc: "Terokai kisah legenda Jambatan Tamparuli melalui pengalaman AR yang interaktif dan menarik!",
      btn_ar: "Mula mengimbas (AR)", btn_3d: "Tiada buku? Lihat dalam 3D",
      badge1: "Umur 5–10 tahun", badge2: "12 halaman bergambar", badge3: "3 bahasa",
      about_eyebrow: "Tentang buku", about_title: "Legenda Sabah yang menjadi hidup",
      about_p1: "Kisah Legenda Jambatan Tamparuli ialah buku cerita rakyat kanak-kanak realiti tambahan (AR) yang diinspirasikan oleh legenda Jambatan Tamparuli di Sabah, Borneo.",
      about_p2: "Baca buku bercetak, kemudian imbas gambarnya dengan telefon anda untuk melihat watak muncul dalam 3D, mendengar cerita dibacakan, dan mengenali warisan Borneo dengan cara yang menyeronokkan.",
      stat1: "Halaman bergambar", stat2: "Bahasa", stat3: "Watak AR", stat4: "Peringkat umur (tahun)",
      ar_eyebrow: "Pengalaman AR", ar_title: "Tiga langkah mudah",
      s1_t: "Pilih bahasa anda", s1_p: "Pilih English, Bahasa Melayu atau Kadazandusun. Anda boleh menukarnya pada bila-bila masa di dalam skrin AR.",
      s2_t: "Imbas gambar", s2_p: "Benarkan kamera dan halakan ke mana-mana halaman bergambar dalam buku. Pastikan keseluruhan gambar berada dalam skrin.",
      s3_t: "Main dan belajar", s3_p: "Watak muncul dalam 3D dan pencerita membacakan kisahnya. Seret untuk memutar dan cubit untuk zum masuk atau keluar.",
      f1: "Watak 3D beranimasi", f2: "Suara pencerita dalam 3 bahasa", f3: "Bunyi latar untuk setiap halaman", f4: "Butang senyap dan tukar bahasa dalam AR", f5: "Berfungsi dalam pelayar telefon, tiada aplikasi diperlukan",
      g_eyebrow: "Panduan", g_title: "Sebelum bermula",
      g1: "Telefon atau tablet yang mempunyai kamera", g2: "Sambungan internet", g3: "Benarkan akses kamera apabila pelayar bertanya", g4: "Chrome pada Android atau Safari pada iPhone", g5: "Cahaya yang baik, dan pegang telefon dengan stabil kira-kira 20–30 cm dari halaman",
      faq_t: "Soalan dan jawapan",
      q1: "Kamera tidak bermula", a1: "Benarkan akses kamera untuk laman web ini, dan pastikan alamat bermula dengan https://.",
      q2: "Watak 3D tidak muncul", a2: "Pastikan keseluruhan gambar berada dalam skrin, dengan cahaya yang baik dan tanpa silau, kemudian kekalkan sebentar.",
      q3: "Saya tidak mendengar apa-apa", a3: "Kuatkan volum telefon, matikan mod senyap, dan semak butang pembesar suara dalam skrin AR tidak disenyapkan.",
      q4: "Bagaimana menukar bahasa?", a4: "Ketik butang glob dalam skrin AR. Teks dan suara pencerita bertukar serta-merta.",
      q5: "Saya tidak mempunyai buku", a5: "Pilih “Tiada buku? Lihat dalam 3D” untuk meneroka watak pada skrin anda.",
      foot_p: "Buku cerita rakyat realiti tambahan untuk kanak-kanak, berakar pada warisan Borneo.", foot_g: "Kumpulan 6 · Projek Realiti Tambahan",
      m_title: "Pilih Bahasa AR",
    },
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // ---- website language (BM / EN) ----
  const setSiteLang = (code) => {
    const t = TEXT[code] || TEXT.en;
    $$("[data-i18n]").forEach((el) => { if (t[el.dataset.i18n]) el.textContent = t[el.dataset.i18n]; });
    $$("[data-site-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.siteLang === code)));
    document.documentElement.lang = code;
    try { localStorage.setItem("g6site", code); } catch (e) {}
  };
  // first visit: BM if the phone is set to Malay, otherwise EN; afterwards the last choice
  let saved = (navigator.language || "").toLowerCase().startsWith("ms") ? "ms" : "en";
  try { saved = localStorage.getItem("g6site") || saved; } catch (e) {}
  $$("[data-site-lang]").forEach((b) => (b.onclick = () => setSiteLang(b.dataset.siteLang)));
  setSiteLang(saved);

  // ---- mobile menu ----
  const burger = $("#burger"), menu = $("#menu");
  const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.onclick = () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", String(o)); };
  $$("#menu a").forEach((a) => a.addEventListener("click", closeMenu));

  // ---- highlight the menu link of the section being read ----
  const links = $$("#menu a");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["home", "synopsis", "characters", "ar", "guide"].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  // ---- the two big buttons go straight to the AR page / 3D viewer, in the website's current language (BM or EN).
  //      The language can still be changed inside the AR screen and the 3D viewer (globe button). ----
  $$("[data-mode]").forEach((b) => (b.onclick = () => {
    const c = document.documentElement.lang === "ms" ? "ms" : "en";
    location.href = (b.dataset.mode === "ar" ? AR_PAGE[c] : VIEWER_PAGE) + "?lang=" + c;
  }));
})();
