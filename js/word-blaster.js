let wbAnimId = null, wbRunning = false, wbPaused = false, wbLastFrameTime = 0, wbSpawnTimer = 0;
let wbWave = 1, wbWaveSpawned = 0, wbWaveQuota = 5, wbScore = 0, wbCombo = 0, wbEmpCharges = 2;
let wbBestScore = Number(localStorage.getItem('kaura_wb_best') || 0);
let wbTotalKeys = 0, wbHitKeys = 0, wbWordsSolved = 0;
let wbEnemies = [], wbLasers = [], wbParticles = [], wbShockwaves = [], wbFloatingTexts = [], wbStars = [];
let wbLockedEnemy = null, wbWordDeck = [];
let wbShipRecoil = 0, wbScreenShake = 0, wbClueTimeout = null, wbWaveBannerTimeout = null;
let wbManualFsOverride = null;

// Leaderboard & Google Sheet Recording State
let wbCurrentRunId = '';
let wbScoreSubmissionId = 0;
let wbScoreSubmitted = false;
let wbScoreSubmitting = false;

// Audio & Multi-layer BGM State
let wbMusicEnabled = true, wbMusicPlaying = false, wbTrackIndex = 0;
let wbLeadSynth = null, wbBassSynth = null, wbDrumSynth = null, wbHatSynth = null, wbBgmSequence = null, sfxSynth = null;

function createWordBlasterRunId() {
  return `blaster_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

async function saveWordBlasterScore() {
  const status = document.getElementById('wb-score-submit-status');
  if (!status || wbScoreSubmitted || wbScoreSubmitting) return;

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
  const speedMode = document.getElementById('wb-speed-filter')?.value || 'normal';

  const payload = {
    action: 'record_game_score',
    token: session.token,
    game_name: 'Word Blaster',
    mode: speedMode,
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
  const fullHud = document.getElementById('wb-full-hud');
  const microBar = document.getElementById('wb-play-microbar');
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
  const banner = document.getElementById('wb-wave-banner');
  const label = document.getElementById('wb-wave-banner-text');
  if (!banner || !label) return;

  label.textContent = subtitle ? `WAVE ${waveNum} • ${subtitle}` : `WAVE ${waveNum}`;
  banner.classList.remove('hidden', 'wb-wave-animate');
  void banner.offsetWidth;
  banner.classList.add('wb-wave-animate');

  clearTimeout(wbWaveBannerTimeout);
  wbWaveBannerTimeout = setTimeout(() => {
    banner.classList.add('hidden');
    banner.classList.remove('wb-wave-animate');
  }, 1800);
}

function showScoreNotification(delta, totalScore, label = '') {
  const slot = document.getElementById('wb-score-toast-slot');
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

if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', syncMobileViewportHeight);
  window.visualViewport.addEventListener('scroll', syncMobileViewportHeight);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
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
      const notes = ["G5", "A5", "B5", "C6", "D6", "E6"];
      const topNote = notes[Math.min(notes.length - 1, Math.floor(comboCount / 2))];
      sfxSynth.triggerAttackRelease("E5", "16n", now);
      sfxSynth.triggerAttackRelease(topNote, "16n", now + 0.055);
    } else {
      sfxSynth.triggerAttackRelease("C5", "32n", now);
    }
  } catch (e) {}
}

function playWrongSound() {
  try {
    if (typeof Tone === 'undefined') return;
    if (Tone.context.state !== 'running') Tone.start();
    if (!sfxSynth) return;
    sfxSynth.triggerAttackRelease("F2", "16n", Tone.now() + 0.005);
  } catch (e) {}
}

function cycleWordBlasterTrack() {
  wbTrackIndex = (wbTrackIndex + 1) % wbMusicTracks.length;
  document.getElementById('wb-track-label').textContent = wbMusicTracks[wbTrackIndex].name;
  if (wbMusicEnabled && wbRunning && !wbPaused) {
    startWordBlasterMusic();
  }
}

function toggleWordBlasterMusic() {
  wbMusicEnabled = !wbMusicEnabled;
  const btn = document.getElementById('wb-bgm-btn');
  const miniBtn = document.getElementById('wb-mini-bgm-btn');

  btn.innerHTML = wbMusicEnabled
    ? `<i class="fa-solid fa-volume-high"></i> <span class="hidden sm:inline">Musik</span>`
    : `<i class="fa-solid fa-volume-xmark"></i> <span class="hidden sm:inline">Mute</span>`;

  if (miniBtn) {
    miniBtn.innerHTML = wbMusicEnabled
      ? `<i class="fa-solid fa-volume-high"></i>`
      : `<i class="fa-solid fa-volume-xmark text-slate-500"></i>`;
  }

  if (wbMusicEnabled && wbRunning && !wbPaused) startWordBlasterMusic();
  else stopWordBlasterMusic();
}

async function startWordBlasterMusic() {
  if (!wbMusicEnabled || typeof Tone === 'undefined') return;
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

      if (leadNote) wbLeadSynth.triggerAttackRelease(leadNote, "16n", time);
      if (bassNote) wbBassSynth.triggerAttackRelease(bassNote, "8n", time);
      if (step % 4 === 0) wbDrumSynth.triggerAttackRelease("C1", "16n", time);
      if (step % 2 === 1) wbHatSynth.triggerAttackRelease("32n", time);
    }, indices, "8n");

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
  const mode = document.getElementById('wb-speed-filter')?.value || 'normal';
  return mode === 'chill' ? 0.65 : mode === 'turbo' ? 1.25 : 0.88;
}

function buildWbWordDeck() {
  const track = document.getElementById('wb-track-filter')?.value || 'all';
  return shuffleArray(wbVocabBank.filter(item => track === 'all' || item.track === track));
}

function resizeWordBlasterCanvas() {
  const canvas = document.getElementById('wb-canvas');
  const wrapper = document.getElementById('wb-canvas-wrapper');
  if (!canvas || !wrapper) return;
  const dpr = window.devicePixelRatio || 1;
  const w = wrapper.clientWidth || 360;
  const h = wrapper.clientHeight || 240;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
}

function focusWordBlasterInput() {
  const inp = document.getElementById('wb-mobile-input');
  if (inp) inp.focus({ preventScroll: true });
}

function unlockWordBlasterTarget() {
  wbLockedEnemy = null;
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
  }

  const clueBanner = document.getElementById('wb-clue-banner');
  document.getElementById('wb-clue-text').textContent = `${target.word} = ${target.clue}`;
  clueBanner.classList.remove('hidden');
  clearTimeout(wbClueTimeout);
  wbClueTimeout = setTimeout(() => clueBanner.classList.add('hidden'), 2600);

  updateWordBlasterHUD();
  focusWordBlasterInput();
}

function handleWordBlasterMobileInput(inp) {
  const val = inp.value || '';
  if (!val) return;
  for (let i = 0; i < val.length; i++) handleWordBlasterLetter(val[i]);
  inp.value = '';
}

function updateWordBlasterHUD() {
  document.getElementById('wb-wave').textContent = wbWave;
  document.getElementById('wb-combo').textContent = wbCombo;
  document.getElementById('wb-score').textContent = wbScore;
  document.getElementById('wb-best').textContent = wbBestScore;
  document.getElementById('wb-emp-count').textContent = wbEmpCharges;

  const miniComboBadge = document.getElementById('wb-mini-combo-badge');
  if (miniComboBadge) {
    if (wbCombo > 1) miniComboBadge.classList.remove('hidden');
    else miniComboBadge.classList.add('hidden');
  }

  const empBtn = document.getElementById('wb-emp-btn');
  if (empBtn) empBtn.disabled = wbEmpCharges <= 0;

  const guideLabel = document.getElementById('wb-guide-label');
  const unlockBtn = document.getElementById('wb-unlock-btn');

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
  wbPaused = false;
  wbWave = 1; wbWaveSpawned = 0; wbWaveQuota = 5; wbScore = 0; wbCombo = 0; wbEmpCharges = 2;
  wbTotalKeys = 0; wbHitKeys = 0; wbWordsSolved = 0;
  wbCurrentRunId = createWordBlasterRunId();
  wbScoreSubmitted = false;
  wbScoreSubmitting = false;

  wbEnemies = []; wbLasers = []; wbParticles = []; wbShockwaves = []; wbFloatingTexts = [];
  wbLockedEnemy = null;
  wbWordDeck = buildWbWordDeck();

  syncHudDisplayMode(false);
  if (wbManualFsOverride !== true) {
    exitMobileFullscreenMode();
  }

  const submitStatus = document.getElementById('wb-score-submit-status');
  if (submitStatus) submitStatus.textContent = '';

  document.getElementById('wb-start-overlay').classList.remove('hidden');
  document.getElementById('wb-pause-overlay').classList.add('hidden');
  document.getElementById('wb-gameover-overlay').classList.add('hidden');
  document.getElementById('wb-clue-banner').classList.add('hidden');
  document.getElementById('wb-wave-banner').classList.add('hidden');
  document.getElementById('wb-score-toast-slot').innerHTML = '';
  document.getElementById('wb-canvas-wrapper').classList.remove('danger-glow');
  document.getElementById('wb-pause-btn').innerHTML = `<i class="fa-solid fa-pause text-[10px]"></i> <span>Jeda</span>`;
  updateWordBlasterHUD();

  resizeWordBlasterCanvas();
  const wrapper = document.getElementById('wb-canvas-wrapper');
  wbStars = Array.from({ length: 42 }, () => ({
    x: Math.random() * (wrapper.clientWidth || 360),
    y: Math.random() * (wrapper.clientHeight || 280),
    r: 0.7 + Math.random() * 1.6,
    speed: 14 + Math.random() * 28,
    alpha: 0.3 + Math.random() * 0.65
  }));
  renderWordBlasterScene();
}

function startWordBlasterGame() {
  resetWordBlasterSession();
  document.getElementById('wb-start-overlay').classList.add('hidden');

  if (wbManualFsOverride !== false && isMobileOrTouchDevice()) {
    enterMobileFullscreenMode();
  }

  syncHudDisplayMode(true);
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

function toggleWordBlasterPause() {
  if (!wbRunning) return;
  wbPaused = !wbPaused;
  const pauseBtn = document.getElementById('wb-pause-btn');
  const pauseOverlay = document.getElementById('wb-pause-overlay');

  if (wbPaused) {
    stopWordBlasterMusic();
    syncHudDisplayMode(false);
    const acc = wbTotalKeys > 0 ? Math.round((wbHitKeys / wbTotalKeys) * 100) : 100;
    document.getElementById('wb-pause-wave').textContent = wbWave;
    document.getElementById('wb-pause-score').textContent = wbScore;
    document.getElementById('wb-pause-acc').textContent = `${acc}%`;
    pauseBtn.innerHTML = `<i class="fa-solid fa-play text-emerald-300 text-[10px]"></i> <span>Lanjut</span>`;
    pauseOverlay.classList.remove('hidden');
  } else {
    if (wbManualFsOverride !== false && isMobileOrTouchDevice()) {
      enterMobileFullscreenMode();
    }
    syncHudDisplayMode(true);
    pauseBtn.innerHTML = `<i class="fa-solid fa-pause text-[10px]"></i> <span>Jeda</span>`;
    pauseOverlay.classList.add('hidden');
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
    wbScore += 25;
    if (wbScore > wbBestScore) { wbBestScore = wbScore; localStorage.setItem('kaura_wb_best', wbBestScore); }
    showScoreNotification(25, wbScore, 'EMP BLAST');
    spawnWbExplosionParticles(target.x, target.y, '#38BDF8', 26);
    wbShockwaves.push({ x: target.x, y: target.y, radius: 10, maxRadius: 110, life: 1.0, color: '#38BDF8' });
    wbFloatingTexts.push({ x: target.x, y: target.y - 10, text: '+25 EMP!', color: '#38BDF8', life: 1.0 });
    wbScreenShake = 6;
    playLaserShotSound(true, wbCombo);
    speakText(target.word, 0.95);
  }
  updateWordBlasterHUD();
  focusWordBlasterInput();
}

function spawnWordBlasterEnemy() {
  const width = document.getElementById('wb-canvas-wrapper').clientWidth || 360;
  if (wbWordDeck.length === 0) wbWordDeck = buildWbWordDeck();
  const item = wbWordDeck.pop();
  const margin = Math.min(72, Math.max(54, width * 0.18));
  const x = margin + Math.random() * Math.max(40, width - margin * 2);
  const baseSpeed = (18 + wbWave * 2.8) * getWbSpeedMultiplier();

  wbEnemies.push({
    word: item.word,
    clue: item.clue,
    answers: item.answers,
    activeAnswer: item.answers[0],
    typedCount: 0,
    x, y: -22,
    speed: baseSpeed,
    vx: (Math.random() - 0.5) * 10,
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
      x, y,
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
  const char = String(rawChar || '').toUpperCase();
  if (!/^[A-Z ]$/.test(char)) return;
  if (char === ' ' && (!wbLockedEnemy || !wbEnemies.includes(wbLockedEnemy))) return;

  wbTotalKeys += 1;
  const wrapper = document.getElementById('wb-canvas-wrapper');
  const shipX = (wrapper.clientWidth || 360) / 2;
  const shipY = (wrapper.clientHeight || 280) - 26;

  if (!wbLockedEnemy || !wbEnemies.includes(wbLockedEnemy)) {
    if (char === ' ') { wbTotalKeys -= 1; return; }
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
    } else if (char !== ' ' && wbLockedEnemy.activeAnswer[wbLockedEnemy.typedCount] === ' ') {
      const skipSpacePrefix = wbLockedEnemy.activeAnswer.slice(0, wbLockedEnemy.typedCount) + ' ' + char;
      const skipVariant = wbLockedEnemy.answers.find(ans => ans.startsWith(skipSpacePrefix));
      if (skipVariant) {
        wbLockedEnemy.activeAnswer = skipVariant;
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
      const pointsEarned = destroyed.activeAnswer.length * 15 + Math.min(50, wbCombo * 2);
      wbScore += pointsEarned;
      if (wbScore > wbBestScore) { wbBestScore = wbScore; localStorage.setItem('kaura_wb_best', wbBestScore); }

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

  const wrapper = document.getElementById('wb-canvas-wrapper');
  wrapper.classList.remove('danger-glow');

  const acc = wbTotalKeys > 0 ? Math.round((wbHitKeys / wbTotalKeys) * 100) : 100;
  document.getElementById('wb-gameover-word').textContent = `Kata "${killerEnemy.word}" berhasil menembus pertahananmu.`;
  document.getElementById('wb-end-score').textContent = wbScore;
  document.getElementById('wb-end-wave').textContent = wbWave;
  document.getElementById('wb-end-acc').textContent = `${acc}%`;

  const remainingList = [killerEnemy, ...wbEnemies.filter(e => e !== killerEnemy)];
  document.getElementById('wb-gameover-answer-list').innerHTML = remainingList.map(item => `
    <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/5">
      <span class="font-mono font-extrabold text-amber-300">${item.word}</span>
      <span class="font-bold text-emerald-300">${item.answers[0]}</span>
    </div>
  `).join('');

  // Submit score to Google Sheet & Leaderboard
  saveWordBlasterScore();

  document.getElementById('wb-gameover-overlay').classList.remove('hidden');
}

function wordBlasterLoop(now) {
  if (!wbRunning || wbPaused) return;
  const dt = Math.min(0.05, (now - wbLastFrameTime) / 1000);
  wbLastFrameTime = now;

  const wrapper = document.getElementById('wb-canvas-wrapper');
  const w = wrapper.clientWidth || 360;
  const h = wrapper.clientHeight || 280;
  const defenseLineY = h - 42;
  const shipY = h - 26;

  wbStars.forEach(s => {
    s.y += s.speed * dt;
    if (s.y > h) { s.y = 0; s.x = Math.random() * w; }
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

  for (const e of wbEnemies) {
    e.y += e.speed * dt;
    e.x += e.vx * dt;
    if (e.x < margin) { e.x = margin; e.vx = Math.abs(e.vx); }
    else if (e.x > w - margin) { e.x = w - margin; e.vx = -Math.abs(e.vx); }
    if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - 4.5 * dt);

    if (e.y > defenseLineY * 0.72) isAnyEnemyInDanger = true;

    if (e.y >= defenseLineY) {
      spawnWbExplosionParticles(w / 2, shipY, '#F43F5E', 28);
      wbScreenShake = 10;
      renderWordBlasterScene();
      triggerWordBlasterGameOver(e);
      return;
    }
  }

  if (isAnyEnemyInDanger) wrapper.classList.add('danger-glow');
  else wrapper.classList.remove('danger-glow');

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
  const canvas = document.getElementById('wb-canvas');
  const wrapper = document.getElementById('wb-canvas-wrapper');
  if (!canvas || !wrapper) return;
  const ctx = canvas.getContext('2d');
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

  // Starfield
  wbStars.forEach(s => {
    ctx.fillStyle = `rgba(226, 232, 240, ${s.alpha})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Defense Perimeter Line
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(12, defenseLineY);
  ctx.lineTo(w - 12, defenseLineY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Target Radar Guide Line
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

  // Lasers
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

  // Player Spaceship + Engine Thruster Flame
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

  // Falling Word Enemies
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
    ctx.beginPath();
    ctx.roundRect(e.x - boxW / 2, e.y - boxH / 2, boxW, boxH, 8);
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
      ctx.beginPath();
      ctx.roundRect(e.x - typedW / 2 - 5, e.y + 14, typedW + 10, 15, 5);
      ctx.fill();

      ctx.fillStyle = '#34D399';
      ctx.fillText(typedIndo, e.x - typedW / 2, e.y + 21.5);
    }
  });

  // Shockwaves
  wbShockwaves.forEach(sw => {
    ctx.strokeStyle = sw.color;
    ctx.globalAlpha = Math.max(0, sw.life * 0.7);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  // Explosion Particles
  wbParticles.forEach(p => {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // Floating Score Texts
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

window.retryWordBlasterScoreSave = saveWordBlasterScore;

window.addEventListener('keydown', e => {
  if (!wbRunning || wbPaused) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    unlockWordBlasterTarget();
    return;
  }
  if (document.activeElement?.id === 'wb-mobile-input') return;
  if (/^[a-zA-Z ]$/.test(e.key)) {
    e.preventDefault();
    handleWordBlasterLetter(e.key);
  }
});

window.addEventListener('resize', syncMobileViewportHeight);
window.addEventListener('DOMContentLoaded', () => {
  syncMobileViewportHeight();
  resetWordBlasterSession();
});
