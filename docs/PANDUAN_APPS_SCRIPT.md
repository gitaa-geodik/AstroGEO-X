# Panduan Setup Google Sheets + Apps Script (Untuk Pemula)

Agar hasil kuis/LKPD seluruh siswa (dari berbagai HP dan laptop) terkumpul otomatis di **satu Google Sheets milik guru**, ikuti langkah mudah berikut:

## Langkah 1: Siapkan Google Spreadsheet
1. Buka [Google Sheets](https://sheets.google.com) dan login dengan akun Google Anda.
2. Klik **Blank spreadsheet** (Spreadsheet kosong).
3. Beri judul di pojok kiri atas, misalnya: `Rekap Nilai AstroGEO Kelas X`.

## Langkah 2: Pasang Kode Apps Script
1. Pada menu atas Google Sheets, klik **Extensions (Ekstensi)** &rarr; **Apps Script**.
2. Di editor yang terbuka, hapus semua teks contoh (`function myFunction()...`).
3. Buka file `apps-script/Code.gs` dari folder project `astrogeo`, salin seluruh isinya, lalu tempel ke editor Apps Script.
4. Klik ikon **Disket (Save)** atau tekan `Ctrl + S`. Beri nama project: `AstroGEO Backend`.

## Langkah 3: Deploy sebagai Web App
1. Klik tombol biru **Deploy** di pojok kanan atas &rarr; pilih **New deployment**.
2. Pada bagian *Select type* (ikon gerigi), pilih **Web app**.
3. Isi pengaturannya persis seperti ini:
   - **Description**: `AstroGEO Rekap Nilai v1`
   - **Execute as**: `Me` *(akun Google Anda)*
   - **Who has access**: `Anyone` *(agar HP siswa bisa mengirim nilai tanpa login Google)*
4. Klik **Deploy**.
5. Jika muncul peringatan *"Google hasn't verified this app"*:
   - Klik **Authorize access** &rarr; pilih akun Google Anda.
   - Klik **Advanced (Lanjutan)** &rarr; klik **Go to AstroGEO Backend (unsafe)** &rarr; klik **Allow (Izinkan)**.
6. Salin **Web app URL** yang berakhiran `/exec` (contoh: `https://script.google.com/macros/s/AKfycb.../exec`).

## Langkah 4: Hubungkan ke Website AstroGEO
1. Buka website **AstroGEO**, klik **Masuk Guru** di footer.
2. Buka tab **1. Link Media**, gulir ke bagian **4. Koneksi Google Sheets (Apps Script Web App)**.
3. Tempel URL `/exec` tadi lalu klik **Simpan URL Apps Script**.
4. *(Penting jika website di-hosting untuk siswa)*: Agar URL tersebut otomatis aktif di HP semua siswa, salin juga URL `/exec` ke file `js/config-default.js` pada baris `appsScriptUrl: "URL_ANDA_DI_SINI"`, lalu unggah ulang ke hosting.

Selesai! Setiap siswa yang mengirim LKPD akan otomatis masuk ke tab `RekapNilai` di Google Sheets Anda, dan bisa langsung Anda muat dari tab **4. Rekap Nilai** di Panel Guru.
