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
    const SPRINT_SIZE = 10;
    const MAX_LIVES = 3;
    const SURVIVAL_TIME_SEC = 15;
    const QUICK_RECALL_LIMIT_MS = 6000;
    const AUTO_NEXT_MS = 3800;
    const BEST_SPRINT_KEY = 'kaura_adj_best_sprint';
    const BEST_SURVIVAL_KEY = 'kaura_adj_best_survival';
    const TOTAL_XP_KEY = 'kaura_adj_total_xp';

    // ================= DUEL MODE CONFIG =================
    const urlParams = new URLSearchParams(window.location.search);
    const isDuelMode = urlParams.get('mode') === 'duel' || urlParams.has('duelRoom');
    const duelRoom = urlParams.get('room') || urlParams.get('duelRoom') || '';
    const myRole = urlParams.get('role') || 'p2';
    const enemyRole = myRole === 'p1' ? 'p2' : 'p1';
    let duelSeed = Number(urlParams.get('seed')) || null;
    let rngState = duelSeed || 123456;
    let currentDuelRound = 1;

    function seededRandom() {
        rngState = (rngState * 9301 + 49297) % 233280;
        return rngState / 233280;
    }

    function nextRand() {
        return isDuelMode && duelSeed ? seededRandom() : Math.random();
    }
    // ====================================================

    const vocab = Array.isArray(window.adjectiveMatchData) ? window.adjectiveMatchData : [];
    const trackLabels = window.adjectiveMatchTracks || {
        all: 'All Tracks',
        villa: 'Villa & Housekeeping',
        dining: 'Pratiwi Dining',
        concierge: 'Guest Concierge'
    };

    // Game Mode: 'survival' (3 lives + 15s timer + endless) or 'sprint' (10-question practice)
    let playMode = 'survival';
    let selectedTrack = 'all';
    let selectedMode = 'mixed';
    let showIndonesian = localStorage.getItem('kaura_adj_show_id') === 'true';
    let isMuted = localStorage.getItem('kaura_adj_muted') === 'true';

    // Persistent Best Scores & All-Time Total XP
    const legacyBest = Number(localStorage.getItem('kaura_adj_best') || 0);
    let bestSprintScore = Number(localStorage.getItem(BEST_SPRINT_KEY) || 0);
    let bestSurvivalScore = Number(localStorage.getItem(BEST_SURVIVAL_KEY) || 0);
    let totalXP = Number(localStorage.getItem(TOTAL_XP_KEY) || legacyBest);

    // Run State
    let sprintQueue = [];       // Array of { item, isReview }
    let currentCard = null;     // { item, mode, correctValue, options, speechText, isReview }
    let sprintStep = 0;         // 1..10 in sprint, or 1..N in survival
    let lives = MAX_LIVES;
    let sprintScore = 0;
    let streak = 0;
    let sprintBestStreak = 0;
    let sprintCorrectCount = 0;
    let missedInSprint = new Map(); // id -> item
    let hasAnswered = false;
    let isRunOver = false;

    // Survival Question Countdown Timer
    let questionTimerId = null;
    let questionRemainingSec = SURVIVAL_TIME_SEC;

    // Leaderboard Run & Submission State
    let currentRunId = '';
    let scoreSubmissionId = 0;
    let scoreSubmitted = false;
    let scoreSubmitting = false;

    // Fair Decision Speed Timer & Assist Modifiers per Question
    let activeDecisionMs = 0;
    let decisionTimerLastStart = null;
    let speechPausedDecision = false;
    let usedIdHintOnCard = false;

    // Auto-Advance Countdown State
    let countdownInterval = null;
    let countdownPaused = false;
    let countdownRemaining = AUTO_NEXT_MS;
    let countdownLastTick = 0;

    // Audio & Speech State
    let sfxSynth = null;
    let preferredVoice = null;

    const byId = (id) => document.getElementById(id);
    const setText = (id, text) => {
        const el = byId(id);
        if (el) el.textContent = text;
    };

    function lockModeControlsForDuel() {
        if (!isDuelMode) return;

        // 1. Sembunyikan & nonaktifkan tombol Ganti Mode untuk HOST & TAMU
        document.querySelectorAll(
            '[onclick*="openAdjectiveModeModal"], [onclick*="selectAdjectivePlayMode"]'
        ).forEach(el => {
            el.style.display = 'none';
            el.disabled = true;
        });

        // 2. Kunci filter track & mode soal untuk tamu (p2)
        if (myRole !== 'p1') {
            document.querySelectorAll('.track-chip, .mode-seg').forEach(el => {
                el.disabled = true;
                el.style.pointerEvents = 'none';
                el.style.opacity = '0.6';
            });
        }
    }

    function initDuelListener() {
        if (!isDuelMode || !duelRoom) return;

        initDuelUI({
            myRole,
            onRematch: () => {
                if (myRole !== 'p1') return;
                hostRematchDuel(duelRoom, MAX_LIVES);
            },
            onChangeGame: (newGame) => {
                if (myRole !== 'p1') return;
                hostChangeDuelGame(duelRoom, newGame, MAX_LIVES);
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
                stopAutoAdvance();
                stopQuestionTimer();
                pauseDecisionTimer();
                isRunOver = true;
                hasAnswered = true;
                speechPausedDecision = false;
                byId('feedback-drawer')?.classList.add('hidden');
                byId('sprint-summary-modal')?.classList.add('hidden');
                byId('mode-select-modal')?.classList.add('hidden');
                showDuelResultModal(data, myRole);
            }

            // B. Host memilih Main Lagi (Rematch)
            if (data.status === 'playing' && (data.round || 1) > currentDuelRound) {
                currentDuelRound = data.round;
                if (data.seed) duelSeed = data.seed;
                hideDuelResultModal();
                startNewRun();
            }

            // C. Host memilih Ganti Game
            if (data.status === 'switching_game' && data.nextGameType) {
                const targetUrl = DUEL_GAMES[data.nextGameType]?.url;
                const currentPath = window.location.pathname;
                if (targetUrl) {
                    if (currentPath.endsWith(targetUrl)) {
                        if (myRole === 'p1') hostRematchDuel(duelRoom, MAX_LIVES);
                    } else {
                        window.location.href = `${targetUrl}?mode=duel&duelRoom=${duelRoom}&role=${myRole}&seed=${data.seed}`;
                    }
                }
            }
        }); // <-- pastikan penutup listenDuelRoom ini ada!
    }       // <-- pastikan penutup initDuelListener() ini ada!
    function createRunId() {
        return `adjmatch_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    }

    // =========================================================================
    // 1. UTILITIES: SHUFFLE, AUDIO UNLOCK, SPEECH & HAPTICS
    // =========================================================================
    function shuffle(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(nextRand() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function loadPreferredEnglishVoice() {
        if (!('speechSynthesis' in window)) return;
        const voices = window.speechSynthesis.getVoices();
        if (!voices || voices.length === 0) return;

        preferredVoice =
            voices.find(v => v.lang === 'en-US' && /Natural|Samantha|Google US English|Aria|Jenny/i.test(v.name)) ||
            voices.find(v => v.lang === 'en-GB' && /Natural|Daniel|Google UK English|Sonia/i.test(v.name)) ||
            voices.find(v => v.lang === 'en-US') ||
            voices.find(v => v.lang.startsWith('en')) ||
            null;
    }

    if ('speechSynthesis' in window) {
        loadPreferredEnglishVoice();
        window.speechSynthesis.onvoiceschanged = loadPreferredEnglishVoice;
    }

    function unlockMobileAudio() {
        try {
            if (typeof Tone !== 'undefined' && Tone.context && Tone.context.state !== 'running') {
                Tone.start();
            }
            if ('speechSynthesis' in window) {
                loadPreferredEnglishVoice();
            }
        } catch (e) {}
    }
    document.addEventListener('touchstart', unlockMobileAudio, { once: true, passive: true });
    document.addEventListener('click', unlockMobileAudio, { once: true });

    function triggerHaptic(pattern) {
        try {
            if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                navigator.vibrate(pattern);
            }
        } catch (e) {}
    }

    function playChime(isCorrect, isMilestone = false) {
        if (isMuted) return;
        try {
            if (typeof Tone === 'undefined') return;
            if (Tone.context.state !== 'running') Tone.start();
            if (!sfxSynth) {
                sfxSynth = new Tone.PolySynth(Tone.Synth, {
                    oscillator: { type: 'triangle' },
                    envelope: { attack: 0.01, decay: 0.14, sustain: 0.08, release: 0.25 }
                }).toDestination();
                sfxSynth.volume.value = -12;
            }
            const now = Tone.now() + 0.01;
            if (isCorrect) {
                sfxSynth.triggerAttackRelease('C5', '16n', now);
                sfxSynth.triggerAttackRelease('E5', '16n', now + 0.07);
                sfxSynth.triggerAttackRelease('G5', '16n', now + 0.14);
                if (isMilestone) {
                    sfxSynth.triggerAttackRelease('C6', '8n', now + 0.22);
                }
            } else {
                sfxSynth.triggerAttackRelease('E3', '16n', now);
                sfxSynth.triggerAttackRelease('C3', '8n', now + 0.09);
            }
        } catch (e) {}
    }

    function resumeDecisionAfterSpeech() {
        if (speechPausedDecision) {
            speechPausedDecision = false;
            if (!hasAnswered && !isRunOver && !usedIdHintOnCard) {
                resumeDecisionTimer();
            }
        }
    }

    function clearSpeakingIndicators() {
        document.querySelectorAll('.is-speaking').forEach(el => el.classList.remove('is-speaking'));
        resumeDecisionAfterSpeech();
    }

    function speakEnglish(text, rate = 0.95, btnId = null, pauseDecisionDuringSpeech = false) {
        if (isMuted || !('speechSynthesis' in window) || !text) return;
        const trimmed = String(text).trim();
        if (
            currentCard &&
            (trimmed === currentCard.item.clueId || trimmed === currentCard.item.exId)
        ) {
            return;
        }
        if (/^(ID:|Belum ada|Skor|Menyimpan|Suksma)/i.test(trimmed)) return;

        try {
            window.speechSynthesis.cancel();
            clearSpeakingIndicators();
            if (!preferredVoice) loadPreferredEnglishVoice();

            if (pauseDecisionDuringSpeech && !hasAnswered && !isRunOver) {
                pauseDecisionTimer();
                speechPausedDecision = true;
            }

            const utterance = new SpeechSynthesisUtterance(trimmed);
            utterance.lang = preferredVoice?.lang || 'en-US';
            if (preferredVoice) utterance.voice = preferredVoice;
            utterance.rate = rate;

            if (btnId) {
                const btnEl = byId(btnId);
                if (btnEl) btnEl.classList.add('is-speaking');
            }

            utterance.onend = clearSpeakingIndicators;
            utterance.onerror = clearSpeakingIndicators;
            window.speechSynthesis.speak(utterance);
        } catch (e) {
            clearSpeakingIndicators();
        }
    }

    function speakCurrentPrompt(rate = 0.95, btnId = null) {
        if (currentCard) {
            speakEnglish(currentCard.speechText, rate, btnId, true);
        }
    }

    function handleHearExampleClick() {
        if (!countdownPaused && countdownInterval) {
            pauseAutoAdvance();
        }
        if (currentCard) {
            speakEnglish(currentCard.item.ex, 0.95, null, false);
        }
    }

    function toggleMute() {
        isMuted = !isMuted;
        localStorage.setItem('kaura_adj_muted', String(isMuted));
        if (isMuted && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            clearSpeakingIndicators();
        }
        updateMuteUI();
    }

    function updateMuteUI() {
        const icon = byId('mute-icon');
        if (!icon) return;
        icon.className = isMuted ? 'fa-solid fa-volume-xmark text-white/50' : 'fa-solid fa-volume-high text-white';
    }

    // =========================================================================
    // 2. PLAY MODE MODAL, TRACK CHIPS & INDONESIAN CLUE TOGGLE
    // =========================================================================
    function openModeModal() {
        if (isDuelMode) return;
        stopAutoAdvance();
        stopQuestionTimer();
        isRunOver = true;
        speechPausedDecision = false;
        const summaryModal = byId('sprint-summary-modal');
        const feedbackDrawer = byId('feedback-drawer');
        const modeModal = byId('mode-select-modal');
        if (summaryModal) summaryModal.classList.add('hidden');
        if (feedbackDrawer) feedbackDrawer.classList.add('hidden');
        if (modeModal) modeModal.classList.remove('hidden');
    }

    function selectPlayMode(selected) {
        if (isDuelMode) return;
        playMode = selected === 'sprint' ? 'sprint' : 'survival';
        const modeModal = byId('mode-select-modal');
        if (modeModal) modeModal.classList.add('hidden');
        startNewRun();
    }

    function syncTrackChipsUI(track) {
        document.querySelectorAll('.track-chip').forEach(chip => {
            const active = chip.dataset.track === track;
            chip.className = active
                ? 'track-chip btn-touch shrink-0 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold bg-resort-emerald text-white shadow-2xs'
                : 'track-chip btn-touch shrink-0 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-white border border-stone-200 hover:border-resort-emerald text-stone-700';
        });
    }

    function selectTrack(track) {
        if (isDuelMode && myRole !== 'p1') return;
        selectedTrack = track;
        syncTrackChipsUI(track);

        const modeModal = byId('mode-select-modal');
        if (modeModal && !modeModal.classList.contains('hidden')) {
            return;
        }
        startNewRun();
    }

    function selectMode(mode) {
        if (isDuelMode && myRole !== 'p1') return;
        selectedMode = mode;
        document.querySelectorAll('.mode-seg').forEach(btn => {
            const active = btn.dataset.mode === mode;
            btn.className = active
                ? 'mode-seg btn-touch py-1.5 rounded-lg text-[11px] sm:text-xs font-extrabold bg-white text-resort-emerald shadow-2xs'
                : 'mode-seg btn-touch py-1.5 rounded-lg text-[11px] sm:text-xs font-bold text-stone-600 hover:text-resort-charcoal';
        });
        if (currentCard && !hasAnswered) {
            renderQuestionCard(currentCard.item, currentCard.isReview);
        }
    }

    function toggleIndonesianClue() {
        showIndonesian = !showIndonesian;
        localStorage.setItem('kaura_adj_show_id', String(showIndonesian));
        if (showIndonesian && !hasAnswered) {
            usedIdHintOnCard = true;
            pauseDecisionTimer();
        }
        applyIndonesianVisibility();
    }

    function applyIndonesianVisibility() {
        const idBox = byId('card-id-clue');
        const btn = byId('translate-clue-btn');
        const fbExId = byId('fb-example-id');
        if (!idBox || !btn || !fbExId) return;

        if (showIndonesian) {
            idBox.classList.remove('hidden');
            btn.className = 'btn-touch shrink-0 px-2.5 sm:px-3 py-1 rounded-full border border-amber-300 bg-amber-100 text-[10px] sm:text-[11px] font-extrabold text-amber-950 flex items-center gap-1.5 shadow-2xs';
            fbExId.classList.remove('hidden');
        } else {
            idBox.classList.add('hidden');
            btn.className = 'btn-touch shrink-0 px-2.5 sm:px-3 py-1 rounded-full border border-stone-200 bg-white text-[10px] sm:text-[11px] font-extrabold text-stone-600 flex items-center gap-1.5 shadow-2xs';
            fbExId.classList.add('hidden');
        }
    }

    // =========================================================================
    // 3. RUN QUEUE, LIVES & SURVIVAL TIMER ENGINE
    // =========================================================================
    function buildQueue(customItems = null) {
        const source =
            customItems && customItems.length > 0
                ? customItems
                : vocab.filter(item => selectedTrack === 'all' || item.track === selectedTrack);

        const pool = shuffle(source.length > 0 ? source : vocab);
        return pool.map(item => ({ item, isReview: false }));
    }

    function renderLives() {
        const pill = byId('hud-lives-pill');
        if (!pill) return;
        if (playMode !== 'survival') {
            pill.classList.add('hidden');
            pill.classList.remove('inline-flex');
            pill.innerHTML = '';
            return;
        }
        pill.classList.remove('hidden');
        pill.classList.add('inline-flex');
        pill.innerHTML = Array.from(
            { length: MAX_LIVES },
            (_, idx) => `<i class="fa-${idx < lives ? 'solid' : 'regular'} fa-heart"></i>`
        ).join('');
    }

    async function startNewRun(customItems = null) {
        stopAutoAdvance();
        stopQuestionTimer();
        speechPausedDecision = false;
        if (isDuelMode) {
            playMode = 'survival';
            if (duelSeed) rngState = duelSeed;
        }

        const modeModal = byId('mode-select-modal');
        const summaryModal = byId('sprint-summary-modal');
        const feedbackDrawer = byId('feedback-drawer');
        if (modeModal) modeModal.classList.add('hidden');
        if (summaryModal) summaryModal.classList.add('hidden');
        if (feedbackDrawer) feedbackDrawer.classList.add('hidden');

        if (!vocab.length) {
            setText('card-main-prompt', 'Belum ada kosakata game. Periksa js/adjective-match-data.js.');
            const grid = byId('options-grid');
            if (grid) grid.replaceChildren();
            return;
        }

        sprintQueue = buildQueue(customItems);
        sprintStep = 0;
        lives = MAX_LIVES;
        sprintScore = 0;
        streak = 0;
        sprintBestStreak = 0;
        sprintCorrectCount = 0;
        missedInSprint.clear();
        isRunOver = false;
        hasAnswered = true;

        currentRunId = createRunId();
        scoreSubmitted = false;
        scoreSubmitting = false;
        const statusEl = byId('score-submit-status');
        if (statusEl) statusEl.textContent = '';

        setText(
            'hud-playmode-subtitle',
            playMode === 'survival' ? 'Survival Mode • 3 Lives Challenge' : 'Shift Sprint • 10-Card Practice'
        );

        renderLives();
        updateHud();

        // Hitungan mundur hanya aktif di Duel Mode agar mode Normal langsung jalan
        if (isDuelMode) {
            await showDuelCountdown(3, `Ronde ${currentDuelRound} • Bersiap!`);
        }

        hasAnswered = false;
        advanceSprint();
    }

    function startMissedWordsSprint() {
        const missedItems = Array.from(missedInSprint.values());
        startNewRun(missedItems);
    }

    function updateHud() {
        const bestForMode = playMode === 'survival' ? bestSurvivalScore : bestSprintScore;
        setText('hud-streak', String(streak));
        setText('hud-sprint-score', String(sprintScore));
        setText('hud-best-sprint', String(bestForMode));
        setText('hud-total-xp', totalXP.toLocaleString());

        const timerText = byId('hud-timer-text');
        const progressBar = byId('hud-progress-bar');

        if (playMode === 'survival') {
            setText('hud-sprint-label', `Card #${Math.max(1, sprintStep)} • Solved ${sprintCorrectCount}`);
            if (timerText) {
                timerText.classList.remove('hidden');
                timerText.textContent = `${questionRemainingSec}s`;
            }
            if (progressBar) {
                const pct = Math.max(0, (questionRemainingSec / SURVIVAL_TIME_SEC) * 100);
                progressBar.style.width = `${pct}%`;
                progressBar.className =
                    questionRemainingSec <= 5
                        ? 'h-full bg-rose-400 rounded-full transition-all duration-200'
                        : 'h-full bg-gradient-to-r from-amber-300 to-amber-400 rounded-full transition-all duration-200';
            }
        } else {
            const displayStep = Math.min(Math.max(1, sprintStep), SPRINT_SIZE);
            setText('hud-sprint-label', `Question ${displayStep} of ${SPRINT_SIZE}`);
            if (timerText) timerText.classList.add('hidden');
            if (progressBar) {
                progressBar.style.width = `${(displayStep / SPRINT_SIZE) * 100}%`;
                progressBar.className = 'h-full bg-gradient-to-r from-amber-300 to-amber-400 rounded-full transition-all duration-300';
            }
        }
    }

    function stopQuestionTimer() {
        if (questionTimerId) {
            clearInterval(questionTimerId);
            questionTimerId = null;
        }
    }

    function startQuestionTimer() {
        stopQuestionTimer();
        if (playMode !== 'survival') return;

        questionRemainingSec = SURVIVAL_TIME_SEC;
        updateHud();

        questionTimerId = setInterval(() => {
            if (hasAnswered || isRunOver) return;
            questionRemainingSec -= 1;
            updateHud();

            if (questionRemainingSec <= 0) {
                stopQuestionTimer();
                handleSurvivalTimeout();
            }
        }, 1000);
    }

    function handleSurvivalTimeout() {
        if (hasAnswered || !currentCard || isRunOver) return;
        hasAnswered = true;
        speechPausedDecision = false;
        streak = 0;
        lives = Math.max(0, lives - 1);
        renderLives();
        updateHud();
        playChime(false);
        triggerHaptic([40, 50, 40]);

        if (isDuelMode && duelRoom) {
            updateDuelState(duelRoom, myRole, sprintScore, lives);
            if (lives <= 0) {
                saveSprintScore();
                return;
            }
        }

        const item = currentCard.item;
        missedInSprint.set(item.id, item);

        currentCard.options.forEach((opt, i) => {
            const btn = byId(`opt-btn-${i}`);
            if (!btn) return;
            btn.disabled = true;
            if (opt.value === currentCard.correctValue) {
                btn.className =
                    'min-h-[52px] sm:min-h-[58px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl border-2 border-resort-emerald bg-emerald-50 text-resort-emerald flex items-center justify-between gap-2 text-left font-extrabold';
            } else {
                btn.className =
                    'min-h-[52px] sm:min-h-[58px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl border-2 border-stone-200 bg-stone-50 opacity-45 flex items-center justify-between gap-2 text-left';
            }
        });

        showFeedbackPopup({
            isCorrect: false,
            customTitle: lives === 0 ? `Time's Up! Out of Lives` : `Time's Up! Answer: ${currentCard.correctValue}`,
            item,
            pts: 0,
            pills: []
        });
    }

    // =========================================================================
    // 4. FAIR DECISION TIMER & BALANCED SCORING ENGINE
    // =========================================================================
    function resetDecisionTimer() {
        activeDecisionMs = 0;
        decisionTimerLastStart = Date.now();
        speechPausedDecision = false;
    }

    function pauseDecisionTimer() {
        if (decisionTimerLastStart !== null) {
            activeDecisionMs += Date.now() - decisionTimerLastStart;
            decisionTimerLastStart = null;
        }
    }

    function resumeDecisionTimer() {
        if (decisionTimerLastStart === null && !hasAnswered && !isRunOver) {
            decisionTimerLastStart = Date.now();
        }
    }

    function getElapsedDecisionMs() {
        if (decisionTimerLastStart !== null) {
            return activeDecisionMs + (Date.now() - decisionTimerLastStart);
        }
        return activeDecisionMs;
    }

    function calculateQuestionPoints({ mode, isReview, usedHint, elapsedMs, newStreak }) {
        let basePts = 15;
        let baseLabel = mode === 'synonym' ? '+15 Synonym' : '+15 Opposite';
        if (isReview) {
            basePts = 8;
            baseLabel = '+8 Review Recovery';
        } else if (mode === 'context') {
            basePts = 22;
            baseLabel = '+22 Context';
        }

        const pills = [
            { label: baseLabel, style: 'bg-emerald-100/90 border-emerald-300 text-resort-emerald' }
        ];

        const streakBonus = Math.min(15, newStreak * 3);
        if (streakBonus > 0) {
            pills.push({
                label: `+${streakBonus} Streak (${newStreak}x)`,
                style: 'bg-amber-100/90 border-amber-300 text-amber-900'
            });
        }

        let quickBonus = 0;
        if (!usedHint && !isReview && elapsedMs <= QUICK_RECALL_LIMIT_MS) {
            quickBonus = 4;
            pills.push({
                label: `+4 Quick (${(elapsedMs / 1000).toFixed(1)}s)`,
                style: 'bg-sky-100/90 border-sky-300 text-sky-900'
            });
        } else if (usedHint) {
            pills.push({
                label: 'ID Hint Used',
                style: 'bg-stone-100 border-stone-300 text-stone-600'
            });
        }

        return {
            total: basePts + streakBonus + quickBonus,
            pills
        };
    }

    function showFloatingPoints(pts) {
        const anchor = byId('floating-pts-anchor');
        if (!anchor) return;
        const badge = document.createElement('div');
        badge.className = 'animate-float-score px-2 py-0.5 rounded-full bg-amber-300 text-resort-charcoal text-[10px] font-extrabold shadow-md whitespace-nowrap';
        badge.textContent = `+${pts} pts`;
        anchor.appendChild(badge);
        setTimeout(() => badge.remove(), 1400);
    }

    function buildDistinctOptions(item, activeMode, correctVal) {
        const forbidden = new Set([
            item.en.toLowerCase(),
            item.synEn.toLowerCase(),
            item.oppEn.toLowerCase(),
            correctVal.toLowerCase()
        ]);

        const sameTrack = shuffle(vocab.filter(x => x.track === item.track && x.id !== item.id));
        const otherTrack = shuffle(vocab.filter(x => x.track !== item.track));
        const candidates = [...sameTrack, ...otherTrack];

        const distractors = [];
        for (const cand of candidates) {
            const candidateWord = activeMode === 'synonym' ? cand.synEn : cand.en;
            if (!forbidden.has(candidateWord.toLowerCase())) {
                forbidden.add(candidateWord.toLowerCase());
                distractors.push({ label: candidateWord, value: candidateWord });
                if (distractors.length === 3) break;
            }
        }

        return shuffle([{ label: correctVal, value: correctVal }, ...distractors]);
    }

    function advanceSprint() {
        stopAutoAdvance();
        stopQuestionTimer();
        const drawer = byId('feedback-drawer');
        if (drawer) drawer.classList.add('hidden');

        if (playMode === 'survival' && lives <= 0) {
            if (!isDuelMode) openRunSummary();
            return;
        }

        if (playMode === 'sprint' && sprintStep >= SPRINT_SIZE) {
            openRunSummary();
            return;
        }

        if (sprintQueue.length === 0) {
            sprintQueue = buildQueue();
        }

        sprintStep += 1;
        const nextEntry = sprintQueue.shift();
        startQuestionTimer();
        updateHud();
        renderQuestionCard(nextEntry.item, nextEntry.isReview);
    }

    function renderQuestionCard(item, isReview = false) {
        hasAnswered = false;
        usedIdHintOnCard = showIndonesian;
        resetDecisionTimer();
        if (usedIdHintOnCard) pauseDecisionTimer();

        const reviewPill = byId('hud-review-pill');
        if (reviewPill) {
            if (isReview) reviewPill.classList.remove('hidden');
            else reviewPill.classList.add('hidden');
        }

        const modes = ['opposite', 'synonym', 'context'];
        const activeMode = selectedMode === 'mixed' ? modes[Math.floor(nextRand() * modes.length)] : selectedMode;

        setText('card-track-badge', trackLabels[item.track] || 'Hospitality');
        setText('card-id-text', item.clueId);

        const mainEl = byId('card-main-prompt');
        if (!mainEl) return;
        let correctValue = '';
        let speechText = item.en;

        if (activeMode === 'opposite') {
            setText('card-mode-badge', 'Opposite');
            setText('card-instruction', 'Choose the opposite (antonym) of:');
            mainEl.textContent = item.en;
            mainEl.className = 'font-serif font-bold text-3xl sm:text-4xl text-resort-charcoal leading-tight';
            setText('card-sub-clue', `(${item.clueEn})`);
            correctValue = item.oppEn;
            speechText = item.en;
        } else if (activeMode === 'synonym') {
            setText('card-mode-badge', 'Synonym');
            setText('card-instruction', 'Choose the word closest in meaning to:');
            mainEl.textContent = item.en;
            mainEl.className = 'font-serif font-bold text-3xl sm:text-4xl text-resort-charcoal leading-tight';
            setText('card-sub-clue', `(${item.clueEn})`);
            correctValue = item.synEn;
            speechText = item.en;
        } else {
            setText('card-mode-badge', 'Fill Blank');
            setText('card-instruction', 'Select the best adjective to complete the sentence:');
            mainEl.innerHTML = item.sentence.replace(
                '___',
                '<span id="inline-blank-slot" class="inline-flex items-center justify-center min-w-[78px] sm:min-w-[96px] px-2.5 py-0.5 mx-0.5 rounded-xl bg-amber-100 border-2 border-dashed border-resort-gold text-resort-gold font-sans font-extrabold text-base sm:text-xl align-baseline">[ ? ]</span>'
            );
            mainEl.className = 'font-serif font-semibold text-lg sm:text-2xl text-resort-charcoal leading-relaxed';
            setText('card-sub-clue', `Hint: ${item.clueEn}`);
            correctValue = item.en;
            speechText = item.sentence.replace('___', item.en);
        }

        const options = buildDistinctOptions(item, activeMode, correctValue);
        currentCard = { item, mode: activeMode, correctValue, options, speechText, isReview };

        applyIndonesianVisibility();

        const grid = byId('options-grid');
        if (!grid) return;
        grid.innerHTML = options
            .map(
                (opt, idx) => `
                <button
                    type="button"
                    id="opt-btn-${idx}"
                    onclick="selectAdjectiveOption(${idx})"
                    class="btn-touch option-card min-h-[52px] sm:min-h-[58px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl border-2 border-stone-200 bg-white flex items-center justify-between gap-2 text-left shadow-2xs"
                >
                    <span class="font-extrabold text-sm sm:text-lg text-resort-charcoal leading-tight truncate">${opt.label}</span>
                    <span class="px-2 h-6 sm:h-7 rounded-full sm:rounded-lg bg-resort-sand border border-stone-300 text-[11px] font-extrabold text-stone-500 flex items-center justify-center shrink-0">
                        <span class="sm:hidden">${String.fromCharCode(65 + idx)}</span>
                        <span class="hidden sm:inline font-mono">${String.fromCharCode(65 + idx)} / ${idx + 1}</span>
                    </span>
                </button>
            `
            )
            .join('');
    }

    function showFeedbackPopup({ isCorrect, customTitle = null, item, pts, pills }) {
        const drawer = byId('feedback-drawer');
        const statusTitle = byId('fb-status-title');
        const breakdownEl = byId('fb-score-breakdown');

        setText('fb-pair-badge', `${item.en} ≈ ${item.synEn} ↔ ${item.oppEn}`);
        setText('fb-example-en', `"${item.ex}"`);
        setText('fb-example-id', item.exId);

        const isFinishing =
            (playMode === 'survival' && lives <= 0) ||
            (playMode === 'sprint' && sprintStep >= SPRINT_SIZE);
        setText('next-cta-label', isFinishing ? (playMode === 'survival' ? 'See Game Over' : 'Finish Sprint') : 'Next Question');

        applyIndonesianVisibility();

        if (isCorrect) {
            if (breakdownEl) {
                breakdownEl.innerHTML =
                    pills
                        .map(
                            p =>
                                `<span class="px-2 py-0.5 rounded-full border text-[10px] sm:text-[11px] font-extrabold ${p.style}">${p.label}</span>`
                        )
                        .join('') +
                    `<span class="px-2 py-0.5 rounded-full bg-resort-emerald text-white text-[10px] sm:text-[11px] font-extrabold">= +${pts} pts</span>`;
                breakdownEl.classList.remove('hidden');
            }

            if (drawer) {
                drawer.className =
                    'fixed inset-x-0 bottom-0 sm:mx-auto sm:bottom-6 z-30 w-full sm:w-[92vw] sm:max-w-xl rounded-t-[2rem] sm:rounded-[1.75rem] border-t-2 sm:border-2 border-emerald-500 shadow-[0_-12px_36px_rgba(6,78,59,0.2)] sm:shadow-[0_20px_50px_rgba(6,78,59,0.25)] bg-emerald-50/95 backdrop-blur-md animate-sheet-up';
            }
            if (statusTitle) {
                statusTitle.className = 'font-extrabold text-base sm:text-lg text-resort-emerald flex items-center gap-1.5';
                statusTitle.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${customTitle || `Correct! (+${pts} pts)`}</span>`;
            }

            startAutoAdvance();
        } else {
            if (breakdownEl) {
                breakdownEl.classList.add('hidden');
                breakdownEl.innerHTML = '';
            }

            if (drawer) {
                drawer.className =
                    'fixed inset-x-0 bottom-0 sm:mx-auto sm:bottom-6 z-30 w-full sm:w-[92vw] sm:max-w-xl rounded-t-[2rem] sm:rounded-[1.75rem] border-t-2 sm:border-2 border-rose-500 shadow-[0_-12px_36px_rgba(190,18,60,0.2)] sm:shadow-[0_20px_50px_rgba(190,18,60,0.25)] bg-rose-50/95 backdrop-blur-md animate-sheet-up';
            }
            if (statusTitle) {
                statusTitle.className = 'font-extrabold text-base sm:text-lg text-rose-800 flex items-center gap-1.5';
                statusTitle.innerHTML = `<i class="fa-solid fa-circle-xmark"></i><span>${customTitle || `Answer: ${currentCard.correctValue}`}</span>`;
            }

            stopAutoAdvance();
            const fillEl = byId('next-countdown-fill');
            if (fillEl) fillEl.style.width = '0%';
        }

        if (drawer) drawer.classList.remove('hidden');
    }

    function handleOptionSelect(idx) {
        if (hasAnswered || !currentCard || !currentCard.options[idx] || isRunOver) return;
        stopQuestionTimer();
        pauseDecisionTimer();
        speechPausedDecision = false;
        const elapsedMs = getElapsedDecisionMs();
        hasAnswered = true;

        const chosen = currentCard.options[idx];
        const isCorrect = chosen.value === currentCard.correctValue;
        const item = currentCard.item;

        const blankSlot = byId('inline-blank-slot');
        if (blankSlot) {
            blankSlot.textContent = item.en;
            blankSlot.className = isCorrect
                ? 'animate-blank-snap inline-flex items-center justify-center px-2.5 py-0.5 mx-0.5 rounded-xl bg-emerald-100 border-2 border-resort-emerald text-resort-emerald font-sans font-extrabold text-base sm:text-xl align-baseline'
                : 'animate-blank-snap inline-flex items-center justify-center px-2.5 py-0.5 mx-0.5 rounded-xl bg-rose-100 border-2 border-rose-500 text-rose-800 font-sans font-extrabold text-base sm:text-xl align-baseline';
        }

        currentCard.options.forEach((opt, i) => {
            const btn = byId(`opt-btn-${i}`);
            if (!btn) return;
            btn.disabled = true;
            if (opt.value === currentCard.correctValue) {
                btn.className =
                    'min-h-[52px] sm:min-h-[58px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl border-2 border-resort-emerald bg-emerald-50 text-resort-emerald flex items-center justify-between gap-2 text-left font-extrabold';
            } else if (i === idx && !isCorrect) {
                btn.className =
                    'min-h-[52px] sm:min-h-[58px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl border-2 border-rose-400 bg-rose-50 text-rose-800 flex items-center justify-between gap-2 text-left animate-shake';
            } else {
                btn.className =
                    'min-h-[52px] sm:min-h-[58px] px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl border-2 border-stone-200 bg-stone-50 opacity-45 flex items-center justify-between gap-2 text-left';
            }
        });

        if (isCorrect) {
            if (currentCard.isReview) {
                missedInSprint.delete(item.id);
            }
            streak += 1;
            sprintCorrectCount += 1;
            if (streak > sprintBestStreak) sprintBestStreak = streak;

            const isMilestone = streak > 0 && streak % 5 === 0;
            const scoreResult = calculateQuestionPoints({
                mode: currentCard.mode,
                isReview: currentCard.isReview,
                usedHint: usedIdHintOnCard,
                elapsedMs,
                newStreak: streak
            });

            const pts = scoreResult.total;
            sprintScore += pts;
            totalXP += pts;
            localStorage.setItem(TOTAL_XP_KEY, String(totalXP));

            if (playMode === 'survival' && sprintScore > bestSurvivalScore) {
                bestSurvivalScore = sprintScore;
                localStorage.setItem(BEST_SURVIVAL_KEY, String(bestSurvivalScore));
            } else if (playMode === 'sprint' && sprintScore > bestSprintScore) {
                bestSprintScore = sprintScore;
                localStorage.setItem(BEST_SPRINT_KEY, String(bestSprintScore));
            }

            if (isDuelMode && duelRoom) {
                updateDuelState(duelRoom, myRole, sprintScore, lives);
            }

            updateHud();
            showFloatingPoints(pts);
            playChime(true, isMilestone);
            triggerHaptic(15);
            speakEnglish(item.ex, 0.95, null, false);

            showFeedbackPopup({
                isCorrect: true,
                item,
                pts,
                pills: scoreResult.pills
            });
        } else {
            streak = 0;
            playChime(false);
            triggerHaptic([30, 40, 30]);
            missedInSprint.set(item.id, item);

            if (playMode === 'survival') {
                lives = Math.max(0, lives - 1);
                renderLives();
                updateHud();

                if (isDuelMode && duelRoom) {
                    updateDuelState(duelRoom, myRole, sprintScore, lives);
                    if (lives <= 0) {
                        saveSprintScore();
                        return;
                    }
                }

                showFeedbackPopup({
                    isCorrect: false,
                    customTitle: lives === 0 ? `Out of Lives! Answer: ${currentCard.correctValue}` : `Wrong! -1 Life • Answer: ${currentCard.correctValue}`,
                    item,
                    pts: 0,
                    pills: []
                });
            } else {
                updateHud();
                const remainingSteps = SPRINT_SIZE - sprintStep;
                if (remainingSteps > 0) {
                    const insertPos = Math.min(2, sprintQueue.length);
                    sprintQueue.splice(insertPos, 0, { item, isReview: true });
                }
                showFeedbackPopup({
                    isCorrect: false,
                    item,
                    pts: 0,
                    pills: []
                });
            }
        }
    }

    // =========================================================================
    // 5. AUTO-ADVANCE VISUAL COUNTDOWN & PAUSE/RESUME
    // =========================================================================
    function stopAutoAdvance() {
        if (countdownInterval) {
            clearInterval(countdownInterval);
            countdownInterval = null;
        }
        countdownPaused = false;
        const pauseBtn = byId('btn-pause-timer');
        if (pauseBtn) pauseBtn.classList.add('hidden');
    }

    function startAutoAdvance() {
        stopAutoAdvance();
        countdownPaused = false;
        countdownRemaining = AUTO_NEXT_MS;
        countdownLastTick = Date.now();

        const fillEl = byId('next-countdown-fill');
        const pauseBtn = byId('btn-pause-timer');
        const pauseIcon = byId('pause-timer-icon');

        if (fillEl) fillEl.style.width = '100%';
        if (pauseBtn) pauseBtn.classList.remove('hidden');
        if (pauseIcon) pauseIcon.className = 'fa-solid fa-pause';

        countdownInterval = setInterval(() => {
            if (countdownPaused) return;
            const now = Date.now();
            countdownRemaining -= now - countdownLastTick;
            countdownLastTick = now;

            const pct = Math.max(0, (countdownRemaining / AUTO_NEXT_MS) * 100);
            if (fillEl) fillEl.style.width = `${pct}%`;

            if (countdownRemaining <= 0) {
                stopAutoAdvance();
                advanceSprint();
            }
        }, 40);
    }

    function pauseAutoAdvance() {
        if (!countdownInterval || countdownPaused) return;
        countdownPaused = true;
        const pauseIcon = byId('pause-timer-icon');
        if (pauseIcon) pauseIcon.className = 'fa-solid fa-play';
    }

    function resumeAutoAdvance() {
        if (!countdownInterval || !countdownPaused) return;
        countdownLastTick = Date.now();
        countdownPaused = false;
        const pauseIcon = byId('pause-timer-icon');
        if (pauseIcon) pauseIcon.className = 'fa-solid fa-pause';
    }

    function toggleAutoAdvancePause() {
        if (countdownPaused) resumeAutoAdvance();
        else pauseAutoAdvance();
    }

    // =========================================================================
    // 6. KAURA WEEKLY LEADERBOARD SUBMISSION
    // =========================================================================
    async function saveSprintScore() {
        const status = byId('score-submit-status');
        if (!status || scoreSubmitted || scoreSubmitting) return;

        if (sprintScore <= 0) {
            status.textContent = 'Skor 0 tidak dicatat ke leaderboard.';
            status.className = 'text-xs font-medium text-center text-stone-500';
            return;
        }

        const session = window.KAURA_AUTH && window.KAURA_AUTH.getSession();
        const apiUrl = window.KAURA_AUTH_CONFIG && window.KAURA_AUTH_CONFIG.apiUrl;

        if (!session || !session.token || !apiUrl) {
            status.textContent = 'Skor tersimpan secara lokal di perangkat ini.';
            status.className = 'text-xs font-medium text-center text-stone-500';
            return;
        }

        if (!currentRunId) currentRunId = createRunId();
        const runIdAtSubmit = currentRunId;
        const payload = {
            action: 'record_game_score',
            token: session.token,
            game_name: 'Adjective Match',
            mode: playMode,
            score: Math.round(sprintScore),
            solved: Math.round(sprintCorrectCount),
            run_id: runIdAtSubmit
        };

        scoreSubmitting = true;
        const submissionId = ++scoreSubmissionId;
        status.textContent = 'Menyimpan skor ke leaderboard...';
        status.className = 'text-xs font-medium text-center text-stone-500';

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error('Server skor tidak dapat dihubungi.');
            const result = await response.json();
            if (!result.success) throw new Error(result.message || 'Server belum menerima skor Adjective Match.');
            if (submissionId !== scoreSubmissionId || currentRunId !== runIdAtSubmit) return;

            scoreSubmitted = true;
            status.textContent = 'Skor berhasil disimpan untuk leaderboard mingguan.';
            status.className = 'text-xs font-semibold text-center text-emerald-700';
        } catch (error) {
            if (submissionId !== scoreSubmissionId || currentRunId !== runIdAtSubmit) return;
            status.innerHTML = `${error.message || 'Skor gagal disimpan.'} <button type="button" onclick="retryAdjectiveScoreSave()" class="underline font-bold ml-1">Coba lagi</button>`;
            status.className = 'text-xs font-medium text-center text-rose-700';
        } finally {
            if (submissionId === scoreSubmissionId) {
                scoreSubmitting = false;
            }
        }
    }

    // =========================================================================
    // 7. RUN SUMMARY / GAME OVER MODAL
    // =========================================================================
    function openRunSummary() {
        isRunOver = true;
        stopQuestionTimer();
        stopAutoAdvance();
        speechPausedDecision = false;

        const heroWrap = byId('sum-hero-icon-wrap');
        const heroIcon = byId('sum-hero-icon');
        const bonusValEl = byId('sum-bonus-val');
        const recordBadge = byId('sum-new-best-badge');

        let isNewRecord = false;

        if (playMode === 'survival') {
            if (heroWrap) heroWrap.className = 'w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 text-xl flex items-center justify-center mx-auto mb-1';
            if (heroIcon) heroIcon.className = 'fa-solid fa-heart-crack';
            setText('sum-kicker', 'Survival Mode • Game Over');
            setText('sum-title', 'Great Effort!');
            setText('sum-metric1-label', 'Solved');
            setText('sum-accuracy', `${sprintCorrectCount} cards`);
            setText('sum-bonus-kicker', 'Mode');
            if (bonusValEl) {
                bonusValEl.textContent = 'Survival (3 Lives)';
                bonusValEl.className = 'text-xs font-extrabold text-rose-700';
            }
            if (sprintScore > 0 && sprintScore >= bestSurvivalScore) {
                isNewRecord = true;
            }
        } else {
            if (heroWrap) heroWrap.className = 'w-12 h-12 rounded-2xl bg-amber-100 text-resort-gold text-xl flex items-center justify-center mx-auto mb-1';
            if (heroIcon) heroIcon.className = 'fa-solid fa-trophy';
            setText('sum-kicker', '10-Question Shift Sprint Complete');
            setText('sum-title', 'Suksma! Great Shift!');
            setText('sum-metric1-label', 'Accuracy');
            setText('sum-bonus-kicker', 'Completion Bonus');

            const accuracy = Math.round((sprintCorrectCount / SPRINT_SIZE) * 100);
            let completionBonus = 0;
            let bonusTierLabel = 'Keep Practicing';
            if (accuracy === 100) {
                completionBonus = 35;
                bonusTierLabel = 'Flawless 100%';
            } else if (accuracy >= 80) {
                completionBonus = 20;
                bonusTierLabel = `${accuracy}% High Accuracy`;
            }

            const prevBestSprint = bestSprintScore;
            sprintScore += completionBonus;
            totalXP += completionBonus;
            localStorage.setItem(TOTAL_XP_KEY, String(totalXP));

            if (sprintScore > bestSprintScore) {
                bestSprintScore = sprintScore;
                localStorage.setItem(BEST_SPRINT_KEY, String(bestSprintScore));
            }
            isNewRecord = sprintScore > 0 && sprintScore >= prevBestSprint && sprintScore === bestSprintScore;

            setText('sum-accuracy', `${accuracy}%`);
            if (bonusValEl) {
                if (completionBonus > 0) {
                    bonusValEl.textContent = `+${completionBonus} pts (${bonusTierLabel})`;
                    bonusValEl.className = 'text-xs font-extrabold text-resort-gold';
                } else {
                    bonusValEl.textContent = '+0 pts (<80%)';
                    bonusValEl.className = 'text-xs font-bold text-stone-400';
                }
            }
        }

        updateHud();
        setText('sum-points', `${sprintScore} pts`);
        setText('sum-streak', String(sprintBestStreak));
        setText('sum-total-xp', `${totalXP.toLocaleString()} XP`);

        if (recordBadge) {
            if (isNewRecord) recordBadge.classList.remove('hidden');
            else recordBadge.classList.add('hidden');
        }

        const missedArray = Array.from(missedInSprint.values());
        setText('sum-missed-count', `${missedArray.length} missed`);

        const listEl = byId('sum-missed-list');
        const practiceBtn = byId('btn-practice-missed');

        if (listEl && practiceBtn) {
            if (missedArray.length === 0) {
                practiceBtn.classList.add('hidden');
                listEl.innerHTML = `
                    <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center text-xs font-bold text-resort-emerald">
                        🌟 Flawless run! Zero words missed.
                    </div>
                `;
            } else {
                practiceBtn.classList.remove('hidden');
                listEl.innerHTML = missedArray
                    .map(
                        item => `
                        <div class="p-3 rounded-2xl bg-resort-sand border border-stone-200 flex items-center justify-between gap-2">
                            <div class="min-w-0">
                                <div class="font-extrabold text-sm text-resort-charcoal">
                                    ${item.en} <span class="text-xs font-semibold text-stone-500">(≈ ${item.synEn} / ↔ ${item.oppEn})</span>
                                </div>
                                <p class="text-[11px] text-stone-600 truncate">${item.clueEn}</p>
                            </div>
                            <button
                                type="button"
                                onclick="speakAdjectivePhrase('${item.en.replace(/'/g, "\\'")}. ${item.ex.replace(/'/g, "\\'")}')"
                                class="btn-touch w-9 h-9 rounded-full bg-resort-emerald text-white flex items-center justify-center shrink-0"
                                aria-label="Listen to ${item.en}"
                            >
                                <i class="fa-solid fa-volume-high text-xs"></i>
                            </button>
                        </div>
                    `
                    )
                    .join('');
            }
        }

        const summaryModal = byId('sprint-summary-modal');
        if (summaryModal) summaryModal.classList.remove('hidden');
        saveSprintScore();
    }

    // =========================================================================
    // 8. KEYBOARD-FIRST WORKSTATION SHORTCUTS & EXPORTS
    // =========================================================================
    document.addEventListener('keydown', e => {
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') {
            if (e.key === 'Escape') document.activeElement.blur();
            return;
        }

        const modeModal = byId('mode-select-modal');
        if (modeModal && !modeModal.classList.contains('hidden')) {
            if (e.key === '1') selectPlayMode('survival');
            else if (e.key === '2') selectPlayMode('sprint');
            return;
        }

        const summaryModal = byId('sprint-summary-modal');
        if (summaryModal && !summaryModal.classList.contains('hidden')) {
            if (e.key === 'Enter' || e.key === 'Escape') startNewRun();
            return;
        }

        const key = e.key.toLowerCase();

        if (e.code === 'Space' || key === 'r') {
            e.preventDefault();
            speakCurrentPrompt(0.95, 'btn-listen-normal');
            return;
        }
        if (key === 's') {
            e.preventDefault();
            speakCurrentPrompt(0.65, 'btn-listen-slow');
            return;
        }
        if (key === 'h') {
            e.preventDefault();
            toggleIndonesianClue();
            return;
        }

        if (!hasAnswered) {
            if (key === '1' || key === 'a') handleOptionSelect(0);
            else if (key === '2' || key === 'b') handleOptionSelect(1);
            else if (key === '3' || key === 'c') handleOptionSelect(2);
            else if (key === '4' || key === 'd') handleOptionSelect(3);
        } else if (key === 'enter' || e.key === 'ArrowRight') {
            e.preventDefault();
            advanceSprint();
        }
    });

    // Public Window Bindings
    window.openAdjectiveModeModal = openModeModal;
    window.selectAdjectivePlayMode = selectPlayMode;
    window.selectAdjectiveTrack = selectTrack;
    window.selectAdjectiveMode = selectMode;
    window.toggleAdjectiveIndonesianClue = toggleIndonesianClue;
    window.toggleAdjectiveMute = toggleMute;
    window.speakAdjectivePrompt = speakCurrentPrompt;
    window.hearAdjectiveExample = handleHearExampleClick;
    window.speakAdjectivePhrase = (phrase) => speakEnglish(phrase, 0.92, null, false);
    window.selectAdjectiveOption = handleOptionSelect;
    window.advanceAdjectiveSprint = advanceSprint;
    window.toggleAdjectiveAutoPause = toggleAutoAdvancePause;
    window.startAdjectiveSprint = () => startNewRun();
    window.startMissedAdjectiveSprint = startMissedWordsSprint;
    window.retryAdjectiveScoreSave = saveSprintScore;

    window.addEventListener('DOMContentLoaded', () => {
        updateMuteUI();
        applyIndonesianVisibility();
        if (isDuelMode && duelRoom) {
            initDuelListener();
            playMode = 'survival';
            startNewRun();
        } else {
            openModeModal();
        }
    });
})();
