# Panduan Singkat Guru — AstroGEO

## 1. Cara Login Mode Guru
1. Gulir ke bagian paling bawah website (footer), klik tombol kecil **Masuk Guru**.
2. Masukkan kata sandi default: `astrogeo2026`.
3. Setelah masuk, menu **Panel Guru** akan muncul di bilah navigasi atas.
4. **Sangat disarankan** langsung mengganti kata sandi di tab **5. Backup & Sandi**.
5. Klik **Keluar Mode Guru** apabila ingin kembali ke tampilan siswa atau sebelum membagikan layar ke kelas.

> **Catatan Mode Siswa:** Saat tidak login sebagai guru, tombol edit, bank kunci jawaban, dan panel pengaturan sama sekali tidak dirender di halaman siswa.

## 2. Mengganti Link Mentimeter, Scratch, dan Genially
Masuk ke **Panel Guru &rarr; Tab 1. Link Media**:
- **Mentimeter**: Masukkan URL lengkap (`https://www.menti.com/...`) atau kodenya saja. Sistem otomatis mengekstrak kode voting dan membuat **QR Code baru**.
- **Scratch**: Anda dapat menambah lebih dari satu proyek Scratch. Tempel link proyek (`https://scratch.mit.edu/projects/1443969240`), sistem otomatis mengubahnya menjadi link `/embed`.
- **Genially**: Tempel link `https://view.genially.com/...` dan klik **Simpan Genially**.
- Gunakan tombol **Pratinjau** untuk menguji tampilan, atau **Reset ke Default** untuk kembali ke link awal.

> **Penting untuk Pengajaran Jarak Jauh / Banyak Perangkat:** Perubahan lewat Panel Guru tersimpan di browser perangkat saat ini (`localStorage`). Jika Anda ingin perubahan link/soal berlaku permanen bagi seluruh siswa di HP mereka masing-masing setelah di-deploy, Anda bisa mengedit file `js/config-default.js` sebelum upload hosting, atau mengekspor backup JSON dari Panel Guru.

## 3. Menambah Materi & Mengelola Soal Kuis
- **Tab 2. Kelola Materi**: Tambah bagian materi baru menggunakan editor teks sederhana (Tebal, Miring, Daftar, dan tombol *Sorot Kata Kunci Cyan*), ditambah URL gambar dan link YouTube opsional.
- **Tab 3. Kelola Kuis**:
  - Atur durasi **Timer** (dalam menit; isi `0` jika tanpa batas waktu).
  - Centang/hapus centang **Izinkan siswa mengulang kuis**.
  - Tambah, edit, atau hapus soal Pilihan Ganda (4 opsi) maupun Isian Singkat beserta pembahasannya.

## 4. Melihat Rekap Nilai Siswa
Buka **Tab 4. Rekap Nilai**:
- Cari siswa berdasarkan nama/NIS, filter berdasarkan kelas (`X-1` s.d. `X-12`), atau urutkan skor tertinggi/terendah.
- Lihat statistik kelas (rata-rata, tertinggi, terendah) dan grafik distribusi nilai.
- Klik **Ambil dari Google Sheets** (jika Apps Script sudah dihubungkan) untuk menarik nilai seluruh siswa dari berbagai HP.
- Klik **Unduh Excel / CSV** untuk mengunduh rekap nilai yang langsung rapi dibuka di Microsoft Excel.

## 5. Catatan Keterbatasan & Solusi Cadangan
1. **Iframe Mentimeter Diblokir**: Situs voting `menti.com` menerapkan kebijakan keamanan `X-Frame-Options` sehingga tidak mengizinkan halaman voting dimuat di dalam iframe. **Solusi di AstroGEO**: Halaman Pengantar mengutamakan tombol **Buka Mentimeter** di tab baru, **Kode Voting besar**, dan **QR Code otomatis** yang dapat langsung dipindai kamera HP siswa.
2. **Firewall / Jaringan Sekolah Memblokir Embed**: Jika iframe Scratch atau Genially gagal tampil di jaringan tertentu, tersedia tombol **Buka di Tab Baru** dan kartu cadangan ramah agar pembelajaran tetap berjalan.
3. **Penyimpanan Lokal vs Google Sheets**: Tanpa Google Apps Script, hasil kuis tersimpan di `localStorage` masing-masing perangkat. Gunakan panduan di `docs/PANDUAN_APPS_SCRIPT.md` agar seluruh nilai terkumpul terpusat di satu spreadsheet.
