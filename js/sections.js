/* ============================================================================
   AstroGEO - Render & Interaktivitas Halaman Siswa
   (Beranda, Pengantar Mentimeter, Materi Scratch + 7 Teori + 8 Planet,
    serta Evaluasi Genially + LKPD/Kuis)
   ============================================================================ */
(function (global) {
  "use strict";

  var state = {
    activeScratchIdx: 0,
    activeTheoryId: "big-bang",
    activeTheoryStep: 0,
    activePlanetId: "bumi",
    quizSession: null, // { identity, startedAtMs, timerId, remainingSec }
    lastQuizResult: null
  };

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Sanitasi ringan untuk konten rich-text dari Panel Guru (mengizinkan tag aman saja)
  function sanitizeRichHtml(html) {
    var tmp = document.createElement("div");
    tmp.innerHTML = String(html || "");
    var dangerous = tmp.querySelectorAll("script, style, iframe, object, embed, link");
    for (var i = 0; i < dangerous.length; i++) {
      dangerous[i].parentNode.removeChild(dangerous[i]);
    }
    var all = tmp.querySelectorAll("*");
    for (var j = 0; j < all.length; j++) {
      var attrs = all[j].attributes;
      for (var k = attrs.length - 1; k >= 0; k--) {
        var name = attrs[k].name.toLowerCase();
        if (name.indexOf("on") === 0 || (name === "href" && /^javascript:/i.test(attrs[k].value))) {
          all[j].removeAttribute(attrs[k].name);
        }
      }
    }
    return tmp.innerHTML;
  }

  function navRowHtml(prevPage, nextPage) {
    var html = '<div class="btn-ref-row">';
    if (prevPage) {
      html +=
        '<button type="button" class="btn-hud-arrow btn-hud-arrow--prev" data-nav="' + prevPage + '">' +
        "Kembali</button>";
    }
    html +=
      '<button type="button" class="btn-hud-home" data-nav="beranda">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z"/></svg>' +
      "Rumah</button>";
    if (nextPage) {
      html +=
        '<button type="button" class="btn-hud-arrow btn-hud-arrow--next" data-nav="' + nextPage + '">' +
        "Lanjut</button>";
    }
    html += "</div>";
    return html;
  }

  /* --------------------------------------------------------------------------
     A. BERANDA
     -------------------------------------------------------------------------- */
  function renderBeranda() {
    var el = document.getElementById("page-beranda");
    if (!el) return;
    var svg = global.AstroSvg;

    el.innerHTML =
      '<div class="hero-cover">' +
      '<div class="hero-deco hero-deco--comet-1">' + svg.getCometSvg() + "</div>" +
      '<div class="hero-deco hero-deco--comet-2">' + svg.getCometSvg() + "</div>" +
      '<div class="hero-deco hero-deco--asteroid-left">' + svg.getAsteroidSvg() + "</div>" +
      '<div class="hero-deco hero-deco--asteroid-right">' + svg.getAsteroidSvg() + "</div>" +
      '<div class="hero-deco hero-deco--rocket">' + svg.getRocketSvg() + "</div>" +
      '<div class="hero-deco hero-deco--satellite">' + svg.getSatelliteSvg() + "</div>" +
      '<div class="hero-deco hero-deco--astronaut-left">' + svg.getAstronautSvg("left") + "</div>" +
      '<div class="hero-deco hero-deco--astronaut-right">' + svg.getAstronautSvg("right") + "</div>" +
      '<div class="hero-deco hero-deco--earth">' + svg.getEarthSvg() + "</div>" +
      '<div class="hero-center-content">' +
      '<div class="hero-greeting">Halo, Penjelajah AstroGEO!</div>' +
      '<div class="hero-logo-wrap" id="title-beranda">' + svg.getLogoSvg(false) + "</div>" +
      '<p class="hero-tagline">Jelajahi Tata Surya, Kenali Bumi Kita &mdash; Misi Pembelajaran IPA &amp; Geografi SMA Kelas X</p>' +
      '<button type="button" class="btn-hud-start" data-nav="pengantar">' +
      '<span class="btn-hud-start__icon">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><polygon points="7,4 20,12 7,20"/></svg>' +
      "</span>" +
      "<span>MULAI</span>" +
      "</button>" +
      "</div>" +
      "</div>" +
      // Alur Belajar 3 Langkah (kartu persegi membulat dengan ikon keluar bingkai)
      '<div style="margin-top:1.75rem;">' +
      '<h2 class="hud-title" style="text-align:center; font-size:1.15rem;">Peta Alur Misi AstroGEO</h2>' +
      '<div class="flow-cards-grid">' +
      '<div class="menu-pop-card menu-pop-card--orange reveal" role="button" tabindex="0" data-nav="pengantar">' +
      '<div class="menu-pop-card__icon-wrap">' + svg.getMenuIconSvg("pengantar") + "</div>" +
      '<div class="menu-pop-card__step" style="color:var(--accent-orange);">Tahap 01</div>' +
      '<div class="menu-pop-card__title">Pengantar</div>' +
      '<p class="menu-pop-card__desc">Pemanasan interaktif lewat <span class="keyword">Mentimeter</span> sebelum meluncur ke luar angkasa.</p>' +
      "</div>" +
      '<div class="menu-pop-card menu-pop-card--cyan reveal" role="button" tabindex="0" data-nav="materi">' +
      '<div class="menu-pop-card__icon-wrap">' + svg.getMenuIconSvg("materi") + "</div>" +
      '<div class="menu-pop-card__step" style="color:var(--neon-cyan);">Tahap 02</div>' +
      '<div class="menu-pop-card__title">Materi &amp; Eksplorasi</div>' +
      '<p class="menu-pop-card__desc">Media <span class="keyword">Scratch</span>, 7 teori pembentukan semesta &amp; tata surya, serta profil 8 planet.</p>' +
      "</div>" +
      '<div class="menu-pop-card menu-pop-card--magenta reveal" role="button" tabindex="0" data-nav="evaluasi">' +
      '<div class="menu-pop-card__icon-wrap">' + svg.getMenuIconSvg("evaluasi") + "</div>" +
      '<div class="menu-pop-card__step" style="color:var(--accent-gold);">Tahap 03</div>' +
      '<div class="menu-pop-card__title">Evaluasi &amp; LKPD</div>' +
      '<p class="menu-pop-card__desc">Tantangan <span class="keyword">Genially</span> dan misi kuis berhadiah lencana penjelajah.</p>' +
      "</div>" +
      "</div>" +
      "</div>" +
      // Tujuan Pembelajaran Singkat
      '<div class="hud-panel hud-panel--readable reveal" style="margin-top:1.75rem;">' +
      '<div class="hud-panel__header">' +
      '<h2 class="hud-title" style="margin:0; font-size:1.05rem;">Tujuan Pembelajaran Kelas X</h2>' +
      '<span style="font-size:0.8rem; color:var(--neon-cyan);">IPA / Fisika / Geografi</span>' +
      "</div>" +
      '<div class="objectives-grid">' +
      '<div class="objective-item"><span class="objective-num">1</span><div>Memahami kedudukan <span class="keyword">Tata Surya</span> dalam Galaksi Bima Sakti serta peran gravitasi Matahari.</div></div>' +
      '<div class="objective-item"><span class="objective-num">2</span><div>Membandingkan teori pembentukan <span class="keyword">alam semesta</span> dan <span class="keyword">tata surya</span> secara visual dan logis.</div></div>' +
      '<div class="objective-item"><span class="objective-num">3</span><div>Menganalisis rotasi, revolusi, dan karakteristik unik delapan <span class="keyword">planet</span> serta benda langit lainnya.</div></div>' +
      "</div>" +
      navRowHtml(null, "pengantar") +
      "</div>";
  }

  /* --------------------------------------------------------------------------
     B. PENGANTAR (MENTIMETER)
     -------------------------------------------------------------------------- */
  function renderPengantar(cfg) {
    var el = document.getElementById("page-pengantar");
    if (!el) return;
    var url = cfg.links.mentimeterUrl || "https://www.menti.com/alq6n3t7wtb5";
    var code = cfg.links.mentimeterCode || "alq6n3t7wtb5";

    el.innerHTML =
      '<div class="hud-panel hud-panel--readable">' +
      '<div class="hud-panel__header">' +
      '<h1 id="title-pengantar" class="hud-title" style="margin:0; font-size:clamp(1.1rem,3vw,1.5rem);">Tahap 1: Pengantar &amp; Apersepsi</h1>' +
      '<span style="color:var(--accent-orange); font-family:var(--font-display); font-size:0.78rem;">APERSEPSI MENTIMETER</span>' +
      "</div>" +
      '<div class="prompt-banner">' +
      "<strong>Halo, Penjelajah AstroGEO!</strong> Sebelum kita menjelajahi galaksi lebih jauh, menurutmu apa benda langit paling unik di Tata Surya dan mengapa <span class='keyword'>Bumi</span> menjadi satu-satunya tempat tinggal kita sejauh ini? Yuk, sampaikan pendapatmu lewat polling singkat di bawah ini!" +
      "</div>" +
      '<div class="menti-card-grid">' +
      "<div>" +
      '<p style="margin-top:0; color:var(--text-secondary);">Klik tombol di bawah untuk bergabung ke ruang voting <span class="keyword">Mentimeter</span>, atau masukkan kode di <a href="https://www.menti.com" target="_blank" rel="noopener" style="color:var(--neon-cyan);">menti.com</a>:</p>' +
      '<div class="menti-code-box">' +
      '<div style="font-size:0.82rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.1em;">Masukkan kode di menti.com</div>' +
      '<div class="menti-code-value" id="menti-code-display">' + escHtml(code) + "</div>" +
      '<button type="button" class="btn-neon btn-neon--sm" id="btn-copy-menti-code" style="margin-top:0.45rem;">Salin Kode</button>' +
      "</div>" +
      '<div style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-top:0.8rem;">' +
      '<a href="' + escHtml(url) + '" target="_blank" rel="noopener" class="btn-neon btn-neon--orange">Buka Mentimeter &#8599;</a>' +
      '<button type="button" id="btn-try-menti-iframe" class="btn-neon">Coba tampilkan di halaman ini</button>' +
      "</div>" +
      "</div>" +
      '<div class="qr-frame">' +
      '<div class="qr-canvas-wrap"><canvas id="menti-qr-canvas" aria-label="Kode QR Mentimeter"></canvas></div>' +
      '<div style="font-size:0.84rem; color:var(--neon-ice);"><strong>Scan QR dari Kamera HP</strong><br/>Otomatis mengarah ke ruang Mentimeter</div>' +
      "</div>" +
      "</div>" +
      '<div id="menti-embed-slot" style="margin-top:1.15rem;"></div>' +
      navRowHtml("beranda", "materi") +
      "</div>";

    // Render QR Code offline dari JS
    var canvas = document.getElementById("menti-qr-canvas");
    if (canvas && global.AstroQR) {
      global.AstroQR.renderToCanvas(canvas, url, { size: 176 });
    }

    var copyBtn = document.getElementById("btn-copy-menti-code");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(function () {
            global.AstroApp.toast("Kode Mentimeter disalin: " + code);
          });
        } else {
          global.AstroApp.toast("Kode Mentimeter: " + code);
        }
      });
    }

    var tryBtn = document.getElementById("btn-try-menti-iframe");
    if (tryBtn) {
      tryBtn.addEventListener("click", function () {
        var slot = document.getElementById("menti-embed-slot");
        if (!slot) return;
        slot.innerHTML =
          '<div class="embed-hud-frame embed-hud-frame--16-9" id="menti-iframe-wrap">' +
          '<iframe id="menti-iframe" src="' + escHtml(url) + '" title="Mentimeter AstroGEO" loading="lazy" allowfullscreen></iframe>' +
          "</div>" +
          '<div class="fallback-card" id="menti-fallback-note">' +
          '<p style="margin:0 0 0.65rem;">Catatan: Sebagian besar halaman voting Mentimeter memblokir tampilan di dalam iframe (aturan keamanan <code>X-Frame-Options</code>). Jika kotak di atas tampak kosong atau menolak terhubung, klik tombol di bawah untuk membuka langsung di tab baru.</p>' +
          '<a href="' + escHtml(url) + '" target="_blank" rel="noopener" class="btn-neon btn-neon--primary">Buka Mentimeter di Tab Baru &#8599;</a>' +
          "</div>";

        var iframe = document.getElementById("menti-iframe");
        iframe.addEventListener("error", function () {
          var wrap = document.getElementById("menti-iframe-wrap");
          if (wrap) wrap.style.display = "none";
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     C. MATERI (SCRATCH + TEORI + PLANET + MATERI TAMBAHAN GURU)
     -------------------------------------------------------------------------- */
  function renderScratchBlock(cfg) {
    var list = (cfg.links && cfg.links.scratchList) || [];
    if (!list.length) return "<p>Belum ada media Scratch.</p>";
    if (state.activeScratchIdx >= list.length) state.activeScratchIdx = 0;
    var item = list[state.activeScratchIdx];

    var tabsHtml = "";
    if (list.length > 1) {
      tabsHtml = '<div class="media-tabs" role="tablist">';
      list.forEach(function (sc, idx) {
        tabsHtml +=
          '<button type="button" class="media-tab-btn ' + (idx === state.activeScratchIdx ? "is-active" : "") + '" data-scratch-idx="' + idx + '">' +
          escHtml(sc.title) + "</button>";
      });
      tabsHtml += "</div>";
    }

    return (
      '<div class="hud-panel hud-panel--readable">' +
      '<div class="hud-panel__header">' +
      '<h1 id="title-materi" class="hud-title" style="margin:0; font-size:clamp(1.1rem,3vw,1.5rem);">Tahap 2: Eksplorasi Materi Tata Surya</h1>' +
      '<span style="color:var(--neon-cyan); font-family:var(--font-display); font-size:0.78rem;">MEDIA INTERAKTIF SCRATCH</span>' +
      "</div>" +
      tabsHtml +
      '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">' +
      '<strong style="color:var(--neon-ice);">' + escHtml(item.title) + "</strong>" +
      '<span style="font-size:0.84rem; color:var(--text-muted);">Klik bendera hijau di layar Scratch untuk memulai simulasi</span>' +
      "</div>" +
      '<div class="embed-hud-frame embed-hud-frame--4-3" id="scratch-iframe-frame">' +
      '<iframe id="scratch-iframe" src="' + escHtml(item.embedUrl) + '" title="' + escHtml(item.title) + '" allowtransparency="true" allowfullscreen loading="lazy"></iframe>' +
      "</div>" +
      '<div id="scratch-fallback-card" class="fallback-card" style="display:none;">' +
      '<p style="margin:0 0 0.7rem;">Media Scratch gagal dimuat di dalam halaman (kemungkinan jaringan sekolah memblokir embed). Tenang, kamu tetap bisa membukanya langsung!</p>' +
      '<a href="' + escHtml(item.url) + '" target="_blank" rel="noopener" class="btn-neon btn-neon--primary">Buka Scratch di Tab Baru &#8599;</a>' +
      "</div>" +
      '<div class="embed-toolbar">' +
      '<div style="display:flex; gap:0.55rem; flex-wrap:wrap;">' +
      '<a href="' + escHtml(item.url) + '" target="_blank" rel="noopener" class="btn-neon btn-neon--sm">Buka di Tab Baru &#8599;</a>' +
      '<button type="button" id="btn-scratch-fullscreen" class="btn-neon btn-neon--sm btn-neon--primary">Layar Penuh &#x26F6;</button>' +
      '<button type="button" id="btn-scratch-toggle-fallback" class="btn-neon btn-neon--sm">Kendala Tampilan?</button>' +
      "</div>" +
      '<span style="font-size:0.82rem; color:var(--text-muted);">Rasio responsif 4:3 (485&times;402)</span>' +
      "</div>" +
      // Panduan penggunaan media Scratch
      '<div class="scratch-guide-grid">' +
      '<div class="scratch-guide-card"><strong style="color:var(--neon-cyan);">1. Petunjuk &amp; Tujuan</strong><p style="margin:0.35rem 0 0; font-size:0.88rem; color:var(--text-secondary);">Mulai dari menu <em>Petunjuk Penggunaan</em> &amp; <em>Tujuan Pembelajaran</em> untuk memahami kontrol tombol LANJUT, KEMBALI, RUMAH, dan SUARA.</p></div>' +
      '<div class="scratch-guide-card"><strong style="color:var(--neon-cyan);">2. Rotasi &amp; Revolusi</strong><p style="margin:0.35rem 0 0; font-size:0.88rem; color:var(--text-secondary);">Amati animasi perputaran planet pada porosnya (<span class="keyword">rotasi</span>) dan peredaran mengelilingi Matahari (<span class="keyword">revolusi</span>).</p></div>' +
      '<div class="scratch-guide-card"><strong style="color:var(--neon-cyan);">3. Mengenal Tata Surya &amp; Planet</strong><p style="margin:0.35rem 0 0; font-size:0.88rem; color:var(--text-secondary);">Klik ikon planet untuk membuka kartu <span class="keyword">Karakteristik</span>, <span class="keyword">Ciri Khas</span>, serta menu <em>Referensi</em> di dalam Scratch.</p></div>' +
      "</div>" +
      "</div>"
    );
  }

  function renderTheoriesBlock() {
    var theories = global.AstroDefaults.THEORIES_DATA;
    var active = theories.find(function (t) { return t.id === state.activeTheoryId; }) || theories[0];
    if (state.activeTheoryStep >= active.steps.length) state.activeTheoryStep = 0;

    var tabsUniverse = "";
    var tabsSolar = "";
    theories.forEach(function (t) {
      var btn =
        '<button type="button" class="media-tab-btn ' + (t.id === active.id ? "is-active" : "") + '" data-theory-id="' + t.id + '">' +
        escHtml(t.title.replace(/^Teori |^Hipotesis /i, "")) + "</button>";
      if (t.group === "universe") tabsUniverse += btn;
      else tabsSolar += btn;
    });

    var stepButtons = "";
    active.steps.forEach(function (st, idx) {
      stepButtons +=
        '<button type="button" class="step-pill ' + (idx === state.activeTheoryStep ? "is-active" : "") + '" data-theory-step="' + idx + '">' +
        escHtml(st.label) + "</button>";
    });

    var pointsHtml = '<ul style="padding-left:1.2rem; margin:0.65rem 0; color:var(--text-secondary);">';
    active.points.forEach(function (pt) {
      pointsHtml += '<li style="margin-bottom:0.45rem;">' + pt + "</li>";
    });
    pointsHtml += "</ul>";

    var kwHtml = active.keywords
      .map(function (k) {
        return '<span class="hud-badge-pill is-unlocked" style="border-color:var(--neon-cyan); color:var(--neon-cyan); background:rgba(0,240,255,0.12);">' + escHtml(k) + "</span>";
      })
      .join(" ");

    var checksHtml = '<div class="mini-quiz-box"><strong style="color:var(--neon-cyan); font-family:var(--font-display); font-size:0.86rem;">CEK PEMAHAMAN CEPAT (3 SOAL)</strong>';
    active.checks.forEach(function (chk, qIdx) {
      checksHtml += '<div class="mini-q-item" data-mini-q="' + qIdx + '"><div style="font-weight:700; font-size:0.9rem;">' + (qIdx + 1) + ". " + escHtml(chk.question) + "</div>";
      chk.options.forEach(function (opt, oIdx) {
        checksHtml +=
          '<button type="button" class="mini-opt-btn" data-mini-theory="' + active.id + '" data-mini-q="' + qIdx + '" data-mini-opt="' + oIdx + '">' +
          String.fromCharCode(65 + oIdx) + ". " + escHtml(opt) + "</button>";
      });
      checksHtml += '<div class="mini-feedback" id="mini-fb-' + active.id + "-" + qIdx + '" style="margin-top:0.4rem; font-size:0.84rem;"></div></div>';
    });
    checksHtml += "</div>";

    // Tabel perbandingan semua teori
    var tableRows = theories
      .map(function (t) {
        return (
          "<tr>" +
          "<td><strong style='color:var(--neon-cyan);'>" + escHtml(t.title) + "</strong><br/><small style='color:var(--text-muted);'>" + escHtml(t.groupLabel) + "</small></td>" +
          "<td>" + escHtml(t.inventor) + "</td>" +
          "<td>" + escHtml(t.pros) + "</td>" +
          "<td>" + escHtml(t.cons) + "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<div class="hud-panel hud-panel--readable reveal" style="margin-top:1.4rem;">' +
      '<div class="hud-panel__header">' +
      '<h2 class="hud-title" style="margin:0; font-size:1.08rem;">Teori Pembentukan Alam Semesta &amp; Tata Surya</h2>' +
      '<span style="font-size:0.8rem; color:var(--accent-gold);">ILUSTRASI INTERAKTIF BERTAHAP</span>' +
      "</div>" +
      '<div style="margin-bottom:0.85rem;">' +
      '<div style="font-size:0.78rem; color:var(--accent-orange); font-family:var(--font-display); margin-bottom:0.35rem;">A. PEMBENTUKAN ALAM SEMESTA</div>' +
      '<div class="theory-group-tabs">' + tabsUniverse + "</div>" +
      '<div style="font-size:0.78rem; color:var(--neon-cyan); font-family:var(--font-display); margin-bottom:0.35rem;">B. PEMBENTUKAN TATA SURYA</div>' +
      '<div class="theory-group-tabs">' + tabsSolar + "</div>" +
      "</div>" +
      // Panel isi teori aktif
      '<div class="theory-layout">' +
      '<div class="theory-visual-box">' +
      '<div class="theory-svg-stage">' + global.AstroSvg.getTheoryIllustrationSvg(active.id, state.activeTheoryStep) + "</div>" +
      '<div class="stepper-controls">' + stepButtons + "</div>" +
      '<div class="step-caption">' + escHtml(active.steps[state.activeTheoryStep].caption) + "</div>" +
      "</div>" +
      "<div>" +
      '<span style="font-size:0.76rem; color:var(--accent-gold); font-family:var(--font-display);">' + escHtml(active.groupLabel) + "</span>" +
      '<h3 style="margin:0.2rem 0 0.35rem; color:#FFFFFF; font-size:1.15rem;">' + escHtml(active.title) + "</h3>" +
      '<div style="font-size:0.88rem; color:var(--neon-ice); margin-bottom:0.55rem;"><strong>Tokoh Pencetus:</strong> ' + escHtml(active.inventor) + "</div>" +
      pointsHtml +
      '<div style="display:flex; flex-wrap:wrap; gap:0.4rem; align-items:center; margin-top:0.5rem;"><strong style="font-size:0.82rem;">Kata Kunci:</strong> ' + kwHtml + "</div>" +
      '<div class="fun-fact-box"><span class="fun-fact-box__badge">Fakta Seru</span><p style="margin:0; font-size:0.9rem;">' + escHtml(active.funFact) + "</p></div>" +
      checksHtml +
      "</div>" +
      "</div>" +
      // Infografis Tabel Perbandingan Antar Teori
      '<div style="margin-top:1.5rem;">' +
      '<h3 class="hud-title" style="font-size:0.98rem;">Infografis Perbandingan Teori (Kelebihan &amp; Kekurangan)</h3>' +
      '<div class="hud-table-wrap"><table class="hud-table">' +
      "<thead><tr><th>Nama Teori</th><th>Tokoh</th><th>Kelebihan</th><th>Kekurangan / Catatan</th></tr></thead>" +
      "<tbody>" + tableRows + "</tbody>" +
      "</table></div>" +
      "</div>" +
      "</div>"
    );
  }

  function renderPlanetsBlock() {
    var planets = global.AstroDefaults.PLANETS_DATA;
    var active = planets.find(function (p) { return p.id === state.activePlanetId; }) || planets[2];

    var stripHtml = '<div class="planets-orbit-strip">';
    planets.forEach(function (p) {
      stripHtml +=
        '<button type="button" class="planet-chip-btn ' + (p.id === active.id ? "is-active" : "") + '" data-planet-id="' + p.id + '">' +
        global.AstroSvg.getPlanetSvg(p, p.sizePx) +
        '<strong style="font-family:var(--font-display); font-size:0.78rem;">' + p.order + ". " + escHtml(p.name) + "</strong>" +
        '<small style="font-size:0.72rem; color:var(--text-muted); text-align:center;">' + escHtml(p.shortTag) + "</small>" +
        "</button>";
    });
    stripHtml += "</div>";

    var charList = active.characteristics.map(function (c) { return "<li>" + escHtml(c) + "</li>"; }).join("");
    var traitList = active.traits.map(function (t) { return "<li>" + escHtml(t) + "</li>"; }).join("");

    return (
      '<div class="hud-panel hud-panel--readable reveal" style="margin-top:1.4rem;">' +
      '<div class="hud-panel__header">' +
      '<h2 class="hud-title" style="margin:0; font-size:1.08rem;">Infografis Planet Interaktif</h2>' +
      '<span style="font-size:0.8rem; color:var(--neon-cyan);">KLIK PLANET UNTUK DETAIL</span>' +
      "</div>" +
      '<p style="margin-top:0; color:var(--text-secondary);">Urutan 8 planet dari Matahari dengan perbandingan ukuran visual relatif. Pilih salah satu planet untuk melihat kotak <span class="keyword">KARAKTERISTIK</span> dan <span class="keyword">CIRI KHAS</span>-nya:</p>' +
      stripHtml +
      '<div class="planet-detail-card">' +
      '<div class="planet-detail-head">' +
      global.AstroSvg.getPlanetSvg(active, 84) +
      "<div>" +
      '<span style="font-size:0.76rem; color:var(--accent-gold); font-family:var(--font-display);">PLANET #' + active.order + " &bull; " + escHtml(active.category) + "</span>" +
      '<h3 style="margin:0.15rem 0; font-size:1.3rem;">' + escHtml(active.name) + "</h3>" +
      '<div style="font-size:0.86rem; color:var(--neon-ice);">Diameter: <strong>' + escHtml(active.diameter) + "</strong> &bull; Jarak: <strong>" + escHtml(active.distance) + "</strong> &bull; Rotasi: <strong>" + escHtml(active.rotation) + "</strong> &bull; Revolusi: <strong>" + escHtml(active.revolution) + "</strong></div>" +
      "</div>" +
      "</div>" +
      '<div class="dashed-duo-grid">' +
      '<div class="dashed-neon-box"><div class="dashed-neon-box__title">KARAKTERISTIK</div><ul style="padding-left:1.15rem; margin:0; font-size:0.9rem;">' + charList + "</ul></div>" +
      '<div class="dashed-neon-box dashed-neon-box--orange"><div class="dashed-neon-box__title">CIRI KHAS</div><ul style="padding-left:1.15rem; margin:0; font-size:0.9rem;">' + traitList + "</ul></div>" +
      "</div>" +
      '<div class="fun-fact-box"><span class="fun-fact-box__badge">Fakta Unik Planet</span><p style="margin:0; font-size:0.9rem;">' + escHtml(active.funFact) + "</p></div>" +
      "</div>" +
      "</div>"
    );
  }

  function convertYouTubeEmbed(url) {
    var m = String(url || "").match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{6,})/);
    return m ? "https://www.youtube.com/embed/" + m[1] : "";
  }

  function renderCustomMaterialsBlock(cfg) {
    var list = cfg.customMaterials || [];
    if (!list.length) return "";
    var cards = list
      .map(function (m) {
        var yt = convertYouTubeEmbed(m.youtubeUrl);
        return (
          '<div class="hud-panel hud-panel--readable reveal" style="margin-top:1.25rem;">' +
          '<h3 class="hud-title" style="font-size:1rem;">' + escHtml(m.title) + "</h3>" +
          (m.imageUrl
            ? '<img src="' + escHtml(m.imageUrl) + '" alt="' + escHtml(m.title) + '" style="max-width:100%; max-height:320px; border-radius:12px; border:1px solid var(--neon-cyan); margin-bottom:0.8rem;" loading="lazy"/>'
            : "") +
          '<div style="color:var(--text-secondary);">' + sanitizeRichHtml(m.contentHtml) + "</div>" +
          (yt
            ? '<div class="embed-hud-frame embed-hud-frame--16-9" style="margin-top:0.9rem;"><iframe src="' + escHtml(yt) + '" title="Video ' + escHtml(m.title) + '" allowfullscreen loading="lazy"></iframe></div>'
            : "") +
          "</div>"
        );
      })
      .join("");
    return cards;
  }

  function renderMateri(cfg) {
    var el = document.getElementById("page-materi");
    if (!el) return;

    el.innerHTML =
      renderScratchBlock(cfg) +
      renderTheoriesBlock() +
      renderPlanetsBlock() +
      renderCustomMaterialsBlock(cfg) +
      navRowHtml("pengantar", "evaluasi");

    // Event tab Scratch
    el.querySelectorAll("[data-scratch-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeScratchIdx = Number(btn.getAttribute("data-scratch-idx")) || 0;
        renderMateri(global.AstroApp.getConfig());
      });
    });

    // Event Scratch fullscreen & fallback
    var fsBtn = document.getElementById("btn-scratch-fullscreen");
    if (fsBtn) {
      fsBtn.addEventListener("click", function () {
        var frame = document.getElementById("scratch-iframe-frame");
        if (frame && frame.requestFullscreen) {
          frame.requestFullscreen().catch(function () {
            global.AstroApp.toast("Gunakan tombol 'Buka di Tab Baru' jika layar penuh dibatasi browser.");
          });
        }
      });
    }
    var fbToggle = document.getElementById("btn-scratch-toggle-fallback");
    if (fbToggle) {
      fbToggle.addEventListener("click", function () {
        var fb = document.getElementById("scratch-fallback-card");
        if (fb) fb.style.display = fb.style.display === "none" ? "block" : "none";
      });
    }
    var scIframe = document.getElementById("scratch-iframe");
    if (scIframe) {
      scIframe.addEventListener("error", function () {
        var fb = document.getElementById("scratch-fallback-card");
        if (fb) fb.style.display = "block";
      });
    }

    // Event Teori tabs & stepper
    el.querySelectorAll("[data-theory-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeTheoryId = btn.getAttribute("data-theory-id");
        state.activeTheoryStep = 0;
        global.AstroApp.markTheoryExplored(state.activeTheoryId);
        renderMateri(global.AstroApp.getConfig());
      });
    });
    el.querySelectorAll("[data-theory-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeTheoryStep = Number(btn.getAttribute("data-theory-step")) || 0;
        renderMateri(global.AstroApp.getConfig());
      });
    });

    // Event 3 Soal Cek Pemahaman per teori
    el.querySelectorAll("[data-mini-theory]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tId = btn.getAttribute("data-mini-theory");
        var qIdx = Number(btn.getAttribute("data-mini-q"));
        var oIdx = Number(btn.getAttribute("data-mini-opt"));
        var theory = global.AstroDefaults.THEORIES_DATA.find(function (t) { return t.id === tId; });
        if (!theory) return;
        var chk = theory.checks[qIdx];
        var container = btn.closest(".mini-q-item");
        container.querySelectorAll(".mini-opt-btn").forEach(function (b) {
          b.classList.remove("is-correct", "is-wrong");
        });
        var fb = document.getElementById("mini-fb-" + tId + "-" + qIdx);
        if (oIdx === chk.answer) {
          btn.classList.add("is-correct");
          if (fb) fb.innerHTML = '<span style="color:var(--accent-green); font-weight:700;">Benar!</span> ' + escHtml(chk.feedback);
        } else {
          btn.classList.add("is-wrong");
          if (fb) fb.innerHTML = '<span style="color:#ff8a8a; font-weight:700;">Belum tepat.</span> Coba pilih opsi lain ya!';
        }
        global.AstroApp.markTheoryExplored(tId);
      });
    });

    // Event Planet interaktif
    el.querySelectorAll("[data-planet-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activePlanetId = btn.getAttribute("data-planet-id");
        global.AstroApp.markPlanetExplored(state.activePlanetId);
        renderMateri(global.AstroApp.getConfig());
      });
    });

    global.AstroApp.observeReveals();
  }

  /* --------------------------------------------------------------------------
     D. EVALUASI (GENIALLY + LKPD / KUIS IDENTITAS SISWA)
     -------------------------------------------------------------------------- */
  function clearQuizTimer() {
    if (state.quizSession && state.quizSession.timerId) {
      clearInterval(state.quizSession.timerId);
      state.quizSession.timerId = null;
    }
  }

  function renderEvaluasi(cfg) {
    var el = document.getElementById("page-evaluasi");
    if (!el) return;
    var geniallyUrl = (cfg.links && cfg.links.geniallyUrl) || "https://view.genially.com/6b0e429a8566333f545fc753";

    var kelasOptions = '<option value="">-- Pilih Kelas --</option>';
    for (var k = 1; k <= 12; k++) {
      kelasOptions += '<option value="X-' + k + '">X-' + k + "</option>";
    }

    el.innerHTML =
      // Bagian 1: Genially
      '<div class="hud-panel hud-panel--readable">' +
      '<div class="hud-panel__header">' +
      '<h1 id="title-evaluasi" class="hud-title" style="margin:0; font-size:clamp(1.1rem,3vw,1.5rem);">Tahap 3: Evaluasi &amp; LKPD AstroGEO</h1>' +
      '<span style="color:var(--accent-gold); font-family:var(--font-display); font-size:0.78rem;">MISI GENIALLY &amp; KUIS</span>' +
      "</div>" +
      '<p style="margin-top:0; color:var(--text-secondary);">Selesaikan tantangan interaktif <span class="keyword">Genially</span> di bawah ini, lalu lanjutkan mengisi <span class="keyword">LKPD / Kuis</span> untuk mencatat skor ke daftar nilai guru.</p>' +
      '<div class="embed-hud-frame embed-hud-frame--16-9" id="genially-iframe-frame">' +
      '<iframe id="genially-iframe" src="' + escHtml(geniallyUrl) + '" title="Evaluasi Genially AstroGEO" allowfullscreen loading="lazy"></iframe>' +
      "</div>" +
      '<div id="genially-fallback-card" class="fallback-card" style="display:none;">' +
      '<p style="margin:0 0 0.7rem;">Media Genially tidak dapat tampil langsung di dalam halaman. Klik tombol di bawah untuk membukanya di tab baru.</p>' +
      '<a href="' + escHtml(geniallyUrl) + '" target="_blank" rel="noopener" class="btn-neon btn-neon--primary">Buka Genially di Tab Baru &#8599;</a>' +
      "</div>" +
      '<div class="embed-toolbar">' +
      '<div style="display:flex; gap:0.55rem; flex-wrap:wrap;">' +
      '<a href="' + escHtml(geniallyUrl) + '" target="_blank" rel="noopener" class="btn-neon btn-neon--sm">Buka di Tab Baru &#8599;</a>' +
      '<button type="button" id="btn-genially-toggle-fb" class="btn-neon btn-neon--sm">Kendala Tampilan?</button>' +
      "</div>" +
      '<span style="font-size:0.82rem; color:var(--text-muted);">Rasio responsif 16:9</span>' +
      "</div>" +
      "</div>" +
      // Bagian 2: LKPD / Kuis Identitas Siswa
      '<div class="hud-panel hud-panel--readable" style="margin-top:1.4rem;" id="lkpd-container">' +
      '<div class="hud-panel__header">' +
      '<h2 class="hud-title" style="margin:0; font-size:1.08rem;">LKPD &amp; Kuis Misi AstroGEO</h2>' +
      '<span id="quiz-timer-slot"></span>' +
      "</div>" +
      '<div id="lkpd-stage-slot"></div>' +
      "</div>" +
      navRowHtml("materi", null);

    var gBtn = document.getElementById("btn-genially-toggle-fb");
    if (gBtn) {
      gBtn.addEventListener("click", function () {
        var fb = document.getElementById("genially-fallback-card");
        if (fb) fb.style.display = fb.style.display === "none" ? "block" : "none";
      });
    }
    var gIframe = document.getElementById("genially-iframe");
    if (gIframe) {
      gIframe.addEventListener("error", function () {
        var fb = document.getElementById("genially-fallback-card");
        if (fb) fb.style.display = "block";
      });
    }

    renderLkpdStage(cfg, kelasOptions);
  }

  function renderLkpdStage(cfg, kelasOptions) {
    var slot = document.getElementById("lkpd-stage-slot");
    if (!slot) return;

    if (state.lastQuizResult) {
      renderQuizResultView(slot, state.lastQuizResult, cfg);
      return;
    }

    if (state.quizSession) {
      renderActiveQuizQuestions(slot, cfg);
      return;
    }

    var timerNote = cfg.quizSettings.timerMinutes > 0
      ? "Waktu pengerjaan: " + cfg.quizSettings.timerMinutes + " menit"
      : "Tanpa batas waktu";

    slot.innerHTML =
      '<form id="form-student-identity">' +
      '<p style="margin-top:0; color:var(--text-secondary);">Isi <span class="keyword">identitas penjelajah</span> dengan lengkap untuk membuka soal LKPD. (' + escHtml(timerNote) + ")</p>" +
      '<div class="quiz-identity-grid">' +
      '<div class="hud-field"><label class="hud-label" for="stu-nama">Nama Lengkap *</label><input id="stu-nama" class="hud-input" type="text" required placeholder="Contoh: Raka Pratama" /></div>' +
      '<div class="hud-field"><label class="hud-label" for="stu-kelas">Kelas *</label><select id="stu-kelas" class="hud-select" required>' + kelasOptions + "</select></div>" +
      '<div class="hud-field"><label class="hud-label" for="stu-absen">Nomor Absen *</label><input id="stu-absen" class="hud-input" type="number" min="1" max="60" required placeholder="Contoh: 14" /></div>' +
      '<div class="hud-field"><label class="hud-label" for="stu-nis">NIS (Opsional)</label><input id="stu-nis" class="hud-input" type="text" placeholder="Nomor Induk Siswa" /></div>' +
      "</div>" +
      '<div id="identity-warning-box" style="color:#ffd54a; font-size:0.88rem; margin-bottom:0.75rem;"></div>' +
      '<button type="submit" class="btn-neon btn-neon--primary">Mulai Kerjakan LKPD &rarr;</button>' +
      "</form>";

    var form = document.getElementById("form-student-identity");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nama = document.getElementById("stu-nama").value.trim();
      var kelas = document.getElementById("stu-kelas").value;
      var absen = document.getElementById("stu-absen").value.trim();
      var nis = document.getElementById("stu-nis").value.trim();
      var warn = document.getElementById("identity-warning-box");

      if (!nama || !kelas || !absen) {
        warn.textContent = "Harap lengkapi Nama Lengkap, Kelas, dan Nomor Absen.";
        return;
      }

      var isDup = global.AstroStorage.hasDuplicateSubmission(nama, kelas, absen);
      if (isDup && !cfg.quizSettings.allowRetake) {
        warn.innerHTML =
          '<span style="color:#ff8a8a;">Identitas <strong>' + escHtml(nama) + " (" + escHtml(kelas) + ", Absen " + escHtml(absen) +
          ")</strong> sudah tercatat mengerjakan kuis di perangkat ini. Pengaturan guru saat ini tidak mengizinkan pengisian ulang.</span>";
        return;
      }

      clearQuizTimer();
      var mins = Number(cfg.quizSettings.timerMinutes) || 0;
      state.quizSession = {
        identity: { nama: nama, kelas: kelas, absen: absen, nis: nis },
        startedAtMs: Date.now(),
        remainingSec: mins > 0 ? mins * 60 : 0,
        timerId: null
      };
      renderActiveQuizQuestions(slot, cfg);
    });
  }

  function renderActiveQuizQuestions(slot, cfg) {
    var questions = cfg.quizQuestions || [];
    var id = state.quizSession.identity;

    var qHtml =
      '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem; padding:0.7rem 0.9rem; border-radius:10px; background:rgba(0,240,255,0.1); border:1px solid rgba(0,240,255,0.35);">' +
      "<div>Penjelajah: <strong>" + escHtml(id.nama) + "</strong> &bull; " + escHtml(id.kelas) + " &bull; Absen " + escHtml(id.absen) + "</div>" +
      "<div>Total Soal: <strong>" + questions.length + "</strong></div>" +
      "</div>" +
      '<form id="form-quiz-answers">';

    questions.forEach(function (q, idx) {
      qHtml += '<div class="quiz-question-card"><div style="font-weight:700; margin-bottom:0.45rem;">' + (idx + 1) + ". " + escHtml(q.question) + "</div>";
      if (q.type === "short") {
        qHtml += '<input type="text" class="hud-input" name="q_' + idx + '" placeholder="Ketik jawaban singkat di sini..." autocomplete="off" />';
      } else {
        (q.options || []).forEach(function (opt, oIdx) {
          qHtml +=
            '<label class="quiz-option-label">' +
            '<input type="radio" name="q_' + idx + '" value="' + oIdx + '" style="margin-top:4px;" />' +
            "<span>" + String.fromCharCode(65 + oIdx) + ". " + escHtml(opt) + "</span>" +
            "</label>";
        });
      }
      qHtml += "</div>";
    });

    qHtml +=
      '<div style="display:flex; gap:0.75rem; flex-wrap:wrap; justify-content:space-between; align-items:center;">' +
      '<button type="button" id="btn-cancel-quiz" class="btn-neon btn-neon--danger btn-neon--sm">Ganti Identitas</button>' +
      '<button type="submit" class="btn-neon btn-neon--primary">Kirim Jawaban Misi &#10004;</button>' +
      "</div></form>";

    slot.innerHTML = qHtml;

    // Jalankan timer bila diatur > 0
    var timerSlot = document.getElementById("quiz-timer-slot");
    if (state.quizSession.remainingSec > 0 && timerSlot) {
      var updateTimerText = function () {
        var sec = state.quizSession.remainingSec;
        var m = Math.floor(sec / 60);
        var s = sec % 60;
        timerSlot.innerHTML = '<span class="quiz-timer-chip">&#9201; ' + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s + "</span>";
      };
      updateTimerText();
      state.quizSession.timerId = setInterval(function () {
        if (!state.quizSession) return;
        state.quizSession.remainingSec -= 1;
        updateTimerText();
        if (state.quizSession.remainingSec <= 0) {
          clearQuizTimer();
          global.AstroApp.toast("Waktu habis! Jawaban otomatis dikirim.");
          submitQuizAnswers(cfg);
        }
      }, 1000);
    } else if (timerSlot) {
      timerSlot.innerHTML = "";
    }

    document.getElementById("btn-cancel-quiz").addEventListener("click", function () {
      clearQuizTimer();
      state.quizSession = null;
      renderEvaluasi(cfg);
    });

    document.getElementById("form-quiz-answers").addEventListener("submit", function (e) {
      e.preventDefault();
      submitQuizAnswers(cfg);
    });
  }

  function submitQuizAnswers(cfg) {
    if (!state.quizSession) return;
    clearQuizTimer();
    var form = document.getElementById("form-quiz-answers");
    var questions = cfg.quizQuestions || [];
    var correctCount = 0;
    var details = [];

    questions.forEach(function (q, idx) {
      var isCorrect = false;
      var userLabel = "(Tidak dijawab)";
      var keyLabel = "";

      if (q.type === "short") {
        var inp = form ? form.querySelector('[name="q_' + idx + '"]') : null;
        var val = inp ? inp.value.trim() : "";
        userLabel = val || "(Kosong)";
        keyLabel = q.answerText || "";
        isCorrect = val.toLowerCase() === String(q.answerText || "").trim().toLowerCase();
      } else {
        var checked = form ? form.querySelector('input[name="q_' + idx + '"]:checked') : null;
        var picked = checked ? Number(checked.value) : -1;
        if (picked >= 0 && q.options[picked]) userLabel = q.options[picked];
        keyLabel = q.options && q.options[q.answer] ? q.options[q.answer] : "";
        isCorrect = picked === Number(q.answer);
      }

      if (isCorrect) correctCount++;
      details.push({
        question: q.question,
        userAnswer: userLabel,
        correctAnswer: keyLabel,
        isCorrect: isCorrect,
        explanation: q.explanation || ""
      });
    });

    var total = questions.length || 1;
    var score = Math.round((correctCount / total) * 100);
    var durationSeconds = Math.max(1, Math.round((Date.now() - state.quizSession.startedAtMs) / 1000));
    var id = state.quizSession.identity;

    var record = {
      id: "sub-" + Date.now(),
      nama: id.nama,
      kelas: id.kelas,
      absen: id.absen,
      nis: id.nis || "-",
      score: score,
      correctCount: correctCount,
      totalQuestions: total,
      durationSeconds: durationSeconds,
      submittedAt: new Date().toLocaleString("id-ID"),
      answers: details.map(function (d) { return d.userAnswer; }),
      source: cfg.appsScriptUrl ? "Google Sheets + Lokal" : "Lokal Perangkat"
    };

    state.quizSession = null;
    var timerSlot = document.getElementById("quiz-timer-slot");
    if (timerSlot) timerSlot.innerHTML = "";

    global.AstroApp.markQuizCompleted(score);

    var slot = document.getElementById("lkpd-stage-slot");
    state.lastQuizResult = { record: record, details: details, syncText: "Menyimpan hasil misi..." };
    renderQuizResultView(slot, state.lastQuizResult, cfg);

    global.AstroStorage.submitQuizResult(record, cfg.appsScriptUrl).then(function (res) {
      if (state.lastQuizResult) {
        if (res.mode === "sheets") {
          state.lastQuizResult.syncText = "Tersimpan otomatis ke Google Sheets guru & perangkat ini.";
        } else if (res.mode === "local-fallback") {
          state.lastQuizResult.syncText = "Gagal terhubung ke Google Sheets, tersimpan di perangkat ini (localStorage).";
        } else {
          state.lastQuizResult.syncText = "Tersimpan di perangkat ini (Apps Script belum disetel guru).";
        }
        var elSync = document.getElementById("quiz-sync-status");
        if (elSync) elSync.textContent = state.lastQuizResult.syncText;
      }
    });
  }

  function renderQuizResultView(slot, resultObj, cfg) {
    var rec = resultObj.record;
    var badgeName = rec.score >= 85 ? "Kapten Tata Surya" : rec.score >= 70 ? "Navigator Bintang" : "Kadet Antariksa";
    var motivation =
      rec.score >= 85
        ? "Luar biasa! Pemahamanmu tentang Tata Surya sangat mantap!"
        : rec.score >= 70
        ? "Bagus sekali! Sedikit lagi eksplorasi materi untuk hasil sempurna."
        : "Tetap semangat, Penjelajah AstroGEO! Ulangi bagian Teori dan Profil Planet lalu coba lagi jika diizinkan guru.";

    var reviewHtml = resultObj.details
      .map(function (d, i) {
        var border = d.isCorrect ? "var(--accent-green)" : "var(--accent-red)";
        var label = d.isCorrect ? "BENAR" : "KURANG TEPAT";
        return (
          '<div class="quiz-question-card" style="border-color:' + border + ';">' +
          '<div style="display:flex; justify-content:space-between; gap:0.5rem;"><strong>' + (i + 1) + ". " + escHtml(d.question) + '</strong><span style="color:' + border + '; font-family:var(--font-display); font-size:0.75rem;">' + label + "</span></div>" +
          '<div style="font-size:0.88rem; margin-top:0.35rem;">Jawabanmu: <strong>' + escHtml(d.userAnswer) + "</strong> &bull; Kunci: <strong style='color:var(--neon-cyan);'>" + escHtml(d.correctAnswer) + "</strong></div>" +
          (d.explanation ? '<div style="font-size:0.85rem; color:var(--text-muted); margin-top:0.3rem;">Pembahasan: ' + escHtml(d.explanation) + "</div>" : "") +
          "</div>"
        );
      })
      .join("");

    slot.innerHTML =
      '<div class="quiz-result-hero">' +
      '<div style="font-family:var(--font-display); font-size:0.9rem; letter-spacing:0.15em; color:var(--neon-cyan);">HASIL MISI ASTROGEO</div>' +
      '<div class="quiz-score-big">' + rec.score + " / 100</div>" +
      '<div class="hud-badge-pill is-unlocked" style="font-size:0.85rem; margin-bottom:0.55rem;">Lencana: ' + badgeName + "</div>" +
      '<p style="margin:0.35rem 0;"><strong>' + escHtml(rec.nama) + "</strong> (" + escHtml(rec.kelas) + ", Absen " + escHtml(rec.absen) + ") &bull; Benar " + rec.correctCount + "/" + rec.totalQuestions + " &bull; Durasi " + rec.durationSeconds + " detik</p>" +
      '<p style="color:var(--neon-ice); margin:0.45rem 0 0;">' + motivation + "</p>" +
      '<p id="quiz-sync-status" style="font-size:0.82rem; color:var(--accent-gold); margin-top:0.55rem;">' + escHtml(resultObj.syncText) + "</p>" +
      "</div>" +
      '<div style="margin-top:1.15rem;"><h3 class="hud-title" style="font-size:0.95rem;">Pembahasan Jawaban</h3>' + reviewHtml + "</div>" +
      (cfg.quizSettings.allowRetake
        ? '<div style="text-align:center; margin-top:0.8rem;"><button type="button" id="btn-retake-quiz" class="btn-neon btn-neon--primary">Kerjakan Ulang</button></div>'
        : "");

    var retake = document.getElementById("btn-retake-quiz");
    if (retake) {
      retake.addEventListener("click", function () {
        state.lastQuizResult = null;
        renderEvaluasi(cfg);
      });
    }
  }

  global.AstroSections = {
    renderBeranda: renderBeranda,
    renderPengantar: renderPengantar,
    renderMateri: renderMateri,
    renderEvaluasi: renderEvaluasi,
    escHtml: escHtml
  };
})(window);
