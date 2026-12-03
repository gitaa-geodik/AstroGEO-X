/* ============================================================================
   AstroGEO - Sistem Audio Antariksa Offline (Web Audio API)
   Menghasilkan musik latar ambient luar angkasa yang halus & efek suara klik
   HUD tanpa memerlukan file MP3 eksternal. Dikendalikan tombol heksagon SUARA.
   ============================================================================ */
(function (global) {
  "use strict";

  var ctx = null;
  var masterGain = null;
  var isPlaying = false;
  var padInterval = null;

  function ensureContext() {
    if (!ctx) {
      var AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.16;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume();
    }
    return ctx;
  }

  // Mainkan nada chord ambient pelan agar terasa seperti kokpit pesawat antariksa
  function triggerAmbientChord() {
    if (!ctx || !isPlaying) return;
    var freqs = [110, 164.81, 220, 261.63, 329.63]; // A minor / C major9 lembut
    var pick = [
      freqs[0],
      freqs[1],
      freqs[Math.floor(Math.random() * 3) + 2]
    ];

    var now = ctx.currentTime;
    pick.forEach(function (f, idx) {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.07 / (idx + 1), now + 1.4);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);

      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + 5.4);
    });
  }

  function playClickSfx() {
    if (!isPlaying) return;
    var ac = ensureContext();
    if (!ac) return;
    var now = ac.currentTime;
    var osc = ac.createOscillator();
    var g = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(1040, now + 0.08);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  function toggleSound() {
    var ac = ensureContext();
    if (!ac) return false;
    isPlaying = !isPlaying;
    if (isPlaying) {
      triggerAmbientChord();
      padInterval = setInterval(triggerAmbientChord, 4600);
      playClickSfx();
    } else {
      if (padInterval) {
        clearInterval(padInterval);
        padInterval = null;
      }
    }
    return isPlaying;
  }

  global.AstroAudio = {
    toggle: toggleSound,
    playClick: playClickSfx,
    isPlaying: function () {
      return isPlaying;
    }
  };
})(window);
