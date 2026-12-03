/**
 * ============================================================================
 * AstroGEO - Google Apps Script Web App untuk Rekap Nilai LKPD / Kuis
 * ============================================================================
 * Cara Pakai Singkat:
 * 1. Buat Google Spreadsheet baru -> Extensions -> Apps Script.
 * 2. Hapus isi bawaan, tempel seluruh kode ini, lalu Simpan (Ctrl+S).
 * 3. Klik Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Salin URL Web App (/exec) dan tempelkan di Panel Guru AstroGEO -> Tab 1.
 */

var SHEET_NAME = "RekapNilai";

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      "ID",
      "Waktu Kirim",
      "Nama Lengkap",
      "Kelas",
      "No Absen",
      "NIS",
      "Skor",
      "Benar",
      "Total Soal",
      "Durasi (detik)",
      "Detail Jawaban (JSON)"
    ]);
    sheet.getRange(1, 1, 1, 11).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Menerima kiriman hasil kuis siswa (POST)
 */
function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (body.action !== "submitResult" || !body.payload) {
      return jsonResponse_({ ok: false, message: "Aksi tidak dikenal." });
    }

    var p = body.payload;
    var sheet = getOrCreateSheet_();
    sheet.appendRow([
      p.id || ("sub-" + new Date().getTime()),
      p.submittedAt || new Date().toLocaleString("id-ID"),
      p.nama || "",
      p.kelas || "",
      p.absen || "",
      p.nis || "-",
      Number(p.score) || 0,
      Number(p.correctCount) || 0,
      Number(p.totalQuestions) || 0,
      Number(p.durationSeconds) || 0,
      JSON.stringify(p.answers || [])
    ]);

    return jsonResponse_({ ok: true, message: "Nilai berhasil disimpan ke Google Sheets." });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}

/**
 * Mengambil seluruh rekap nilai untuk ditampilkan di Panel Guru (GET)
 */
function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) || "getResults";
    if (action !== "getResults") {
      return jsonResponse_({ ok: true, status: "AstroGEO Apps Script aktif" });
    }

    var sheet = getOrCreateSheet_();
    var values = sheet.getDataRange().getValues();
    var results = [];

    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      results.push({
        id: row[0],
        submittedAt: row[1],
        nama: row[2],
        kelas: row[3],
        absen: row[4],
        nis: row[5],
        score: Number(row[6]) || 0,
        correctCount: Number(row[7]) || 0,
        totalQuestions: Number(row[8]) || 0,
        durationSeconds: Number(row[9]) || 0,
        source: "Google Sheets"
      });
    }

    return jsonResponse_({ ok: true, results: results.reverse() });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err), results: [] });
  }
}
