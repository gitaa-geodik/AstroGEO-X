# Panduan Menjalankan & Deploy Gratis AstroGEO

Website **AstroGEO** dibuat dengan HTML, CSS, dan JavaScript murni tanpa proses *build* yang rumit, sehingga bisa langsung dijalankan maupun di-hosting secara gratis.

## A. Cara Menjalankan Langsung di Laptop (Offline / Presentasi Kelas)
1. Buka folder `astrogeo`.
2. Klik dua kali file `index.html`.
3. Website langsung terbuka di browser (Chrome/Edge/Firefox) dan siap digunakan!

---

## B. Cara Deploy Gratis ke Internet (Agar Bisa Dibuka dari HP Siswa)

### Opsi 1: Netlify Drop (Paling Mudah — Tanpa Coding/Git!)
1. Buka [https://app.netlify.com/drop](https://app.netlify.com/drop) dan login/daftar gratis.
2. Seret (*drag & drop*) seluruh folder `astrogeo` ke area kotak unggahan di halaman tersebut.
3. Dalam beberapa detik, Netlify memberikan link publik (contoh: `https://astrogeo-kelas10.netlify.app`) yang siap dibagikan ke siswa!

### Opsi 2: GitHub Pages (Gratis Permanen)
1. Buat akun di [GitHub](https://github.com) lalu klik **New repository** (beri nama misalnya `astrogeo`).
2. Klik **uploading an existing file** dan unggah semua isi folder `astrogeo` (`index.html`, `favicon.svg`, folder `css/`, `js/`, dll.).
3. Masuk ke tab **Settings** repository &rarr; menu **Pages**.
4. Pada *Branch*, pilih `main` dan folder `/ (root)` &rarr; klik **Save**.
5. Tunggu 1–2 menit, alamat website Anda (`https://username.github.io/astrogeo/`) akan aktif.

### Opsi 3: Vercel
1. Login di [https://vercel.com](https://vercel.com) menggunakan akun GitHub Anda.
2. Klik **Add New Project** &rarr; pilih repository `astrogeo` &rarr; klik **Deploy** (Framework Preset: *Other*).

### Opsi 4: Firebase Hosting
1. Pasang Firebase CLI (`npm install -g firebase-tools`) lalu jalankan `firebase login`.
2. Di dalam folder `astrogeo`, jalankan `firebase init hosting` (pilih *public directory*: `.` dan *single-page app*: `No`).
3. Jalankan `firebase deploy`.
