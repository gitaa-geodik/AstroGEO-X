/* ============================================================================
   AstroGEO - Manajemen Data & Penyimpanan (localStorage + Google Apps Script)
   ============================================================================ */
(function (global) {
  "use strict";

  var KEYS = {
    CONFIG: "astrogeo_config_v1",
    SUBMISSIONS: "astrogeo_submissions_v1",
    PROGRESS: "astrogeo_student_progress_v1",
    TEACHER_SESSION: "astrogeo_teacher_session_v1"
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadConfig() {
    var base = deepClone(global.AstroDefaults.DEFAULT_CONFIG);
    try {
      var raw = localStorage.getItem(KEYS.CONFIG);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      // Merge aman agar properti baru tetap tersedia
      if (parsed && typeof parsed === "object") {
        if (parsed.teacherPasswordHash) base.teacherPasswordHash = parsed.teacherPasswordHash;
        if (typeof parsed.appsScriptUrl === "string") base.appsScriptUrl = parsed.appsScriptUrl;
        if (parsed.links) {
          base.links = Object.assign({}, base.links, parsed.links);
          if (!Array.isArray(base.links.scratchList) || !base.links.scratchList.length) {
            base.links.scratchList = deepClone(global.AstroDefaults.DEFAULT_CONFIG.links.scratchList);
          }
        }
        if (parsed.quizSettings) {
          base.quizSettings = Object.assign({}, base.quizSettings, parsed.quizSettings);
        }
        if (Array.isArray(parsed.customMaterials)) {
          base.customMaterials = parsed.customMaterials;
        }
        if (Array.isArray(parsed.quizQuestions) && parsed.quizQuestions.length) {
          base.quizQuestions = parsed.quizQuestions;
        }
      }
    } catch (e) {
      // Gunakan default jika JSON rusak
    }
    return base;
  }

  function saveConfig(cfg) {
    localStorage.setItem(KEYS.CONFIG, JSON.stringify(cfg));
  }

  function resetConfigToDefault() {
    var base = deepClone(global.AstroDefaults.DEFAULT_CONFIG);
    saveConfig(base);
    return base;
  }

  function loadProgress() {
    var fallback = {
      visitedPengantar: false,
      openedScratch: false,
      exploredTheories: [],
      exploredPlanets: [],
      completedQuiz: false,
      lastScore: null
    };
    try {
      var raw = localStorage.getItem(KEYS.PROGRESS);
      if (!raw) return fallback;
      return Object.assign({}, fallback, JSON.parse(raw));
    } catch (e) {
      return fallback;
    }
  }

  function saveProgress(prog) {
    localStorage.setItem(KEYS.PROGRESS, JSON.stringify(prog));
  }

  function loadSubmissions() {
    try {
      var raw = localStorage.getItem(KEYS.SUBMISSIONS);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveSubmissions(list) {
    localStorage.setItem(KEYS.SUBMISSIONS, JSON.stringify(list));
  }

  function normalizeIdentityKey(nama, kelas, absen) {
    return (
      String(nama || "").trim().toLowerCase().replace(/\s+/g, " ") +
      "|" +
      String(kelas || "").trim().toUpperCase() +
      "|" +
      String(absen || "").trim()
    );
  }

  function hasDuplicateSubmission(nama, kelas, absen) {
    var target = normalizeIdentityKey(nama, kelas, absen);
    var list = loadSubmissions();
    return list.some(function (item) {
      return normalizeIdentityKey(item.nama, item.kelas, item.absen) === target;
    });
  }

  // Simpan hasil kuis ke localStorage + kirim ke Google Apps Script (jika dikonfigurasi)
  function submitQuizResult(record, appsScriptUrl) {
    var list = loadSubmissions();
    list.unshift(record);
    saveSubmissions(list);

    if (!appsScriptUrl || !/^https?:\/\//i.test(appsScriptUrl)) {
      return Promise.resolve({ synced: false, mode: "local" });
    }

    // Apps Script Web App mendukung CORS dengan payload text/plain agar tidak memicu preflight OPTIONS
    return fetch(appsScriptUrl, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "submitResult",
        payload: record
      })
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        return { synced: true, mode: "sheets", data: data };
      })
      .catch(function (err) {
        return { synced: false, mode: "local-fallback", error: String(err) };
      });
  }

  function fetchSheetsSubmissions(appsScriptUrl) {
    if (!appsScriptUrl || !/^https?:\/\//i.test(appsScriptUrl)) {
      return Promise.reject(new Error("URL Google Apps Script belum diatur."));
    }
    var sep = appsScriptUrl.indexOf("?") >= 0 ? "&" : "?";
    return fetch(appsScriptUrl + sep + "action=getResults", { method: "GET" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (data && Array.isArray(data.results)) {
          return data.results;
        }
        return [];
      });
  }

  function isTeacherLoggedIn() {
    return sessionStorage.getItem(KEYS.TEACHER_SESSION) === "true";
  }

  function setTeacherSession(active) {
    if (active) {
      sessionStorage.setItem(KEYS.TEACHER_SESSION, "true");
    } else {
      sessionStorage.removeItem(KEYS.TEACHER_SESSION);
    }
  }

  function exportSubmissionsCsv(list) {
    var headers = [
      "Tanggal/Jam",
      "Nama Lengkap",
      "Kelas",
      "No Absen",
      "NIS",
      "Skor",
      "Benar",
      "Total Soal",
      "Durasi (detik)",
      "Sumber"
    ];
    function csvCell(val) {
      var s = String(val == null ? "" : val).replace(/"/g, '""');
      return '"' + s + '"';
    }
    var rows = [headers.map(csvCell).join(",")];
    list.forEach(function (r) {
      rows.push(
        [
          r.submittedAt || "",
          r.nama || "",
          r.kelas || "",
          r.absen || "",
          r.nis || "-",
          r.score != null ? r.score : 0,
          r.correctCount != null ? r.correctCount : 0,
          r.totalQuestions != null ? r.totalQuestions : 0,
          r.durationSeconds != null ? r.durationSeconds : 0,
          r.source || "Lokal"
        ]
          .map(csvCell)
          .join(",")
      );
    });
    // BOM UTF-8 agar karakter dan kolom langsung rapi saat dibuka di Microsoft Excel
    return "\uFEFF" + rows.join("\r\n");
  }

  global.AstroStorage = {
    loadConfig: loadConfig,
    saveConfig: saveConfig,
    resetConfigToDefault: resetConfigToDefault,
    loadProgress: loadProgress,
    saveProgress: saveProgress,
    loadSubmissions: loadSubmissions,
    saveSubmissions: saveSubmissions,
    hasDuplicateSubmission: hasDuplicateSubmission,
    submitQuizResult: submitQuizResult,
    fetchSheetsSubmissions: fetchSheetsSubmissions,
    isTeacherLoggedIn: isTeacherLoggedIn,
    setTeacherSession: setTeacherSession,
    exportSubmissionsCsv: exportSubmissionsCsv
  };
})(window);
