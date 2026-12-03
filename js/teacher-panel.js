/* ============================================================================
   AstroGEO - Panel Guru (Dashboard Manajemen Link, Materi, Kuis, & Nilai)
   Hanya dirender ke DOM apabila guru sudah berhasil login.
   ============================================================================ */
(function (global) {
  "use strict";

  var state = {
    activeTab: "links",
    editingMatId: null,
    editingQuizId: null,
    filterKelas: "ALL",
    searchQuery: "",
    sortBy: "newest",
    sheetsCache: null
  };

  function esc(s) {
    return global.AstroSections.escHtml(s);
  }

  function renderScoreChartSvg(list) {
    var buckets = [0, 0, 0, 0]; // <60, 60-74, 75-89, 90-100
    list.forEach(function (r) {
      var sc = Number(r.score) || 0;
      if (sc < 60) buckets[0]++;
      else if (sc < 75) buckets[1]++;
      else if (sc < 90) buckets[2]++;
      else buckets[3]++;
    });
    var maxVal = Math.max(1, buckets[0], buckets[1], buckets[2], buckets[3]);
    var labels = ["< 60", "60 - 74", "75 - 89", "90 - 100"];
    var colors = ["#E02020", "#FF7A1A", "#00D4FF", "#2EE59D"];
    var bars = "";
    buckets.forEach(function (val, i) {
      var barH = Math.round((val / maxVal) * 110);
      var x = 42 + i * 95;
      var y = 135 - barH;
      bars +=
        '<rect x="' + x + '" y="' + y + '" width="50" height="' + barH + '" rx="6" fill="' + colors[i] + '" opacity="0.88"/>' +
        '<text x="' + (x + 25) + '" y="' + (y - 6) + '" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">' + val + "</text>" +
        '<text x="' + (x + 25) + '" y="156" text-anchor="middle" fill="#B8F5FF" font-size="11">' + labels[i] + "</text>";
    });
    return (
      '<svg viewBox="0 0 420 170" style="width:100%; max-width:460px; display:block; margin:0.5rem auto 0; background:rgba(2,10,30,0.7); border-radius:10px; border:1px solid rgba(0,240,255,0.28);" aria-label="Grafik Distribusi Nilai">' +
      '<line x1="24" y1="135" x2="396" y2="135" stroke="rgba(0,240,255,0.4)" stroke-width="1.5"/>' +
      bars +
      "</svg>"
    );
  }

  function renderLinksTab(cfg) {
    var scratchRows = (cfg.links.scratchList || [])
      .map(function (sc, idx) {
        return (
          '<div class="teacher-card" style="padding:0.85rem; margin-bottom:0.65rem;">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">' +
          '<strong>' + (idx + 1) + ". " + esc(sc.title) + "</strong>" +
          '<div style="display:flex; gap:0.4rem;">' +
          '<button type="button" class="btn-neon btn-neon--sm" data-preview-url="' + esc(sc.embedUrl) + '" data-preview-title="' + esc(sc.title) + '">Pratinjau</button>' +
          (cfg.links.scratchList.length > 1
            ? '<button type="button" class="btn-neon btn-neon--danger btn-neon--sm" data-del-scratch="' + idx + '">Hapus</button>'
            : "") +
          "</div></div>" +
          '<div style="font-size:0.82rem; color:var(--text-muted); margin-top:0.35rem; word-break:break-all;">Link: ' + esc(sc.url) + "<br/>Embed: <code>" + esc(sc.embedUrl) + "</code></div>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="teacher-card">' +
      '<h3 class="hud-title" style="font-size:0.96rem;">1. Link Mentimeter (Pengantar)</h3>' +
      '<div class="hud-field"><label class="hud-label" for="t-menti-input">URL Mentimeter atau Kode Voting</label>' +
      '<input id="t-menti-input" class="hud-input" type="text" value="' + esc(cfg.links.mentimeterUrl) + '" placeholder="https://www.menti.com/alq6n3t7wtb5" /></div>' +
      '<div style="display:flex; gap:0.55rem; flex-wrap:wrap; align-items:center;">' +
      '<button type="button" id="t-save-menti" class="btn-neon btn-neon--primary btn-neon--sm">Simpan Mentimeter</button>' +
      '<button type="button" id="t-preview-menti" class="btn-neon btn-neon--sm">Pratinjau QR &amp; Kode</button>' +
      '<button type="button" id="t-reset-menti" class="btn-neon btn-neon--orange btn-neon--sm">Reset ke Default</button>' +
      '<span style="font-size:0.84rem; color:var(--neon-ice);">Kode aktif: <strong id="t-menti-code-now">' + esc(cfg.links.mentimeterCode) + "</strong></span>" +
      "</div>" +
      '<div id="t-menti-preview-box" style="margin-top:0.75rem;"></div>' +
      "</div>" +

      '<div class="teacher-card">' +
      '<h3 class="hud-title" style="font-size:0.96rem;">2. Link Media Scratch (Bisa Lebih dari Satu)</h3>' +
      scratchRows +
      '<div style="display:grid; grid-template-columns:1fr 1.2fr; gap:0.65rem; margin-top:0.75rem;">' +
      '<input id="t-new-scratch-title" class="hud-input" type="text" placeholder="Judul materi Scratch baru..." />' +
      '<input id="t-new-scratch-url" class="hud-input" type="url" placeholder="https://scratch.mit.edu/projects/..." />' +
      "</div>" +
      '<div style="display:flex; gap:0.55rem; flex-wrap:wrap; margin-top:0.65rem;">' +
      '<button type="button" id="t-add-scratch" class="btn-neon btn-neon--primary btn-neon--sm">+ Tambah Link Scratch</button>' +
      '<button type="button" id="t-reset-scratch" class="btn-neon btn-neon--orange btn-neon--sm">Reset ke Default</button>' +
      "</div></div>" +

      '<div class="teacher-card">' +
      '<h3 class="hud-title" style="font-size:0.96rem;">3. Link Evaluasi Genially</h3>' +
      '<div class="hud-field"><label class="hud-label" for="t-genially-input">URL View Genially</label>' +
      '<input id="t-genially-input" class="hud-input" type="url" value="' + esc(cfg.links.geniallyUrl) + '" /></div>' +
      '<div style="display:flex; gap:0.55rem; flex-wrap:wrap;">' +
      '<button type="button" id="t-save-genially" class="btn-neon btn-neon--primary btn-neon--sm">Simpan Genially</button>' +
      '<button type="button" id="t-preview-genially" class="btn-neon btn-neon--sm">Pratinjau</button>' +
      '<button type="button" id="t-reset-genially" class="btn-neon btn-neon--orange btn-neon--sm">Reset ke Default</button>' +
      "</div></div>" +

      '<div class="teacher-card">' +
      '<h3 class="hud-title" style="font-size:0.96rem;">4. Koneksi Google Sheets (Apps Script Web App)</h3>' +
      '<p style="font-size:0.86rem; color:var(--text-secondary); margin-top:0;">Tempel URL deployment Web App Google Apps Script agar skor siswa dari semua HP/laptop terkumpul otomatis di Google Sheets. Kosongkan jika hanya memakai penyimpanan lokal.</p>' +
      '<div class="hud-field"><input id="t-apps-script-url" class="hud-input" type="url" value="' + esc(cfg.appsScriptUrl) + '" placeholder="https://script.google.com/macros/s/.../exec" /></div>' +
      '<button type="button" id="t-save-apps-script" class="btn-neon btn-neon--primary btn-neon--sm">Simpan URL Apps Script</button>' +
      "</div>" +
      '<div id="t-iframe-preview-area"></div>'
    );
  }

  function renderMaterialsTab(cfg) {
    var list = cfg.customMaterials || [];
    var editing = state.editingMatId ? list.find(function (m) { return m.id === state.editingMatId; }) : null;

    var itemsHtml = list.length
      ? list
          .map(function (m) {
            return (
              '<div class="teacher-card" style="padding:0.85rem;">' +
              '<div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">' +
              "<strong>" + esc(m.title) + "</strong>" +
              '<div style="display:flex; gap:0.4rem;">' +
              '<button type="button" class="btn-neon btn-neon--sm" data-edit-mat="' + esc(m.id) + '">Edit</button>' +
              '<button type="button" class="btn-neon btn-neon--danger btn-neon--sm" data-del-mat="' + esc(m.id) + '">Hapus</button>' +
              "</div></div>" +
              "</div>"
            );
          })
          .join("")
      : '<p style="color:var(--text-muted);">Belum ada materi tambahan. Tambahkan di formulir di bawah agar tampil di halaman Materi siswa.</p>';

    return (
      '<div class="teacher-card">' +
      '<h3 class="hud-title" style="font-size:0.96rem;">Daftar Materi Tambahan Guru</h3>' +
      itemsHtml +
      "</div>" +
      '<div class="teacher-card">' +
      '<h3 class="hud-title" style="font-size:0.96rem;">' + (editing ? "Edit Materi" : "Tambah Materi Baru") + "</h3>" +
      '<div class="hud-field"><label class="hud-label" for="t-mat-title">Judul Materi</label><input id="t-mat-title" class="hud-input" value="' + esc(editing ? editing.title : "") + '" placeholder="Contoh: Fenomena Gerhana &amp; Pasang Surut" /></div>' +
      '<div class="hud-field"><label class="hud-label">Isi Materi (Rich Text Sederhana)</label>' +
      '<div class="rich-toolbar">' +
      '<button type="button" class="btn-neon btn-neon--sm" data-rich-cmd="bold"><b>B</b></button>' +
      '<button type="button" class="btn-neon btn-neon--sm" data-rich-cmd="italic"><i>I</i></button>' +
      '<button type="button" class="btn-neon btn-neon--sm" data-rich-cmd="insertUnorderedList">&bull; Daftar</button>' +
      '<button type="button" class="btn-neon btn-neon--sm" id="btn-rich-keyword">Sorot Kata Kunci Cyan</button>' +
      "</div>" +
      '<div id="t-mat-editor" class="rich-editor-area" contenteditable="true">' + (editing ? editing.contentHtml : "<p>Tulis penjelasan materi di sini...</p>") + "</div></div>" +
      '<div style="display:grid; grid-template-columns:1fr 1fr; gap:0.65rem;">' +
      '<div class="hud-field"><label class="hud-label" for="t-mat-img">URL Gambar/Ilustrasi (Opsional)</label><input id="t-mat-img" class="hud-input" value="' + esc(editing ? editing.imageUrl || "" : "") + '" placeholder="https://..." /></div>' +
      '<div class="hud-field"><label class="hud-label" for="t-mat-yt">Link YouTube (Opsional)</label><input id="t-mat-yt" class="hud-input" value="' + esc(editing ? editing.youtubeUrl || "" : "") + '" placeholder="https://www.youtube.com/watch?v=..." /></div>' +
      "</div>" +
      '<div style="display:flex; gap:0.55rem;">' +
      '<button type="button" id="t-save-mat" class="btn-neon btn-neon--primary btn-neon--sm">' + (editing ? "Simpan Perubahan" : "Tambahkan Materi") + "</button>" +
      (editing ? '<button type="button" id="t-cancel-mat" class="btn-neon btn-neon--sm">Batal Edit</button>' : "") +
      "</div></div>"
    );
  }

  function renderQuizTab(cfg) {
    var qs = cfg.quizQuestions || [];
    var editing = state.editingQuizId ? qs.find(function (q) { return q.id === state.editingQuizId; }) : null;

    var qListHtml = qs
      .map(function (q, idx) {
        return (
          '<div class="teacher-card" style="padding:0.8rem;">' +
          '<div style="display:flex; justify-content:space-between; gap:0.5rem; align-items:flex-start;">' +
          '<div><strong>' + (idx + 1) + ". [" + (q.type === "short" ? "Isian" : "PG") + "]</strong> " + esc(q.question) + "</div>" +
          '<div style="display:flex; gap:0.35rem; flex-shrink:0;">' +
          '<button type="button" class="btn-neon btn-neon--sm" data-edit-q="' + esc(q.id) + '">Edit</button>' +
          '<button type="button" class="btn-neon btn-neon--danger btn-neon--sm" data-del-q="' + esc(q.id) + '">Hapus</button>' +
          "</div></div></div>"
        );
      })
      .join("");

    var opts = editing && editing.options ? editing.options : ["", "", "", ""];

    return (
      '<div class="teacher-card">' +
      '<h3 class="hud-title" style="font-size:0.96rem;">Pengaturan Timer &amp; Pengulangan Kuis</h3>' +
      '<div style="display:flex; gap:1rem; flex-wrap:wrap; align-items:center;">' +
      '<div><label class="hud-label" for="t-quiz-timer">Timer (Menit, 0 = Tanpa Batas)</label><input id="t-quiz-timer" class="hud-input" type="number" min="0" max="180" style="width:140px;" value="' + esc(cfg.quizSettings.timerMinutes) + '" /></div>' +
      '<label style="display:flex; align-items:center; gap:0.45rem; cursor:pointer; margin-top:1.1rem;"><input type="checkbox" id="t-quiz-retake" ' + (cfg.quizSettings.allowRetake ? "checked" : "") + ' /> Izinkan siswa mengulang kuis</label>' +
      '<button type="button" id="t-save-quiz-settings" class="btn-neon btn-neon--primary btn-neon--sm" style="margin-top:1.1rem;">Simpan Pengaturan</button>' +
      "</div></div>" +

      '<div class="teacher-card">' +
      '<h3 class="hud-title" style="font-size:0.96rem;">' + (editing ? "Edit Soal Kuis" : "Tambah Soal Kuis Baru") + "</h3>" +
      '<div class="hud-field"><label class="hud-label" for="t-q-type">Tipe Soal</label>' +
      '<select id="t-q-type" class="hud-select">' +
      '<option value="mc" ' + (!editing || editing.type !== "short" ? "selected" : "") + '>Pilihan Ganda (4 Opsi)</option>' +
      '<option value="short" ' + (editing && editing.type === "short" ? "selected" : "") + '>Isian Singkat</option>' +
      "</select></div>" +
      '<div class="hud-field"><label class="hud-label" for="t-q-text">Pertanyaan</label><textarea id="t-q-text" class="hud-textarea" rows="2">' + esc(editing ? editing.question : "") + "</textarea></div>" +
      '<div id="t-q-mc-fields" style="' + (editing && editing.type === "short" ? "display:none;" : "") + '">' +
      '<div style="display:grid; grid-template-columns:1fr 1fr; gap:0.55rem;">' +
      '<input id="t-q-opt0" class="hud-input" placeholder="Opsi A" value="' + esc(opts[0] || "") + '" />' +
      '<input id="t-q-opt1" class="hud-input" placeholder="Opsi B" value="' + esc(opts[1] || "") + '" />' +
      '<input id="t-q-opt2" class="hud-input" placeholder="Opsi C" value="' + esc(opts[2] || "") + '" />' +
      '<input id="t-q-opt3" class="hud-input" placeholder="Opsi D" value="' + esc(opts[3] || "") + '" />' +
      "</div>" +
      '<div class="hud-field" style="margin-top:0.55rem;"><label class="hud-label" for="t-q-ans">Kunci Jawaban Benar</label>' +
      '<select id="t-q-ans" class="hud-select">' +
      [0, 1, 2, 3].map(function (i) {
        return '<option value="' + i + '" ' + (editing && Number(editing.answer) === i ? "selected" : "") + '>Opsi ' + String.fromCharCode(65 + i) + "</option>";
      }).join("") +
      "</select></div></div>" +
      '<div id="t-q-short-fields" style="' + (editing && editing.type === "short" ? "" : "display:none;") + '">' +
      '<div class="hud-field"><label class="hud-label" for="t-q-short-ans">Kunci Jawaban Teks (tidak peka huruf besar/kecil)</label><input id="t-q-short-ans" class="hud-input" value="' + esc(editing ? editing.answerText || "" : "") + '" /></div>' +
      "</div>" +
      '<div class="hud-field"><label class="hud-label" for="t-q-exp">Penjelasan / Pembahasan</label><input id="t-q-exp" class="hud-input" value="' + esc(editing ? editing.explanation || "" : "") + '" placeholder="Ditampilkan setelah siswa mengirim jawaban..." /></div>' +
      '<div style="display:flex; gap:0.55rem;">' +
      '<button type="button" id="t-save-q" class="btn-neon btn-neon--primary btn-neon--sm">' + (editing ? "Simpan Perubahan Soal" : "+ Tambah Soal") + "</button>" +
      (editing ? '<button type="button" id="t-cancel-q" class="btn-neon btn-neon--sm">Batal</button>' : "") +
      "</div></div>" +

      '<div class="teacher-card"><h3 class="hud-title" style="font-size:0.96rem;">Daftar Soal Saat Ini (' + qs.length + " Soal)</h3>" + qListHtml + "</div>"
    );
  }

  function renderScoresTab(cfg) {
    var rawList = state.sheetsCache || global.AstroStorage.loadSubmissions();
    var filtered = rawList.filter(function (r) {
      var okClass = state.filterKelas === "ALL" || r.kelas === state.filterKelas;
      var q = state.searchQuery.trim().toLowerCase();
      var okSearch = !q || String(r.nama || "").toLowerCase().indexOf(q) >= 0 || String(r.nis || "").toLowerCase().indexOf(q) >= 0;
      return okClass && okSearch;
    });

    filtered.sort(function (a, b) {
      if (state.sortBy === "score-desc") return (b.score || 0) - (a.score || 0);
      if (state.sortBy === "score-asc") return (a.score || 0) - (b.score || 0);
      if (state.sortBy === "name") return String(a.nama || "").localeCompare(String(b.nama || ""));
      return String(b.id || "").localeCompare(String(a.id || ""));
    });

    var scores = filtered.map(function (r) { return Number(r.score) || 0; });
    var avg = scores.length ? Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length) : 0;
    var maxS = scores.length ? Math.max.apply(null, scores) : 0;
    var minS = scores.length ? Math.min.apply(null, scores) : 0;

    var kelasOpts = '<option value="ALL">Semua Kelas</option>';
    for (var k = 1; k <= 12; k++) {
      var kl = "X-" + k;
      kelasOpts += '<option value="' + kl + '" ' + (state.filterKelas === kl ? "selected" : "") + ">" + kl + "</option>";
    }

    var rowsHtml = filtered.length
      ? filtered
          .map(function (r) {
            return (
              "<tr>" +
              "<td>" + esc(r.nama) + "</td>" +
              "<td>" + esc(r.kelas) + "</td>" +
              "<td>" + esc(r.absen) + "</td>" +
              "<td>" + esc(r.nis || "-") + "</td>" +
              "<td><strong style='color:var(--neon-cyan);'>" + esc(r.score) + "</strong></td>" +
              "<td>" + esc(r.durationSeconds) + " dtk</td>" +
              "<td><small>" + esc(r.submittedAt) + "</small></td>" +
              "</tr>"
            );
          })
          .join("")
      : '<tr><td colspan="7" style="text-align:center; color:var(--text-muted);">Belum ada data nilai siswa.</td></tr>';

    return (
      '<div class="teacher-card">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.6rem; margin-bottom:0.9rem;">' +
      '<h3 class="hud-title" style="margin:0; font-size:0.98rem;">Rekap Nilai Siswa</h3>' +
      '<div style="display:flex; gap:0.5rem; flex-wrap:wrap;">' +
      (cfg.appsScriptUrl ? '<button type="button" id="t-sync-sheets" class="btn-neon btn-neon--sm">Ambil dari Google Sheets</button>' : "") +
      '<button type="button" id="t-export-csv" class="btn-neon btn-neon--primary btn-neon--sm">Unduh Excel / CSV</button>' +
      '<button type="button" id="t-clear-scores" class="btn-neon btn-neon--danger btn-neon--sm">Hapus Data Lokal</button>' +
      "</div></div>" +
      '<div class="stats-grid">' +
      '<div class="stat-box"><div style="font-size:0.78rem; color:var(--text-muted);">Jumlah Entri</div><div class="stat-box__val">' + filtered.length + "</div></div>" +
      '<div class="stat-box"><div style="font-size:0.78rem; color:var(--text-muted);">Rata-rata</div><div class="stat-box__val">' + avg + "</div></div>" +
      '<div class="stat-box"><div style="font-size:0.78rem; color:var(--text-muted);">Tertinggi</div><div class="stat-box__val" style="color:var(--accent-green);">' + maxS + "</div></div>" +
      '<div class="stat-box"><div style="font-size:0.78rem; color:var(--text-muted);">Terendah</div><div class="stat-box__val" style="color:var(--accent-orange);">' + minS + "</div></div>" +
      "</div>" +
      renderScoreChartSvg(filtered) +
      '<div style="display:grid; grid-template-columns:1.2fr 0.8fr 0.9fr; gap:0.6rem; margin:1rem 0;">' +
      '<input id="t-score-search" class="hud-input" placeholder="Cari nama atau NIS..." value="' + esc(state.searchQuery) + '" />' +
      '<select id="t-score-class" class="hud-select">' + kelasOpts + "</select>" +
      '<select id="t-score-sort" class="hud-select">' +
      '<option value="newest" ' + (state.sortBy === "newest" ? "selected" : "") + ">Terbaru</option>" +
      '<option value="score-desc" ' + (state.sortBy === "score-desc" ? "selected" : "") + ">Skor Tertinggi</option>" +
      '<option value="score-asc" ' + (state.sortBy === "score-asc" ? "selected" : "") + ">Skor Terendah</option>" +
      '<option value="name" ' + (state.sortBy === "name" ? "selected" : "") + ">Nama A-Z</option>" +
      "</select></div>" +
      '<div class="hud-table-wrap"><table class="hud-table"><thead><tr><th>Nama</th><th>Kelas</th><th>Absen</th><th>NIS</th><th>Skor</th><th>Durasi</th><th>Waktu</th></tr></thead><tbody>' + rowsHtml + "</tbody></table></div>" +
      "</div>"
    );
  }

  function renderSettingsTab() {
    return (
      '<div class="teacher-card">' +
      '<h3 class="hud-title" style="font-size:0.96rem;">Keamanan &amp; Ubah Kata Sandi Guru</h3>' +
      '<div class="hud-field"><label class="hud-label" for="t-new-pass">Kata Sandi Baru (disimpan sebagai hash SHA-256)</label><input id="t-new-pass" type="password" class="hud-input" placeholder="Minimal 6 karakter..." /></div>' +
      '<button type="button" id="t-save-pass" class="btn-neon btn-neon--primary btn-neon--sm">Perbarui Kata Sandi</button>' +
      "</div>" +
      '<div class="teacher-card">' +
      '<h3 class="hud-title" style="font-size:0.96rem;">Ekspor &amp; Impor Backup Konfigurasi</h3>' +
      '<p style="font-size:0.86rem; color:var(--text-secondary); margin-top:0;">Simpan cadangan link, materi tambahan, dan bank soal sebagai file JSON agar mudah dipindahkan ke perangkat lain.</p>' +
      '<div style="display:flex; gap:0.6rem; flex-wrap:wrap; align-items:center;">' +
      '<button type="button" id="t-export-json" class="btn-neon btn-neon--sm">Ekspor Backup JSON</button>' +
      '<label class="btn-neon btn-neon--sm" style="cursor:pointer;">Impor JSON <input id="t-import-json" type="file" accept="application/json" style="display:none;" /></label>' +
      '<button type="button" id="t-reset-all" class="btn-neon btn-neon--danger btn-neon--sm">Reset Semua ke Default</button>' +
      "</div></div>"
    );
  }

  function renderTeacherPanel() {
    var el = document.getElementById("page-guru");
    if (!el) return;
    if (!global.AstroStorage.isTeacherLoggedIn()) {
      el.innerHTML = "";
      el.hidden = true;
      return;
    }

    el.hidden = false;
    var cfg = global.AstroApp.getConfig();

    var tabContent = "";
    if (state.activeTab === "links") tabContent = renderLinksTab(cfg);
    else if (state.activeTab === "materials") tabContent = renderMaterialsTab(cfg);
    else if (state.activeTab === "quiz") tabContent = renderQuizTab(cfg);
    else if (state.activeTab === "scores") tabContent = renderScoresTab(cfg);
    else tabContent = renderSettingsTab();

    el.innerHTML =
      '<div class="hud-panel hud-panel--readable">' +
      '<div class="hud-panel__header">' +
      '<h1 id="title-guru" class="hud-title" style="margin:0; font-size:clamp(1.1rem,3vw,1.45rem); color:var(--accent-gold);">Panel Guru AstroGEO</h1>' +
      '<button type="button" id="t-logout-btn" class="btn-neon btn-neon--danger btn-neon--sm">Keluar Mode Guru</button>' +
      "</div>" +
      '<div class="teacher-tabs">' +
      '<button type="button" class="media-tab-btn ' + (state.activeTab === "links" ? "is-active" : "") + '" data-t-tab="links">1. Link Media</button>' +
      '<button type="button" class="media-tab-btn ' + (state.activeTab === "materials" ? "is-active" : "") + '" data-t-tab="materials">2. Kelola Materi</button>' +
      '<button type="button" class="media-tab-btn ' + (state.activeTab === "quiz" ? "is-active" : "") + '" data-t-tab="quiz">3. Kelola Kuis</button>' +
      '<button type="button" class="media-tab-btn ' + (state.activeTab === "scores" ? "is-active" : "") + '" data-t-tab="scores">4. Rekap Nilai</button>' +
      '<button type="button" class="media-tab-btn ' + (state.activeTab === "settings" ? "is-active" : "") + '" data-t-tab="settings">5. Backup &amp; Sandi</button>' +
      "</div>" +
      tabContent +
      "</div>";

    bindTeacherEvents(el, cfg);
  }

  function bindTeacherEvents(el, cfg) {
    el.querySelectorAll("[data-t-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.activeTab = btn.getAttribute("data-t-tab");
        renderTeacherPanel();
      });
    });

    var logoutBtn = document.getElementById("t-logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        global.AstroApp.logoutTeacher();
      });
    }

    // --- Tab 1: Link Media ---
    var saveMenti = document.getElementById("t-save-menti");
    if (saveMenti) {
      saveMenti.addEventListener("click", function () {
        var raw = document.getElementById("t-menti-input").value;
        var parsed = global.AstroDefaults.extractMentiCode(raw);
        if (!parsed.valid) {
          global.AstroApp.toast("URL/kode Mentimeter tidak valid.");
          return;
        }
        cfg.links.mentimeterUrl = parsed.url;
        cfg.links.mentimeterCode = parsed.code;
        global.AstroApp.updateConfig(cfg);
        global.AstroApp.toast("Link & kode Mentimeter diperbarui: " + parsed.code);
        renderTeacherPanel();
      });
    }
    var prevMenti = document.getElementById("t-preview-menti");
    if (prevMenti) {
      prevMenti.addEventListener("click", function () {
        var raw = document.getElementById("t-menti-input").value;
        var parsed = global.AstroDefaults.extractMentiCode(raw);
        var box = document.getElementById("t-menti-preview-box");
        if (!parsed.valid || !box) {
          global.AstroApp.toast("Masukkan URL atau kode Mentimeter yang valid dulu.");
          return;
        }
        box.innerHTML =
          '<div style="display:flex; align-items:center; gap:1rem; padding:0.75rem; border-radius:10px; background:rgba(4,18,52,0.85); border:1px solid var(--neon-cyan); flex-wrap:wrap;">' +
          '<div class="qr-canvas-wrap" style="margin:0;"><canvas id="t-qr-prev"></canvas></div>' +
          '<div><div>Kode: <strong style="color:var(--accent-gold);">' + esc(parsed.code) + "</strong></div><div>URL: " + esc(parsed.url) + "</div></div></div>";
        global.AstroQR.renderToCanvas(document.getElementById("t-qr-prev"), parsed.url, { size: 128 });
      });
    }
    var resetMenti = document.getElementById("t-reset-menti");
    if (resetMenti) {
      resetMenti.addEventListener("click", function () {
        cfg.links.mentimeterUrl = global.AstroDefaults.DEFAULT_CONFIG.links.mentimeterUrl;
        cfg.links.mentimeterCode = global.AstroDefaults.DEFAULT_CONFIG.links.mentimeterCode;
        global.AstroApp.updateConfig(cfg);
        global.AstroApp.toast("Link Mentimeter dikembalikan ke default.");
        renderTeacherPanel();
      });
    }

    var addScratch = document.getElementById("t-add-scratch");
    if (addScratch) {
      addScratch.addEventListener("click", function () {
        var title = document.getElementById("t-new-scratch-title").value.trim() || "Media Scratch Tambahan";
        var rawUrl = document.getElementById("t-new-scratch-url").value.trim();
        var norm = global.AstroDefaults.normalizeScratchUrls(rawUrl);
        if (!norm.valid) {
          global.AstroApp.toast("URL Scratch harus berformat https://scratch.mit.edu/projects/ANGKA");
          return;
        }
        cfg.links.scratchList.push({
          id: "scratch-" + Date.now(),
          title: title,
          url: norm.url,
          embedUrl: norm.embedUrl,
          notes: ""
        });
        global.AstroApp.updateConfig(cfg);
        global.AstroApp.toast("Link Scratch ditambahkan & dikonversi ke /embed.");
        renderTeacherPanel();
      });
    }
    el.querySelectorAll("[data-del-scratch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = Number(btn.getAttribute("data-del-scratch"));
        cfg.links.scratchList.splice(i, 1);
        global.AstroApp.updateConfig(cfg);
        renderTeacherPanel();
      });
    });
    var resetScratch = document.getElementById("t-reset-scratch");
    if (resetScratch) {
      resetScratch.addEventListener("click", function () {
        cfg.links.scratchList = JSON.parse(JSON.stringify(global.AstroDefaults.DEFAULT_CONFIG.links.scratchList));
        global.AstroApp.updateConfig(cfg);
        global.AstroApp.toast("Link Scratch dikembalikan ke default.");
        renderTeacherPanel();
      });
    }

    var saveGen = document.getElementById("t-save-genially");
    if (saveGen) {
      saveGen.addEventListener("click", function () {
        var val = document.getElementById("t-genially-input").value;
        var res = global.AstroDefaults.validateGeniallyUrl(val);
        if (!res.valid) {
          global.AstroApp.toast("URL Genially harus valid (domain view.genially.com / genial.ly).");
          return;
        }
        cfg.links.geniallyUrl = res.url;
        global.AstroApp.updateConfig(cfg);
        global.AstroApp.toast("Link Genially diperbarui.");
      });
    }
    var prevGen = document.getElementById("t-preview-genially");
    if (prevGen) {
      prevGen.addEventListener("click", function () {
        var val = document.getElementById("t-genially-input").value;
        var area = document.getElementById("t-iframe-preview-area");
        if (area) {
          area.innerHTML = '<div class="teacher-card"><strong>Pratinjau Genially:</strong><div class="embed-hud-frame embed-hud-frame--16-9" style="margin-top:0.5rem;"><iframe src="' + esc(val) + '" allowfullscreen></iframe></div></div>';
        }
      });
    }
    var resetGen = document.getElementById("t-reset-genially");
    if (resetGen) {
      resetGen.addEventListener("click", function () {
        cfg.links.geniallyUrl = global.AstroDefaults.DEFAULT_CONFIG.links.geniallyUrl;
        global.AstroApp.updateConfig(cfg);
        global.AstroApp.toast("Link Genially dikembalikan ke default.");
        renderTeacherPanel();
      });
    }
    el.querySelectorAll("[data-preview-url]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var area = document.getElementById("t-iframe-preview-area");
        if (area) {
          area.innerHTML = '<div class="teacher-card"><strong>Pratinjau ' + esc(btn.getAttribute("data-preview-title")) + ':</strong><div class="embed-hud-frame embed-hud-frame--4-3" style="margin-top:0.5rem;"><iframe src="' + esc(btn.getAttribute("data-preview-url")) + '" allowfullscreen></iframe></div></div>';
        }
      });
    });

    var saveAs = document.getElementById("t-save-apps-script");
    if (saveAs) {
      saveAs.addEventListener("click", function () {
        cfg.appsScriptUrl = document.getElementById("t-apps-script-url").value.trim();
        global.AstroApp.updateConfig(cfg);
        global.AstroApp.toast("URL Google Apps Script disimpan.");
      });
    }

    // --- Tab 2: Kelola Materi ---
    el.querySelectorAll("[data-rich-cmd]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.execCommand(btn.getAttribute("data-rich-cmd"), false, null);
      });
    });
    var kwBtn = document.getElementById("btn-rich-keyword");
    if (kwBtn) {
      kwBtn.addEventListener("click", function () {
        var sel = window.getSelection ? window.getSelection().toString() : "";
        if (sel) {
          document.execCommand("insertHTML", false, '<span class="keyword">' + esc(sel) + "</span>");
        } else {
          global.AstroApp.toast("Blok/pilih teks di editor terlebih dahulu.");
        }
      });
    }
    var saveMat = document.getElementById("t-save-mat");
    if (saveMat) {
      saveMat.addEventListener("click", function () {
        var title = document.getElementById("t-mat-title").value.trim();
        var contentHtml = document.getElementById("t-mat-editor").innerHTML;
        var imageUrl = document.getElementById("t-mat-img").value.trim();
        var youtubeUrl = document.getElementById("t-mat-yt").value.trim();
        if (!title) {
          global.AstroApp.toast("Judul materi wajib diisi.");
          return;
        }
        if (state.editingMatId) {
          cfg.customMaterials = cfg.customMaterials.map(function (m) {
            return m.id === state.editingMatId ? { id: m.id, title: title, contentHtml: contentHtml, imageUrl: imageUrl, youtubeUrl: youtubeUrl } : m;
          });
          state.editingMatId = null;
        } else {
          cfg.customMaterials.push({ id: "mat-" + Date.now(), title: title, contentHtml: contentHtml, imageUrl: imageUrl, youtubeUrl: youtubeUrl });
        }
        global.AstroApp.updateConfig(cfg);
        global.AstroApp.toast("Materi berhasil disimpan ke halaman siswa.");
        renderTeacherPanel();
      });
    }
    var cancelMat = document.getElementById("t-cancel-mat");
    if (cancelMat) {
      cancelMat.addEventListener("click", function () {
        state.editingMatId = null;
        renderTeacherPanel();
      });
    }
    el.querySelectorAll("[data-edit-mat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.editingMatId = btn.getAttribute("data-edit-mat");
        renderTeacherPanel();
      });
    });
    el.querySelectorAll("[data-del-mat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-del-mat");
        cfg.customMaterials = cfg.customMaterials.filter(function (m) { return m.id !== id; });
        global.AstroApp.updateConfig(cfg);
        renderTeacherPanel();
      });
    });

    // --- Tab 3: Kelola Kuis ---
    var qTypeSel = document.getElementById("t-q-type");
    if (qTypeSel) {
      qTypeSel.addEventListener("change", function () {
        var isShort = qTypeSel.value === "short";
        document.getElementById("t-q-mc-fields").style.display = isShort ? "none" : "block";
        document.getElementById("t-q-short-fields").style.display = isShort ? "block" : "none";
      });
    }
    var saveQSet = document.getElementById("t-save-quiz-settings");
    if (saveQSet) {
      saveQSet.addEventListener("click", function () {
        cfg.quizSettings.timerMinutes = Math.max(0, Number(document.getElementById("t-quiz-timer").value) || 0);
        cfg.quizSettings.allowRetake = document.getElementById("t-quiz-retake").checked;
        global.AstroApp.updateConfig(cfg);
        global.AstroApp.toast("Pengaturan kuis diperbarui.");
      });
    }
    var saveQ = document.getElementById("t-save-q");
    if (saveQ) {
      saveQ.addEventListener("click", function () {
        var type = document.getElementById("t-q-type").value;
        var question = document.getElementById("t-q-text").value.trim();
        var explanation = document.getElementById("t-q-exp").value.trim();
        if (!question) {
          global.AstroApp.toast("Pertanyaan tidak boleh kosong.");
          return;
        }
        var obj = { id: state.editingQuizId || "q-" + Date.now(), type: type, question: question, explanation: explanation };
        if (type === "short") {
          obj.answerText = document.getElementById("t-q-short-ans").value.trim();
          if (!obj.answerText) {
            global.AstroApp.toast("Kunci jawaban isian singkat wajib diisi.");
            return;
          }
        } else {
          obj.options = [
            document.getElementById("t-q-opt0").value.trim(),
            document.getElementById("t-q-opt1").value.trim(),
            document.getElementById("t-q-opt2").value.trim(),
            document.getElementById("t-q-opt3").value.trim()
          ];
          obj.answer = Number(document.getElementById("t-q-ans").value) || 0;
        }
        if (state.editingQuizId) {
          cfg.quizQuestions = cfg.quizQuestions.map(function (q) { return q.id === state.editingQuizId ? obj : q; });
          state.editingQuizId = null;
        } else {
          cfg.quizQuestions.push(obj);
        }
        global.AstroApp.updateConfig(cfg);
        global.AstroApp.toast("Soal kuis disimpan.");
        renderTeacherPanel();
      });
    }
    var cancelQ = document.getElementById("t-cancel-q");
    if (cancelQ) {
      cancelQ.addEventListener("click", function () {
        state.editingQuizId = null;
        renderTeacherPanel();
      });
    }
    el.querySelectorAll("[data-edit-q]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.editingQuizId = btn.getAttribute("data-edit-q");
        renderTeacherPanel();
      });
    });
    el.querySelectorAll("[data-del-q]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-del-q");
        if (cfg.quizQuestions.length <= 1) {
          global.AstroApp.toast("Minimal harus tersisa 1 soal kuis.");
          return;
        }
        cfg.quizQuestions = cfg.quizQuestions.filter(function (q) { return q.id !== id; });
        global.AstroApp.updateConfig(cfg);
        renderTeacherPanel();
      });
    });

    // --- Tab 4: Rekap Nilai ---
    var sInput = document.getElementById("t-score-search");
    if (sInput) {
      sInput.addEventListener("input", function () {
        state.searchQuery = sInput.value;
        renderTeacherPanel();
      });
    }
    var cSel = document.getElementById("t-score-class");
    if (cSel) {
      cSel.addEventListener("change", function () {
        state.filterKelas = cSel.value;
        renderTeacherPanel();
      });
    }
    var sortSel = document.getElementById("t-score-sort");
    if (sortSel) {
      sortSel.addEventListener("change", function () {
        state.sortBy = sortSel.value;
        renderTeacherPanel();
      });
    }
    var expCsv = document.getElementById("t-export-csv");
    if (expCsv) {
      expCsv.addEventListener("click", function () {
        var list = state.sheetsCache || global.AstroStorage.loadSubmissions();
        var csv = global.AstroStorage.exportSubmissionsCsv(list);
        var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "rekap-nilai-astrogeo.csv";
        a.click();
      });
    }
    var syncBtn = document.getElementById("t-sync-sheets");
    if (syncBtn) {
      syncBtn.addEventListener("click", function () {
        global.AstroApp.toast("Mengambil data dari Google Sheets...");
        global.AstroStorage.fetchSheetsSubmissions(cfg.appsScriptUrl)
          .then(function (rows) {
            state.sheetsCache = rows;
            global.AstroApp.toast("Berhasil memuat " + rows.length + " entri dari Google Sheets.");
            renderTeacherPanel();
          })
          .catch(function (err) {
            global.AstroApp.toast("Gagal mengambil dari Google Sheets: " + err.message);
          });
      });
    }
    var clrBtn = document.getElementById("t-clear-scores");
    if (clrBtn) {
      clrBtn.addEventListener("click", function () {
        if (confirm("Hapus semua rekap nilai yang tersimpan di perangkat ini?")) {
          state.sheetsCache = null;
          global.AstroStorage.saveSubmissions([]);
          renderTeacherPanel();
        }
      });
    }

    // --- Tab 5: Backup & Sandi ---
    var savePass = document.getElementById("t-save-pass");
    if (savePass) {
      savePass.addEventListener("click", function () {
        var np = document.getElementById("t-new-pass").value;
        if (!np || np.length < 6) {
          global.AstroApp.toast("Kata sandi baru minimal 6 karakter.");
          return;
        }
        cfg.teacherPasswordHash = global.AstroDefaults.sha256Sync(np);
        global.AstroApp.updateConfig(cfg);
        document.getElementById("t-new-pass").value = "";
        global.AstroApp.toast("Kata sandi guru berhasil diperbarui.");
      });
    }
    var expJson = document.getElementById("t-export-json");
    if (expJson) {
      expJson.addEventListener("click", function () {
        var blob = new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "astrogeo-config-backup.json";
        a.click();
      });
    }
    var impJson = document.getElementById("t-import-json");
    if (impJson) {
      impJson.addEventListener("change", function () {
        var file = impJson.files && impJson.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var parsed = JSON.parse(reader.result);
            global.AstroStorage.saveConfig(parsed);
            global.AstroApp.reloadFromStorage();
            global.AstroApp.toast("Backup konfigurasi berhasil diimpor.");
            renderTeacherPanel();
          } catch (e) {
            global.AstroApp.toast("File JSON backup tidak valid.");
          }
        };
        reader.readAsText(file);
      });
    }
    var resetAll = document.getElementById("t-reset-all");
    if (resetAll) {
      resetAll.addEventListener("click", function () {
        if (confirm("Kembalikan seluruh link, materi tambahan, dan soal kuis ke pengaturan awal?")) {
          global.AstroStorage.resetConfigToDefault();
          global.AstroApp.reloadFromStorage();
          global.AstroApp.toast("Konfigurasi dikembalikan ke default.");
          renderTeacherPanel();
        }
      });
    }
  }

  global.AstroTeacher = {
    renderTeacherPanel: renderTeacherPanel
  };
})(window);
