(function () {
    const BEST_KEY = 'kaura_sw_best';
    const MAX_SURVIVAL_LIVES = 3;
    const vocab = Array.isArray(window.speedWordData) ? window.speedWordData : [];

    let swPool = [];
    let currentSwItem = null;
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
    let swLocked = false;
    let swRevealedIndices = [];
    let sfxSynth = null;
    let currentRunId = '';
    let scoreSubmissionId = 0;
    let scoreSubmitted = false;
    let scoreSubmitting = false;

    const byId = (id) => document.getElementById(id);

    function createRunId() {
        return `speedword_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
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
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = rate;
        window.speechSynthesis.speak(u);
    }

    function speakModalWord() {
        if (currentSwItem) speakText(currentSwItem.word, 0.9);
    }

    function playSound(isCorrect) {
        try {
            if (typeof Tone === 'undefined') return;
            if (Tone.context.state !== 'running') Tone.start();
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
    }

    function renderSurvivalLives(animateLost = false) {
        const container = byId('sw-life-bar-container');
        const heartsEl = byId('sw-life-hearts');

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
        swLocked = true;
        stopSpeedWordTimer();
        playSound(false);

        swLives = Math.max(0, swLives - 1);
        swStreak = 0;
        byId('sw-streak').textContent = '0';
        renderSurvivalLives(true);

        if (swLives <= 0) {
            const lastWordHtml = `
                <span class="text-xs text-stone-500 block mb-1">${reasonTitle}</span>
                Kata terakhir: <b class="text-resort-emerald font-mono text-base">${currentSwItem.word}</b> (${currentSwItem.shortMeaning})
                <span class="block text-xs text-stone-500 mt-1">${currentSwItem.definition}</span>
            `;
            showSpeedWordSummary('Semua Nyawa Habis!', 'Game Over • Survival', lastWordHtml);
            return;
        }

        const modal = byId('sw-life-modal');
        byId('sw-modal-reason').textContent = `${reasonTitle} • Sisa ${swLives} Nyawa`;

        let modalHeartsHtml = '';
        for (let i = 1; i <= MAX_SURVIVAL_LIVES; i++) {
            if (i <= swLives) {
                modalHeartsHtml += `<i class="fa-solid fa-heart text-rose-500 text-lg"></i>`;
            } else {
                modalHeartsHtml += `<i class="fa-regular fa-heart text-stone-300 text-lg"></i>`;
            }
        }
        byId('sw-modal-hearts').innerHTML = modalHeartsHtml;

        const guessBox = byId('sw-modal-user-guess-box');
        if (userWrongGuess) {
            byId('sw-modal-user-guess').textContent = userWrongGuess;
            guessBox.classList.remove('hidden');
        } else {
            guessBox.classList.add('hidden');
        }

        byId('sw-modal-word').textContent = currentSwItem.word;
        byId('sw-modal-meaning').textContent = currentSwItem.shortMeaning;
        byId('sw-modal-definition').textContent = currentSwItem.definition;

        modal.classList.remove('hidden');
        speakText(currentSwItem.word, 0.9);
        setTimeout(() => byId('sw-modal-continue-btn')?.focus(), 80);
    }

    function closeLifeLostModal() {
        byId('sw-life-modal').classList.add('hidden');
        startSpeedWordRound(false);
    }

    function selectModeCard(mode) {
        swMode = mode;
        document.querySelectorAll('.mode-card').forEach(el => {
            el.classList.remove('border-resort-emerald', 'bg-emerald-50/60');
            el.classList.add('border-stone-200', 'bg-white');
        });
        const activeCard = byId(`mode-card-${mode}`);
        if (activeCard) {
            activeCard.classList.remove('border-stone-200', 'bg-white');
            activeCard.classList.add('border-resort-emerald', 'bg-emerald-50/60');
        }

        if (mode === 'timed60') selectTimePill(60);
        else if (mode === 'perword') selectTimePill(20);
        else if (mode === 'survival') selectTimePill(15);
    }

    function selectTrackPill(track) {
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
        return shuffleArray(vocab.filter(item => swTrack === 'all' || item.track === swTrack));
    }

    function stopSpeedWordTimer() {
        if (swTimerInterval) {
            clearInterval(swTimerInterval);
            swTimerInterval = null;
        }
    }

    function updateSpeedWordModeBadge() {
        const timeBadge = byId('sw-time-badge');
        if (swMode === 'survival') timeBadge.textContent = `Survival • ${swTimeLimit}s/kata`;
        else if (swMode === 'timed60') timeBadge.textContent = `Timed Rush • ${swTimeLimit}s`;
        else timeBadge.textContent = `Per Kata • ${swTimeLimit}s`;
    }

    function resetSpeedWordSession() {
        stopSpeedWordTimer();
        swPool = buildSpeedWordPool();
        currentSwItem = null;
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

        byId('sw-streak').textContent = '0';
        byId('sw-score').textContent = '0';
        byId('sw-best-score').textContent = String(swBestScore);
        byId('sw-score-submit-status').textContent = '';
        updateSpeedWordModeBadge();

        byId('sw-start-overlay').classList.remove('hidden');
        byId('sw-summary-overlay').classList.add('hidden');
        byId('sw-play-area').classList.add('hidden');
        byId('sw-feedback').classList.add('hidden');
        byId('sw-mobile-menu-btn').classList.add('hidden');
        byId('sw-life-modal').classList.add('hidden');

        if (!vocab.length) {
            byId('sw-definition').textContent = 'Belum ada kosakata game. Periksa js/speed-word-data.js.';
        }
    }

    function getSpeedWordDifficultyLevel() {
        if (swStreak < 3) return { label: 'Level 1 • Pemula', minLen: 3, maxLen: 6, badgeClass: 'text-emerald-800 bg-emerald-100/80 border-emerald-300' };
        if (swStreak < 6) return { label: 'Level 2 • Dasar', minLen: 5, maxLen: 8, badgeClass: 'text-teal-800 bg-teal-100/80 border-teal-300' };
        return { label: 'Level 3 • Mahir', minLen: 6, maxLen: 14, badgeClass: 'text-amber-900 bg-amber-100 border-amber-300' };
    }

    function renderSpeedWordMask() {
        if (!currentSwItem) return;
        const chars = currentSwItem.word.split('');
        const typedRaw = (byId('sw-input')?.value || '').replace(/[^A-Za-z]/g, '').toUpperCase();
        const boxesEl = byId('sw-letter-boxes');
        byId('sw-word-len-badge').textContent = `${chars.length} Huruf`;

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
                return `<span class="${sizeCls} bg-resort-emerald text-white font-mono font-extrabold flex items-center justify-center border border-emerald-900 shadow-xs">${displayChar}</span>`;
            }
            if (isRevealed) {
                return `<span class="${sizeCls} bg-amber-100 text-amber-950 font-mono font-extrabold flex items-center justify-center border border-amber-300">${displayChar}</span>`;
            }
            return `<span class="${sizeCls} bg-white text-stone-300 font-mono font-bold flex items-center justify-center border-2 border-stone-300">•</span>`;
        }).join('');
    }

    function handleSpeedWordTyping() {
        renderSpeedWordMask();
        if (swLocked || !currentSwItem) return;
        const guess = (byId('sw-input').value || '').replace(/[^A-Za-z]/g, '').toUpperCase();
        if (guess === currentSwItem.word) submitSpeedWordAnswer();
    }

    function startSpeedWordRound(isNewSession = false) {
        if (isNewSession) {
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
            byId('sw-streak').textContent = '0';
            byId('sw-score').textContent = '0';
            byId('sw-score-submit-status').textContent = '';
            updateSpeedWordModeBadge();
        }
        renderSurvivalLives(false);
        if (swPool.length === 0) swPool = buildSpeedWordPool();
        if (!swPool.length) {
            byId('sw-start-overlay').classList.add('hidden');
            byId('sw-summary-overlay').classList.add('hidden');
            byId('sw-play-area').classList.remove('hidden');
            byId('sw-definition').textContent = 'Belum ada kosakata untuk filter ini.';
            return;
        }

        const diff = getSpeedWordDifficultyLevel();
        const lvlBadge = byId('sw-level-badge');
        lvlBadge.textContent = diff.label;
        lvlBadge.className = `text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${diff.badgeClass}`;

        let pickIdx = swPool.findIndex(item => item.word.length >= diff.minLen && item.word.length <= diff.maxLen);
        if (pickIdx === -1) pickIdx = 0;
        currentSwItem = swPool.splice(pickIdx, 1)[0];
        swLocked = false;
        swRevealedIndices = [0];

        byId('sw-start-overlay').classList.add('hidden');
        byId('sw-summary-overlay').classList.add('hidden');
        byId('sw-play-area').classList.remove('hidden');
        byId('sw-feedback').classList.add('hidden');
        byId('sw-mobile-menu-btn').classList.remove('hidden');

        byId('sw-cat-badge').textContent = currentSwItem.category;
        byId('sw-first-letter').textContent = currentSwItem.word[0];
        byId('sw-definition').textContent = currentSwItem.definition;

        const inputEl = byId('sw-input');
        inputEl.value = '';
        renderSpeedWordMask();

        if (isNewSession || swMode !== 'timed60') swTimeRemaining = swTimeLimit;
        startSpeedWordTimer(false);
        setTimeout(() => inputEl.focus(), 80);
    }

    function startSpeedWordTimer(keepCurrentRemaining = false) {
        stopSpeedWordTimer();
        if (!keepCurrentRemaining && swMode !== 'timed60') swTimeRemaining = swTimeLimit;
        const timerText = byId('sw-timer-text');
        const timerBar = byId('sw-timer-bar');

        swTimerInterval = setInterval(() => {
            if (swLocked) return;
            swTimeRemaining = Math.max(0, swTimeRemaining - 0.1);
            const pct = Math.min(100, Math.round((swTimeRemaining / swTimeLimit) * 100));
            timerText.textContent = `${swTimeRemaining.toFixed(1)}s`;
            timerBar.style.width = `${pct}%`;
            timerBar.className = pct <= 25
                ? 'h-full bg-rose-500 rounded-full transition-all duration-100'
                : pct <= 50
                    ? 'h-full bg-amber-400 rounded-full transition-all duration-100'
                    : 'h-full bg-resort-emerald rounded-full transition-all duration-100';

            if (swTimeRemaining <= 0) handleSpeedWordTimeout();
        }, 100);
    }

    async function saveScoreIfApplicable() {
        const status = byId('sw-score-submit-status');
        if (scoreSubmitted || scoreSubmitting) return;

        if (swScore <= 0) {
            status.textContent = 'Skor 0 tidak dicatat ke leaderboard.';
            status.className = 'text-xs text-stone-500';
            return;
        }

        const session = window.KAURA_AUTH && window.KAURA_AUTH.getSession();
        const apiUrl = window.KAURA_AUTH_CONFIG && window.KAURA_AUTH_CONFIG.apiUrl;

        if (!session || !session.token || !apiUrl) {
            status.textContent = 'Skor tidak dapat disimpan: sesi login atau URL server tidak tersedia.';
            status.className = 'text-xs text-rose-700';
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
        status.textContent = 'Menyimpan skor ke leaderboard...';
        status.className = 'text-xs text-stone-500';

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
            status.textContent = 'Skor berhasil disimpan untuk leaderboard mingguan.';
            status.className = 'text-xs text-emerald-700';
        } catch (error) {
            if (submissionId !== scoreSubmissionId || currentRunId !== runIdAtSubmit) return;
            status.innerHTML = `${error.message || 'Skor gagal disimpan.'} <button type="button" onclick="retrySpeedWordScoreSave()" class="underline font-bold ml-1">Coba lagi</button>`;
            status.className = 'text-xs text-rose-700';
        } finally {
            if (submissionId === scoreSubmissionId) {
                scoreSubmitting = false;
            }
        }
    }

    function showSpeedWordSummary(badgeText, titleText, lastWordHtml) {
        stopSpeedWordTimer();
        if (swScore > swBestScore) {
            swBestScore = swScore;
            localStorage.setItem(BEST_KEY, String(swBestScore));
        }
        byId('sw-best-score').textContent = String(swBestScore);
        byId('sw-summary-badge').textContent = badgeText;
        byId('sw-summary-title').textContent = titleText;
        byId('sw-summary-lastword').innerHTML = lastWordHtml;
        byId('sw-sum-score').textContent = String(swScore);
        byId('sw-sum-streak').textContent = String(swMaxStreak);
        byId('sw-sum-best').textContent = String(swBestScore);

        byId('sw-start-overlay').classList.add('hidden');
        byId('sw-play-area').classList.add('hidden');
        byId('sw-mobile-menu-btn').classList.add('hidden');
        byId('sw-summary-overlay').classList.remove('hidden');
        saveScoreIfApplicable();
    }

    function handleSpeedWordTimeout() {
        if (!currentSwItem || swLocked) return;

        if (swMode === 'survival') {
            handleSurvivalPenalty('Waktu Habis!');
            return;
        }

        swLocked = true;
        stopSpeedWordTimer();
        playSound(false);

        const targetWord = currentSwItem.word;
        const meaning = currentSwItem.shortMeaning;

        if (swMode === 'timed60') {
            showSpeedWordSummary('Waktu Habis!', 'Ronde Timed Rush Selesai', `Kata terakhir: <b>${targetWord}</b> (${meaning})`);
            return;
        }

        swStreak = 0;
        byId('sw-streak').textContent = '0';
        const fb = byId('sw-feedback');
        fb.className = 'p-3 rounded-2xl text-center font-bold text-xs sm:text-sm bg-rose-50 text-rose-800 border border-rose-200';
        fb.innerHTML = `<i class="fa-solid fa-clock mr-1"></i> Waktu habis! Jawabannya adalah <b>${targetWord}</b> (${meaning}).`;
        fb.classList.remove('hidden');
        setTimeout(() => startSpeedWordRound(false), 1700);
    }

    function submitSpeedWordAnswer() {
        if (swLocked || !currentSwItem) return;
        const inputEl = byId('sw-input');
        const guess = (inputEl.value || '').replace(/[^A-Za-z]/g, '').toUpperCase();
        if (!guess) return;

        const fb = byId('sw-feedback');
        if (guess === currentSwItem.word) {
            swLocked = true;
            if (swMode !== 'timed60') stopSpeedWordTimer();
            playSound(true);
            speakText(currentSwItem.word, 0.95);

            swSolved += 1;
            swStreak += 1;
            if (swStreak > swMaxStreak) swMaxStreak = swStreak;
            const points = currentSwItem.word.length * 10 + Math.round(swTimeRemaining * 2) + (swStreak * 5);
            swScore += points;
            if (swScore > swBestScore) {
                swBestScore = swScore;
                localStorage.setItem(BEST_KEY, String(swBestScore));
            }

            byId('sw-streak').textContent = String(swStreak);
            byId('sw-score').textContent = String(swScore);
            byId('sw-best-score').textContent = String(swBestScore);

            fb.className = 'p-3 rounded-2xl text-center font-bold text-xs sm:text-sm bg-emerald-50 text-resort-emerald border border-emerald-200';
            fb.innerHTML = `<i class="fa-solid fa-circle-check mr-1"></i> Tepat! <b>${currentSwItem.word}</b> (+${points} poin)`;
            fb.classList.remove('hidden');

            setTimeout(() => {
                if (swMode === 'timed60' && swTimeRemaining <= 0) return;
                startSpeedWordRound(false);
            }, 750);
        } else {
            inputEl.classList.add('animate-shake', 'border-rose-400');
            setTimeout(() => inputEl.classList.remove('animate-shake', 'border-rose-400'), 380);

            if (swMode === 'survival') {
                handleSurvivalPenalty('Jawaban Kurang Tepat!', guess);
                return;
            }

            playSound(false);
            swStreak = 0;
            byId('sw-streak').textContent = '0';
            fb.className = 'p-3 rounded-2xl text-center font-bold text-xs sm:text-sm bg-amber-50 text-amber-900 border border-amber-200';
            fb.innerHTML = `<i class="fa-solid fa-circle-exclamation mr-1"></i> Belum tepat, coba periksa lagi hurufnya!`;
            fb.classList.remove('hidden');
        }
    }

    function revealSpeedWordExtraHint() {
        if (swLocked || !currentSwItem) return;
        const word = currentSwItem.word;
        const hiddenIndices = [];
        for (let i = 0; i < word.length; i++) {
            if (!swRevealedIndices.includes(i)) hiddenIndices.push(i);
        }
        if (hiddenIndices.length === 0) return;
        swRevealedIndices.push(hiddenIndices[0]);
        swTimeRemaining = Math.max(1, swTimeRemaining - 2);
        renderSpeedWordMask();
        byId('sw-input')?.focus();
    }

    function skipSpeedWordRound() {
        if (!currentSwItem || swLocked) return;
        if (swMode === 'survival') {
            handleSurvivalPenalty('Kata Dilewati!');
            return;
        }
        swStreak = 0;
        byId('sw-streak').textContent = '0';
        startSpeedWordRound(false);
    }

    window.selectModeCard = selectModeCard;
    window.selectTrackPill = selectTrackPill;
    window.selectTimePill = selectTimePill;
    window.resetSpeedWordSession = resetSpeedWordSession;
    window.startSpeedWordRound = startSpeedWordRound;
    window.handleSpeedWordTyping = handleSpeedWordTyping;
    window.submitSpeedWordAnswer = submitSpeedWordAnswer;
    window.revealSpeedWordExtraHint = revealSpeedWordExtraHint;
    window.skipSpeedWordRound = skipSpeedWordRound;
    window.speakModalWord = speakModalWord;
    window.closeLifeLostModal = closeLifeLostModal;
    window.retrySpeedWordScoreSave = saveScoreIfApplicable;

    window.addEventListener('DOMContentLoaded', () => {
        selectModeCard('timed60');
        selectTrackPill('all');
        selectTimePill(60);
        resetSpeedWordSession();
    });
})();
