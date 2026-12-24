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
    const BEST_KEY = 'kaura_sw_best';
    const MAX_SURVIVAL_LIVES = 3;
    const RECENT_HISTORY_LIMIT = 10;
    const vocab = Array.isArray(window.speedWordData) ? window.speedWordData : [];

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

    let swPool = [];
    let recentWords = [];
    let currentSwItem = null;
    let currentCleanWord = '';
    let wordElapsedSeconds = 0;
    let swHintCount = 0;

    let swStreak = 0;
    let swMaxStreak = 0;
    let swScore = 0;
    let swSolved = 0;
    let swBestScore = Number(localStorage.getItem(BEST_KEY) || 0);

    let swMode = 'timed60';
    let swTrack = 'all';
    let swTimeLimit = 60;
    let swTimeRemaining = 60;
    let swLives = MAX_SURVIVAL_LIVES;

    let swTimerInterval = null;
    let swTransitionTimeout = null;
    let swLocked = false;
    let swRevealedIndices = [];
    let sfxSynth = null;
    let currentRunId = '';
    let scoreSubmissionId = 0;
    let scoreSubmitted = false;
    let scoreSubmitting = false;

    const byId = (id) => document.getElementById(id);

    function lockModeControlsForDuel() {
        if (!isDuelMode) return;

        // Sembunyikan & nonaktifkan tombol Ganti Mode / Menu / Akhiri untuk HOST & TAMU
        const mobileMenuBtn = byId('sw-mobile-menu-btn');
        if (mobileMenuBtn) {
            mobileMenuBtn.style.display = 'none';
            mobileMenuBtn.disabled = true;
        }
        document.querySelectorAll(
            '[onclick*="resetSpeedWordSession"], [onclick*="endSpeedWordGame"], [onclick*="selectModeCard"], [onclick*="selectTimePill"]'
        ).forEach(el => {
            el.style.display = 'none';
            el.disabled = true;
        });

        // Kunci filter kategori untuk tamu (p2)
        if (myRole !== 'p1') {
            document.querySelectorAll('.track-pill').forEach(el => {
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
                hostRematchDuel(duelRoom, MAX_SURVIVAL_LIVES);
            },
            onChangeGame: (newGame) => {
                if (myRole !== 'p1') return;
                hostChangeDuelGame(duelRoom, newGame, MAX_SURVIVAL_LIVES);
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
                clearTransitionTimeout();
                stopSpeedWordTimer();
                swLocked = true;
                toggleClass('sw-life-modal', ['hidden']);
                toggleClass('sw-summary-overlay', ['hidden']);
                showDuelResultModal(data, myRole);
            }

            // B. Host memilih Main Lagi (Rematch)
            if (data.status === 'playing' && (data.round || 1) > currentDuelRound) {
                currentDuelRound = data.round;
                if (data.seed) duelSeed = data.seed;
                hideDuelResultModal();
                startSpeedWordRound(true);
            }

            // C. Host memilih Ganti Game
            if (data.status === 'switching_game' && data.nextGameType) {
                const targetUrl = DUEL_GAMES[data.nextGameType]?.url;
                const currentPath = window.location.pathname;
                if (targetUrl) {
                    if (currentPath.endsWith(targetUrl)) {
                        if (myRole === 'p1') hostRematchDuel(duelRoom, MAX_SURVIVAL_LIVES);
                    } else {
                        window.location.href = `${targetUrl}?mode=duel&duelRoom=${duelRoom}&role=${myRole}&seed=${data.seed}`;
                    }
                }
            }
        }); // <-- pastikan penutup listenDuelRoom ini ada!
    }       // <-- pastikan penutup initDuelListener() ini ada!
    function cleanWord(raw) {
        return String(raw || '').replace(/[^A-Za-z]/g, '').toUpperCase();
    }

    function getMaxRevealedLetters(wordLength) {
        if (wordLength > 5) return 3;
        if (wordLength === 5) return 2;
        return 1;
    }

    function setText(id, value) {
        const el = byId(id);
        if (el) el.textContent = String(value);
    }

    function setHtml(id, value) {
        const el = byId(id);
        if (el) el.innerHTML = value;
    }

    function toggleClass(id, addList = [], removeList = []) {
        const el = byId(id);
        if (!el) return;
        if (removeList.length) el.classList.remove(...removeList);
        if (addList.length) el.classList.add(...addList);
    }

    function createRunId() {
        return `speedword_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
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
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = rate;
        window.speechSynthesis.speak(u);
    }

    function speakModalWord() {
        if (currentCleanWord) speakText(currentCleanWord, 0.9);
    }

    function playSound(isCorrect) {
        (async () => {
            try {
                if (typeof Tone === 'undefined') return;
                if (Tone.context.state !== 'running') {
                    await Tone.start();
                }
                if (!sfxSynth) {
                    sfxSynth = new Tone.PolySynth(Tone.Synth).toDestination();
                    sfxSynth.volume.value = -14;
                }
                const now = Tone.now() + 0.01;
                if (isCorrect) {
                    sfxSynth.triggerAttackRelease('C5', '16n', now);
                    sfxSynth.triggerAttackRelease('E5', '16n', now + 0.08);
                    sfxSynth.triggerAttackRelease('G5', '16n', now + 0.16);
                } else {
                    sfxSynth.triggerAttackRelease('C3', '8n', now);
                }
            } catch (e) {}
        })();
    }

    function renderSurvivalLives(animateLost = false) {
        const container = byId('sw-life-bar-container');
        const heartsEl = byId('sw-life-hearts');
        if (!container || !heartsEl) return;

        if (swMode !== 'survival') {
            container.classList.add('hidden');
            container.classList.remove('flex');
            return;
        }

        container.classList.remove('hidden');
        container.classList.add('flex');

        let html = '';
        for (let i = 1; i <= MAX_SURVIVAL_LIVES; i++) {
            if (i <= swLives) {
                const pulseCls = (swLives === 1 && i === 1) ? 'animate-pulse' : '';
                html += `<i class="fa-solid fa-heart text-rose-500 ${pulseCls}"></i>`;
            } else {
                const breakCls = (animateLost && i === swLives + 1) ? 'animate-heart-break' : '';
                html += `<i class="fa-regular fa-heart text-stone-300 ${breakCls}"></i>`;
            }
        }
        heartsEl.innerHTML = html;
    }

    function handleSurvivalPenalty(reasonTitle, userWrongGuess = '') {
        if (!currentSwItem) return;
        swLocked = true;
        clearTransitionTimeout();
        stopSpeedWordTimer();
        playSound(false);

        swLives = Math.max(0, swLives - 1);
        swStreak = 0;
        setText('sw-streak', '0');
        renderSurvivalLives(true);

        if (isDuelMode && duelRoom) {
            updateDuelState(duelRoom, myRole, swScore, swLives);
        }

        if (swLives <= 0) {
            saveScoreIfApplicable();
            if (!isDuelMode) {
                const lastWordHtml = `
                    <span class="text-xs text-stone-500 block mb-1">${reasonTitle}</span>
                    Kata terakhir: <b class="text-resort-emerald font-mono text-base">${currentCleanWord}</b> (${currentSwItem.shortMeaning || ''})
                    <span class="block text-xs text-stone-500 mt-1">${currentSwItem.definition || ''}</span>
                `;
                showSpeedWordSummary('Semua Nyawa Habis!', 'Game Over • Survival', lastWordHtml);
            }
            return;
        }

        setText('sw-modal-reason', `${reasonTitle} • Sisa ${swLives} Nyawa`);

        let modalHeartsHtml = '';
        for (let i = 1; i <= MAX_SURVIVAL_LIVES; i++) {
            if (i <= swLives) {
                modalHeartsHtml += `<i class="fa-solid fa-heart text-rose-500 text-lg"></i>`;
            } else {
                modalHeartsHtml += `<i class="fa-regular fa-heart text-stone-300 text-lg"></i>`;
            }
        }
        setHtml('sw-modal-hearts', modalHeartsHtml);

        const guessBox = byId('sw-modal-user-guess-box');
        if (guessBox) {
            if (userWrongGuess) {
                setText('sw-modal-user-guess', userWrongGuess);
                guessBox.classList.remove('hidden');
            } else {
                guessBox.classList.add('hidden');
            }
        }

        setText('sw-modal-word', currentCleanWord);
        setText('sw-modal-meaning', currentSwItem.shortMeaning || '');
        setText('sw-modal-definition', currentSwItem.definition || '');

        toggleClass('sw-life-modal', [], ['hidden']);
        speakText(currentCleanWord, 0.9);
        setTimeout(() => byId('sw-modal-continue-btn')?.focus(), 80);
    }

    function closeLifeLostModal() {
        const modal = byId('sw-life-modal');
        if (!modal || modal.classList.contains('hidden')) return;
        toggleClass('sw-life-modal', ['hidden']);
        if (swMode === 'survival' && swLives <= 0) return;
        startSpeedWordRound(false);
    }

    function selectModeCard(mode) {
        if (isDuelMode) return;
        swMode = mode;
        document.querySelectorAll('.mode-card').forEach(el => {
            el.classList.remove('border-resort-emerald', 'bg-emerald-50/60', 'ring-2', 'ring-emerald-200/70');
            el.classList.add('border-stone-200', 'bg-white');
        });
        const activeCard = byId(`mode-card-${mode}`);
        if (activeCard) {
            activeCard.classList.remove('border-stone-200', 'bg-white');
            activeCard.classList.add('border-resort-emerald', 'bg-emerald-50/60', 'ring-2', 'ring-emerald-200/70');
        }

        if (mode === 'timed60') selectTimePill(60);
        else if (mode === 'perword') selectTimePill(20);
        else if (mode === 'survival') selectTimePill(15);
    }

    function selectTrackPill(track) {
        if (isDuelMode && myRole !== 'p1') return;
        swTrack = track;
        document.querySelectorAll('.track-pill').forEach(el => {
            el.classList.remove('border-resort-emerald', 'bg-emerald-50', 'text-resort-emerald');
            el.classList.add('border-stone-200', 'bg-white', 'text-stone-600');
        });
        const activePill = byId(`track-pill-${track}`);
        if (activePill) {
            activePill.classList.remove('border-stone-200', 'bg-white', 'text-stone-600');
            activePill.classList.add('border-resort-emerald', 'bg-emerald-50', 'text-resort-emerald');
        }
    }

    function selectTimePill(seconds) {
        if (isDuelMode) return;
        swTimeLimit = seconds;
        swTimeRemaining = seconds;
        document.querySelectorAll('.time-pill').forEach(el => {
            el.classList.remove('border-resort-emerald', 'bg-emerald-50', 'text-resort-emerald');
            el.classList.add('border-stone-200', 'bg-white', 'text-stone-600');
        });
        const activePill = byId(`time-pill-${seconds}`);
        if (activePill) {
            activePill.classList.remove('border-stone-200', 'bg-white', 'text-stone-600');
            activePill.classList.add('border-resort-emerald', 'bg-emerald-50', 'text-resort-emerald');
        }
    }

    function buildSpeedWordPool() {
        const filtered = vocab.filter(item => {
            const matchesTrack = swTrack === 'all' || item.track === swTrack;
            return matchesTrack && cleanWord(item.word).length >= 2;
        });

        const fresh = filtered.filter(item => !recentWords.includes(cleanWord(item.word)));
        return shuffleArray(fresh.length >= 3 ? fresh : filtered);
    }

    function stopSpeedWordTimer() {
        if (swTimerInterval) {
            clearInterval(swTimerInterval);
            swTimerInterval = null;
        }
    }

    function clearTransitionTimeout() {
        if (swTransitionTimeout) {
            clearTimeout(swTransitionTimeout);
            swTransitionTimeout = null;
        }
    }

    function scheduleRoundTransition(delayMs, callback) {
        clearTransitionTimeout();
        swTransitionTimeout = setTimeout(() => {
            swTransitionTimeout = null;
            callback();
        }, delayMs);
    }

    function updateSpeedWordModeBadge() {
        if (swMode === 'survival') setText('sw-time-badge', `Survival • ${swTimeLimit}s/kata`);
        else if (swMode === 'timed60') setText('sw-time-badge', `Timed Rush • ${swTimeLimit}s`);
        else setText('sw-time-badge', `Per Kata • ${swTimeLimit}s`);
    }

    function resetSpeedWordSession() {
        if (isDuelMode) return;
        clearTransitionTimeout();
        stopSpeedWordTimer();
        recentWords = [];
        swPool = buildSpeedWordPool();
        currentSwItem = null;
        currentCleanWord = '';
        wordElapsedSeconds = 0;
        swHintCount = 0;

        swStreak = 0;
        swMaxStreak = 0;
        swScore = 0;
        swSolved = 0;
        swLives = MAX_SURVIVAL_LIVES;
        currentRunId = '';
        swLocked = false;
        scoreSubmitted = false;
        scoreSubmitting = false;
        swTimeRemaining = swTimeLimit;

        setText('sw-streak', '0');
        setText('sw-score', '0');
        setText('sw-best-score', swBestScore);
        setText('sw-score-submit-status', '');
        updateSpeedWordModeBadge();

        toggleClass('sw-start-overlay', [], ['hidden']);
        toggleClass('sw-summary-overlay', ['hidden']);
        toggleClass('sw-play-area', ['hidden']);
        toggleClass('sw-feedback', ['hidden']);
        toggleClass('sw-mobile-menu-btn', ['hidden']);
        toggleClass('sw-life-modal', ['hidden']);

        if (!vocab.length) {
            setText('sw-definition', 'Belum ada kosakata game. Periksa js/speed-word-data.js.');
        }
    }

    function endSpeedWordGame() {
        if (isDuelMode) return;
        clearTransitionTimeout();
        stopSpeedWordTimer();
        if (!currentSwItem && swScore === 0 && swSolved === 0) {
            resetSpeedWordSession();
            return;
        }

        const lastWordHtml = currentSwItem
            ? `Diakhiri oleh pemain • Kata terakhir: <b class="text-resort-emerald font-mono">${currentCleanWord}</b> (${currentSwItem.shortMeaning || ''})`
            : 'Permainan diakhiri lebih awal oleh pemain.';

        showSpeedWordSummary('Ronde Diakhiri', 'Ringkasan Permainan', lastWordHtml);
    }

    function getSpeedWordDifficultyLevel() {
        if (swStreak < 3) return { label: 'Level 1 • Pemula', minLen: 3, maxLen: 6, badgeClass: 'text-emerald-800 bg-emerald-100/80 border-emerald-300' };
        if (swStreak < 6) return { label: 'Level 2 • Dasar', minLen: 5, maxLen: 8, badgeClass: 'text-teal-800 bg-teal-100/80 border-teal-300' };
        return { label: 'Level 3 • Mahir', minLen: 6, maxLen: 16, badgeClass: 'text-amber-900 bg-amber-100 border-amber-300' };
    }

    function renderSpeedWordMask() {
        if (!currentSwItem || !currentCleanWord) return;
        const chars = currentCleanWord.split('');
        const typedRaw = cleanWord(byId('sw-input')?.value || '');
        const boxesEl = byId('sw-letter-boxes');
        setText('sw-word-len-badge', `${chars.length} Huruf`);
        if (!boxesEl) return;

        let sizeCls = 'w-8 h-10 sm:w-10 sm:h-12 text-sm sm:text-base rounded-xl';
        if (chars.length >= 11) {
            sizeCls = 'w-5 h-7 sm:w-8 sm:h-10 text-[11px] sm:text-sm rounded-md sm:rounded-lg';
        } else if (chars.length >= 8) {
            sizeCls = 'w-6 h-8 sm:w-9 sm:h-11 text-xs sm:text-base rounded-lg sm:rounded-xl';
        }

        boxesEl.innerHTML = chars.map((ch, idx) => {
            const isRevealed = swRevealedIndices.includes(idx);
            const typedChar = typedRaw[idx] || '';
            const displayChar = typedChar || (isRevealed ? ch : '');

            if (typedChar) {
                return `<span class="${sizeCls} bg-resort-emerald text-white font-mono font-extrabold flex items-center justify-center border border-emerald-900 shadow-xs transition-all">${displayChar}</span>`;
            }
            if (isRevealed) {
                return `<span class="${sizeCls} bg-amber-100 text-amber-950 font-mono font-extrabold flex items-center justify-center border border-amber-300 transition-all">${displayChar}</span>`;
            }
            return `<span class="${sizeCls} bg-white text-stone-300 font-mono font-bold flex items-center justify-center border-2 border-stone-300 transition-all">•</span>`;
        }).join('');
    }

    function handleSpeedWordTyping() {
        const inputEl = byId('sw-input');
        if (inputEl && currentCleanWord && inputEl.value.length > currentCleanWord.length) {
            inputEl.value = inputEl.value.slice(0, currentCleanWord.length);
        }
        renderSpeedWordMask();
        if (swLocked || !currentSwItem) return;

        const typedGuess = cleanWord(inputEl?.value || '');
        if (typedGuess.length === currentCleanWord.length && typedGuess === currentCleanWord) {
            submitSpeedWordAnswer();
        }
    }

    async function startSpeedWordRound(isNewSession = false) {
        clearTransitionTimeout();
        if (isNewSession) {
            if (isDuelMode) {
                swMode = 'survival';
                swTimeLimit = 15;
                swTimeRemaining = 15;
                if (duelSeed) rngState = duelSeed;
            }
            recentWords = [];
            swStreak = 0;
            swMaxStreak = 0;
            swScore = 0;
            swSolved = 0;
            swLives = MAX_SURVIVAL_LIVES;
            currentRunId = createRunId();
            scoreSubmitted = false;
            scoreSubmitting = false;
            swTimeRemaining = swTimeLimit;
            swPool = buildSpeedWordPool();
            setText('sw-streak', '0');
            setText('sw-score', '0');
            setText('sw-score-submit-status', '');
            updateSpeedWordModeBadge();
        }
        renderSurvivalLives(false);
        if (swPool.length === 0) swPool = buildSpeedWordPool();
        if (!swPool.length) {
            toggleClass('sw-start-overlay', ['hidden']);
            toggleClass('sw-summary-overlay', ['hidden']);
            toggleClass('sw-play-area', [], ['hidden']);
            setText('sw-definition', 'Belum ada kosakata untuk filter ini.');
            return;
        }

        const diff = getSpeedWordDifficultyLevel();
        const lvlBadge = byId('sw-level-badge');
        if (lvlBadge) {
            lvlBadge.textContent = diff.label;
            lvlBadge.className = `text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${diff.badgeClass}`;
        }

        let pickIdx = swPool.findIndex(item => {
            const w = cleanWord(item.word);
            return w.length >= diff.minLen && w.length <= diff.maxLen;
        });
        if (pickIdx === -1) pickIdx = 0;
        currentSwItem = swPool.splice(pickIdx, 1)[0];
        currentCleanWord = cleanWord(currentSwItem.word);
        wordElapsedSeconds = 0;
        swHintCount = 0;

        recentWords.push(currentCleanWord);
        if (recentWords.length > RECENT_HISTORY_LIMIT) {
            recentWords.shift();
        }

        swLocked = true;
        const maxInitialReveals = getMaxRevealedLetters(currentCleanWord.length);
        swRevealedIndices = maxInitialReveals >= 1 ? [0] : [];

        toggleClass('sw-start-overlay', ['hidden']);
        toggleClass('sw-summary-overlay', ['hidden']);
        toggleClass('sw-play-area', [], ['hidden']);
        toggleClass('sw-feedback', ['hidden']);
        if (!isDuelMode) {
            toggleClass('sw-mobile-menu-btn', [], ['hidden']);
        }

        setText('sw-cat-badge', currentSwItem.category || 'Umum');
        setText('sw-first-letter', currentCleanWord[0] || '?');
        setText('sw-definition', currentSwItem.definition || '');

        const inputEl = byId('sw-input');
        if (inputEl) {
            inputEl.value = '';
            inputEl.maxLength = currentCleanWord.length;
        }
        renderSpeedWordMask();

        if (isNewSession && isDuelMode) {
            await showDuelCountdown(3, `Ronde ${currentDuelRound} • Bersiap!`);
        }

        swLocked = false;
        if (isNewSession || swMode !== 'timed60') swTimeRemaining = swTimeLimit;
        startSpeedWordTimer(false);
        setTimeout(() => inputEl?.focus(), 80);
    }

    function startSpeedWordTimer(keepCurrentRemaining = false) {
        stopSpeedWordTimer();
        if (!keepCurrentRemaining && swMode !== 'timed60') swTimeRemaining = swTimeLimit;
        if (keepCurrentRemaining && swTimeRemaining <= 0) {
            handleSpeedWordTimeout();
            return;
        }

        const timerText = byId('sw-timer-text');
        const timerBar = byId('sw-timer-bar');

        swTimerInterval = setInterval(() => {
            if (swLocked) return;
            swTimeRemaining = Math.max(0, swTimeRemaining - 0.1);
            wordElapsedSeconds += 0.1;

            const pct = Math.min(100, Math.round((swTimeRemaining / swTimeLimit) * 100));
            if (timerText) {
                timerText.textContent = `${swTimeRemaining.toFixed(1)}s`;
                timerText.className = pct <= 25
                    ? 'font-mono text-sm sm:text-base font-extrabold text-rose-600 animate-pulse'
                    : 'font-mono text-sm sm:text-base font-extrabold text-resort-emerald';
            }
            if (timerBar) {
                timerBar.style.width = `${pct}%`;
                timerBar.className = pct <= 25
                    ? 'h-full bg-rose-500 rounded-full transition-all duration-100'
                    : pct <= 50
                        ? 'h-full bg-amber-400 rounded-full transition-all duration-100'
                        : 'h-full bg-resort-emerald rounded-full transition-all duration-100';
            }

            if (swTimeRemaining <= 0) handleSpeedWordTimeout();
        }, 100);
    }

    async function saveScoreIfApplicable() {
        const status = byId('sw-score-submit-status');
        if (scoreSubmitted || scoreSubmitting) return;

        if (swScore <= 0) {
            if (status) {
                status.textContent = 'Skor 0 tidak dicatat ke leaderboard.';
                status.className = 'text-xs text-stone-500';
            }
            return;
        }

        const session = window.KAURA_AUTH && window.KAURA_AUTH.getSession();
        const apiUrl = window.KAURA_AUTH_CONFIG && window.KAURA_AUTH_CONFIG.apiUrl;

        if (!session || !session.token || !apiUrl) {
            if (status) {
                status.textContent = 'Skor tidak dapat disimpan: sesi login atau URL server tidak tersedia.';
                status.className = 'text-xs text-rose-700';
            }
            return;
        }

        if (!currentRunId) currentRunId = createRunId();
        const runIdAtSubmit = currentRunId;
        const payload = {
            action: 'record_game_score',
            token: session.token,
            game_name: 'Speed Word',
            mode: swMode,
            score: Math.round(swScore),
            solved: Math.round(swSolved),
            run_id: runIdAtSubmit
        };

        scoreSubmitting = true;
        const submissionId = ++scoreSubmissionId;
        if (status) {
            status.textContent = 'Menyimpan skor ke leaderboard...';
            status.className = 'text-xs text-stone-500';
        }

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });
            if (!response.ok) throw new Error('Server skor tidak dapat dihubungi.');
            const result = await response.json();
            if (!result.success) throw new Error(result.message || 'Server belum menerima skor Speed Word.');
            if (submissionId !== scoreSubmissionId || currentRunId !== runIdAtSubmit) return;

            scoreSubmitted = true;
            if (status) {
                status.textContent = 'Skor berhasil disimpan untuk leaderboard mingguan.';
                status.className = 'text-xs text-emerald-700';
            }
        } catch (error) {
            if (submissionId !== scoreSubmissionId || currentRunId !== runIdAtSubmit) return;
            if (status) {
                status.innerHTML = `${error.message || 'Skor gagal disimpan.'} <button type="button" onclick="retrySpeedWordScoreSave()" class="underline font-bold ml-1">Coba lagi</button>`;
                status.className = 'text-xs text-rose-700';
            }
        } finally {
            if (submissionId === scoreSubmissionId) {
                scoreSubmitting = false;
            }
        }
    }

    function showSpeedWordSummary(badgeText, titleText, lastWordHtml) {
        clearTransitionTimeout();
        stopSpeedWordTimer();
        if (swScore > swBestScore) {
            swBestScore = swScore;
            localStorage.setItem(BEST_KEY, String(swBestScore));
        }
        setText('sw-best-score', swBestScore);
        setText('sw-summary-badge', badgeText);
        setText('sw-summary-title', titleText);
        setHtml('sw-summary-lastword', lastWordHtml);
        setText('sw-sum-score', swScore);
        setText('sw-sum-streak', swMaxStreak);
        setText('sw-sum-best', swBestScore);

        toggleClass('sw-life-modal', ['hidden']);
        toggleClass('sw-start-overlay', ['hidden']);
        toggleClass('sw-play-area', ['hidden']);
        toggleClass('sw-mobile-menu-btn', ['hidden']);
        toggleClass('sw-summary-overlay', [], ['hidden']);
        saveScoreIfApplicable();
    }

    function handleSpeedWordTimeout() {
        if (!currentSwItem || swLocked) return;

        if (swMode === 'survival') {
            handleSurvivalPenalty('Waktu Habis!');
            return;
        }

        swLocked = true;
        clearTransitionTimeout();
        stopSpeedWordTimer();
        playSound(false);

        const targetWord = currentCleanWord;
        const meaning = currentSwItem.shortMeaning || '';

        if (swMode === 'timed60') {
            showSpeedWordSummary('Waktu Habis!', 'Ronde Timed Rush Selesai', `Kata terakhir: <b>${targetWord}</b> (${meaning})`);
            return;
        }

        swStreak = 0;
        setText('sw-streak', '0');
        const fb = byId('sw-feedback');
        if (fb) {
            fb.className = 'p-3 rounded-2xl text-center font-bold text-xs sm:text-sm bg-rose-50 text-rose-800 border border-rose-200 animate-pop-in';
            fb.innerHTML = `<i class="fa-solid fa-clock mr-1"></i> Waktu habis! Jawabannya adalah <b>${targetWord}</b> (${meaning}).`;
            fb.classList.remove('hidden');
        }
        scheduleRoundTransition(1700, () => startSpeedWordRound(false));
    }

    function getModePointMultiplier() {
        if (swMode === 'survival') return 1.15;
        return 1.0;
    }

    function getNormalizedSpeedBonus(maxSpeedBonus = 18) {
        if (swMode === 'timed60') {
            const fastWindow = 15;
            const clampedElapsed = Math.min(fastWindow, Math.max(0, wordElapsedSeconds));
            const ratio = Math.max(0, (fastWindow - clampedElapsed) / fastWindow);
            return Math.round(ratio * maxSpeedBonus);
        }

        const limit = Math.max(1, Number(swTimeLimit) || 1);
        const ratio = Math.max(0, Math.min(1, swTimeRemaining / limit));
        return Math.round(ratio * maxSpeedBonus);
    }

    function calculatePointsForWord(wordLength) {
        const safeLen = Math.max(1, Number(wordLength) || 0);
        const base = safeLen * 8;
        const streakBonus = Math.min(swStreak, 8) * 5;
        const speedBonus = getNormalizedSpeedBonus(18);
        const modeMultiplier = getModePointMultiplier();
        const hintPenaltyFactor = Math.max(0.45, 1 - (swHintCount * 0.15));

        const rawPoints = (base + streakBonus + speedBonus) * modeMultiplier * hintPenaltyFactor;
        return Math.max(safeLen * 3, Math.round(rawPoints));
    }

    function completeWordSuccess(targetWord) {
        swLocked = true;
        clearTransitionTimeout();
        if (swMode !== 'timed60') stopSpeedWordTimer();
        playSound(true);
        speakText(targetWord, 0.95);

        swSolved += 1;
        swStreak += 1;
        if (swStreak > swMaxStreak) swMaxStreak = swStreak;

        const points = calculatePointsForWord(targetWord.length);
        swScore += points;
        if (swScore > swBestScore) {
            swBestScore = swScore;
            localStorage.setItem(BEST_KEY, String(swBestScore));
        }

        if (isDuelMode && duelRoom) {
            updateDuelState(duelRoom, myRole, swScore, swLives);
        }

        setText('sw-streak', swStreak);
        setText('sw-score', swScore);
        setText('sw-best-score', swBestScore);

        const fb = byId('sw-feedback');
        if (fb) {
            fb.className = 'p-3 rounded-2xl text-center font-bold text-xs sm:text-sm bg-emerald-50 text-resort-emerald border border-emerald-200 animate-pop-in';
            fb.innerHTML = `<i class="fa-solid fa-circle-check mr-1"></i> Tepat! <b>${targetWord}</b> (+${points} poin)`;
            fb.classList.remove('hidden');
        }

        scheduleRoundTransition(700, () => {
            if (swMode === 'timed60' && swTimeRemaining <= 0) return;
            startSpeedWordRound(false);
        });
    }

    function submitSpeedWordAnswer() {
        if (swLocked || !currentSwItem) return;
        const inputEl = byId('sw-input');
        const guess = cleanWord(inputEl?.value || '');
        if (!guess) return;

        const targetWord = currentCleanWord;
        const fb = byId('sw-feedback');

        if (guess === targetWord) {
            completeWordSuccess(targetWord);
        } else if (inputEl) {
            inputEl.classList.add('animate-shake', 'border-rose-400');
            setTimeout(() => inputEl.classList.remove('animate-shake', 'border-rose-400'), 380);

            if (swMode === 'survival') {
                handleSurvivalPenalty('Jawaban Kurang Tepat!', guess);
                return;
            }

            playSound(false);
            swStreak = 0;
            setText('sw-streak', '0');
            if (fb) {
                fb.className = 'p-3 rounded-2xl text-center font-bold text-xs sm:text-sm bg-amber-50 text-amber-900 border border-amber-200 animate-pop-in';
                fb.innerHTML = `<i class="fa-solid fa-circle-exclamation mr-1"></i> Belum tepat, coba periksa lagi hurufnya!`;
                fb.classList.remove('hidden');
            }
        }
    }

    function revealSpeedWordExtraHint() {
        if (swLocked || !currentSwItem || !currentCleanWord) return;
        const maxRevealed = getMaxRevealedLetters(currentCleanWord.length);

        if (swRevealedIndices.length >= maxRevealed) {
            const fb = byId('sw-feedback');
            if (fb) {
                fb.className = 'p-3 rounded-2xl text-center font-bold text-xs sm:text-sm bg-amber-50 text-amber-900 border border-amber-200 animate-pop-in';
                fb.innerHTML = `<i class="fa-solid fa-circle-info mr-1"></i> Batas bantuan huruf (${maxRevealed} huruf) sudah tercapai pada mode ini.`;
                fb.classList.remove('hidden');
            }
            byId('sw-input')?.focus();
            return;
        }

        const hiddenIndices = [];
        for (let i = 0; i < currentCleanWord.length; i++) {
            if (!swRevealedIndices.includes(i)) hiddenIndices.push(i);
        }
        if (hiddenIndices.length === 0) return;

        const randomPick = hiddenIndices[Math.floor(nextRand() * hiddenIndices.length)];
        swRevealedIndices.push(randomPick);
        swHintCount += 1;
        swTimeRemaining = Math.max(0.1, swTimeRemaining - 2);

        renderSpeedWordMask();
        byId('sw-input')?.focus();
    }

    function skipSpeedWordRound() {
        if (!currentSwItem || swLocked) return;
        clearTransitionTimeout();
        if (swMode === 'survival') {
            handleSurvivalPenalty('Kata Dilewati!');
            return;
        }
        swStreak = 0;
        setText('sw-streak', '0');
        startSpeedWordRound(false);
    }

    window.selectModeCard = selectModeCard;
    window.selectTrackPill = selectTrackPill;
    window.selectTimePill = selectTimePill;
    window.resetSpeedWordSession = resetSpeedWordSession;
    window.endSpeedWordGame = endSpeedWordGame;
    window.startSpeedWordRound = startSpeedWordRound;
    window.handleSpeedWordTyping = handleSpeedWordTyping;
    window.submitSpeedWordAnswer = submitSpeedWordAnswer;
    window.revealSpeedWordExtraHint = revealSpeedWordExtraHint;
    window.skipSpeedWordRound = skipSpeedWordRound;
    window.speakModalWord = speakModalWord;
    window.closeLifeLostModal = closeLifeLostModal;
    window.retrySpeedWordScoreSave = saveScoreIfApplicable;

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLifeLostModal();
        }
    });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden && !swLocked && currentSwItem) {
            stopSpeedWordTimer();
        } else if (!document.hidden && !swLocked && currentSwItem && byId('sw-play-area') && !byId('sw-play-area').classList.contains('hidden')) {
            startSpeedWordTimer(true);
        }
    });

    window.addEventListener('DOMContentLoaded', () => {
        selectTrackPill('all');

        if (isDuelMode && duelRoom) {
            initDuelListener();
            swMode = 'survival';
            swTimeLimit = 15;
            swTimeRemaining = 15;
            startSpeedWordRound(true);
        } else {
            selectModeCard('timed60');
            selectTimePill(60);
            resetSpeedWordSession();
        }
    });
})();
