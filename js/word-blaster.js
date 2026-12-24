import {
  listenDuelRoom,
  updateDuelState,
  hostRematchDuel,
  hostChangeDuelGame,
  deleteDuelRoom,
  DUEL_GAMES
} from "./duel-manager.js";
import {
  initDuelUI,
  updateDuelHUD,
  showDuelResultModal,
  hideDuelResultModal,
  showDuelCountdown
} from "./duel-ui.js";

(function () {
  const BEST_KEY = 'kaura_wb_best';
  const MAX_DUEL_LIVES = 3;

  // ================= DUEL MODE CONFIG =================
  const urlParams = new URLSearchParams(window.location.search);
  const isDuelMode = urlParams.get('mode') === 'duel' || urlParams.has('duelRoom');
  const duelRoom = urlParams.get('room') || urlParams.get('duelRoom') || '';
  const myRole = urlParams.get('role') || 'p2';
  const enemyRole = myRole === 'p1' ? 'p2' : 'p1';
  let duelSeed = Number(urlParams.get('seed')) || null;
  let rngState = duelSeed || 123456;
  let currentDuelRound = 1;
  let wbLives = MAX_DUEL_LIVES;

  function seededRandom() {
    rngState = (rngState * 9301 + 49297) % 233280;
    return rngState / 233280;
  }

  function nextRand() {
    return isDuelMode && duelSeed ? seededRandom() : Math.random();
  }
  // ====================================================

  const wbMusicTracks = [
    {
      name: 'Synth',
      bpm: 122,
      lead: ['D4', 'F4', 'A4', 'D5', 'C5', 'A4', 'F4', 'E4', 'G4', 'Bb4', 'D5', 'C5', 'A4', 'G4', 'E4', 'A4'],
      bass: ['D2', 'D2', 'D2', 'D2', 'Bb1', 'Bb1', 'Bb1', 'Bb1', 'G1', 'G1', 'G1', 'G1', 'A1', 'A1', 'A1', 'A1']
    },
    {
      name: 'Cyber',
      bpm: 132,
      lead: ['E4', 'G4', 'B4', 'E5', 'D5', 'B4', 'G4', 'F#4', 'A4', 'C5', 'E5', 'D5', 'B4', 'A4', 'G4', 'B4'],
      bass: ['E2', 'E2', 'G2', 'G2', 'C2', 'C2', 'C2', 'C2', 'A1', 'A1', 'A1', 'A1', 'B1', 'B1', 'B1', 'B1']
    },
    {
      name: 'Lo-Fi',
      bpm: 96,
      lead: ['F4', 'A4', 'C5', 'E5', null, 'C5', 'A4', 'G4', 'E4', 'G4', 'B4', 'D5', null, 'B4', 'G4', 'E4'],
      bass: ['F2', null, 'F2', null, 'C2', null, 'C2', null, 'D2', null, 'D2', null, 'G1', null, 'G1', null]
    }
  ];

  let wbAnimId = null;
  let wbRunning = false;
  let wbPaused = false;
  let wbLastFrameTime = 0;
  let wbSpawnTimer = 0;

  let wbWave = 1;
  let wbWaveSpawned = 0;
  let wbWaveQuota = 5;
  let wbScore = 0;
  let wbCombo = 0;
  let wbEmpCharges = 2;
  let wbBestScore = Number(localStorage.getItem(BEST_KEY) || 0);
  let wbTotalKeys = 0;
  let wbHitKeys = 0;
  let wbWordsSolved = 0;

  let wbEnemies = [];
  let wbLasers = [];
  let wbParticles = [];
  let wbShockwaves = [];
  let wbFloatingTexts = [];
  let wbStars = [];
  let wbLockedEnemy = null;
  let wbWordDeck = [];

  let wbShipRecoil = 0;
  let wbScreenShake = 0;
  let wbClueTimeout = null;
  let wbWaveBannerTimeout = null;
  let wbManualFsOverride = null;

  // Leaderboard & Google Sheet Recording State
  let wbCurrentRunId = '';
  let wbScoreSubmissionId = 0;
  let wbScoreSubmitted = false;
  let wbScoreSubmitting = false;

  // Audio & Multi-layer BGM State
  let wbMusicEnabled = true;
  let wbMusicPlaying = false;
  let wbTrackIndex = 0;
  let wbLeadSynth = null;
  let wbBassSynth = null;
  let wbDrumSynth = null;
  let wbHatSynth = null;
  let wbBgmSequence = null;
  let sfxSynth = null;

  const byId = (id) => document.getElementById(id);

  function lockModeControlsForDuel() {
    if (!isDuelMode) return;

    // 1. Kunci kecepatan ke 'normal' untuk HOST & TAMU agar adil
    const speedFilter = byId('wb-speed-filter');
    if (speedFilter) {
      speedFilter.value = 'normal';
      speedFilter.disabled = true;
      speedFilter.style.pointerEvents = 'none';
      speedFilter.style.opacity = '0.6';
    }

    // 2. Sembunyikan & nonaktifkan tombol Pause / Reset untuk HOST & TAMU saat duel
    document.querySelectorAll('[onclick*="resetWordBlasterSession"], [onclick*="toggleWordBlasterPause"]').forEach(el => {
      el.style.display = 'none';
      el.disabled = true;
    });

    // 3. Kunci filter kategori untuk tamu (p2)
    if (myRole !== 'p1') {
      const trackFilter = byId('wb-track-filter');
      if (trackFilter) {
        trackFilter.disabled = true;
        trackFilter.style.pointerEvents = 'none';
        trackFilter.style.opacity = '0.6';
      }
    }
  }

  function initDuelListener() {
    if (!isDuelMode || !duelRoom) return;

    initDuelUI({
      myRole,
      onRematch: () => {
        if (myRole !== 'p1') return;
        hostRematchDuel(duelRoom, MAX_DUEL_LIVES);
      },
      onChangeGame: (newGame) => {
        if (myRole !== 'p1') return;
        hostChangeDuelGame(duelRoom, newGame, MAX_DUEL_LIVES);
      },
      onExit: (target = 'index.html') => {
        if (myRole === 'p1') deleteDuelRoom(duelRoom);
        window.location.href = target;
      }
    });

    lockModeControlsForDuel();

    listenDuelRoom(duelRoom, (data) => {
      if (!data) {
        alert('Room duel telah ditutup oleh host.');
        window.location.href = 'duel.html';
        return;
      }

      const me = data.players?.[myRole];
      const enemy = data.players?.[enemyRole];
      updateDuelHUD(me, enemy);

      // A. Game berhenti dua belah pihak saat ada yang nyawanya habis / selesai
      if (data.status === 'finished') {
        wbRunning = false;
        wbPaused = false;
        cancelAnimationFrame(wbAnimId);
        stopWordBlasterMusic();
        syncHudDisplayMode(false);
        byId('wb-canvas-wrapper')?.classList.remove('danger-glow');
        byId('wb-gameover-overlay')?.classList.add('hidden');
        byId('wb-pause-overlay')?.classList.add('hidden');
        showDuelResultModal(data, myRole);
      }

      // B. Host memilih Main Lagi (Rematch)
      if (data.status === 'playing' && (data.round || 1) > currentDuelRound) {
        currentDuelRound = data.round;
        if (data.seed) duelSeed = data.seed;
        hideDuelResultModal();
        startWordBlasterGame();
      }

      // C. Host memilih Ganti Game
      if (data.status === 'switching_game' && data.nextGameType) {
          const targetUrl = DUEL_GAMES[data.nextGameType]?.url;
          const currentPath = window.location.pathname;
          if (targetUrl) {
              if (currentPath.endsWith(targetUrl)) {
                  if (myRole === 'p1') hostRematchDuel(duelRoom, MAX_DUEL_LIVES);
              } else {
                  window.location.href = `${targetUrl}?mode=duel&duelRoom=${duelRoom}&role=${myRole}&seed=${data.seed}`;
              }
          }
      }
    }); // <-- pastikan penutup listenDuelRoom ini ada!
  }       // <-- pastikan penutup initDuelListener() ini ada!

  function createWordBlasterRunId() {
    return `blaster_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  }

  function normalizeAnswerText(str) {
    return String(str || '')
      .toUpperCase()
      .replace(/-/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getSpeedMode() {
    if (isDuelMode) return 'normal';
    return byId('wb-speed-filter')?.value || 'normal';
  }

  function maybeUpdateBestScore() {
    if (getSpeedMode() === 'chill') return;
    if (wbScore > wbBestScore) {
      wbBestScore = wbScore;
      localStorage.setItem(BEST_KEY, String(wbBestScore));
    }
  }

  function drawRoundedRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, width, height, r);
      return;
    }
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  async function saveWordBlasterScore() {
    const status = byId('wb-score-submit-status');
    if (!status || wbScoreSubmitted || wbScoreSubmitting) return;

    const speedMode = getSpeedMode();

    if (speedMode === 'chill') {
      status.textContent = 'Mode Santai adalah mode latihan (skor tidak dikirim ke leaderboard).';
      status.className = 'text-xs text-slate-400';
      return;
    }

    if (wbScore <= 0) {
      status.textContent = 'Skor 0 tidak dicatat ke leaderboard.';
      status.className = 'text-xs text-slate-400';
      return;
    }

    const session = window.KAURA_AUTH && window.KAURA_AUTH.getSession();
    const apiUrl = window.KAURA_AUTH_CONFIG && window.KAURA_AUTH_CONFIG.apiUrl;

    if (!session || !session.token || !apiUrl) {
      status.textContent = 'Skor tidak dapat disimpan: sesi login atau URL server tidak tersedia.';
      status.className = 'text-xs text-rose-400';
      return;
    }

    if (!wbCurrentRunId) wbCurrentRunId = createWordBlasterRunId();
    const runIdAtSubmit = wbCurrentRunId;

    const payload = {
      action: 'record_game_score',
      token: session.token,
      game_name: 'Word Blaster',
      mode: 'survival',
      difficulty: speedMode,
      score: Math.round(wbScore),
      solved: Math.round(wbWordsSolved),
      wave: Math.round(wbWave),
      run_id: runIdAtSubmit
    };

    wbScoreSubmitting = true;
    const submissionId = ++wbScoreSubmissionId;
    status.textContent = 'Menyimpan skor ke leaderboard...';
    status.className = 'text-xs text-slate-400';

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error('Server skor tidak dapat dihubungi.');
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Server belum menerima skor Word Blaster.');
      if (submissionId !== wbScoreSubmissionId || wbCurrentRunId !== runIdAtSubmit) return;

      wbScoreSubmitted = true;
      status.textContent = 'Skor berhasil disimpan untuk leaderboard mingguan.';
      status.className = 'text-xs text-emerald-400 font-semibold';
    } catch (error) {
      if (submissionId !== wbScoreSubmissionId || wbCurrentRunId !== runIdAtSubmit) return;
      status.innerHTML = `${error.message || 'Skor gagal disimpan.'} <button type="button" onclick="retryWordBlasterScoreSave()" class="underline font-bold text-amber-300 ml-1">Coba lagi</button>`;
      status.className = 'text-xs text-rose-400';
    } finally {
      if (submissionId === wbScoreSubmissionId) {
        wbScoreSubmitting = false;
      }
    }
  }

  function isMobileOrTouchDevice() {
    return window.innerWidth <= 820 || ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  }

  function updateFullscreenIcons(isFs) {
    document.querySelectorAll('.wb-fs-icon').forEach(icon => {
      icon.className = isFs ? 'fa-solid fa-compress wb-fs-icon' : 'fa-solid fa-expand wb-fs-icon';
    });
  }

  function enterMobileFullscreenMode() {
    document.body.classList.add('wb-mobile-fullscreen');
    updateFullscreenIcons(true);
    const docEl = document.documentElement;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      try {
        if (docEl.requestFullscreen) {
          docEl.requestFullscreen().catch(() => {});
        } else if (docEl.webkitRequestFullscreen) {
          docEl.webkitRequestFullscreen();
        }
      } catch (e) {}
    }
    syncMobileViewportHeight();
  }

  function exitMobileFullscreenMode() {
    document.body.classList.remove('wb-mobile-fullscreen');
    updateFullscreenIcons(false);
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      try {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      } catch (e) {}
    }
    syncMobileViewportHeight();
  }

  function toggleManualFullscreen() {
    const isCurrentlyFs = document.body.classList.contains('wb-mobile-fullscreen') || Boolean(document.fullscreenElement);
    if (isCurrentlyFs) {
      wbManualFsOverride = false;
      exitMobileFullscreenMode();
    } else {
      wbManualFsOverride = true;
      enterMobileFullscreenMode();
    }
    if (wbRunning && !wbPaused) focusWordBlasterInput();
  }

  function syncHudDisplayMode(isPlayingActive) {
    const fullHud = byId('wb-full-hud');
    const microBar = byId('wb-play-microbar');
    if (!fullHud || !microBar) return;
    if (isPlayingActive) {
      fullHud.classList.add('hidden');
      microBar.classList.remove('hidden');
    } else {
      fullHud.classList.remove('hidden');
      microBar.classList.add('hidden');
    }
    syncMobileViewportHeight();
  }

  function showWaveNotification(waveNum, subtitle = '') {
    const banner = byId('wb-wave-banner');
    const label = byId('wb-wave-banner-text');
    if (!banner || !label) return;

    label.textContent = subtitle ? `WAVE ${waveNum} • ${subtitle}` : `WAVE ${waveNum}`;
    banner.classList.remove('hidden', 'wb-wave-animate');
    void banner.offsetWidth;
    banner.classList.add('wb-wave-animate');

    clearTimeout(wbWaveBannerTimeout);
    wbWaveBannerTimeout = setTimeout(() => {
      wbWaveBannerTimeout = null;
      banner.classList.add('hidden');
      banner.classList.remove('wb-wave-animate');
    }, 1800);
  }

  function showScoreNotification(delta, totalScore, label = '') {
    const slot = byId('wb-score-toast-slot');
    if (!slot) return;

    const isPositive = delta >= 0;
    const toast = document.createElement('div');
    toast.className = `wb-score-animate px-2.5 py-1 rounded-full border backdrop-blur-xs shadow-md flex items-center gap-1.5 text-[11px] font-extrabold ${
      isPositive
        ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-300'
        : 'bg-amber-950/90 border-amber-400/60 text-amber-300'
    }`;

    const sign = isPositive ? '+' : '';
    const extra = label ? ` • ${label}` : '';
    toast.innerHTML = `
      <i class="fa-solid ${isPositive ? 'fa-star text-amber-300' : 'fa-lightbulb text-amber-400'} text-[10px]"></i>
      <span>${sign}${delta} PTS${extra}</span>
      <span class="text-slate-400 font-bold">(${totalScore})</span>
    `;

    while (slot.children.length >= 2) {
      slot.removeChild(slot.firstChild);
    }
    slot.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode === slot) slot.removeChild(toast);
    }, 1400);
  }

  function syncMobileViewportHeight() {
    const vv = window.visualViewport;
    const height = vv ? vv.height : window.innerHeight;
    document.documentElement.style.setProperty('--wb-vh', `${Math.floor(height)}px`);
    if (vv && vv.offsetTop > 0) {
      window.scrollTo(0, 0);
    }
    resizeWordBlasterCanvas();
    renderWordBlasterScene();
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function speakText(text, rate = 0.95) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = rate;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function playLaserShotSound(isDestroy = false, comboCount = 0) {
    try {
      if (typeof Tone === 'undefined') return;
      if (Tone.context.state !== 'running') Tone.start();
      if (!sfxSynth) {
        sfxSynth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: 'triangle' },
          envelope: { attack: 0.005, decay: 0.08, sustain: 0.05, release: 0.12 }
        }).toDestination();
        sfxSynth.volume.value = -12;
      }
      const now = Tone.now() + 0.005;
      if (isDestroy) {
        const notes = ['G5', 'A5', 'B5', 'C6', 'D6', 'E6'];
        const topNote = notes[Math.min(notes.length - 1, Math.floor(comboCount / 2))];
        sfxSynth.triggerAttackRelease('E5', '16n', now);
        sfxSynth.triggerAttackRelease(topNote, '16n', now + 0.055);
      } else {
        sfxSynth.triggerAttackRelease('C5', '32n', now);
      }
    } catch (e) {}
  }

  function playWrongSound() {
    try {
      if (typeof Tone === 'undefined') return;
      if (Tone.context.state !== 'running') Tone.start();
      if (!sfxSynth) {
        sfxSynth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: 'triangle' },
          envelope: { attack: 0.005, decay: 0.08, sustain: 0.05, release: 0.12 }
        }).toDestination();
        sfxSynth.volume.value = -12;
      }
      sfxSynth.triggerAttackRelease('F2', '16n', Tone.now() + 0.005);
    } catch (e) {}
  }

  function cycleWordBlasterTrack() {
    if (!wbMusicTracks.length) return;
    wbTrackIndex = (wbTrackIndex + 1) % wbMusicTracks.length;
    const label = byId('wb-track-label');
    if (label) label.textContent = wbMusicTracks[wbTrackIndex].name;
    if (wbMusicEnabled && wbRunning && !wbPaused) {
      startWordBlasterMusic();
    }
  }

  function toggleWordBlasterMusic() {
    wbMusicEnabled = !wbMusicEnabled;
    const btn = byId('wb-bgm-btn');
    const miniBtn = byId('wb-mini-bgm-btn');

    if (btn) {
      btn.innerHTML = wbMusicEnabled
        ? `<i class="fa-solid fa-volume-high"></i> <span class="hidden sm:inline">Musik</span>`
        : `<i class="fa-solid fa-volume-xmark"></i> <span class="hidden sm:inline">Mute</span>`;
    }

    if (miniBtn) {
      miniBtn.innerHTML = wbMusicEnabled
        ? `<i class="fa-solid fa-volume-high"></i>`
        : `<i class="fa-solid fa-volume-xmark text-slate-500"></i>`;
    }

    if (wbMusicEnabled && wbRunning && !wbPaused) startWordBlasterMusic();
    else stopWordBlasterMusic();
  }

  async function startWordBlasterMusic() {
    if (!wbMusicEnabled || typeof Tone === 'undefined' || !wbMusicTracks.length) return;
    try {
      if (Tone.context.state !== 'running') await Tone.start();
      stopWordBlasterMusic();

      const track = wbMusicTracks[wbTrackIndex];
      Tone.Transport.bpm.value = track.bpm;

      if (!wbLeadSynth) {
        wbLeadSynth = new Tone.PolySynth(Tone.Synth, {
          oscillator: { type: 'triangle' },
          envelope: { attack: 0.015, decay: 0.14, sustain: 0.12, release: 0.25 }
        }).toDestination();
        wbLeadSynth.volume.value = -17;
      }

      if (!wbBassSynth) {
        wbBassSynth = new Tone.MonoSynth({
          oscillator: { type: 'sawtooth' },
          filter: { Q: 2, type: 'lowpass', rolloff: -24 },
          envelope: { attack: 0.01, decay: 0.18, sustain: 0.2, release: 0.2 },
          filterEnvelope: { attack: 0.01, decay: 0.15, sustain: 0.2, baseFrequency: 110, octaves: 2.2 }
        }).toDestination();
        wbBassSynth.volume.value = -19;
      }

      if (!wbDrumSynth) {
        wbDrumSynth = new Tone.MembraneSynth({
          pitchDecay: 0.03,
          octaves: 4,
          envelope: { attack: 0.002, decay: 0.18, sustain: 0, release: 0.05 }
        }).toDestination();
        wbDrumSynth.volume.value = -16;
      }

      if (!wbHatSynth) {
        wbHatSynth = new Tone.NoiseSynth({
          noise: { type: 'white' },
          envelope: { attack: 0.001, decay: 0.03, sustain: 0 }
        }).toDestination();
        wbHatSynth.volume.value = -28;
      }

      const indices = Array.from({ length: 16 }, (_, i) => i);
      wbBgmSequence = new Tone.Sequence((time, step) => {
        if (!wbMusicPlaying || !wbMusicEnabled) return;
        const leadNote = track.lead[step];
        const bassNote = track.bass[step];

        if (leadNote) wbLeadSynth.triggerAttackRelease(leadNote, '16n', time);
        if (bassNote) wbBassSynth.triggerAttackRelease(bassNote, '8n', time);
        if (step % 4 === 0) wbDrumSynth.triggerAttackRelease('C1', '16n', time);
        if (step % 2 === 1) wbHatSynth.triggerAttackRelease('32n', time);
      }, indices, '8n');

      wbMusicPlaying = true;
      wbBgmSequence.start(0);
      if (Tone.Transport.state !== 'started') {
        Tone.Transport.start();
      }
    } catch (e) {}
  }

  function stopWordBlasterMusic() {
    wbMusicPlaying = false;
    try {
      if (wbBgmSequence) {
        wbBgmSequence.stop();
        wbBgmSequence.dispose();
        wbBgmSequence = null;
      }
      if (typeof Tone !== 'undefined' && Tone.Transport.state === 'started') {
        Tone.Transport.stop();
      }
    } catch (e) {}
  }

  function getWbSpeedMultiplier() {
    const mode = getSpeedMode();
    return mode === 'chill' ? 0.65 : mode === 'turbo' ? 1.25 : 0.88;
  }

  function isValidWbItem(item) {
    return (
      item &&
      typeof item.word === 'string' &&
      item.word.trim().length > 0 &&
      Array.isArray(item.answers) &&
      item.answers.some(ans => normalizeAnswerText(ans).length > 0)
    );
  }

  function buildWbWordDeck() {
    const bank = Array.isArray(window.wordBlasterData) ? window.wordBlasterData.filter(isValidWbItem) : [];
    const track = byId('wb-track-filter')?.value || 'all';
    const filtered = bank.filter(item => track === 'all' || item.track === track);
    return shuffleArray(filtered.length ? filtered : bank);
  }

  function resizeWordBlasterCanvas() {
    const canvas = byId('wb-canvas');
    const wrapper = byId('wb-canvas-wrapper');
    if (!canvas || !wrapper) return;
    const dpr = window.devicePixelRatio || 1;
    const w = wrapper.clientWidth || 360;
    const h = wrapper.clientHeight || 240;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function focusWordBlasterInput() {
    const inp = byId('wb-mobile-input');
    if (inp) inp.focus({ preventScroll: true });
  }

  function unlockWordBlasterTarget() {
    if (wbLockedEnemy) {
      wbLockedEnemy.typedCount = 0;
      wbLockedEnemy = null;
    }
    updateWordBlasterHUD();
    focusWordBlasterInput();
  }

  function triggerWordBlasterClue() {
    if (!wbRunning || wbPaused || wbEnemies.length === 0) return;
    const target = wbLockedEnemy && wbEnemies.includes(wbLockedEnemy)
      ? wbLockedEnemy
      : [...wbEnemies].sort((a, b) => b.y - a.y)[0];

    if (!target) return;
    wbLockedEnemy = target;
    if (wbScore >= 10) {
      wbScore -= 10;
      showScoreNotification(-10, wbScore, 'CLUE');
      if (isDuelMode && duelRoom) {
        updateDuelState(duelRoom, myRole, wbScore, wbLives);
      }
    }

    const clueBanner = byId('wb-clue-banner');
    const clueText = byId('wb-clue-text');
    if (clueBanner && clueText) {
      const hintLabel = target.clue || target.rawAnswers.join(' / ');
      clueText.textContent = `${target.word} = ${hintLabel}`;
      clueBanner.classList.remove('hidden');
      clearTimeout(wbClueTimeout);
      wbClueTimeout = setTimeout(() => {
        wbClueTimeout = null;
        clueBanner.classList.add('hidden');
      }, 2600);
    }

    updateWordBlasterHUD();
    focusWordBlasterInput();
  }

  function handleWordBlasterMobileInput(inp) {
    const val = inp.value || '';
    if (!val) return;
    for (let i = 0; i < val.length; i++) {
      handleWordBlasterLetter(val[i]);
    }
    inp.value = '';
  }

  function updateWordBlasterHUD() {
    if (byId('wb-wave')) byId('wb-wave').textContent = String(wbWave);
    if (byId('wb-combo')) byId('wb-combo').textContent = String(wbCombo);
    if (byId('wb-score')) byId('wb-score').textContent = String(wbScore);
    if (byId('wb-best')) byId('wb-best').textContent = String(wbBestScore);
    if (byId('wb-emp-count')) byId('wb-emp-count').textContent = String(wbEmpCharges);

    const miniComboBadge = byId('wb-mini-combo-badge');
    if (miniComboBadge) {
      miniComboBadge.classList.toggle('hidden', wbCombo <= 1);
    }

    const empBtn = byId('wb-emp-btn');
    if (empBtn) empBtn.disabled = wbEmpCharges <= 0;

    const guideLabel = byId('wb-guide-label');
    const unlockBtn = byId('wb-unlock-btn');
    if (!guideLabel || !unlockBtn) return;

    if (wbLockedEnemy && wbEnemies.includes(wbLockedEnemy)) {
      unlockBtn.classList.remove('hidden');
      const typedIndo = wbLockedEnemy.activeAnswer.slice(0, wbLockedEnemy.typedCount);
      const remainingCount = wbLockedEnemy.activeAnswer.length - wbLockedEnemy.typedCount;
      const maskedHint = '•'.repeat(Math.max(0, remainingCount));
      guideLabel.innerHTML = `<span class="text-amber-300 font-extrabold font-mono">${wbLockedEnemy.word}</span> <span class="text-slate-500 mx-1">→</span> <span class="text-emerald-400 font-mono font-extrabold">${typedIndo}</span><span class="text-slate-500 font-mono tracking-widest">${maskedHint}</span>`;
    } else {
      unlockBtn.classList.add('hidden');
      guideLabel.innerHTML = `<span class="text-slate-400">Ketik huruf pertama arti kata yang turun</span>`;
    }
  }

  function resetWordBlasterSession() {
    wbRunning = false;
    cancelAnimationFrame(wbAnimId);
    stopWordBlasterMusic();
    if (wbClueTimeout) {
      clearTimeout(wbClueTimeout);
      wbClueTimeout = null;
    }
    if (wbWaveBannerTimeout) {
      clearTimeout(wbWaveBannerTimeout);
      wbWaveBannerTimeout = null;
    }
    if (isDuelMode && duelSeed) rngState = duelSeed;
    wbPaused = false;
    wbWave = 1;
    wbWaveSpawned = 0;
    wbWaveQuota = 5;
    wbScore = 0;
    wbCombo = 0;
    wbLives = MAX_DUEL_LIVES;
    wbEmpCharges = 2;
    wbTotalKeys = 0;
    wbHitKeys = 0;
    wbWordsSolved = 0;
    wbCurrentRunId = createWordBlasterRunId();
    wbScoreSubmitted = false;
    wbScoreSubmitting = false;

    wbEnemies = [];
    wbLasers = [];
    wbParticles = [];
    wbShockwaves = [];
    wbFloatingTexts = [];
    wbLockedEnemy = null;
    wbWordDeck = buildWbWordDeck();

    syncHudDisplayMode(false);
    if (wbManualFsOverride !== true) {
      exitMobileFullscreenMode();
    }

    const submitStatus = byId('wb-score-submit-status');
    if (submitStatus) submitStatus.textContent = '';

    byId('wb-start-overlay')?.classList.remove('hidden');
    byId('wb-pause-overlay')?.classList.add('hidden');
    byId('wb-gameover-overlay')?.classList.add('hidden');
    byId('wb-clue-banner')?.classList.add('hidden');
    byId('wb-wave-banner')?.classList.add('hidden');
    if (byId('wb-score-toast-slot')) byId('wb-score-toast-slot').innerHTML = '';
    byId('wb-canvas-wrapper')?.classList.remove('danger-glow');
    if (byId('wb-pause-btn')) {
      byId('wb-pause-btn').innerHTML = `<i class="fa-solid fa-pause text-[10px]"></i> <span>Jeda</span>`;
    }
    updateWordBlasterHUD();

    resizeWordBlasterCanvas();
    const wrapper = byId('wb-canvas-wrapper');
    wbStars = Array.from({ length: 42 }, () => ({
      x: Math.random() * (wrapper?.clientWidth || 360),
      y: Math.random() * (wrapper?.clientHeight || 280),
      r: 0.7 + Math.random() * 1.6,
      speed: 14 + Math.random() * 28,
      alpha: 0.3 + Math.random() * 0.65
    }));
    renderWordBlasterScene();
  }

  async function startWordBlasterGame() {
    resetWordBlasterSession();
    if (!wbWordDeck.length) {
      alert('Kosakata belum tersedia. Periksa file js/word-blaster-data.js');
      return;
    }

    byId('wb-start-overlay')?.classList.add('hidden');

    if (wbManualFsOverride !== false && isMobileOrTouchDevice()) {
      enterMobileFullscreenMode();
    }

    syncHudDisplayMode(true);

    // Hitungan mundur hanya aktif di Duel Mode agar mode Normal langsung jalan
    if (isDuelMode) {
      await showDuelCountdown(3, `Ronde ${currentDuelRound} • Bersiap!`);
    }

    wbRunning = true;
    wbSpawnTimer = 0.25;
    wbLastFrameTime = performance.now();
    spawnWordBlasterEnemy();
    updateWordBlasterHUD();
    showWaveNotification(1, 'MISI DIMULAI');
    if (wbMusicEnabled) startWordBlasterMusic();
    focusWordBlasterInput();
    wbAnimId = requestAnimationFrame(wordBlasterLoop);
  }

  function toggleWordBlasterPause(forcePause = null) {
    if (isDuelMode || !wbRunning) return;
    const nextPausedState = typeof forcePause === 'boolean' ? forcePause : !wbPaused;
    if (nextPausedState === wbPaused) return;
    wbPaused = nextPausedState;

    const pauseBtn = byId('wb-pause-btn');
    const pauseOverlay = byId('wb-pause-overlay');

    if (wbPaused) {
      cancelAnimationFrame(wbAnimId);
      stopWordBlasterMusic();
      syncHudDisplayMode(false);
      const acc = wbTotalKeys > 0 ? Math.round((wbHitKeys / wbTotalKeys) * 100) : 100;
      if (byId('wb-pause-wave')) byId('wb-pause-wave').textContent = String(wbWave);
      if (byId('wb-pause-score')) byId('wb-pause-score').textContent = String(wbScore);
      if (byId('wb-pause-acc')) byId('wb-pause-acc').textContent = `${acc}%`;
      if (pauseBtn) pauseBtn.innerHTML = `<i class="fa-solid fa-play text-emerald-300 text-[10px]"></i> <span>Lanjut</span>`;
      pauseOverlay?.classList.remove('hidden');
    } else {
      if (wbManualFsOverride !== false && isMobileOrTouchDevice()) {
        enterMobileFullscreenMode();
      }
      syncHudDisplayMode(true);
      if (pauseBtn) pauseBtn.innerHTML = `<i class="fa-solid fa-pause text-[10px]"></i> <span>Jeda</span>`;
      pauseOverlay?.classList.add('hidden');
      if (wbMusicEnabled) startWordBlasterMusic();
      wbLastFrameTime = performance.now();
      focusWordBlasterInput();
      wbAnimId = requestAnimationFrame(wordBlasterLoop);
    }
  }

  function triggerWordBlasterEmp() {
    if (!wbRunning || wbPaused || wbEmpCharges <= 0 || wbEnemies.length === 0) return;
    wbEmpCharges -= 1;
    const target = [...wbEnemies].sort((a, b) => b.y - a.y)[0];
    if (target) {
      wbEnemies = wbEnemies.filter(e => e !== target);
      if (wbLockedEnemy === target) wbLockedEnemy = null;
      wbWordsSolved += 1;
      wbScore += 15;
      maybeUpdateBestScore();
      if (isDuelMode && duelRoom) {
        updateDuelState(duelRoom, myRole, wbScore, wbLives);
      }
      showScoreNotification(15, wbScore, 'EMP BLAST');
      spawnWbExplosionParticles(target.x, target.y, '#38BDF8', 26);
      wbShockwaves.push({ x: target.x, y: target.y, radius: 10, maxRadius: 110, life: 1.0, color: '#38BDF8' });
      wbFloatingTexts.push({ x: target.x, y: target.y - 10, text: '+15 EMP!', color: '#38BDF8', life: 1.0 });
      wbScreenShake = 6;
      playLaserShotSound(true, wbCombo);
      speakText(target.word, 0.95);
    }
    updateWordBlasterHUD();
    focusWordBlasterInput();
  }

  function spawnWordBlasterEnemy() {
    const width = byId('wb-canvas-wrapper')?.clientWidth || 360;
    if (wbWordDeck.length === 0) wbWordDeck = buildWbWordDeck();

    let item = null;
    let normalizedAnswers = [];
    while (wbWordDeck.length > 0) {
      const candidate = wbWordDeck.pop();
      if (!isValidWbItem(candidate)) continue;
      const validNorms = candidate.answers.map(normalizeAnswerText).filter(Boolean);
      if (validNorms.length > 0) {
        item = candidate;
        normalizedAnswers = validNorms;
        break;
      }
    }
    if (!item) return;

    const rawAnswers = item.answers.map(a => String(a).toUpperCase().trim()).filter(Boolean);
    const margin = Math.min(72, Math.max(54, width * 0.18));
    const x = margin + nextRand() * Math.max(40, width - margin * 2);
    const baseSpeed = (18 + wbWave * 2.8) * getWbSpeedMultiplier();

    wbEnemies.push({
      word: String(item.word).toUpperCase(),
      clue: item.clue || '',
      rawAnswers: rawAnswers.length ? rawAnswers : normalizedAnswers,
      answers: normalizedAnswers,
      activeAnswer: normalizedAnswers[0],
      typedCount: 0,
      x,
      y: -22,
      speed: baseSpeed,
      vx: (nextRand() - 0.5) * 10,
      hitFlash: 0,
      isBoss: item.word.length >= 10
    });
    wbWaveSpawned += 1;
  }

  function spawnWbExplosionParticles(x, y, color, count = 16) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = 45 + Math.random() * 130;
      wbParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        decay: 2.1 + Math.random() * 0.5,
        size: 2 + Math.random() * 2,
        color
      });
    }
  }

  function handleWordBlasterLetter(rawChar) {
    if (!wbRunning || wbPaused) return;
    const mappedChar = rawChar === '-' ? ' ' : rawChar;
    const char = String(mappedChar || '').toUpperCase();
    if (!/^[A-Z ]$/.test(char)) return;
    if (char === ' ' && (!wbLockedEnemy || !wbEnemies.includes(wbLockedEnemy))) return;

    wbTotalKeys += 1;
    const wrapper = byId('wb-canvas-wrapper');
    const shipX = (wrapper?.clientWidth || 360) / 2;
    const shipY = (wrapper?.clientHeight || 280) - 26;

    if (!wbLockedEnemy || !wbEnemies.includes(wbLockedEnemy)) {
      if (char === ' ') {
        wbTotalKeys -= 1;
        return;
      }
      const candidates = wbEnemies
        .filter(e => e.answers.some(ans => ans[0] === char))
        .sort((a, b) => b.y - a.y);
      if (candidates.length > 0) {
        wbLockedEnemy = candidates[0];
        wbLockedEnemy.activeAnswer = wbLockedEnemy.answers.find(ans => ans[0] === char);
      }
    }

    let matched = false;
    if (wbLockedEnemy) {
      const prefix = wbLockedEnemy.activeAnswer.slice(0, wbLockedEnemy.typedCount) + char;
      const matchingVariant = wbLockedEnemy.answers.find(ans => ans.startsWith(prefix));
      if (matchingVariant) {
        wbLockedEnemy.activeAnswer = matchingVariant;
        matched = true;
      } else if (char !== ' ') {
        const currentTypedPrefix = wbLockedEnemy.activeAnswer.slice(0, wbLockedEnemy.typedCount);
        const skipSpaceVariant = wbLockedEnemy.answers.find(ans => {
          if (!ans.startsWith(currentTypedPrefix)) return false;
          const nextChar = ans[wbLockedEnemy.typedCount];
          return nextChar === ' ' && ans.startsWith(currentTypedPrefix + ' ' + char);
        });
        if (skipSpaceVariant) {
          wbLockedEnemy.activeAnswer = skipSpaceVariant;
          wbLockedEnemy.typedCount += 1;
          matched = true;
        }
      }
    }

    if (wbLockedEnemy && matched) {
      wbHitKeys += 1;
      wbLockedEnemy.typedCount += 1;
      wbLockedEnemy.hitFlash = 1.0;
      wbLockedEnemy.y = Math.max(-14, wbLockedEnemy.y - 6);
      wbShipRecoil = 5;
      wbLasers.push({ x1: shipX, y1: shipY - 12, x2: wbLockedEnemy.x, y2: wbLockedEnemy.y, life: 1.0 });

      if (wbLockedEnemy.typedCount >= wbLockedEnemy.activeAnswer.length) {
        const destroyed = wbLockedEnemy;
        wbEnemies = wbEnemies.filter(e => e !== destroyed);
        wbLockedEnemy = null;
        wbWordsSolved += 1;
        wbCombo += 1;
        const pointsEarned = destroyed.activeAnswer.length * 10 + Math.min(30, wbCombo * 2);
        wbScore += pointsEarned;
        maybeUpdateBestScore();

        if (isDuelMode && duelRoom) {
          updateDuelState(duelRoom, myRole, wbScore, wbLives);
        }

        showScoreNotification(pointsEarned, wbScore, wbCombo > 1 ? `${wbCombo}x COMBO` : '');
        spawnWbExplosionParticles(destroyed.x, destroyed.y, '#34D399', 18);
        wbShockwaves.push({ x: destroyed.x, y: destroyed.y, radius: 6, maxRadius: 68, life: 1.0, color: '#34D399' });
        wbFloatingTexts.push({
          x: destroyed.x,
          y: destroyed.y - 8,
          text: `+${pointsEarned}${wbCombo > 1 ? ` (${wbCombo}x!)` : ''}`,
          color: '#34D399',
          life: 1.0
        });
        wbScreenShake = 3.5;
        playLaserShotSound(true, wbCombo);
        speakText(destroyed.word, 0.95);
      } else {
        playLaserShotSound(false, wbCombo);
      }
    } else {
      wbCombo = 0;
      playWrongSound();
    }
    updateWordBlasterHUD();
  }

  function triggerWordBlasterGameOver(killerEnemy) {
    wbRunning = false;
    cancelAnimationFrame(wbAnimId);
    stopWordBlasterMusic();
    playWrongSound();
    syncHudDisplayMode(false);
    updateWordBlasterHUD();

    const wrapper = byId('wb-canvas-wrapper');
    wrapper?.classList.remove('danger-glow');

    saveWordBlasterScore();

    if (isDuelMode) return;

    const acc = wbTotalKeys > 0 ? Math.round((wbHitKeys / wbTotalKeys) * 100) : 100;
    if (byId('wb-gameover-word')) {
      byId('wb-gameover-word').textContent = `Kata "${killerEnemy.word}" berhasil menembus pertahananmu.`;
    }
    if (byId('wb-end-score')) byId('wb-end-score').textContent = String(wbScore);
    if (byId('wb-end-wave')) byId('wb-end-wave').textContent = String(wbWave);
    if (byId('wb-end-acc')) byId('wb-end-acc').textContent = `${acc}%`;

    const remainingList = [killerEnemy, ...wbEnemies.filter(e => e !== killerEnemy)];
    const answerListEl = byId('wb-gameover-answer-list');
    if (answerListEl) {
      answerListEl.innerHTML = remainingList.map(item => `
        <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/5">
          <span class="font-mono font-extrabold text-amber-300">${item.word}</span>
          <span class="font-bold text-emerald-300">${item.rawAnswers[0]}</span>
        </div>
      `).join('');
    }

    byId('wb-gameover-overlay')?.classList.remove('hidden');
  }

  function wordBlasterLoop(now) {
    if (!wbRunning || wbPaused) return;
    const dt = Math.min(0.05, (now - wbLastFrameTime) / 1000);
    wbLastFrameTime = now;

    const wrapper = byId('wb-canvas-wrapper');
    const w = wrapper?.clientWidth || 360;
    const h = wrapper?.clientHeight || 280;
    const defenseLineY = h - 42;
    const shipY = h - 26;

    wbStars.forEach(s => {
      s.y += s.speed * dt;
      if (s.y > h) {
        s.y = 0;
        s.x = Math.random() * w;
      }
    });
    if (wbShipRecoil > 0) wbShipRecoil = Math.max(0, wbShipRecoil - 32 * dt);
    if (wbScreenShake > 0) wbScreenShake = Math.max(0, wbScreenShake - 24 * dt);

    wbSpawnTimer -= dt;
    if (wbSpawnTimer <= 0 && wbWaveSpawned < wbWaveQuota) {
      spawnWordBlasterEnemy();
      wbSpawnTimer = Math.max(1.1, (2.4 - wbWave * 0.12) / getWbSpeedMultiplier());
    }

    if (wbWaveSpawned >= wbWaveQuota && wbEnemies.length === 0) {
      wbWave += 1;
      wbWaveSpawned = 0;
      wbWaveQuota = 4 + wbWave * 2;
      wbSpawnTimer = 0.85;
      let waveNote = 'KECEPATAN MENINGKAT';
      if (wbWave % 3 === 0) {
        wbEmpCharges = Math.min(3, wbEmpCharges + 1);
        waveNote = '+1 EMP CHARGE!';
      }
      showWaveNotification(wbWave, waveNote);
      updateWordBlasterHUD();
    }

    const margin = Math.min(68, Math.max(52, w * 0.16));
    let isAnyEnemyInDanger = false;

    for (let i = wbEnemies.length - 1; i >= 0; i--) {
      const e = wbEnemies[i];
      e.y += e.speed * dt;
      e.x += e.vx * dt;
      if (e.x < margin) {
        e.x = margin;
        e.vx = Math.abs(e.vx);
      } else if (e.x > w - margin) {
        e.x = w - margin;
        e.vx = -Math.abs(e.vx);
      }
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - 4.5 * dt);

      if (e.y > defenseLineY * 0.72) isAnyEnemyInDanger = true;

      if (e.y >= defenseLineY) {
        if (isDuelMode && duelRoom) {
          wbLives = Math.max(0, wbLives - 1);
          wbCombo = 0;
          if (wbLockedEnemy === e) wbLockedEnemy = null;
          wbEnemies.splice(i, 1);
          spawnWbExplosionParticles(e.x, defenseLineY, '#F43F5E', 24);
          wbFloatingTexts.push({ x: e.x, y: defenseLineY - 14, text: `-1 NYAWA!`, color: '#F43F5E', life: 1.2 });
          wbScreenShake = 10;
          playWrongSound();
          updateDuelState(duelRoom, myRole, wbScore, wbLives);

          if (wbLives <= 0) {
            renderWordBlasterScene();
            triggerWordBlasterGameOver(e);
            return;
          }
          continue;
        }

        spawnWbExplosionParticles(w / 2, shipY, '#F43F5E', 28);
        wbScreenShake = 10;
        renderWordBlasterScene();
        triggerWordBlasterGameOver(e);
        return;
      }
    }

    if (wrapper) {
      wrapper.classList.toggle('danger-glow', isAnyEnemyInDanger);
    }

    wbLasers = wbLasers.filter(l => (l.life -= 6.8 * dt) > 0);
    wbParticles = wbParticles.filter(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      return (p.life -= p.decay * dt) > 0;
    });
    wbShockwaves = wbShockwaves.filter(sw => {
      sw.radius += (sw.maxRadius - sw.radius) * 8 * dt;
      return (sw.life -= 2.8 * dt) > 0;
    });
    wbFloatingTexts = wbFloatingTexts.filter(ft => {
      ft.y -= 28 * dt;
      return (ft.life -= 1.4 * dt) > 0;
    });

    renderWordBlasterScene();
    wbAnimId = requestAnimationFrame(wordBlasterLoop);
  }

  function renderWordBlasterScene() {
    const canvas = byId('wb-canvas');
    const wrapper = byId('wb-canvas-wrapper');
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = wrapper.clientWidth || 360;
    const h = wrapper.clientHeight || 280;
    const defenseLineY = h - 42;
    const shipX = w / 2;
    const shipY = h - 24 + wbShipRecoil;

    ctx.save();
    if (wbScreenShake > 0) {
      const dx = (Math.random() - 0.5) * wbScreenShake;
      const dy = (Math.random() - 0.5) * wbScreenShake;
      ctx.translate(dx, dy);
    }

    ctx.clearRect(0, 0, w, h);

    wbStars.forEach(s => {
      ctx.fillStyle = `rgba(226, 232, 240, ${s.alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(12, defenseLineY);
    ctx.lineTo(w - 12, defenseLineY);
    ctx.stroke();
    ctx.setLineDash([]);

    if (wbLockedEnemy && wbEnemies.includes(wbLockedEnemy)) {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(shipX, shipY - 12);
      ctx.lineTo(wbLockedEnemy.x, wbLockedEnemy.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    wbLasers.forEach(l => {
      ctx.strokeStyle = `rgba(52, 211, 153, ${l.life})`;
      ctx.lineWidth = 3.5 * l.life + 1;
      ctx.beginPath();
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(l.x2, l.y2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 255, 255, ${l.life * 0.85})`;
      ctx.lineWidth = 1.2 * l.life;
      ctx.beginPath();
      ctx.moveTo(l.x1, l.y1);
      ctx.lineTo(l.x2, l.y2);
      ctx.stroke();
    });

    const shipAngle = wbLockedEnemy ? Math.atan2(wbLockedEnemy.y - shipY, wbLockedEnemy.x - shipX) + Math.PI / 2 : 0;
    ctx.save();
    ctx.translate(shipX, shipY);
    ctx.rotate(shipAngle);

    const flameLen = 7 + Math.random() * 5;
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.moveTo(-4, 11);
    ctx.lineTo(0, 11 + flameLen);
    ctx.lineTo(4, 11);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#10B981';
    ctx.strokeStyle = '#FCD34D';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.lineTo(12, 12);
    ctx.lineTo(0, 6);
    ctx.lineTo(-12, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    wbEnemies.forEach(e => {
      const isLocked = e === wbLockedEnemy;
      const isDanger = e.y > defenseLineY * 0.72;
      ctx.font = '700 13px monospace';
      const textWidth = ctx.measureText(e.word).width;
      const boxW = Math.max(62, textWidth + 20);
      const boxH = 26;

      ctx.fillStyle = e.hitFlash > 0.2
        ? 'rgba(16, 185, 129, 0.45)'
        : isLocked
          ? 'rgba(6, 78, 59, 0.96)'
          : isDanger
            ? 'rgba(76, 5, 25, 0.92)'
            : 'rgba(15, 23, 42, 0.92)';

      ctx.strokeStyle = isLocked
        ? '#FBBF24'
        : isDanger
          ? '#F43F5E'
          : e.isBoss
            ? '#38BDF8'
            : 'rgba(148, 163, 184, 0.45)';

      ctx.lineWidth = isLocked ? 2.2 : 1.3;
      drawRoundedRect(ctx, e.x - boxW / 2, e.y - boxH / 2, boxW, boxH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.textBaseline = 'middle';
      ctx.fillStyle = isLocked ? '#FEF3C7' : '#F8FAFC';
      ctx.fillText(e.word, e.x - textWidth / 2, e.y + 0.5);

      if (isLocked && e.typedCount > 0) {
        const typedIndo = e.activeAnswer.slice(0, e.typedCount);
        ctx.font = '800 11px monospace';
        const typedW = ctx.measureText(typedIndo).width;
        ctx.fillStyle = 'rgba(2, 6, 23, 0.85)';
        drawRoundedRect(ctx, e.x - typedW / 2 - 5, e.y + 14, typedW + 10, 15, 5);
        ctx.fill();

        ctx.fillStyle = '#34D399';
        ctx.fillText(typedIndo, e.x - typedW / 2, e.y + 21.5);
      }
    });

    wbShockwaves.forEach(sw => {
      ctx.strokeStyle = sw.color;
      ctx.globalAlpha = Math.max(0, sw.life * 0.7);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    wbParticles.forEach(p => {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    wbFloatingTexts.forEach(ft => {
      ctx.globalAlpha = Math.max(0, ft.life);
      ctx.font = '800 12px sans-serif';
      ctx.fillStyle = ft.color;
      const tw = ctx.measureText(ft.text).width;
      ctx.fillText(ft.text, ft.x - tw / 2, ft.y);
    });
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  window.startWordBlasterGame = startWordBlasterGame;
  window.resetWordBlasterSession = resetWordBlasterSession;
  window.toggleWordBlasterPause = () => toggleWordBlasterPause();
  window.toggleWordBlasterMusic = toggleWordBlasterMusic;
  window.cycleWordBlasterTrack = cycleWordBlasterTrack;
  window.toggleManualFullscreen = toggleManualFullscreen;
  window.triggerWordBlasterClue = triggerWordBlasterClue;
  window.triggerWordBlasterEmp = triggerWordBlasterEmp;
  window.unlockWordBlasterTarget = unlockWordBlasterTarget;
  window.focusWordBlasterInput = focusWordBlasterInput;
  window.handleWordBlasterMobileInput = handleWordBlasterMobileInput;
  window.retryWordBlasterScoreSave = saveWordBlasterScore;

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncMobileViewportHeight);
    window.visualViewport.addEventListener('scroll', syncMobileViewportHeight);
  }

  window.addEventListener('keydown', e => {
    if (!wbRunning || wbPaused) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      unlockWordBlasterTarget();
      return;
    }
    if (document.activeElement?.id === 'wb-mobile-input') return;
    if (/^[a-zA-Z -]$/.test(e.key)) {
      e.preventDefault();
      handleWordBlasterLetter(e.key);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!isDuelMode && document.hidden && wbRunning && !wbPaused) {
      toggleWordBlasterPause(true);
    }
  });

  document.addEventListener('fullscreenchange', () => {
    const isNativeFs = Boolean(document.fullscreenElement);
    if (!isNativeFs && !wbRunning) {
      document.body.classList.remove('wb-mobile-fullscreen');
      updateFullscreenIcons(false);
    }
  });

  window.addEventListener('resize', syncMobileViewportHeight);
  window.addEventListener('DOMContentLoaded', () => {
    syncMobileViewportHeight();
    if (isDuelMode && duelRoom) {
      initDuelListener();
      startWordBlasterGame();
    } else {
      resetWordBlasterSession();
    }
  });
})();
