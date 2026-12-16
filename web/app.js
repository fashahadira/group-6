(() => {
  "use strict";

  // 1. Settings: page links
  const AR_PAGE = {
    en: "coding/English/index.html",
    ms: "coding/Malay/index.html",
    kdz: "coding/Kadazandusun/index.html",
  };
  const VIEWER_PAGE = "coding/Viewer/index.html";

  // 2. Website text in 2 languages
  const TEXT = {
    // 1. English text
    en: {
      nav_about: "About the Story",
      nav_guide: "User Guide",
      syn_eyebrow: "Story Synopsis",
      btn_ar: "Scan with AR",
      btn_3d: "Explore 3D Characters",
      ar_title: "How to Experience AR",
      g_title: "User Guide",
      g_before: "1. Before You Start",
      g_need: "Make sure you have the following:",
      faq_t: "2. Troubleshooting & FAQ",
      s1_t: "Start Scanning",
      s1_p: "Tap the <strong>Scan with AR</strong> button on the homepage to open the AR camera.",
      s2_t: "Scan a Storybook Page",
      s2_p: "Allow camera access and point your device at any illustrated page in the storybook. Make sure the entire picture is visible on your screen.",
      s3_t: "Play and Learn!",
      s3_p: "Watch the characters appear in 3D while the narrator tells the story. Tap a character to explore different animations, drag to rotate it, and pinch to zoom in or out. You can also change the text and narration language directly inside the AR screen.",
      g1: "A smartphone or tablet with a working camera.",
      g2: "A stable internet connection.",
      g3: "Camera permission enabled for the website.",
      g4: "Google Chrome on Android or Safari on iPhone.",
      g5: "Sufficient lighting to scan the storybook pages clearly.",
      g6: "A printed AR storybook to scan and enjoy the experience.",
      q1: "Why is my camera not starting?",
      a1_1: "Make sure you have allowed camera access in your browser settings.",
      a1_2: "Refresh the website and try again.",
      q2: "Why doesn't the 3D character appear?",
      a2_1: "Make sure the storybook page is clearly visible.",
      a2_2: "Check that the lighting is sufficient.",
      a2_3: "Try scanning the page again.",
      q3: "Why can't I hear the narration?",
      a3_1: "Check your device's volume.",
      a3_2: "Make sure your device is not on silent mode.",
      a3_3: "Check your internet connection.",
      q4: "Why isn't the language changing?",
      a4_1: "Select your preferred language again inside the AR screen.",
      a4_2: "Wait a moment for the narration and text to update.",
      q5: "Can I use the AR experience without a printed book?",
      a5_1: "Yes! You can use the <strong>Explore 3D Characters</strong> feature on the homepage to view the 3D characters without scanning the physical storybook.",
      skip: "Skip to content",
      nav_home: "Home",
      brand_sub: "AR Storybook",
      hero_eyebrow: "Sabah folklore · Augmented Reality",
      syn_title: "The legend of Tamparuli Bridge",
      v1: "Honesty",
      v2: "Forgiveness",
      v3: "Love & compassion",
      syn1: "This story follows Robinson, a British officer in Tamparuli who falls in love with Solungkoi, a beautiful village girl. But Intang is consumed by jealousy because his love for Solungkoi is not returned.",
      syn2: "Meanwhile, the construction of Tamparuli Bridge keeps collapsing under the strong river current. Odu, the village bomoh, says the river spirit demands the sacrifice of a beautiful girl. Intang's evil plan begins: he forces Odu to send a letter to Robinson naming Solungkoi as the sacrifice.",
      syn3: "Afraid of being scolded by his superior and losing his job, Robinson makes the heartbreaking decision to sacrifice Solungkoi. Before sinking into the water, Solungkoi vows that the bridge will never stand firm until Robinson is united with her.",
      syn4: "Overcome by grief and guilt, Robinson finally leaps into the river. At once the water grows calm and the bridge is built strong at last. Intang's wicked deed is exposed and he is arrested by the police.",
      syn5: "Today, Tamparuli Bridge stands proudly, and the story of Solungkoi's sacrifice is remembered to this day.",
      syn6: "May this story teach us all to always be honest, to let go of grudges, and to cherish the value of love and compassion in life.",
      ch_eyebrow: "Characters",
      ch_title: "Meet the people of the legend",
      ch_lead: "Five characters shape the story. Each one also appears in 3D in the AR experience.",
      r_sol: "Main character",
      r_rob: "Main character",
      r_int: "Antagonist",
      r_odu: "Bobolian (priestess)",
      r_tom: "River spirit",
      d_sol:
        "A kind and faithful young Kadazandusun woman in traditional Sinuangga and Tapi. Her tragic sacrifice lies at the heart of the legend.",
      d_rob:
        "A responsible and ambitious British officer who loves Solungkoi, yet struggles to stand firm under pressure from his superiors.",
      d_int:
        "A jealous and vengeful young villager. He bribes Odu so that Solungkoi is chosen as the sacrifice.",
      d_odu:
        "The wise village priestess who relays the river spirit's demand, but lets greed sway her judgment.",
      d_tom:
        "A mysterious and unforgiving water spirit who stops the bridge from being built until a sacrifice is offered.",
      nav_ar: "AR Experience",
      hero_desc:
        "Discover the legend of Tamparuli Bridge through an interactive and exciting AR experience!",
      badge1: "Ages 6-12",
      badge2: "12 illustrated pages",
      badge3: "3 languages",
      about_eyebrow: "About the book",
      about_title: "A Sabah legend that comes alive",
      about_p1:
        "Kisah Legenda Jambatan Tamparuli is an augmented reality children's folklore storybook inspired by the legend of the Tamparuli Bridge in Sabah, Borneo.",
      stat1: "Illustrated pages",
      stat2: "Languages",
      stat3: "AR characters",
      stat4: "Age group (years)",
      ar_eyebrow: "AR experience",
      f1: "3D animated characters",
      f2: "Narrator voice in 3 languages",
      f3: "Background sounds for each page",
      f4: "Mute and language buttons inside AR",
      f5: "Works in your phone browser, no app needed",
      g_eyebrow: "Guide",
      foot_p: "An augmented reality folklore storybook for children, rooted in Borneo heritage.",
      foot_g: "Group 6 · Augmented Reality project",
      nav_feedback: "Feedback",
      fb_title: "Feedback",
      fb_lead: "Tell us what you think about the storybook and the AR experience. Your ideas help us improve.",
      fb_name: "Name",
      fb_email: "Email (optional)",
      fb_rate: "How was your experience?",
      fb_msg: "Your feedback",
      fb_send: "Send feedback",
      fb_sending: "Sending…",
      fb_ok: "Thank you! Your feedback has been sent.",
      fb_err: "Sorry, something went wrong. Please check your internet connection and try again.",
      fb_unset: "The feedback form is not connected yet.",
      m_title: "Choose AR Language",
    },
    // 2. Malay text
    ms: {
      nav_about: "Tentang Cerita",
      nav_guide: "Panduan Pengguna",
      syn_eyebrow: "Sinopsis Cerita",
      btn_ar: "Imbas dengan AR",
      btn_3d: "Teroka Watak 3D",
      ar_title: "Cara Mengalami AR",
      g_title: "Panduan Pengguna",
      g_before: "1. Sebelum Bermula",
      g_need: "Pastikan anda mempunyai perkara berikut:",
      faq_t: "2. Penyelesaian Masalah & Soalan Lazim",
      s1_t: "Mula Mengimbas",
      s1_p: "Ketik butang <strong>Imbas dengan AR</strong> di laman utama untuk membuka kamera AR.",
      s2_t: "Imbas Halaman Buku Cerita",
      s2_p: "Benarkan akses kamera dan halakan peranti anda ke mana-mana halaman bergambar dalam buku cerita. Pastikan keseluruhan gambar kelihatan pada skrin anda.",
      s3_t: "Main dan Belajar!",
      s3_p: "Lihat watak muncul dalam 3D sementara pencerita menyampaikan kisahnya. Ketik watak untuk meneroka animasi yang berbeza, seret untuk memutarnya, dan cubit untuk zum masuk atau keluar. Anda juga boleh menukar bahasa teks dan penceritaan terus di dalam skrin AR.",
      g1: "Telefon pintar atau tablet dengan kamera yang berfungsi.",
      g2: "Sambungan internet yang stabil.",
      g3: "Kebenaran kamera diaktifkan untuk laman web.",
      g4: "Google Chrome pada Android atau Safari pada iPhone.",
      g5: "Pencahayaan yang mencukupi untuk mengimbas halaman buku cerita dengan jelas.",
      g6: "Buku cerita AR bercetak untuk diimbas dan menikmati pengalaman ini.",
      q1: "Mengapa kamera saya tidak bermula?",
      a1_1: "Pastikan anda telah membenarkan akses kamera dalam tetapan pelayar.",
      a1_2: "Muat semula laman web dan cuba lagi.",
      q2: "Mengapa watak 3D tidak muncul?",
      a2_1: "Pastikan halaman buku cerita kelihatan dengan jelas.",
      a2_2: "Pastikan pencahayaan mencukupi.",
      a2_3: "Cuba imbas halaman itu sekali lagi.",
      q3: "Mengapa saya tidak mendengar penceritaan?",
      a3_1: "Periksa kelantangan peranti anda.",
      a3_2: "Pastikan peranti anda tidak berada dalam mod senyap.",
      a3_3: "Periksa sambungan internet anda.",
      q4: "Mengapa bahasa tidak bertukar?",
      a4_1: "Pilih semula bahasa pilihan anda di dalam skrin AR.",
      a4_2: "Tunggu sebentar sehingga penceritaan dan teks dikemas kini.",
      q5: "Bolehkah saya menggunakan pengalaman AR tanpa buku bercetak?",
      a5_1: "Ya! Anda boleh menggunakan ciri <strong>Teroka Watak 3D</strong> di laman utama untuk melihat watak 3D tanpa mengimbas buku cerita fizikal.",
      skip: "Langkau ke kandungan",
      nav_home: "Laman Utama",
      brand_sub: "Buku Cerita AR",
      hero_eyebrow: "Cerita rakyat Sabah · Realiti Tambahan",
      syn_title: "Legenda Jambatan Tamparuli",
      v1: "Kejujuran",
      v2: "Tidak berdendam",
      v3: "Kasih sayang",
      syn1: "Kisah ini mengisahkan tentang Robinson, seorang pegawai British di Tamparuli yang jatuh hati kepada Solungkoi, seorang gadis kampung yang jelita. Namun, Intang berasa sangat cemburu kerana cintanya kepada Solungkoi tidak dibalas.",
      syn2: "Pada masa yang sama, pembinaan Jambatan Tamparuli sering roboh akibat arus sungai yang deras. Odu, seorang bomoh kampung, memberitahu bahawa penunggu sungai meminta korban seorang gadis cantik. Niat jahat Intang bermula dan dia memaksa Odu menghantar surat kepada Robinson untuk memilih Solungkoi sebagai korban.",
      syn3: "Kerana takut dimarahi ketua dan kehilangan pekerjaannya, Robinson membuat keputusan sedih dengan mengorbankan Solungkoi. Sebelum tenggelam ke dalam air, Solungkoi bersumpah bahawa jambatan itu tidak akan berdiri kukuh selagi Robinson tidak bersatu dengannya.",
      syn4: "Oleh sebab terlalu sedih dan rasa bersalah, Robinson akhirnya terjun ke dalam sungai. Serta-merta, air sungai menjadi tenang dan jambatan akhirnya berjaya dibina dengan kukuh. Perbuatan jahat Intang pula terbongkar lalu dia ditangkap oleh pihak polis.",
      syn5: "Kini, Jambatan Tamparuli berdiri megah dan kisah pengorbanan Solungkoi terus diingati sehingga ke hari ini.",
      syn6: "Semoga kisah ini dapat memberikan pengajaran kepada kita semua untuk sentiasa bersikap jujur, tidak berdendam, dan menghargai nilai kasih sayang dalam kehidupan.",
      ch_eyebrow: "Watak",
      ch_title: "Kenali watak dalam legenda",
      ch_lead:
        "Lima watak membentuk kisah ini. Setiap satu turut muncul dalam 3D melalui pengalaman AR.",
      r_sol: "Watak utama",
      r_rob: "Watak utama",
      r_int: "Antagonis",
      r_odu: "Bobolian (bomoh wanita)",
      r_tom: "Penunggu sungai",
      d_sol:
        "Gadis Kadazandusun yang baik hati dan setia, berpakaian tradisional Sinuangga dan Tapi. Pengorbanannya yang tragis menjadi inti legenda ini.",
      d_rob:
        "Pegawai British yang bertanggungjawab dan bercita-cita tinggi. Dia mencintai Solungkoi tetapi sukar berpendirian apabila ditekan oleh atasannya.",
      d_int:
        "Pemuda kampung yang cemburu dan berdendam. Dia merasuah Odu supaya Solungkoi dipilih sebagai korban.",
      d_odu:
        "Bomoh kampung yang arif tentang adat dan kepercayaan, menyampaikan permintaan penunggu sungai tetapi tewas kepada tamak.",
      d_tom:
        "Roh air yang misteri dan tidak mengenal belas kasihan, menghalang pembinaan jambatan sehingga korban diberikan.",
      nav_ar: "Pengalaman AR",
      hero_desc:
        "Terokai kisah legenda Jambatan Tamparuli melalui pengalaman AR yang interaktif dan menarik!",
      badge1: "Umur 6–12 tahun",
      badge2: "12 halaman bergambar",
      badge3: "3 bahasa",
      about_eyebrow: "Tentang buku",
      about_title: "Legenda Sabah yang menjadi hidup",
      about_p1:
        "Kisah Legenda Jambatan Tamparuli ialah buku cerita rakyat kanak-kanak realiti tambahan (AR) yang diinspirasikan oleh legenda Jambatan Tamparuli di Sabah, Borneo.",
      stat1: "Halaman bergambar",
      stat2: "Bahasa",
      stat3: "Watak AR",
      stat4: "Peringkat umur (tahun)",
      ar_eyebrow: "Pengalaman AR",
      f1: "Watak 3D beranimasi",
      f2: "Suara pencerita dalam 3 bahasa",
      f3: "Bunyi latar untuk setiap halaman",
      f4: "Butang senyap dan tukar bahasa dalam AR",
      f5: "Berfungsi dalam pelayar telefon, tiada aplikasi diperlukan",
      g_eyebrow: "Panduan",
      foot_p: "Buku cerita rakyat realiti tambahan untuk kanak-kanak, berakar pada warisan Borneo.",
      foot_g: "Kumpulan 6 · Projek Realiti Tambahan",
      nav_feedback: "Maklum Balas",
      fb_title: "Maklum Balas",
      fb_lead: "Beritahu kami pendapat anda tentang buku cerita dan pengalaman AR ini. Idea anda membantu kami menambah baik.",
      fb_name: "Nama",
      fb_email: "E-mel (pilihan)",
      fb_rate: "Bagaimana pengalaman anda?",
      fb_msg: "Maklum balas anda",
      fb_send: "Hantar maklum balas",
      fb_sending: "Menghantar…",
      fb_ok: "Terima kasih! Maklum balas anda telah dihantar.",
      fb_err: "Maaf, sesuatu telah berlaku. Sila semak sambungan internet anda dan cuba lagi.",
      fb_unset: "Borang maklum balas belum disambungkan.",
      m_title: "Pilih Bahasa AR",
    },
  };

  // 3. Shortcuts
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // 4. Website language (BM / EN)
  const setSiteLang = (code) => {
    const t = TEXT[code] || TEXT.en;
    $$("[data-i18n]").forEach((el) => {
      const v = t[el.dataset.i18n];
      if (v) el[el.hasAttribute("data-i18n-rich") ? "innerHTML" : "textContent"] = v;
    });
    $$("[data-site-lang]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.siteLang === code)),
    );
    $$("[data-i18n-ph]").forEach((el) => {
      if (t[el.dataset.i18nPh]) el.placeholder = t[el.dataset.i18nPh];
    });
    document.documentElement.lang = code;
    try {
      localStorage.setItem("g6site", code);
    } catch (e) {}
  };

  // 5. First visit language and language buttons
  let saved = (navigator.language || "").toLowerCase().startsWith("ms") ? "ms" : "en";
  try {
    saved = localStorage.getItem("g6site") || saved;
  } catch (e) {}
  $$("[data-site-lang]").forEach((b) => (b.onclick = () => setSiteLang(b.dataset.siteLang)));
  setSiteLang(saved);

  // 6. Mobile menu
  const burger = $("#burger"),
    menu = $("#menu");
  const closeMenu = () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  };
  burger.onclick = () => {
    const o = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(o));
  };
  $$("#menu a").forEach((a) => a.addEventListener("click", closeMenu));

  // 7. Highlight the menu link of the section being read
  const links = $$("#menu a");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting)
            links.forEach((a) =>
              a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id),
            );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["home", "about", "ar", "guide", "feedback"].forEach((id) => {
      const s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  // 8. Feedback form (Formspree). The form address is the "action" of #fb-form in index.html
  const fb = $("#fb-form");
  if (fb) {
    const status = $("#fb-status"),
      send = $("button[type=submit]", fb);
    const say = (key, kind) => {
      status.dataset.i18n = key; // keeps the message in the right language when BM / EN is switched
      status.className = "fb-status " + kind;
      status.textContent = (TEXT[document.documentElement.lang] || TEXT.en)[key];
    };
    fb.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (fb.action.includes("YOUR_FORM_ID")) return say("fb_unset", "err");
      fb.elements.language.value = document.documentElement.lang;
      send.disabled = true;
      say("fb_sending", "");
      try {
        const r = await fetch(fb.action, {
          method: "POST",
          body: new FormData(fb),
          headers: { Accept: "application/json" },
        });
        if (!r.ok) throw new Error(r.status);
        fb.reset();
        say("fb_ok", "ok");
      } catch (err) {
        say("fb_err", "err");
      }
      send.disabled = false;
    });
  }

  // 9. AR and 3D buttons: choose the language first, then open the page
  const chooseLanguage = (mode) => {
    const box = document.createElement("dialog");
    box.style.cssText =
      "border:0;border-radius:20px;padding:20px;width:min(300px,85vw);background:#12452f;color:#fff;text-align:center";
    box.innerHTML =
      '<p style="margin:0 0 14px;font-weight:700">Pilih bahasa · Choose language</p>';

    const add = (text, action, main) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      b.style.cssText =
        "display:block;width:100%;margin-top:10px;padding:13px;border-radius:30px;font:inherit;font-weight:700;cursor:pointer;border:2px solid #fff;" +
        (main ? "background:#fff;color:#12452f" : "background:transparent;color:#fff");
      b.onclick = action;
      box.appendChild(b);
    };

    [
      ["ms", "Bahasa Melayu"],
      ["en", "English"],
      ["kdz", "Kadazandusun"],
    ].forEach(([code, name]) =>
      add(name, () => {
        box.close();
        location.href = (mode === "ar" ? AR_PAGE[code] : VIEWER_PAGE) + "?lang=" + code;
      }, true),
    );
    add("✕", () => box.close(), false);

    box.addEventListener("close", () => box.remove());
    document.body.appendChild(box);
    box.showModal();
  };

  $$("[data-mode]").forEach((b) => (b.onclick = () => chooseLanguage(b.dataset.mode)));
})();
