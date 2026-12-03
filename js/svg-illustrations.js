/* ============================================================================
   AstroGEO - Ilustrasi SVG Buatan Sendiri (Tanpa Gambar Eksternal)
   Mencakup Logo AstroGEO, Dekorasi Hero (Astronot, Roket, Komet, Asteroid,
   Satelit, Bumi), Ikon Kartu Menu, Ilustrasi Bertahap 7 Teori, & 8 Planet.
   ============================================================================ */
(function (global) {
  "use strict";

  function getLogoSvg(compact) {
    var w = compact ? 156 : 440;
    var h = compact ? 42 : 128;
    var fontSize = compact ? 24 : 62;
    var strokeW = compact ? 3 : 6;
    var uid = compact ? "nav" : "hero";

    return (
      '<svg viewBox="0 0 ' + w + " " + h + '" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Logo AstroGEO">' +
      "<defs>" +
      '<linearGradient id="astroGloss-' + uid + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
      '<stop offset="0%" stop-color="#FFFFFF"/>' +
      '<stop offset="55%" stop-color="#DCEEFF"/>' +
      '<stop offset="100%" stop-color="#7FD4FF"/>' +
      "</linearGradient>" +
      '<linearGradient id="geoCyan-' + uid + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
      '<stop offset="0%" stop-color="#B8F5FF"/>' +
      '<stop offset="50%" stop-color="#00F0FF"/>' +
      '<stop offset="100%" stop-color="#1E90FF"/>' +
      "</linearGradient>" +
      '<filter id="logoGlow-' + uid + '" x="-20%" y="-20%" width="140%" height="140%">' +
      '<feDropShadow dx="0" dy="0" stdDeviation="' + (compact ? 2 : 5) + '" flood-color="#00D4FF" flood-opacity="0.9"/>' +
      "</filter>" +
      "</defs>" +
      // Cincin orbit bagian belakang
      '<ellipse cx="' + w * 0.5 + '" cy="' + h * 0.54 + '" rx="' + w * 0.45 + '" ry="' + h * 0.25 + '" fill="none" stroke="rgba(184,245,255,0.78)" stroke-width="' + (compact ? 1.8 : 4) + '" transform="rotate(-7 ' + w * 0.5 + " " + h * 0.54 + ')" filter="url(#logoGlow-' + uid + ')"/>' +
      // Teks AstroGEO miring sedikit seperti gaya judul referensi
      '<g transform="skewX(-8)" filter="url(#logoGlow-' + uid + ')">' +
      '<text x="' + w * 0.54 + '" y="' + h * 0.67 + '" text-anchor="middle" font-family="Orbitron, sans-serif" font-weight="900" font-size="' + fontSize + '" stroke="#07225A" stroke-width="' + strokeW + '" paint-order="stroke fill">' +
      '<tspan fill="url(#astroGloss-' + uid + ')">Astro</tspan>' +
      '<tspan fill="url(#geoCyan-' + uid + ')">GEO</tspan>' +
      "</text>" +
      "</g>" +
      // Busur depan cincin orbit agar melingkari teks
      '<path d="M ' + w * 0.08 + " " + h * 0.63 + " Q " + w * 0.52 + " " + h * 0.94 + " " + w * 0.93 + " " + h * 0.48 + '" fill="none" stroke="#FFFFFF" stroke-width="' + (compact ? 1.8 : 4.2) + '" stroke-linecap="round" opacity="0.92"/>' +
      // Percikan bintang (sparkle) 4 titik di sekitar logo
      '<g fill="#FFD54A">' +
      sparklePath(w * 0.14, h * 0.26, compact ? 4 : 9) +
      sparklePath(w * 0.87, h * 0.24, compact ? 4.5 : 11) +
      sparklePath(w * 0.82, h * 0.78, compact ? 3 : 7) +
      "</g>" +
      '<g fill="#FFFFFF">' +
      sparklePath(w * 0.23, h * 0.82, compact ? 3 : 7) +
      sparklePath(w * 0.68, h * 0.15, compact ? 2.8 : 6) +
      "</g>" +
      "</svg>"
    );
  }

  function sparklePath(cx, cy, r) {
    var inner = r * 0.28;
    return (
      '<path d="M ' + cx + " " + (cy - r) +
      " L " + (cx + inner) + " " + (cy - inner) +
      " L " + (cx + r) + " " + cy +
      " L " + (cx + inner) + " " + (cy + inner) +
      " L " + cx + " " + (cy + r) +
      " L " + (cx - inner) + " " + (cy + inner) +
      " L " + (cx - r) + " " + cy +
      " L " + (cx - inner) + " " + (cy - inner) + ' Z"/>'
    );
  }

  function getRocketSvg() {
    return (
      '<svg viewBox="0 0 420 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      "<defs>" +
      '<linearGradient id="smokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">' +
      '<stop offset="0%" stop-color="#8A99AD" stop-opacity="0.15"/>' +
      '<stop offset="55%" stop-color="#CBD5E1" stop-opacity="0.72"/>' +
      '<stop offset="100%" stop-color="#F8FAFC" stop-opacity="0.9"/>' +
      "</linearGradient>" +
      '<linearGradient id="rocketSilver" x1="0%" y1="0%" x2="0%" y2="100%">' +
      '<stop offset="0%" stop-color="#FFFFFF"/>' +
      '<stop offset="50%" stop-color="#C8D4E3"/>' +
      '<stop offset="100%" stop-color="#6B7D94"/>' +
      "</linearGradient>" +
      '<linearGradient id="flameOrange" x1="0%" y1="0%" x2="100%" y2="0%">' +
      '<stop offset="0%" stop-color="#FF7A1A"/>' +
      '<stop offset="60%" stop-color="#FFD54A"/>' +
      '<stop offset="100%" stop-color="#FFFFFF"/>' +
      "</linearGradient>" +
      "</defs>" +
      // Asap roket bergumpal
      '<g fill="url(#smokeGrad)">' +
      '<circle cx="48" cy="64" r="14"/><circle cx="72" cy="58" r="17"/>' +
      '<circle cx="98" cy="62" r="15"/><circle cx="122" cy="56" r="13"/>' +
      '<circle cx="145" cy="58" r="10"/>' +
      "</g>" +
      // Ekor api oranye
      '<path d="M150,58 Q182,45 212,56 Q182,69 150,58 Z" fill="url(#flameOrange)"/>' +
      // Roket perak berujung merah
      '<g transform="translate(215, 22)">' +
      '<path d="M18,22 C50,8 104,10 132,32 C104,54 50,56 18,42 Z" fill="url(#rocketSilver)" stroke="#334155" stroke-width="1.5"/>' +
      // Ujung merah
      '<path d="M98,17 C116,20 128,26 135,32 C128,38 116,44 98,47 C104,37 104,27 98,17 Z" fill="#E02020"/>' +
      // Sirip
      '<path d="M22,20 L4,6 L36,16 Z" fill="#64748B"/>' +
      '<path d="M22,44 L4,58 L36,48 Z" fill="#64748B"/>' +
      // Nosel mesin
      '<rect x="6" y="25" width="14" height="14" rx="2" fill="#334155"/>' +
      // Kubah kaca biru di atas roket
      '<path d="M56,15 A14,12 0 0 1 84,15 Z" fill="#00D4FF" stroke="#E2E8F0" stroke-width="2" opacity="0.88"/>' +
      // Jendela bulat
      '<circle cx="70" cy="32" r="7" fill="#0A2A6B" stroke="#00F0FF" stroke-width="2"/>' +
      "</g>" +
      "</svg>"
    );
  }

  function getAstronautSvg(side) {
    var flip = side === "right" ? ' transform="scale(-1,1) translate(-180,0)"' : "";
    return (
      '<svg viewBox="0 0 180 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      "<defs>" +
      '<linearGradient id="suitGrad-' + side + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#FFFFFF"/>' +
      '<stop offset="65%" stop-color="#CBD5E1"/>' +
      '<stop offset="100%" stop-color="#64748B"/>' +
      "</linearGradient>" +
      '<radialGradient id="visorGrad-' + side + '" cx="35%" cy="35%" r="65%">' +
      '<stop offset="0%" stop-color="#1E3A5F"/>' +
      '<stop offset="65%" stop-color="#040B1A"/>' +
      '<stop offset="100%" stop-color="#000000"/>' +
      "</radialGradient>" +
      "</defs>" +
      "<g" + flip + ">" +
      // Ransel oksigen
      '<rect x="28" y="88" width="90" height="82" rx="18" fill="#94A3B8" stroke="#475569" stroke-width="2"/>' +
      // Lengan melambai
      '<path d="M110,108 Q144,90 154,68" fill="none" stroke="url(#suitGrad-' + side + ')" stroke-width="24" stroke-linecap="round"/>' +
      '<circle cx="156" cy="64" r="13" fill="#E2E8F0" stroke="#64748B" stroke-width="2"/>' +
      // Lengan kiri
      '<path d="M40,115 Q18,140 24,170" fill="none" stroke="url(#suitGrad-' + side + ')" stroke-width="24" stroke-linecap="round"/>' +
      // Badan
      '<rect x="38" y="96" width="76" height="92" rx="26" fill="url(#suitGrad-' + side + ')" stroke="#64748B" stroke-width="2"/>' +
      // Panel dada HUD
      '<rect x="58" y="114" width="38" height="28" rx="6" fill="#0A2A6B" stroke="#00F0FF" stroke-width="1.8"/>' +
      '<circle cx="68" cy="126" r="4" fill="#00F0FF"/>' +
      '<circle cx="80" cy="126" r="4" fill="#FF7A1A"/>' +
      '<rect x="64" y="134" width="24" height="4" rx="2" fill="#FFD54A"/>' +
      // Bendera merah-putih kecil di lengan
      '<rect x="116" y="96" width="16" height="5" fill="#E02020"/>' +
      '<rect x="116" y="101" width="16" height="5" fill="#FFFFFF"/>' +
      // Helm
      '<circle cx="76" cy="58" r="42" fill="url(#suitGrad-' + side + ')" stroke="#64748B" stroke-width="2"/>' +
      '<ellipse cx="82" cy="58" rx="30" ry="26" fill="url(#visorGrad-' + side + ')" stroke="#00D4FF" stroke-width="2"/>' +
      // Kilauan kaca helm
      '<path d="M62,44 Q78,34 94,44" fill="none" stroke="#00F0FF" stroke-width="3" stroke-linecap="round" opacity="0.75"/>' +
      "</g>" +
      "</svg>"
    );
  }

  function getCometSvg() {
    return (
      '<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      "<defs>" +
      '<linearGradient id="cometTail" x1="0%" y1="50%" x2="100%" y2="50%">' +
      '<stop offset="0%" stop-color="#FF7A1A" stop-opacity="0"/>' +
      '<stop offset="65%" stop-color="#FF7A1A" stop-opacity="0.75"/>' +
      '<stop offset="100%" stop-color="#FFD54A" stop-opacity="0.98"/>' +
      "</linearGradient>" +
      "</defs>" +
      '<polygon points="8,24 148,16 148,40 8,34" fill="url(#cometTail)"/>' +
      '<circle cx="150" cy="28" r="11" fill="#FFD54A"/>' +
      '<circle cx="152" cy="28" r="6" fill="#FFFFFF"/>' +
      "</svg>"
    );
  }

  function getAsteroidSvg() {
    return (
      '<svg viewBox="0 0 80 70" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M18,16 Q38,4 58,14 Q74,28 66,48 Q50,64 26,58 Q8,46 12,26 Z" fill="#78716C" stroke="#44403C" stroke-width="2"/>' +
      '<circle cx="30" cy="26" r="6" fill="#57534E"/>' +
      '<circle cx="48" cy="38" r="8" fill="#57534E"/>' +
      '<circle cx="28" cy="46" r="4" fill="#44403C"/>' +
      "</svg>"
    );
  }

  function getSatelliteSvg() {
    return (
      '<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g transform="rotate(-20 60 40)">' +
      // Panel surya kiri & kanan
      '<rect x="6" y="24" width="34" height="28" rx="3" fill="#0B5C8A" stroke="#00F0FF" stroke-width="1.5"/>' +
      '<line x1="17" y1="24" x2="17" y2="52" stroke="#00D4FF" stroke-width="1"/>' +
      '<line x1="28" y1="24" x2="28" y2="52" stroke="#00D4FF" stroke-width="1"/>' +
      '<rect x="80" y="24" width="34" height="28" rx="3" fill="#0B5C8A" stroke="#00F0FF" stroke-width="1.5"/>' +
      '<line x1="91" y1="24" x2="91" y2="52" stroke="#00D4FF" stroke-width="1"/>' +
      '<line x1="102" y1="24" x2="102" y2="52" stroke="#00D4FF" stroke-width="1"/>' +
      // Badan satelit
      '<rect x="44" y="20" width="32" height="36" rx="6" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>' +
      '<circle cx="60" cy="38" r="7" fill="#0A2A6B" stroke="#FFD54A" stroke-width="2"/>' +
      '<line x1="60" y1="56" x2="60" y2="70" stroke="#00F0FF" stroke-width="2"/>' +
      '<circle cx="60" cy="72" r="3" fill="#00F0FF"/>' +
      "</g>" +
      "</svg>"
    );
  }

  function getEarthSvg() {
    return (
      '<svg viewBox="0 0 600 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      "<defs>" +
      '<radialGradient id="earthOcean" cx="50%" cy="115%" r="95%">' +
      '<stop offset="0%" stop-color="#38BDF8"/>' +
      '<stop offset="55%" stop-color="#1D4ED8"/>' +
      '<stop offset="100%" stop-color="#041236"/>' +
      "</radialGradient>" +
      '<filter id="earthGlow"><feDropShadow dx="0" dy="-4" stdDeviation="10" flood-color="#00D4FF" flood-opacity="0.75"/></filter>' +
      "</defs>" +
      '<ellipse cx="300" cy="240" rx="285" ry="215" fill="url(#earthOcean)" stroke="#7DD3FC" stroke-width="3" filter="url(#earthGlow)"/>' +
      // Daratan & awan lembut
      '<path d="M160,120 Q215,92 265,118 Q245,155 190,152 Z" fill="#2EE59D" opacity="0.45"/>' +
      '<path d="M330,104 Q395,88 435,124 Q395,155 342,140 Z" fill="#2EE59D" opacity="0.4"/>' +
      '<path d="M115,135 Q205,105 305,126 Q405,106 485,136" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="0.35"/>' +
      "</svg>"
    );
  }

  // Ikon neon outline untuk kartu menu 3 langkah (sedikit keluar bingkai)
  function getMenuIconSvg(type) {
    if (type === "pengantar") {
      // Buku terbuka
      return (
        '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M2 4h7a4 4 0 0 1 3 1.4A4 4 0 0 1 15 4h7v14h-7a3 3 0 0 0-3 2.5A3 3 0 0 0 9 18H2z"/>' +
        '<line x1="12" y1="5.4" x2="12" y2="20.5"/>' +
        "</svg>"
      );
    }
    if (type === "materi") {
      // Tumpukan buku / modul
      return (
        '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>' +
        '<path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' +
        '<circle cx="13" cy="10" r="3"/>' +
        "</svg>"
      );
    }
    // Target / panah evaluasi
    return (
      '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/>' +
      '<circle cx="12" cy="12" r="5"/>' +
      '<circle cx="12" cy="12" r="1.5" fill="currentColor"/>' +
      '<line x1="18.5" y1="5.5" x2="12" y2="12"/>' +
      "</svg>"
    );
  }

  // Ilustrasi SVG bertahap (3 tahap) untuk masing-masing dari 7 Teori
  function getTheoryIllustrationSvg(theoryId, stepIdx) {
    var s = Number(stepIdx) || 0;
    var header = '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi ' + theoryId + ' tahap ' + (s + 1) + '">' +
      '<rect width="400" height="300" fill="#030817"/>' +
      '<g fill="#FFFFFF" opacity="0.55"><circle cx="32" cy="36" r="1.4"/><circle cx="112" cy="24" r="1"/><circle cx="290" cy="38" r="1.5"/><circle cx="364" cy="72" r="1.2"/><circle cx="52" cy="252" r="1.3"/><circle cx="348" cy="260" r="1.5"/></g>';

    var body = "";
    if (theoryId === "big-bang") {
      if (s === 0) {
        body =
          '<circle cx="200" cy="150" r="56" fill="none" stroke="#00F0FF" stroke-dasharray="5 5" opacity="0.5"/>' +
          '<circle cx="200" cy="150" r="24" fill="#FF7A1A" opacity="0.45"/>' +
          '<circle cx="200" cy="150" r="10" fill="#FFFFFF"/>' +
          '<text x="200" y="255" text-anchor="middle" fill="#00F0FF" font-size="14" font-family="Orbitron,sans-serif">SINGULARITAS PADAT &amp; PANAS</text>';
      } else if (s === 1) {
        body =
          '<circle cx="200" cy="150" r="105" fill="rgba(255,122,26,0.14)" stroke="#FF7A1A" stroke-width="3"/>' +
          '<circle cx="200" cy="150" r="68" fill="rgba(0,240,255,0.18)" stroke="#00F0FF" stroke-width="2"/>' +
          '<circle cx="200" cy="150" r="22" fill="#FFD54A"/>' +
          '<g stroke="#00F0FF" stroke-width="2"><line x1="200" y1="150" x2="90" y2="70"/><line x1="200" y1="150" x2="310" y2="75"/><line x1="200" y1="150" x2="88" y2="225"/><line x1="200" y1="150" x2="312" y2="225"/></g>' +
          '<text x="200" y="275" text-anchor="middle" fill="#FFD54A" font-size="14" font-family="Orbitron,sans-serif">EKSPANSI RUANG + H &amp; He</text>';
      } else {
        body =
          '<ellipse cx="115" cy="95" rx="34" ry="14" transform="rotate(-22 115 95)" fill="rgba(0,240,255,0.28)" stroke="#00F0FF" stroke-width="2"/>' +
          '<circle cx="115" cy="95" r="6" fill="#FFD54A"/>' +
          '<ellipse cx="290" cy="105" rx="38" ry="15" transform="rotate(18 290 105)" fill="rgba(30,144,255,0.3)" stroke="#7DD3FC" stroke-width="2"/>' +
          '<circle cx="290" cy="105" r="7" fill="#FFFFFF"/>' +
          '<ellipse cx="205" cy="205" rx="44" ry="16" transform="rotate(-8 205 205)" fill="rgba(255,122,26,0.22)" stroke="#FFD54A" stroke-width="2"/>' +
          '<circle cx="205" cy="205" r="8" fill="#FF7A1A"/>' +
          '<text x="200" y="275" text-anchor="middle" fill="#00F0FF" font-size="14" font-family="Orbitron,sans-serif">GALAKSI SALING MENJAUH</text>';
      }
    } else if (theoryId === "steady-state") {
      if (s === 0) {
        body =
          '<circle cx="130" cy="145" r="24" fill="#0B5C8A" stroke="#00F0FF" stroke-width="2"/>' +
          '<circle cx="270" cy="145" r="24" fill="#0B5C8A" stroke="#00F0FF" stroke-width="2"/>' +
          '<path d="M98,145 L52,145 M302,145 L348,145" stroke="#FF7A1A" stroke-width="3" marker-end="url(#arr)"/>' +
          '<text x="200" y="245" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">GALAKSI BERGERAK MENJAUH</text>';
      } else if (s === 1) {
        body =
          '<circle cx="80" cy="145" r="22" fill="#0B5C8A" stroke="#00F0FF" stroke-width="2"/>' +
          '<circle cx="320" cy="145" r="22" fill="#0B5C8A" stroke="#00F0FF" stroke-width="2"/>' +
          '<circle cx="200" cy="145" r="18" fill="rgba(255,213,74,0.28)" stroke="#FFD54A" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<circle cx="200" cy="145" r="5" fill="#FFD54A"/>' +
          '<text x="200" y="245" text-anchor="middle" fill="#FFD54A" font-size="13" font-family="Orbitron,sans-serif">MATERI BARU TERCIPTA DI TENGAH</text>';
      } else {
        body =
          '<circle cx="76" cy="145" r="22" fill="#0B5C8A" stroke="#00F0FF" stroke-width="2"/>' +
          '<circle cx="200" cy="145" r="24" fill="#0E7C9A" stroke="#FFD54A" stroke-width="2.5"/>' +
          '<circle cx="324" cy="145" r="22" fill="#0B5C8A" stroke="#00F0FF" stroke-width="2"/>' +
          '<text x="200" y="245" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">KERAPATAN SEMESTA TETAP KONSTAN</text>';
      }
    } else if (theoryId === "oscillating") {
      if (s === 0) {
        body =
          '<circle cx="200" cy="145" r="82" fill="none" stroke="#00F0FF" stroke-width="2.5" stroke-dasharray="8 6"/>' +
          '<circle cx="140" cy="105" r="10" fill="#7DD3FC"/><circle cx="260" cy="110" r="10" fill="#7DD3FC"/><circle cx="200" cy="195" r="10" fill="#7DD3FC"/>' +
          '<text x="200" y="268" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">FASE EKSPANSI (MEMUAI)</text>';
      } else if (s === 1) {
        body =
          '<circle cx="200" cy="145" r="64" fill="rgba(255,122,26,0.12)" stroke="#FF7A1A" stroke-width="2.5"/>' +
          '<g stroke="#FFD54A" stroke-width="2.5"><line x1="95" y1="80" x2="155" y2="115"/><line x1="305" y1="80" x2="245" y2="115"/><line x1="200" y1="235" x2="200" y2="180"/></g>' +
          '<circle cx="200" cy="145" r="14" fill="#FF7A1A"/>' +
          '<text x="200" y="268" text-anchor="middle" fill="#FF7A1A" font-size="13" font-family="Orbitron,sans-serif">GRAVITASI MENARIK (KONTRAKSI)</text>';
      } else {
        body =
          '<circle cx="200" cy="145" r="34" fill="#FF7A1A" opacity="0.45"/>' +
          '<circle cx="200" cy="145" r="14" fill="#FFFFFF"/>' +
          '<circle cx="200" cy="145" r="95" fill="none" stroke="#FFD54A" stroke-width="2" stroke-dasharray="4 6"/>' +
          '<text x="200" y="268" text-anchor="middle" fill="#FFD54A" font-size="13" font-family="Orbitron,sans-serif">BIG CRUNCH &rarr; DENYUT BARU</text>';
      }
    } else if (theoryId === "nebula") {
      if (s === 0) {
        body =
          '<ellipse cx="200" cy="145" rx="115" ry="75" fill="rgba(0,212,255,0.22)" stroke="#00F0FF" stroke-width="2" stroke-dasharray="6 4"/>' +
          '<ellipse cx="200" cy="145" rx="70" ry="44" fill="rgba(30,144,255,0.3)"/>' +
          '<circle cx="200" cy="145" r="16" fill="#FFD54A" opacity="0.7"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">KABUT GAS &amp; DEBU BERPUTAR</text>';
      } else if (s === 1) {
        body =
          '<ellipse cx="200" cy="145" rx="145" ry="26" fill="rgba(0,240,255,0.28)" stroke="#00F0FF" stroke-width="2"/>' +
          '<ellipse cx="200" cy="145" rx="100" ry="17" fill="rgba(255,213,74,0.25)"/>' +
          '<circle cx="200" cy="145" r="24" fill="#FF7A1A" stroke="#FFD54A" stroke-width="2"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#FFD54A" font-size="13" font-family="Orbitron,sans-serif">MEMIPIH MENJADI CAKRAM AKRESI</text>';
      } else {
        body =
          '<ellipse cx="200" cy="145" rx="145" ry="48" fill="none" stroke="rgba(0,240,255,0.45)" stroke-width="1.5"/>' +
          '<ellipse cx="200" cy="145" rx="95" ry="30" fill="none" stroke="rgba(0,240,255,0.6)" stroke-width="1.5"/>' +
          '<circle cx="200" cy="145" r="24" fill="#FFD54A"/>' +
          '<circle cx="105" cy="145" r="8" fill="#38BDF8"/>' +
          '<circle cx="330" cy="135" r="12" fill="#E3B587"/>' +
          '<circle cx="245" cy="172" r="7" fill="#E2613B"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">CINCIN MEMADAT JADI PLANET</text>';
      }
    } else if (theoryId === "planetesimal") {
      if (s === 0) {
        body =
          '<circle cx="115" cy="155" r="32" fill="#FFD54A"/>' +
          '<circle cx="290" cy="85" r="26" fill="#00F0FF" stroke="#FFFFFF" stroke-width="2"/>' +
          '<path d="M142,140 Q210,120 265,95" stroke="#FF7A1A" stroke-width="6" stroke-dasharray="6 4" fill="none"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">BINTANG MELINTAS MENARIK GAS</text>';
      } else if (s === 1) {
        body =
          '<circle cx="105" cy="150" r="30" fill="#FFD54A"/>' +
          '<g fill="#CBD5E1"><circle cx="170" cy="140" r="5"/><circle cx="195" cy="155" r="4"/><circle cx="220" cy="132" r="6"/><circle cx="245" cy="148" r="5"/><circle cx="275" cy="138" r="7"/><circle cx="305" cy="152" r="4"/><circle cx="235" cy="166" r="4"/></g>' +
          '<text x="200" y="265" text-anchor="middle" fill="#FFD54A" font-size="13" font-family="Orbitron,sans-serif">TERBENTUK PARTIKEL PLANETESIMAL</text>';
      } else {
        body =
          '<circle cx="95" cy="150" r="30" fill="#FFD54A"/>' +
          '<circle cx="185" cy="150" r="10" fill="#38BDF8"/>' +
          '<circle cx="245" cy="150" r="16" fill="#E3B587"/>' +
          '<circle cx="315" cy="150" r="13" fill="#7DD3FC"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">AKRESI MEMBENTUK PLANET</text>';
      }
    } else if (theoryId === "tidal") {
      if (s === 0) {
        body =
          '<circle cx="105" cy="150" r="32" fill="#FFD54A"/>' +
          '<circle cx="300" cy="105" r="28" fill="#7DD3FC" stroke="#00F0FF" stroke-width="2"/>' +
          '<path d="M134,142 Q215,128 272,114" stroke="#FF7A1A" stroke-width="10" fill="none" opacity="0.8"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">PASANG SURUT GRAVITASI BINTANG</text>';
      } else if (s === 1) {
        body =
          '<circle cx="72" cy="150" r="26" fill="#FFD54A"/>' +
          '<path d="M112,150 Q235,105 352,150 Q235,195 112,150 Z" fill="rgba(255,122,26,0.55)" stroke="#FFD54A" stroke-width="2"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#FFD54A" font-size="13" font-family="Orbitron,sans-serif">FILAMEN GAS BERBENTUK CERUTU</text>';
      } else {
        body =
          '<circle cx="65" cy="150" r="24" fill="#FFD54A"/>' +
          '<circle cx="122" cy="150" r="7" fill="#A8B2BD"/>' +
          '<circle cx="158" cy="150" r="9" fill="#38BDF8"/>' +
          '<circle cx="212" cy="150" r="22" fill="#E3B587"/>' +
          '<circle cx="272" cy="150" r="18" fill="#EBD399"/>' +
          '<circle cx="332" cy="150" r="9" fill="#3B6EFF"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">PLANET TERBESAR DI TENGAH CERUTU</text>';
      }
    } else {
      // twin-star
      if (s === 0) {
        body =
          '<ellipse cx="200" cy="145" rx="95" ry="42" fill="none" stroke="#00F0FF" stroke-dasharray="5 5"/>' +
          '<circle cx="115" cy="145" r="24" fill="#FFD54A"/>' +
          '<circle cx="285" cy="145" r="24" fill="#FF7A1A"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">DUA BINTANG KEMBAR SALING MENGORBIT</text>';
      } else if (s === 1) {
        body =
          '<circle cx="115" cy="145" r="26" fill="#FFD54A"/>' +
          '<polygon points="285,85 300,125 342,125 308,150 322,190 285,165 248,190 262,150 228,125 270,125" fill="#FF7A1A" stroke="#FFD54A" stroke-width="2"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#FF7A1A" font-size="13" font-family="Orbitron,sans-serif">BINTANG PASANGAN MELEDAK</text>';
      } else {
        body =
          '<circle cx="100" cy="145" r="28" fill="#FFD54A"/>' +
          '<ellipse cx="100" cy="145" rx="185" ry="62" fill="none" stroke="rgba(0,240,255,0.45)"/>' +
          '<circle cx="195" cy="145" r="9" fill="#38BDF8"/>' +
          '<circle cx="255" cy="130" r="14" fill="#E3B587"/>' +
          '<circle cx="280" cy="170" r="10" fill="#7DD3FC"/>' +
          '<text x="200" y="265" text-anchor="middle" fill="#00F0FF" font-size="13" font-family="Orbitron,sans-serif">PUING LEDAKAN MENJADI PLANET</text>';
      }
    }

    return header + body + "</svg>";
  }

  function getPlanetSvg(planet, size) {
    var sz = size || planet.sizePx || 44;
    var view = 100;
    var ringHtml = planet.ring
      ? '<ellipse cx="50" cy="50" rx="44" ry="14" fill="none" stroke="' + planet.color + '" stroke-width="5" opacity="0.72" transform="rotate(-18 50 50)"/>'
      : "";
    var frontArc = planet.ring
      ? '<path d="M8 62 A44 14 0 0 0 92 38" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.65" transform="rotate(-18 50 50)"/>'
      : "";

    return (
      '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 ' + view + " " + view + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      "<defs>" +
      '<radialGradient id="p-' + planet.id + '" cx="35%" cy="32%" r="68%">' +
      '<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.85"/>' +
      '<stop offset="30%" stop-color="' + planet.color + '"/>' +
      '<stop offset="100%" stop-color="' + planet.accent + '"/>' +
      "</radialGradient>" +
      "</defs>" +
      ringHtml +
      '<circle cx="50" cy="50" r="28" fill="url(#p-' + planet.id + ')" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>' +
      frontArc +
      "</svg>"
    );
  }

  global.AstroSvg = {
    getLogoSvg: getLogoSvg,
    getRocketSvg: getRocketSvg,
    getAstronautSvg: getAstronautSvg,
    getCometSvg: getCometSvg,
    getAsteroidSvg: getAsteroidSvg,
    getSatelliteSvg: getSatelliteSvg,
    getEarthSvg: getEarthSvg,
    getMenuIconSvg: getMenuIconSvg,
    getTheoryIllustrationSvg: getTheoryIllustrationSvg,
    getPlanetSvg: getPlanetSvg
  };
})(window);
