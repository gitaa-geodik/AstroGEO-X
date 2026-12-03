/* ============================================================================
   AstroGEO - Konfigurasi & Data Bawaan (Default)
   Catatan Guru:
   Jika ingin mengganti link bawaan secara permanen di kode sumber, ubah nilai
   pada bagian `links` di bawah ini. Perubahan juga bisa dilakukan langsung
   dari browser melalui "Masuk Guru" -> "Panel Guru AstroGEO".
   ============================================================================ */
(function (global) {
  "use strict";

  // Fungsi utilitas konversi URL media agar otomatis kompatibel dengan iframe/QR
  function normalizeScratchUrls(rawUrl) {
    var clean = String(rawUrl || "").trim();
    var match = clean.match(/scratch\.mit\.edu\/projects\/(\d+)/i);
    if (match && match[1]) {
      var id = match[1];
      return {
        valid: true,
        projectId: id,
        url: "https://scratch.mit.edu/projects/" + id,
        embedUrl: "https://scratch.mit.edu/projects/" + id + "/embed"
      };
    }
    return { valid: false, projectId: "", url: clean, embedUrl: clean };
  }

  function extractMentiCode(rawUrlOrCode) {
    var raw = String(rawUrlOrCode || "").trim();
    if (!raw) return { valid: false, code: "", url: "" };
    // Jika guru memasukkan kode saja (misal alq6n3t7wtb5)
    if (/^[a-zA-Z0-9_-]{4,32}$/.test(raw)) {
      return {
        valid: true,
        code: raw,
        url: "https://www.menti.com/" + raw
      };
    }
    var match = raw.match(/menti(?:meter)?\.com\/(?:al|p\/)?([a-zA-Z0-9_-]+)/i);
    if (match && match[1]) {
      return {
        valid: true,
        code: match[1],
        url: raw.indexOf("http") === 0 ? raw : "https://" + raw
      };
    }
    // Fallback parsing URL terakhir
    try {
      var u = new URL(raw);
      var parts = u.pathname.split("/").filter(Boolean);
      var last = parts.length ? parts[parts.length - 1] : "";
      return { valid: Boolean(last), code: last, url: u.toString() };
    } catch (e) {
      return { valid: false, code: "", url: raw };
    }
  }

  function validateGeniallyUrl(rawUrl) {
    var clean = String(rawUrl || "").trim();
    try {
      var u = new URL(clean);
      var ok = /genial\.ly|genially\.com/i.test(u.hostname);
      return { valid: ok, url: u.toString() };
    } catch (e) {
      return { valid: false, url: clean };
    }
  }

  // Hash SHA-256 sinkron ringan (agar berfungsi baik di file:// maupun HTTPS)
  function sha256Sync(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    var mathPow = Math.pow;
    var maxWord = mathPow(2, 32);
    var lengthProperty = "length";
    var i, j;
    var result = "";
    var words = [];
    var asciiBitLength = ascii[lengthProperty] * 8;
    var hash = (sha256Sync.h = sha256Sync.h || []);
    var k = (sha256Sync.k = sha256Sync.k || []);
    var primeCounter = k[lengthProperty];
    var isComposite = {};
    for (var candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += "\x80";
    while ((ascii[lengthProperty] % 64) - 56) ascii += "\x00";
    for (i = 0; i < ascii[lengthProperty]; i++) {
      j = ascii.charCodeAt(i);
      if (j >> 8) return "";
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
    words[words[lengthProperty]] = asciiBitLength;
    for (j = 0; j < words[lengthProperty]; ) {
      var w = words.slice(j, (j += 16));
      var oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2];
        var a = hash[0], e = hash[4];
        var temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        var temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (i = 0; i < 8; i++) {
      for (j = 3; j + 1; j--) {
        var b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? 0 : "") + b.toString(16);
      }
    }
    return result;
  }

  var DEFAULT_CONFIG = {
    version: 1,
    // Hash SHA-256 dari sandi default "astrogeo2026"
    teacherPasswordHash: sha256Sync("astrogeo2026"),

    // URL Web App Google Apps Script untuk penyimpanan rekap nilai lintas perangkat
    appsScriptUrl: "",

    // Link Media Pembelajaran Default (Bagian 3)
    links: {
      mentimeterUrl: "https://www.menti.com/alq6n3t7wtb5",
      mentimeterCode: "alq6n3t7wtb5",
      scratchList: [
        {
          id: "scratch-utama",
          title: "Media Utama Tata Surya (Scratch)",
          url: "https://scratch.mit.edu/projects/1443969240",
          embedUrl: "https://scratch.mit.edu/projects/1443969240/embed",
          notes: "Berisi Petunjuk Penggunaan, Tujuan Pembelajaran, Materi (Rotasi, Revolusi, Planet, Mengenal Tata Surya, Profil Planet), dan Referensi."
        }
      ],
      geniallyUrl: "https://view.genially.com/6b0e429a8566333f545fc753"
    },

    // Pengaturan Kuis / LKPD
    quizSettings: {
      timerMinutes: 15, // 0 = tanpa batas waktu
      allowRetake: false
    },

    // Materi Tambahan yang dapat dikelola guru
    customMaterials: [],

    // Soal Kuis / LKPD Default (12 soal kelas X)
    quizQuestions: [
      {
        id: "q1",
        type: "mc",
        question: "Tata Surya kita berada di dalam Galaksi Bima Sakti (Milky Way), tepatnya menempati salah satu lengan spiral yang disebut...",
        options: ["Lengan Perseus", "Lengan Orion", "Lengan Sagittarius", "Lengan Andromeda"],
        answer: 1,
        explanation: "Matahari dan Tata Surya berada di Lengan Orion (Orion Spur) pada Galaksi Bima Sakti."
      },
      {
        id: "q2",
        type: "mc",
        question: "Gaya utama yang menjaga planet-planet tetap bergerak pada lintasan orbitnya mengelilingi Matahari adalah...",
        options: ["Gaya elektromagnetik", "Gaya nuklir kuat", "Gaya gravitasi", "Gaya gesek antariksa"],
        answer: 2,
        explanation: "Massa Matahari yang sangat besar menghasilkan gaya gravitasi yang mengikat planet-planet pada orbitnya."
      },
      {
        id: "q3",
        type: "mc",
        question: "Teori pembentukan alam semesta yang menyatakan bahwa semesta bermula dari satu titik sangat padat dan panas lalu mengembang hingga kini adalah...",
        options: ["Teori Steady State", "Teori Big Bang", "Teori Bintang Kembar", "Teori Planetesimal"],
        answer: 1,
        explanation: "Teori Big Bang (Dentuman Besar) menjelaskan alam semesta mengembang dari singularitas awal sekitar 13,8 miliar tahun lalu."
      },
      {
        id: "q4",
        type: "mc",
        question: "Tokoh yang mengemukakan Hipotesis Nebula (Tata Surya terbentuk dari kabut gas dan debu yang berputar dan menyusut) adalah...",
        options: ["Immanuel Kant dan Pierre-Simon Laplace", "Chamberlin dan Moulton", "Fred Hoyle dan Thomas Gold", "James Jeans dan Harold Jeffreys"],
        answer: 0,
        explanation: "Immanuel Kant (1755) dan Pierre-Simon Laplace (1796) merumuskan Hipotesis Nebula."
      },
      {
        id: "q5",
        type: "mc",
        question: "Teori Pasang Surut (Tidal) menjelaskan bahwa planet-planet terbentuk akibat...",
        options: [
          "Ledakan bintang pendamping Matahari",
          "Tumbukan langsung dua galaksi",
          "Gaya tarik gravitasi bintang lain yang melintas dekat Matahari sehingga menarik filamen gas",
          "Pendinginan kabut awan statis tanpa rotasi"
        ],
        answer: 2,
        explanation: "Jeans dan Jeffreys mengusulkan bintang melintas menarik filamen gas Matahari berbentuk cerutu yang lalu memadat menjadi planet."
      },
      {
        id: "q6",
        type: "mc",
        question: "Peristiwa berputarnya Bumi pada porosnya sendiri yang menyebabkan terjadinya siang dan malam disebut...",
        options: ["Revolusi Bumi", "Rotasi Bumi", "Presesi orbit", "Gerhana matahari"],
        answer: 1,
        explanation: "Rotasi Bumi berlangsung sekitar 23 jam 56 menit dan menimbulkan pergantian siang-malam serta gerak semu harian benda langit."
      },
      {
        id: "q7",
        type: "mc",
        question: "Berikut ini yang merupakan kelompok planet dalam (planet terestrial / berbatu) secara berurutan dari Matahari adalah...",
        options: [
          "Merkurius, Venus, Bumi, Mars",
          "Jupiter, Saturnus, Uranus, Neptunus",
          "Venus, Bumi, Mars, Jupiter",
          "Merkurius, Mars, Uranus, Pluto"
        ],
        answer: 0,
        explanation: "Empat planet terdekat dari Matahari (Merkurius, Venus, Bumi, Mars) tersusun atas batuan dan logam."
      },
      {
        id: "q8",
        type: "mc",
        question: "Planet terpanas di Tata Surya akibat efek rumah kaca ekstrem dari atmosfer karbon dioksida (CO2) yang sangat tebal adalah...",
        options: ["Merkurius", "Venus", "Mars", "Jupiter"],
        answer: 1,
        explanation: "Meskipun Merkurius lebih dekat ke Matahari, atmosfer tebal CO2 Venus memerangkap panas hingga ~465 derajat Celcius."
      },
      {
        id: "q9",
        type: "mc",
        question: "Planet yang dijuluki 'Raksasa Gas' terbesar di Tata Surya dan memiliki Bintik Merah Raksasa (Great Red Spot) adalah...",
        options: ["Saturnus", "Uranus", "Jupiter", "Neptunus"],
        answer: 2,
        explanation: "Jupiter adalah planet terbesar dengan badai antisiklon abadi yang dikenal sebagai Great Red Spot."
      },
      {
        id: "q10",
        type: "mc",
        question: "Sabuk asteroid utama di Tata Surya terletak di antara orbit planet...",
        options: ["Bumi dan Mars", "Mars dan Jupiter", "Jupiter dan Saturnus", "Uranus dan Neptunus"],
        answer: 1,
        explanation: "Sabuk asteroid utama memisahkan kelompok planet dalam (Mars) dan planet luar (Jupiter)."
      },
      {
        id: "q11",
        type: "mc",
        question: "Keistimewaan rotasi planet Uranus dibandingkan planet lainnya adalah...",
        options: [
          "Tidak memiliki rotasi sama sekali",
          "Sumbu rotasinya miring hampir 98 derajat sehingga tampak menggelinding di orbitnya",
          "Berotasi lebih cepat daripada Merkurius berevolusi",
          "Berputar mengelilingi Saturnus"
        ],
        answer: 1,
        explanation: "Kemiringan sumbu Uranus sekitar 97,8 derajat menyebabkan musim ekstrem dan tampilan seolah menggelinding."
      },
      {
        id: "q12",
        type: "short",
        question: "Isian Singkat: Sebutkan nama planet ke-3 dari Matahari yang memiliki air cair melimpah dan lapisan atmosfer pelindung kehidupan!",
        answerText: "Bumi",
        explanation: "Bumi adalah planet ke-3 dari Matahari di zona layak huni (Goldilocks zone)."
      }
    ]
  };

  // Data Teori Pembentukan Alam Semesta & Tata Surya (7 Teori + Ilustrasi Bertahap + 3 Cek Pemahaman per teori)
  var THEORIES_DATA = [
    // A. Pembentukan Alam Semesta
    {
      id: "big-bang",
      group: "universe",
      groupLabel: "Pembentukan Alam Semesta",
      title: "Teori Big Bang (Dentuman Besar)",
      inventor: "Georges Lemaitre (1927) & Edwin Hubble (1929)",
      keywords: ["Singularitas", "Ekspansi Ruang", "Radiasi Latar Kosmik (CMB)"],
      points: [
        "Sekitar <span class='keyword'>13,8 miliar tahun lalu</span>, seluruh materi dan energi alam semesta terkumpul dalam satu titik sangat padat dan panas (<span class='keyword'>singularitas</span>).",
        "Terjadi pemuaian/ekspansi ruang angkasa secara cepat yang memicu penurunan suhu sehingga partikel dasar membentuk atom hidrogen dan helium.",
        "Bukti kuat teori ini adalah <span class='keyword'>pergeseran merah galaksi</span> (alam semesta terus mengembang) dan temuan <span class='keyword'>Cosmic Microwave Background (CMB)</span>."
      ],
      funFact: "Big Bang bukanlah ledakan di dalam ruang kosong yang sudah ada, melainkan ledakan pemuaian RUANG itu sendiri!",
      pros: "Didukung bukti observasi terkuat (CMB dan pergeseran merah galaksi oleh Edwin Hubble).",
      cons: "Belum menjelaskan secara tuntas apa yang memicu singularitas awal sebelum waktu t = 0.",
      steps: [
        { label: "Tahap 1: Singularitas", caption: "Seluruh materi, energi, dan ruang memadat dalam satu titik bersuhu sangat tinggi." },
        { label: "Tahap 2: Ekspansi Cepat", caption: "Ruang mengembang drastis; partikel subatomik terbentuk dan suhu mulai turun." },
        { label: "Tahap 3: Galaksi & Bintang", caption: "Atom hidrogen-helium menggumpal oleh gravitasi membentuk bintang dan galaksi." }
      ],
      checks: [
        {
          question: "Apa bukti pengamatan astronomi yang paling kuat mendukung Teori Big Bang?",
          options: ["Adanya cincin di Saturnus", "Radiasi Latar Kosmik (CMB) dan menjauhnya galaksi", "Terjadinya gerhana bulan total"],
          answer: 1,
          feedback: "Tepat! CMB adalah sisa panas awal semesta, dan pergeseran merah menunjukkan galaksi saling menjauh."
        },
        {
          question: "Pada tahap awal Big Bang, unsur paling ringan dan melimpah yang pertama kali terbentuk adalah...",
          options: ["Besi dan Nikel", "Hidrogen dan Helium", "Oksigen dan Karbon"],
          answer: 1,
          feedback: "Benar! Hidrogen (~75%) dan Helium (~25%) menjadi bahan bakar bintang-bintang generasi pertama."
        },
        {
          question: "Menurut penemuan Edwin Hubble, jarak antar galaksi di alam semesta saat ini cenderung...",
          options: ["Tetap diam tidak berubah", "Semakin mendekat hingga bertabrakan semua", "Semakin menjauh karena ruang mengembang"],
          answer: 2,
          feedback: "Betul! Spektrum cahaya galaksi bergeser ke arah merah (redshift), menandakan ekspansi."
        }
      ]
    },
    {
      id: "steady-state",
      group: "universe",
      groupLabel: "Pembentukan Alam Semesta",
      title: "Teori Steady State (Keadaan Tetap)",
      inventor: "Fred Hoyle, Hermann Bondi, & Thomas Gold (1948)",
      keywords: ["Prinsip Kosmologi Sempurna", "Penciptaan Materi Baru", "Kerapatan Konstan"],
      points: [
        "Menyatakan bahwa alam semesta <span class='keyword'>tidak memiliki awal dan tidak memiliki akhir</span> (bersifat kekal).",
        "Meskipun galaksi bergerak saling menjauh, <span class='keyword'>materi baru terus tercipta</span> di ruang kosong antar galaksi untuk menjaga kerapatan tetap konstan.",
        "Oleh karena itu, tampilan alam semesta secara makro dianggap selalu <span class='keyword'>sama dari waktu ke waktu</span>."
      ],
      funFact: "Uniknya, istilah 'Big Bang' justru dipopulerkan oleh Fred Hoyle (penggagas Steady State) sebagai sindiran saat wawancara radio tahun 1949!",
      pros: "Menawarkan konsep alam semesta yang seragam secara ruang dan waktu tanpa masalah titik awal.",
      cons: "Gugur setelah penemuan Radiasi Latar Kosmik (CMB) tahun 1965 yang membuktikan semesta pernah jauh lebih panas.",
      steps: [
        { label: "Tahap 1: Galaksi Menjauh", caption: "Galaksi-galaksi tampak bergerak saling menjauh satu sama lain." },
        { label: "Tahap 2: Materi Baru Muncul", caption: "Atom baru diasumsikan muncul terus-menerus mengisi ruang kosong di antaranya." },
        { label: "Tahap 3: Kepadatan Tetap", caption: "Galaksi baru terbentuk sehingga kerapatan rata-rata alam semesta tidak berubah." }
      ],
      checks: [
        {
          question: "Bagaimana Teori Steady State menjelaskan agar kepadatan semesta tetap sama meski galaksi menjauh?",
          options: ["Galaksi berbalik arah setiap tahun", "Materi baru terus tercipta di ruang antar galaksi", "Matahari menyerap galaksi lama"],
          answer: 1,
          feedback: "Benar! Teori ini mengasumsikan penciptaan materi baru secara kontinu."
        },
        {
          question: "Penemuan apa yang membuat Teori Steady State ditinggalkan sebagian besar ilmuwan?",
          options: ["Penemuan Radiasi Latar Kosmik (CMB)", "Penemuan komet Halley", "Penemuan satelit alami Mars"],
          answer: 0,
          feedback: "Tepat! CMB menunjukkan alam semesta berevolusi dari fase sangat panas, bertentangan dengan keadaan tetap."
        },
        {
          question: "Menurut Teori Steady State, kapan alam semesta pertama kali tercipta?",
          options: ["100 juta tahun lalu", "Tidak ada awal maupun akhir", "13,8 miliar tahun lalu"],
          answer: 1,
          feedback: "Benar! Steady State memandang semesta selalu ada dan selalu serupa."
        }
      ]
    },
    {
      id: "oscillating",
      group: "universe",
      groupLabel: "Pembentukan Alam Semesta",
      title: "Teori Osilasi (Alam Semesta Berdenyut)",
      inventor: "Alexander Friedmann & Richard Tolman",
      keywords: ["Siklus Ekspansi-Kontraksi", "Big Crunch", "Gravitasi Kosmik"],
      points: [
        "Menggabungkan gagasan Big Bang dengan siklus berulang: alam semesta <span class='keyword'>mengembang</span> lalu suatu saat melambat dan <span class='keyword'>mengerut kembali</span>.",
        "Saat gaya gravitasi lebih kuat daripada laju ekspansi, materi kembali berkumpul ke satu titik (<span class='keyword'>Big Crunch</span>).",
        "Setelah Big Crunch terjadi, ledakan baru muncul sehingga tercipta <span class='keyword'>siklus alam semesta yang berdenyut</span> berulang-ulang."
      ],
      funFact: "Jika alam semesta berdenyut, bukan mustahil siklus kita saat ini adalah 'denyutan' kesekian setelah alam semesta sebelumnya runtuh!",
      pros: "Menjelaskan apa yang mungkin terjadi sebelum Big Bang (siklus sebelumnya) dan nasib akhir semesta.",
      cons: "Pengamatan terbaru menunjukkan ekspansi semesta justru semakin cepat akibat Energi Gelap (Dark Energy).",
      steps: [
        { label: "Tahap 1: Mengembang", caption: "Alam semesta memuai dari dentuman awal membentuk galaksi yang saling menjauh." },
        { label: "Tahap 2: Melambat & Mengerut", caption: "Gravitasi menahan pemuaian hingga galaksi kembali tertarik ke pusat (kontraksi)." },
        { label: "Tahap 3: Big Crunch & Lahir Ulang", caption: "Materi memadat lagi (Big Crunch) lalu memantul memulai siklus baru." }
      ],
      checks: [
        {
          question: "Istilah untuk peristiwa mengerutnya kembali seluruh materi alam semesta ke satu titik dalam Teori Osilasi adalah...",
          options: ["Big Freeze", "Big Crunch", "Redshift"],
          answer: 1,
          feedback: "Benar! Big Crunch adalah kebalikan dari Big Bang sebelum memicu siklus baru."
        },
        {
          question: "Gaya apakah yang diasumsikan mampu menghentikan pemuaian alam semesta pada Teori Osilasi?",
          options: ["Gaya magnet planet", "Gaya gravitasi seluruh materi semesta", "Angin matahari"],
          answer: 1,
          feedback: "Tepat! Jika kerapatan materi cukup besar, gravitasi bisa menarik kembali materi semesta."
        },
        {
          question: "Mengapa teori ini kini menghadapi tantangan dari pengamatan teleskop modern?",
          options: ["Karena pemuaian alam semesta justru dipercepat oleh Dark Energy", "Karena Matahari tidak berotasi", "Karena Bulan menjauh 100 km per hari"],
          answer: 0,
          feedback: "Hebat! Percepatan ekspansi akibat Dark Energy membuat Big Crunch tampak makin kecil kemungkinannya."
        }
      ]
    },

    // B. Pembentukan Tata Surya
    {
      id: "nebula",
      group: "solar",
      groupLabel: "Pembentukan Tata Surya",
      title: "Hipotesis Nebula (Kabut)",
      inventor: "Immanuel Kant (1755) & Pierre-Simon Laplace (1796)",
      keywords: ["Kabut Gas & Debu", "Rotasi & Penyusutan", "Cakram Akresi"],
      points: [
        "Tata Surya berasal dari awan gas dan debu raksasa yang dingin dan berputar perlahan disebut <span class='keyword'>nebula surya</span>.",
        "Akibat <span class='keyword'>gaya gravitasi</span>, kabut menyusut dan berputar makin cepat sehingga memipih membentuk <span class='keyword'>cakram</span> dengan bagian tengah sangat padat (calon Matahari).",
        "Material di cincin-cincin cakram luar mengalami kondensasi dan bertumbukan membentuk <span class='keyword'>planet-planet</span> pada bidang orbit yang relatif datar."
      ],
      funFact: "Teleskop ALMA dan JWST saat ini benar-benar memotret 'cakram protoplanet' di bintang muda lain—bukti nyata proses ala Hipotesis Nebula!",
      pros: "Menjelaskan dengan rapi mengapa semua planet mengorbit Matahari dalam arah yang sama dan nyaris sebidang.",
      cons: "Versi klasik sulit menjelaskan mengapa Matahari memiliki momentum sudut rotasi lebih lambat dibanding total orbit planet.",
      steps: [
        { label: "Tahap 1: Kabut Berputar", caption: "Awan nebula gas dan debu mulai menyusut dan berotasi." },
        { label: "Tahap 2: Memipih Jadi Cakram", caption: "Putaran makin cepat membentuk tonjolan pusat (proto-Matahari) dan cakram pipih." },
        { label: "Tahap 3: Cincin Jadi Planet", caption: "Materi di cincin cakram menggumpal membentuk planet dan satelitnya." }
      ],
      checks: [
        {
          question: "Apa bahan awal pembentuk Matahari dan planet menurut Hipotesis Nebula?",
          options: ["Bintang kembar yang meledak", "Awan kabut gas dan debu yang berputar", "Tumbukan asteroid dari galaksi lain"],
          answer: 1,
          feedback: "Benar! Nebula adalah kabut gas (terutama hidrogen-helium) dan debu antariksa."
        },
        {
          question: "Mengapa kabut nebula berputar semakin cepat saat menyusut?",
          options: ["Hukum kekekalan momentum sudut", "Pengaruh pasang surut Bulan", "Karena panas dari Bumi"],
          answer: 0,
          feedback: "Tepat! Seperti penari es yang menarik tangannya ke dalam, penyusutan radius mempercepat putaran."
        },
        {
          question: "Fakta Tata Surya manakah yang paling cocok dijelaskan oleh Hipotesis Nebula?",
          options: ["Orbit semua planet hampir berada pada satu bidang datar dan searah", "Venus berotasi berlawanan arah", "Adanya komet periode panjang"],
          answer: 0,
          feedback: "Benar! Bentuk cakram akresi secara alami menghasilkan orbit koplanar yang searah."
        }
      ]
    },
    {
      id: "planetesimal",
      group: "solar",
      groupLabel: "Pembentukan Tata Surya",
      title: "Teori Planetesimal",
      inventor: "Thomas C. Chamberlin & Forest R. Moulton (1905)",
      keywords: ["Bintang Melintas", "Partikel Padat Kecil", "Akresi Tumbukan"],
      points: [
        "Dahulu telah ada <span class='keyword'>Matahari purba</span> yang berdekatan dengan sebuah <span class='keyword'>bintang lain</span> yang melintas.",
        "Gaya tarik gravitasi bintang tersebut menarik sebagian material gas Matahari keluar hingga mendingin dan membeku menjadi jutaan butiran padat kecil disebut <span class='keyword'>planetesimal</span>.",
        "Planetesimal-planetesimal tersebut kemudian saling <span class='keyword'>bertumbukan dan bergabung</span> (akresi) membentuk planet."
      ],
      funFact: "Istilah 'planetesimal' berarti 'planet-planet kecil'. Hingga kini asteroid di sabuk utama sering dianggap sisa planetesimal purba!",
      pros: "Menjelaskan proses pertumbuhan planet berbatu melalui akresi dan tumbukan partikel padat.",
      cons: "Peluang bintang lain melintas sedekat itu dengan Matahari di ruang antar-bintang sangat kecil secara statistik.",
      steps: [
        { label: "Tahap 1: Bintang Mendekat", caption: "Bintang melintas di dekat Matahari purba menimbulkan tarikan gravitasi." },
        { label: "Tahap 2: Terbentuk Planetesimal", caption: "Gas Matahari yang terlempar mendingin menjadi jutaan bongkahan kecil padat." },
        { label: "Tahap 3: Akresi Jadi Planet", caption: "Planetesimal bertabrakan dan menyatu menjadi delapan planet." }
      ],
      checks: [
        {
          question: "Apa arti istilah 'planetesimal' dalam teori Chamberlin-Moulton?",
          options: ["Gumpalan es dari komet", "Benda-benda padat kecil calon pembentuk planet", "Cincin cahaya Matahari"],
          answer: 1,
          feedback: "Benar! Planetesimal bergabung melalui tumbukan gravitasi membentuk protoplanet."
        },
        {
          question: "Apa pemicu terlepasnya material Matahari menurut Teori Planetesimal?",
          options: ["Adanya bintang lain yang melintas dekat Matahari", "Pendinginan spontan inti Bumi", "Ledakan supernova di Mars"],
          answer: 0,
          feedback: "Tepat! Tarikan gravitasi bintang yang melintas melepaskan materi gas Matahari."
        },
        {
          question: "Bagaimana planetesimal tumbuh menjadi planet berukuran besar?",
          options: ["Menguap menjadi gas", "Saling menarik dan bertumbukan hingga menyatu (akresi)", "Berubah menjadi lubang hitam"],
          answer: 1,
          feedback: "Benar! Proses penggabungan ini disebut akresi."
        }
      ]
    },
    {
      id: "tidal",
      group: "solar",
      groupLabel: "Pembentukan Tata Surya",
      title: "Teori Pasang Surut (Tidal)",
      inventor: "Sir James Jeans & Harold Jeffreys (1918)",
      keywords: ["Filamen Bentuk Cerutu", "Gaya Pasang Gravitasi", "Planet Besar di Tengah"],
      points: [
        "Mirip dengan Planetesimal, sebuah <span class='keyword'>bintang besar</span> melintas sangat dekat dengan Matahari sehingga menimbulkan efek pasang surut gravitasi.",
        "Gas Matahari tertarik keluar membentuk <span class='keyword'>filamen raksasa berbentuk cerutu</span> (tebal di bagian tengah, meruncing di kedua ujung).",
        "Filamen gas tersebut terputus-putus dan mendingin menjadi planet: sehingga planet di bagian tengah (<span class='keyword'>Jupiter &amp; Saturnus</span>) berukuran paling besar."
      ],
      funFact: "Bentuk 'cerutu' dalam teori ini sengaja dipakai untuk menjelaskan mengapa planet raksasa ada di tengah jarak Tata Surya!",
      pros: "Berhasil menggambarkan pola ukuran planet (kecil di dekat Matahari & ujung luar, sangat besar di tengah seperti Jupiter & Saturnus).",
      cons: "Gas panas Matahari yang ditarik keluar cenderung langsung buyar menguap sebelum sempat memadat menjadi planet.",
      steps: [
        { label: "Tahap 1: Pasang Gravitasi", caption: "Bintang melintas menarik permukaan gas Matahari ke arahnya." },
        { label: "Tahap 2: Filamen Cerutu", caption: "Terbentuk lidah gas memanjang berbentuk cerutu (gemuk di tengah)." },
        { label: "Tahap 3: Kondensasi Planet", caption: "Filamen terpecah dan memadat; bagian tengah membentuk planet raksasa." }
      ],
      checks: [
        {
          question: "Bentuk apakah yang dihasilkan tarikan gas Matahari dalam Teori Pasang Surut?",
          options: ["Bola sempurna", "Filamen memanjang menyerupai cerutu", "Kubus kristal"],
          answer: 1,
          feedback: "Tepat! Bentuk cerutu yang menggelembung di tengah menjadi ciri khas teori Jeans-Jeffreys."
        },
        {
          question: "Keunggulan penjelasan Teori Pasang Surut dibanding teori awal lainnya adalah menjelaskan...",
          options: ["Mengapa Jupiter dan Saturnus di posisi tengah berukuran paling besar", "Mengapa Bulan memiliki kawah", "Mengapa ada aurora di kutub"],
          answer: 0,
          feedback: "Benar! Bagian tengah filamen cerutu mengandung materi terbanyak."
        },
        {
          question: "Kelemahan fisik utama Teori Pasang Surut menurut astrofisika modern adalah...",
          options: ["Matahari tidak memiliki gas", "Gas sangat panas akan mengembang dan buyar sebelum mendingin jadi planet", "Bintang tidak bergerak"],
          answer: 1,
          feedback: "Benar! Tekanan termal gas Matahari terlalu tinggi untuk langsung memadat di ruang hampa."
        }
      ]
    },
    {
      id: "twin-star",
      group: "solar",
      groupLabel: "Pembentukan Tata Surya",
      title: "Teori Bintang Kembar",
      inventor: "Raymond Arthur Lyttleton (1936)",
      keywords: ["Sistem Bintang Ganda", "Ledakan Bintang Pendamping", "Pecahan Mengorbit"],
      points: [
        "Pada mulanya Tata Surya merupakan sistem <span class='keyword'>bintang kembar</span> (dua buah bintang yang saling mengorbit).",
        "Salah satu bintang mengalami ketidakstabilan dan <span class='keyword'>meledak</span> menjadi jutaan pecahan batu serta gas.",
        "Bintang yang masih utuh menjadi <span class='keyword'>Matahari</span>, sedangkan pecahan bintang yang meledak mendingin sambil tetap mengorbit hingga membentuk planet-planet."
      ],
      funFact: "Lebih dari separuh bintang di Galaksi Bima Sakti sebenarnya memang terlahir berpasangan (bintang biner/kembar), bukan sendirian seperti Matahari sekarang!",
      pros: "Menjelaskan keberadaan unsur berat pembentuk planet berbatu dan mengapa banyak bintang di galaksi berpasangan.",
      cons: "Ledakan bintang besar biasanya cukup kuat untuk melontarkan pecahan keluar dari sistem gravitasi, bukan mengorbit rapi.",
      steps: [
        { label: "Tahap 1: Dua Bintang Kembar", caption: "Matahari dan bintang pasangannya saling mengitari satu sama lain." },
        { label: "Tahap 2: Bintang Pasangan Meledak", caption: "Satu bintang hancur meledak menyisakan puing gas dan batuan panas." },
        { label: "Tahap 3: Puing Jadi Planet", caption: "Sisa ledakan mendingin dan menggumpal menjadi planet yang mengorbit Matahari." }
      ],
      checks: [
        {
          question: "Siapakah penggagas Teori Bintang Kembar?",
          options: ["Raymond Arthur Lyttleton", "Edwin Hubble", "Pierre-Simon Laplace"],
          answer: 0,
          feedback: "Benar! R. A. Lyttleton mengajukan teori ini pada tahun 1936."
        },
        {
          question: "Menurut Teori Bintang Kembar, planet-planet di Tata Surya berasal dari...",
          options: ["Pecahan bintang pasangan Matahari yang meledak", "Bulan yang terbelah delapan", "Awan es dari luar Bima Sakti"],
          answer: 0,
          feedback: "Tepat! Bintang yang selamat menjadi Matahari, sementara puing pasangannya menjadi planet."
        },
        {
          question: "Fakta astronomi apa yang mendukung kemungkinan kondisi awal teori ini?",
          options: ["Banyak bintang di galaksi memang berpasangan (sistem biner)", "Semua planet berbentuk datar", "Matahari terbuat dari batuan granit"],
          answer: 0,
          feedback: "Betul! Sistem bintang ganda sangat umum ditemukan di galaksi kita."
        }
      ]
    }
  ];

  // Data 8 Planet Tata Surya (untuk Infografis Planet Interaktif)
  var PLANETS_DATA = [
    {
      id: "merkurius",
      order: 1,
      name: "Merkurius",
      category: "Planet Dalam (Terestrial)",
      diameter: "4.879 km",
      distance: "0,39 SA (57,9 juta km)",
      rotation: "58,6 hari Bumi",
      revolution: "88 hari Bumi",
      sizePx: 26,
      color: "#a8b2bd",
      accent: "#7a8694",
      ring: false,
      shortTag: "Terkecil & Terdekat Matahari",
      characteristics: [
        "Planet terkecil dan paling dekat dengan Matahari.",
        "Tidak memiliki satelit alami maupun cincin.",
        "Permukaan dipenuhi kawah tumbukan meteoroid mirip Bulan."
      ],
      traits: [
        "Suhu ekstrem: siang mencapai +430°C, malam anjlok ke -180°C karena nyaris tanpa atmosfer.",
        "Periode revolusi tercepat (88 hari) sehingga tahun di Merkurius sangat singkat.",
        "Inti besi berukuran sangat besar (sekitar 85% radius planet)."
      ],
      funFact: "Satu hari matahari di Merkurius (terbit ke terbit lagi) setara 176 hari Bumi—dua kali lebih lama daripada satu tahunnya!"
    },
    {
      id: "venus",
      order: 2,
      name: "Venus",
      category: "Planet Dalam (Terestrial)",
      diameter: "12.104 km",
      distance: "0,72 SA (108,2 juta km)",
      rotation: "243 hari Bumi (Retrograde)",
      revolution: "225 hari Bumi",
      sizePx: 38,
      color: "#f2c97d",
      accent: "#d4943a",
      ring: false,
      shortTag: "Bintang Fajar & Terpanas",
      characteristics: [
        "Ukuran dan massa hampir sama dengan Bumi ('kembaran Bumi').",
        "Atmosfer sangat tebal tersusun atas CO2 (~96%) dan awan asam sulfat.",
        "Tidak memiliki satelit alami."
      ],
      traits: [
        "Planet TERPANAS di Tata Surya (~465°C) akibat efek rumah kaca tak terkendali.",
        "Berotasi searah jarum jam (retrograde): Matahari terbit dari barat dan terbenam di timur.",
        "Tampak paling terang di langit fajar/senja setelah Matahari dan Bulan."
      ],
      funFact: "Sehari di Venus (rotasi 243 hari) lebih lama daripada setahunnya (revolusi 225 hari)!"
    },
    {
      id: "bumi",
      order: 3,
      name: "Bumi",
      category: "Planet Dalam (Terestrial)",
      diameter: "12.742 km",
      distance: "1,00 SA (149,6 juta km)",
      rotation: "23 jam 56 menit",
      revolution: "365,25 hari",
      sizePx: 40,
      color: "#22a7f0",
      accent: "#2ee59d",
      ring: false,
      shortTag: "Planet Biru Layak Huni",
      characteristics: [
        "Satu-satunya planet yang diketahui memiliki kehidupan dan air cair stabil di permukaan.",
        "Memiliki 1 satelit alami besar bernama Bulan yang menstabilkan kemiringan sumbu.",
        "Atmosfer kaya Nitrogen (78%) dan Oksigen (21%)."
      ],
      traits: [
        "Sekitar 71% permukaan tertutup lautan air cair.",
        "Memiliki medan magnet (magnetosfer) pelindung dari badai angin matahari.",
        "Kemiringan sumbu 23,5° menghasilkan pergantian 4 musim di lintang sedang."
      ],
      funFact: "Bumi melaju mengelilingi Matahari dengan kecepatan ~107.000 km/jam tanpa kita rasakan sedikit pun!"
    },
    {
      id: "mars",
      order: 4,
      name: "Mars",
      category: "Planet Dalam (Terestrial)",
      diameter: "6.779 km",
      distance: "1,52 SA (227,9 juta km)",
      rotation: "24 jam 37 menit",
      revolution: "687 hari Bumi",
      sizePx: 30,
      color: "#e2613b",
      accent: "#9e2f16",
      ring: false,
      shortTag: "Si Planet Merah",
      characteristics: [
        "Warna kemerahan berasal dari debu besi oksida (karat) di permukaan.",
        "Memiliki 2 satelit kecil berbentuk tak beraturan: Phobos dan Deimos.",
        "Atmosfer tipis kaya CO2 dan memiliki tudung es di kedua kutub."
      ],
      traits: [
        "Rumah bagi Olympus Mons, gunung berapi tertinggi di Tata Surya (~21,9 km, 2,5x Everest).",
        "Lama hari (Sol) hampir sama dengan Bumi: 24 jam 37 menit.",
        "Target utama eksplorasi rover NASA dan misi kolonisasi manusia masa depan."
      ],
      funFact: "Matahari terbenam di Mars berwarna BIRU karena partikel debu halus menyebarkan cahaya merah!"
    },
    {
      id: "jupiter",
      order: 5,
      name: "Jupiter",
      category: "Planet Luar (Raksasa Gas)",
      diameter: "139.820 km",
      distance: "5,20 SA (778,5 juta km)",
      rotation: "9 jam 55 menit (Tercepat)",
      revolution: "11,86 tahun Bumi",
      sizePx: 66,
      color: "#e3b587",
      accent: "#c47144",
      ring: false,
      shortTag: "Raja Planet & Raksasa Gas",
      characteristics: [
        "Planet terbesar di Tata Surya (massanya >2,5 kali gabungan semua planet lain).",
        "Tersusun atas gas Hidrogen dan Helium tanpa permukaan padat.",
        "Memiliki lebih dari 95 bulan, termasuk 4 Bulan Galilean (Io, Europa, Ganymede, Callisto)."
      ],
      traits: [
        "Memiliki Bintik Merah Raksasa (Great Red Spot), badai abadi lebih besar dari Bumi.",
        "Rotasi TERCEPAT di Tata Surya (<10 jam), membuat bentuknya agak pepat di kutub.",
        "Berperan sebagai 'tameng gravitasi' yang sering membelokkan asteroid berbahaya."
      ],
      funFact: "Bulan terbesar Jupiter, Ganymede, ukurannya lebih besar daripada planet Merkurius!"
    },
    {
      id: "saturnus",
      order: 6,
      name: "Saturnus",
      category: "Planet Luar (Raksasa Gas)",
      diameter: "116.460 km",
      distance: "9,58 SA (1,43 miliar km)",
      rotation: "10 jam 33 menit",
      revolution: "29,45 tahun Bumi",
      sizePx: 58,
      color: "#ebd399",
      accent: "#bfa163",
      ring: true,
      shortTag: "Permata Bercincin Megah",
      characteristics: [
        "Terkenal dengan sistem cincin paling spektakuler dari miliaran bongkahan es dan batu.",
        "Planet terbesar kedua setelah Jupiter, tersusun dominan atas Hidrogen & Helium.",
        "Memiliki lebih dari 140 bulan, termasuk Titan yang punya atmosfer tebal dan danau metana."
      ],
      traits: [
        "Massa jenis rata-ratanya PALING RENDAH (0,687 g/cm³)—lebih ringan daripada air!",
        "Di kutub utaranya terdapat pola awan badai berbentuk segi enam (Hexagon) yang unik.",
        "Lebar sistem cincin mencapai ~282.000 km namun ketebalannya rata-rata hanya puluhan meter."
      ],
      funFact: "Seandainya ada samudra raksasa seukuran Tata Surya, Saturnus akan mengapung di atasnya!"
    },
    {
      id: "uranus",
      order: 7,
      name: "Uranus",
      category: "Planet Luar (Raksasa Es)",
      diameter: "50.724 km",
      distance: "19,20 SA (2,87 miliar km)",
      rotation: "17 jam 14 menit (Miring 98°)",
      revolution: "84 tahun Bumi",
      sizePx: 46,
      color: "#7de8f4",
      accent: "#3cb2c9",
      ring: true,
      shortTag: "Raksasa Es yang Menggelinding",
      characteristics: [
        "Berwarna biru-toska lembut karena kandungan gas metana (CH4) yang menyerap cahaya merah.",
        "Termasuk Raksasa Es (Ice Giant) kaya air, amonia, dan metana beku.",
        "Memiliki 13 cincin tipis gelap dan 28 bulan (dinamai tokoh karya Shakespeare & Pope)."
      ],
      traits: [
        "Sumbu rotasi miring 97,8° sehingga terlihat 'menggelinding' miring mengelilingi Matahari.",
        "Setiap kutub mengalami siang terus-menerus selama 42 tahun, lalu malam 42 tahun.",
        "Suhu atmosfer terdingin di antara seluruh planet (-224°C)."
      ],
      funFact: "Uranus adalah planet pertama yang ditemukan menggunakan teleskop modern (William Herschel, 1781)!"
    },
    {
      id: "neptunus",
      order: 8,
      name: "Neptunus",
      category: "Planet Luar (Raksasa Es)",
      diameter: "49.244 km",
      distance: "30,05 SA (4,50 miliar km)",
      rotation: "16 jam 6 menit",
      revolution: "164,8 tahun Bumi",
      sizePx: 45,
      color: "#3b6eff",
      accent: "#1638a8",
      ring: false,
      shortTag: "Planet Terjauh Berangin Supersonik",
      characteristics: [
        "Planet kedelapan sekaligus planet terjauh dari Matahari.",
        "Berwarna biru kobalt cerah karena komposisi metana dan dinamika awan tinggi.",
        "Memiliki 16 bulan; terbesar bernama Triton yang mengorbit berlawanan arah."
      ],
      traits: [
        "Memiliki angin terkencang di Tata Surya, mencapai ~2.100 km/jam (supersonik).",
        "Ditemukan lebih dulu lewat perhitungan matematika gravitasi sebelum dilihat di teleskop (1846).",
        "Memerlukan 164,8 tahun Bumi untuk sekali mengitari Matahari."
      ],
      funFact: "Sejak ditemukan tahun 1846, Neptunus baru menyelesaikan satu kali putaran penuh mengelilingi Matahari pada tahun 2011!"
    }
  ];

  global.AstroDefaults = {
    DEFAULT_CONFIG: DEFAULT_CONFIG,
    THEORIES_DATA: THEORIES_DATA,
    PLANETS_DATA: PLANETS_DATA,
    normalizeScratchUrls: normalizeScratchUrls,
    extractMentiCode: extractMentiCode,
    validateGeniallyUrl: validateGeniallyUrl,
    sha256Sync: sha256Sync
  };
})(window);
