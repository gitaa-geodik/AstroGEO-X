/* ============================================================================
   AstroGEO - Pengendali Utama Aplikasi (Router, Gamifikasi, Modal, & Auth)
   ============================================================================ */
(function (global) {
  "use strict";

  var currentConfig = null;
  var currentProgress = null;
  var activePage = "beranda";
  var toastTimer = null;
  var revealObserver = null;

  function toast(msg) {
    var el = document.getElementById("hud-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 3200);
  }

  function observeReveals() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (i) { i.classList.add("is-visible"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
    }
    items.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  function updateGamificationUI() {
    var p = currentProgress;
    var pct = 0;
    if (p.visitedPengantar) pct += 20;
    if (p.openedScratch) pct += 20;
    if (p.exploredTheories.length >= 2) pct += 20;
    if (p.exploredPlanets.length >= 2) pct += 20;
    if (p.completedQuiz) pct += 20;

    var fill = document.getElementById("hud-progress-fill");
    var txt = document.getElementById("hud-progress-text");
    var aria = document.getElementById("hud-progress-aria");
    if (fill) fill.style.width = pct + "%";
    if (txt) txt.textContent = "MISI PENJELAJAHAN: " + pct + "%";
    if (aria) aria.setAttribute("aria-valuenow", String(pct));

    var badges = [
      { label: "Astronot Pemula", unlocked: p.visitedPengantar },
      { label: "Penjelajah Teori", unlocked: p.exploredTheories.length >= 2 },
      { label: "Navigator Planet", unlocked: p.exploredPlanets.length >= 2 },
      { label: "Kapten Tata Surya", unlocked: p.completedQuiz }
    ];
    var strip = document.getElementById("hud-badges-strip");
    if (strip) {
      strip.innerHTML = badges
        .map(function (b) {
          return '<span class="hud-badge-pill ' + (b.unlocked ? "is-unlocked" : "") + '">' + (b.unlocked ? "&#9733; " : "&#9734; ") + b.label + "</span>";
        })
        .join("");
    }
  }

  function markTheoryExplored(id) {
    if (currentProgress.exploredTheories.indexOf(id) < 0) {
      currentProgress.exploredTheories.push(id);
      global.AstroStorage.saveProgress(currentProgress);
      updateGamificationUI();
    }
  }

  function markPlanetExplored(id) {
    if (currentProgress.exploredPlanets.indexOf(id) < 0) {
      currentProgress.exploredPlanets.push(id);
      global.AstroStorage.saveProgress(currentProgress);
      updateGamificationUI();
    }
  }

  function markQuizCompleted(score) {
    currentProgress.completedQuiz = true;
    currentProgress.lastScore = score;
    global.AstroStorage.saveProgress(currentProgress);
    updateGamificationUI();
  }

  function navigateTo(pageName) {
    if (pageName === "guru" && !global.AstroStorage.isTeacherLoggedIn()) {
      openModal("modal-teacher-login");
      return;
    }

    activePage = pageName;
    global.AstroAudio.playClick();

    // Update progres otomatis saat memasuki halaman
    if (pageName === "pengantar" && !currentProgress.visitedPengantar) {
      currentProgress.visitedPengantar = true;
      global.AstroStorage.saveProgress(currentProgress);
      updateGamificationUI();
      toast("Lencana terbuka: Astronot Pemula!");
    }
    if (pageName === "materi" && !currentProgress.openedScratch) {
      currentProgress.openedScratch = true;
      global.AstroStorage.saveProgress(currentProgress);
      updateGamificationUI();
    }

    document.querySelectorAll(".page-section").forEach(function (sec) {
      sec.classList.remove("is-active");
    });
    var target = document.getElementById("page-" + pageName);
    if (target) target.classList.add("is-active");

    document.querySelectorAll(".hud-nav-btn[data-nav]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-nav") === pageName);
    });

    if (pageName === "guru") {
      global.AstroTeacher.renderTeacherPanel();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    observeReveals();
  }

  function renderAllStudentPages() {
    global.AstroSections.renderBeranda();
    global.AstroSections.renderPengantar(currentConfig);
    global.AstroSections.renderMateri(currentConfig);
    global.AstroSections.renderEvaluasi(currentConfig);
    observeReveals();
  }

  function syncTeacherUiVisibility() {
    var loggedIn = global.AstroStorage.isTeacherLoggedIn();
    var navBtn = document.getElementById("nav-btn-teacher");
    var footerBtn = document.getElementById("btn-teacher-entry");
    var badge = document.getElementById("teacher-status-badge");
    var pageGuru = document.getElementById("page-guru");

    if (navBtn) navBtn.hidden = !loggedIn;
    if (badge) badge.style.display = loggedIn ? "inline" : "none";
    if (footerBtn) footerBtn.textContent = loggedIn ? "Buka Panel Guru" : "Masuk Guru";
    if (!loggedIn && pageGuru) {
      pageGuru.hidden = true;
      pageGuru.innerHTML = "";
    }
  }

  function openModal(id) {
    var m = document.getElementById(id);
    if (m) m.classList.add("is-open");
  }

  function closeModal(id) {
    var m = document.getElementById(id);
    if (m) m.classList.remove("is-open");
  }

  function updateConfig(newCfg) {
    currentConfig = newCfg;
    global.AstroStorage.saveConfig(currentConfig);
    renderAllStudentPages();
  }

  function reloadFromStorage() {
    currentConfig = global.AstroStorage.loadConfig();
    renderAllStudentPages();
  }

  function logoutTeacher() {
    global.AstroStorage.setTeacherSession(false);
    syncTeacherUiVisibility();
    toast("Anda telah keluar dari Mode Guru.");
    navigateTo("beranda");
  }

  function init() {
    currentConfig = global.AstroStorage.loadConfig();
    currentProgress = global.AstroStorage.loadProgress();

    // Render logo di navbar
    var navLogoSlot = document.getElementById("navbar-logo-slot");
    if (navLogoSlot) {
      navLogoSlot.innerHTML = '<div class="hud-brand__svg">' + global.AstroSvg.getLogoSvg(true) + "</div>";
    }

    renderAllStudentPages();
    updateGamificationUI();
    syncTeacherUiVisibility();

    // Delegasi klik navigasi ([data-nav]) untuk seluruh halaman
    document.addEventListener("click", function (e) {
      var navEl = e.target.closest("[data-nav]");
      if (navEl) {
        navigateTo(navEl.getAttribute("data-nav"));
        return;
      }
      var closeEl = e.target.closest("[data-close-modal]");
      if (closeEl) {
        closeModal(closeEl.getAttribute("data-close-modal"));
      }
    });

    // Keyboard aksesibilitas kartu menu
    document.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target && e.target.hasAttribute("data-nav")) {
        e.preventDefault();
        navigateTo(e.target.getAttribute("data-nav"));
      }
    });

    // Tombol Referensi
    var refBtn = document.getElementById("btn-open-ref");
    if (refBtn) {
      refBtn.addEventListener("click", function () {
        global.AstroAudio.playClick();
        openModal("modal-referensi");
      });
    }

    // Tombol Suara (heksagon)
    var soundBtn = document.getElementById("btn-toggle-sound");
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        var active = global.AstroAudio.toggle();
        soundBtn.classList.toggle("is-muted", !active);
        soundBtn.setAttribute("aria-pressed", String(active));
        var icon = document.getElementById("sound-icon-svg");
        if (icon) {
          icon.innerHTML = active
            ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>'
            : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>';
        }
        toast(active ? "Musik antariksa aktif." : "Musik antariksa dimatikan.");
      });
    }

    // Tombol Masuk Guru di Footer
    var teacherEntryBtn = document.getElementById("btn-teacher-entry");
    if (teacherEntryBtn) {
      teacherEntryBtn.addEventListener("click", function () {
        if (global.AstroStorage.isTeacherLoggedIn()) {
          navigateTo("guru");
        } else {
          document.getElementById("teacher-login-error").textContent = "";
          document.getElementById("teacher-password-input").value = "";
          openModal("modal-teacher-login");
        }
      });
    }

    // Form Login Guru
    var loginForm = document.getElementById("form-teacher-login");
    if (loginForm) {
      loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var pwd = document.getElementById("teacher-password-input").value;
        var hash = global.AstroDefaults.sha256Sync(pwd);
        if (hash === currentConfig.teacherPasswordHash) {
          global.AstroStorage.setTeacherSession(true);
          closeModal("modal-teacher-login");
          syncTeacherUiVisibility();
          toast("Selamat datang di Panel Guru AstroGEO!");
          navigateTo("guru");
        } else {
          document.getElementById("teacher-login-error").textContent = "Kata sandi salah. Silakan periksa kembali.";
        }
      });
    }
  }

  global.AstroApp = {
    init: init,
    toast: toast,
    navigateTo: navigateTo,
    getConfig: function () { return currentConfig; },
    updateConfig: updateConfig,
    reloadFromStorage: reloadFromStorage,
    logoutTeacher: logoutTeacher,
    markTheoryExplored: markTheoryExplored,
    markPlanetExplored: markPlanetExplored,
    markQuizCompleted: markQuizCompleted,
    observeReveals: observeReveals
  };

  document.addEventListener("DOMContentLoaded", init);
})(window);
