import { listenDuelRoom, updateDuelScore, markDuelFinished } from "./duel-manager.js";

(function () {
    const BEST_KEY = 'kaura_jumble_best_score_v2';
    const MAX_LIVES = 3;

    // ================= DUEL MODE CONFIG =================
    const urlParams = new URLSearchParams(window.location.search);
    const isDuelMode = urlParams.get('mode') === 'duel';
    const duelRoom = urlParams.get('room') || '';
    const myRole = urlParams.get('role') || 'p1';
    const enemyRole = myRole === 'p1' ? 'p2' : 'p1';
    const duelSeed = Number(urlParams.get('seed')) || null;
    let rngState = duelSeed || 123456;
    let enemyFinished = false;
    let enemyScoreVal = 0;
    let enemyNameVal = 'Lawan';

    function seededRandom() {
        rngState = (rngState * 9301 + 49297) % 233280;
        return rngState / 233280;
    }

    function nextRand() {
        return isDuelMode && duelSeed ? seededRandom() : Math.random();
    }
    // ====================================================

    let mode = 'survival';
    let vocab = Array.isArray(window.wordJumbleData) ? window.wordJumbleData : [];
    let queues = { 1: [], 2: [], 3: [] };
    let current = null;
    let currentLevel = 1;
    let target = [];
    let answer = [];
    let tiles = [];
    let wordBreaks = [];
    let solved = 0;
    let score = 0;
    let best = 0;
    let combo = 0;
    let lives = MAX_LIVES;
    let hints = 2;
    let hintsUsedInWord = 0;
    let locked = true;
    let timerId = null;
    let timerEndMs = 0;
    let transitionTimeoutId = null;
    let gameOverTimeoutId = null;
    let remainingSeconds = 0;
    let maxSeconds = 0;
    let currentRunId = '';
    let scoreSubmissionId = 0;
    let scoreSubmitted = false;
    let scoreSubmitting = false;

    const byId = (id) => document.getElementById(id);
    const shuffle = (items) => {
        const result = [...items];
        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(nextRand() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    };

    function initDuelListener() {
        if (!isDuelMode || !duelRoom) return;
        const bar = byId('duelScoreBar');
        if (bar) bar.classList.remove('hidden');

        listenDuelRoom(duelRoom, (data) => {
            if (!data || !data.players) return;
            const enemy = data.players[enemyRole];
            if (enemy) {
                enemyNameVal = enemy.name || 'Lawan';
                enemyScoreVal = Number(enemy.score) || 0;
                enemyFinished = !!enemy.finished;

                const nameEl = byId('enemyName');
                const scoreEl = byId('enemyScore');
                const statusEl = byId('enemyStatus');
                if (nameEl) nameEl.textContent = enemyNameVal;
                if (scoreEl) scoreEl.textContent = String(enemyScoreVal);
                if (statusEl) {
                    statusEl.textContent = enemyFinished ? 'Selesai' : 'Bermain';
                    statusEl.className = enemyFinished
                        ? 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300'
                        : 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300';
                }
                updateDuelResultBanner();
            }
        });
    }

    function updateDuelResultBanner() {
        if (!isDuelMode) return;
        const resultEl = byId('duelResultText');
        if (!resultEl) return;
        if (!enemyFinished) {
            resultEl.textContent = `Menunggu ${enemyNameVal} selesai... (Skor lawan sementara: ${enemyScoreVal})`;
            resultEl.className = 'text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-2.5 mt-3';
            return;
        }
        if (score > enemyScoreVal) {
            resultEl.textContent = `MENANG! Kamu ${score} vs ${enemyNameVal} ${enemyScoreVal}`;
            resultEl.className = 'text-sm font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-300 rounded-xl p-2.5 mt-3';
        } else if (score < enemyScoreVal) {
            resultEl.textContent = `KALAH! Kamu ${score} vs ${enemyNameVal} ${enemyScoreVal}`;
            resultEl.className = 'text-sm font-extrabold text-rose-800 bg-rose-50 border border-rose-300 rounded-xl p-2.5 mt-3';
        } else {
            resultEl.textContent = `SERI! Kamu ${score} vs ${enemyNameVal} ${enemyScoreVal}`;
            resultEl.className = 'text-sm font-extrabold text-indigo-800 bg-indigo-50 border border-indigo-300 rounded-xl p-2.5 mt-3';
        }
    }

    function clearPendingTimers() {
        clearInterval(timerId);
        timerId = null;
        timerEndMs = 0;
        if (transitionTimeoutId) {
            clearTimeout(transitionTimeoutId);
            transitionTimeoutId = null;
        }
        if (gameOverTimeoutId) {
            clearTimeout(gameOverTimeoutId);
            gameOverTimeoutId = null;
        }
    }

    function scheduleTransition(fn, delay) {
        if (transitionTimeoutId) {
            clearTimeout(transitionTimeoutId);
            transitionTimeoutId = null;
        }
        transitionTimeoutId = setTimeout(() => {
            transitionTimeoutId = null;
            fn();
        }, delay);
    }

    function createRunId() {
        return `jumble_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    }

    function levelForWord(word) {
        const length = String(word || '').toUpperCase().replace(/[^A-Z]/g, '').length;
        return length <= 6 ? 1 : length <= 8 ? 2 : 3;
    }

    function getHintsForLevel(level, currentMode) {
        if (currentMode === 'survival') {
            if (level === 1) return 2;
            return 1;
        }
        return 2;
    }

    function resetQueues() {
        const track = byId('module-filter').value;
        queues = { 1: [], 2: [], 3: [] };
        vocab.filter(item => track === 'all' || item.track === track)
            .forEach(item => queues[levelForWord(item.word)].push(item));
        Object.keys(queues).forEach(level => { queues[level] = shuffle(queues[level]); });
    }

    function difficulty() {
        const selected = byId('level-filter').value;
        if (selected !== 'progressive') return Number(selected);
        return solved < 5 ? 1 : solved < 10 ? 2 : 3;
    }

    function renderLives() {
        byId('lives').innerHTML = mode === 'survival'
            ? Array.from({ length: MAX_LIVES }, (_, index) => `<i class="fa-${index < lives ? 'solid' : 'regular'} fa-heart"></i>`).join(' ')
            : '';
    }

    function renderJumbleModalHearts() {
        const heartsEl = byId('wj-modal-hearts');
        if (!heartsEl) return;

        if (mode !== 'survival') {
            heartsEl.innerHTML = '';
            return;
        }

        heartsEl.innerHTML = Array.from({ length: MAX_LIVES }, (_, index) => {
            const active = index < lives;
            return `<i class="fa-${active ? 'solid text-rose-500' : 'regular text-stone-300'} fa-heart text-lg" aria-hidden="true"></i>`;
        }).join('');
    }

    function openSkipModal() {
        if (!current) return;
        const modal = byId('wj-skip-modal');
        if (!modal) {
            if (mode === 'survival') {
                loseLife();
                if (lives > 0) scheduleTransition(nextWord, 1200);
            } else {
                combo = 0;
                byId('combo').textContent = '0';
                scheduleTransition(nextWord, 1200);
            }
            return;
        }

        if (mode === 'survival') {
            loseLife();
            if (lives <= 0) return;
            byId('wj-modal-reason').textContent = `Kata Dilewati • Sisa ${lives} Nyawa`;
        } else {
            combo = 0;
            byId('combo').textContent = '0';
            byId('wj-modal-reason').textContent = 'Kata Dilewati • Combo Direset';
        }

        renderJumbleModalHearts();
        byId('wj-modal-word').textContent = current.word;
        byId('wj-modal-clue').textContent = current.clue || '-';
        modal.classList.remove('hidden');
        speakText(current.word, 0.9);
        setTimeout(() => byId('wj-modal-continue-btn')?.focus(), 80);
    }

    function closeJumbleSkipModal() {
        const modal = byId('wj-skip-modal');
        if (!modal || modal.classList.contains('hidden')) return;
        modal.classList.add('hidden');
        if (mode === 'survival' && lives <= 0) return;
        nextWord();
    }

    function speakJumbleModalWord() {
        if (current && current.word) speakText(current.word, 0.9);
    }

    function startRun() {
        clearPendingTimers();
        if (isDuelMode && duelSeed) rngState = duelSeed;
        byId('wj-skip-modal')?.classList.add('hidden');
        solved = 0;
        score = 0;
        combo = 0;
        lives = MAX_LIVES;
        hintsUsedInWord = 0;
        currentRunId = createRunId();
        scoreSubmitted = false;
        scoreSubmitting = false;
        locked = false;
        best = mode === 'survival' ? (Number(localStorage.getItem(BEST_KEY)) || 0) : 0;
        byId('game-over').classList.add('hidden');
        byId('mode-modal').classList.add('hidden');
        byId('score').textContent = '0';
        byId('best').textContent = String(best);
        byId('combo').textContent = '0';
        byId('solved').textContent = '0';
        byId('score-submit-status').textContent = '';
        document.querySelectorAll('[data-survival]').forEach(el => el.classList.toggle('hidden', mode !== 'survival'));
        resetQueues();
        renderLives();
        nextWord();
    }

    function selectMode(selectedMode) {
        mode = selectedMode;
        startRun();
    }

    function showMode() {
        clearPendingTimers();
        byId('wj-skip-modal')?.classList.add('hidden');
        locked = true;
        byId('game-over').classList.add('hidden');
        byId('mode-modal').classList.remove('hidden');
    }

    function nextWord() {
        clearPendingTimers();
        if (mode === 'survival' && lives <= 0) return;
        currentLevel = difficulty();
        if (!queues[currentLevel].length) resetQueues();
        if (!queues[currentLevel].length) {
            locked = true;
            byId('clue').textContent = 'Belum ada kosakata untuk filter ini.';
            byId('slots').replaceChildren();
            byId('letters').replaceChildren();
            return;
        }

        current = queues[currentLevel].pop();
        const upperWord = String(current.word || '').toUpperCase();
        const words = upperWord.split(/\s+/).filter(Boolean);
        target = words.join('').split('');
        wordBreaks = [];
        let characterIndex = 0;
        words.forEach((word, index) => {
            characterIndex += word.length;
            if (index < words.length - 1) wordBreaks.push(characterIndex);
        });
        answer = new Array(target.length).fill(null);

        const decoyCount = currentLevel === 2 ? 2 : currentLevel === 3 ? 4 : 0;
        const availableLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter(char => !target.includes(char));
        const decoys = availableLetters.length
            ? Array.from({ length: decoyCount }, () => availableLetters[Math.floor(nextRand() * availableLetters.length)])
            : [];
        tiles = shuffle([...target, ...decoys].map((char, id) => ({ char, id, used: false })));
        hints = getHintsForLevel(currentLevel, mode);
        hintsUsedInWord = 0;
        locked = false;

        byId('hint-btn').disabled = hints <= 0;
        byId('hint-btn').innerHTML = `<i class="fa-solid fa-lightbulb"></i> Bantuan (${hints})`;
        byId('track-badge').textContent = current.track === 'hosp' ? 'Hospitality' : 'General';
        byId('level-badge').textContent = ['', 'Level 1 • Mudah', 'Level 2 • Menengah', 'Level 3 • Mahir'][currentLevel];
        byId('clue').textContent = current.clue;
        byId('feedback').classList.add('hidden');
        renderBoard();
        startTimer(currentLevel === 2 ? 30 : currentLevel === 3 ? 25 : 0);
    }

    function skipWord() {
        if (locked || !current) return;
        clearInterval(timerId);
        timerId = null;
        locked = true;

        const feedback = byId('feedback');
        feedback.className = 'p-3 rounded-2xl text-center text-xs font-extrabold border bg-amber-50 text-amber-900 border-amber-200 animate-pop-in';
        feedback.textContent = mode === 'survival'
            ? `Kata dilewati (-1 nyawa). Jawaban benar: ${current.word}`
            : `Kata dilewati. Jawaban benar: ${current.word}`;
        feedback.classList.remove('hidden');

        openSkipModal();
    }

    function renderBoard() {
        byId('slots').innerHTML = answer.map((tile, index) => {
            const gap = wordBreaks.includes(index)
                ? '<span aria-hidden="true" class="word-gap">·</span>'
                : '';
            const slot = tile
                ? `<button type="button" aria-label="Huruf ${tile.char}, ketuk untuk menghapus" onclick="removeJumbleTile(${index})" class="btn-pill jumble-letter rounded-xl bg-resort-emerald text-white font-mono font-bold">${tile.char}</button>`
                : '<span class="jumble-letter rounded-xl border-2 border-stone-300 bg-white text-stone-300 flex items-center justify-center font-bold">_</span>';
            return gap + slot;
        }).join('');
        byId('letters').innerHTML = tiles.map((tile, index) => tile.used
            ? '<span aria-hidden="true" class="jumble-letter"></span>'
            : `<button type="button" aria-label="Pilih huruf ${tile.char}" onclick="pickJumbleTile(${index})" class="btn-pill jumble-letter rounded-xl bg-white border-2 border-stone-300 font-mono font-bold hover:border-amber-500">${tile.char}</button>`
        ).join('');
    }

    function pickTile(index) {
        if (locked) return;
        const tile = tiles[index];
        const emptySlot = answer.findIndex(item => item === null);
        if (!tile || tile.used || emptySlot < 0) return;
        tile.used = true;
        answer[emptySlot] = tile;
        renderBoard();
        if (!answer.includes(null)) checkAnswer();
    }

    function removeTile(index) {
        if (locked || !answer[index]) return;
        answer[index].used = false;
        answer[index] = null;
        byId('feedback').classList.add('hidden');
        renderBoard();
    }

    function clearAnswer() {
        if (locked) return;
        answer.forEach(tile => { if (tile) tile.used = false; });
        answer = new Array(target.length).fill(null);
        byId('feedback').classList.add('hidden');
        renderBoard();
    }

    function useHint() {
        if (locked || hints <= 0) return;
        const index = answer.findIndex((tile, slot) => !tile || tile.char !== target[slot]);
        if (index < 0) return;
        if (answer[index]) answer[index].used = false;
        const correctTile = tiles.find(tile => !tile.used && tile.char === target[index]);
        if (!correctTile) return;
        correctTile.used = true;
        answer[index] = correctTile;
        hints--;
        hintsUsedInWord++;
        byId('hint-btn').innerHTML = `<i class="fa-solid fa-lightbulb"></i> Bantuan (${hints})`;
        byId('hint-btn').disabled = hints <= 0;
        renderBoard();
        if (!answer.includes(null)) checkAnswer();
    }

    function calculateJumblePoints() {
        const baseLevel = currentLevel === 1 ? 35 : currentLevel === 2 ? 65 : 110;
        const comboBonus = Math.min(combo, 8) * 6;
        const timeRatio = maxSeconds > 0 ? Math.max(0, Math.min(1, remainingSeconds / maxSeconds)) : 0;
        const timeBonus = Math.round(timeRatio * 15);
        const hintFactor = Math.max(0.55, 1 - (hintsUsedInWord * 0.15));
        return Math.max(15, Math.round((baseLevel + comboBonus + timeBonus) * hintFactor));
    }

    function checkAnswer() {
        if (locked) return;
        const attempt = answer.map(tile => tile.char).join('');
        const feedback = byId('feedback');
        if (attempt === target.join('')) {
            clearInterval(timerId);
            timerId = null;
            locked = true;
            solved++;
            combo++;
            let points = 0;
            if (mode === 'survival') {
                points = calculateJumblePoints();
                score += points;
                if (score > best) {
                    best = score;
                    localStorage.setItem(BEST_KEY, String(best));
                }
                if (isDuelMode && duelRoom) {
                    updateDuelScore(duelRoom, myRole, score);
                }
            }
            byId('score').textContent = String(score);
            byId('best').textContent = String(best);
            byId('combo').textContent = String(combo);
            byId('solved').textContent = String(solved);
            feedback.className = 'p-3 rounded-2xl text-center text-xs font-extrabold border bg-emerald-50 text-resort-emerald border-emerald-200';
            feedback.textContent = `Benar! ${current.word}${mode === 'survival' ? ` (+${points} poin)` : ''}`;
            feedback.classList.remove('hidden');
            speakText(current.word, 0.95);
            scheduleTransition(nextWord, 1200);
            return;
        }

        feedback.className = 'p-3 rounded-2xl text-center text-xs font-extrabold border bg-rose-50 text-rose-700 border-rose-200';
        feedback.textContent = 'Belum tepat, susun hurufnya lagi.';
        feedback.classList.remove('hidden');
        if (mode === 'survival') loseLife();
    }

    function loseLife() {
        lives = Math.max(0, lives - 1);
        combo = 0;
        byId('combo').textContent = '0';
        renderLives();
        if (lives === 0) {
            locked = true;
            clearInterval(timerId);
            timerId = null;
            byId('final-score').textContent = String(score);
            byId('final-best').textContent = String(best);
            if (isDuelMode && duelRoom) {
                markDuelFinished(duelRoom, myRole, score);
                updateDuelResultBanner();
            }
            saveSurvivalScore();
            if (gameOverTimeoutId) clearTimeout(gameOverTimeoutId);
            gameOverTimeoutId = setTimeout(() => {
                gameOverTimeoutId = null;
                byId('game-over').classList.remove('hidden');
            }, 700);
        }
    }

    async function saveSurvivalScore() {
        const status = byId('score-submit-status');
        if (scoreSubmitted || scoreSubmitting) return;

        if (score <= 0) {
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
            game_name: 'Word Jumble',
            mode: 'survival',
            score: Math.round(score),
            solved: Math.round(solved),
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
            if (!result.success) throw new Error(result.message || 'Server belum menerima skor Word Jumble.');
            if (submissionId !== scoreSubmissionId || currentRunId !== runIdAtSubmit) return;

            scoreSubmitted = true;
            status.textContent = 'Skor berhasil disimpan untuk leaderboard mingguan.';
            status.className = 'text-xs text-emerald-700';
        } catch (error) {
            if (submissionId !== scoreSubmissionId || currentRunId !== runIdAtSubmit) return;
            status.innerHTML = `${error.message || 'Skor gagal disimpan.'} <button type="button" onclick="retryJumbleScoreSave()" class="underline font-bold ml-1">Coba lagi</button>`;
            status.className = 'text-xs text-rose-700';
        } finally {
            if (submissionId === scoreSubmissionId) {
                scoreSubmitting = false;
            }
        }
    }

    function handleJumbleTimeout() {
        if (locked || !current) return;
        clearInterval(timerId);
        timerId = null;
        locked = true;
        remainingSeconds = 0;
        updateTimerUI();

        const feedback = byId('feedback');
        feedback.className = 'p-3 rounded-2xl text-center text-xs font-extrabold border bg-rose-50 text-rose-800 border-rose-200 animate-pop-in';
        feedback.textContent = `Waktu habis! (-1 nyawa) Jawaban benar: ${current.word}`;
        feedback.classList.remove('hidden');

        loseLife();
        if (lives > 0) {
            scheduleTransition(nextWord, 1300);
        }
    }

    function runTimerLoop() {
        clearInterval(timerId);
        timerId = setInterval(() => {
            if (locked || document.hidden) return;
            const diffMs = Math.max(0, timerEndMs - Date.now());
            remainingSeconds = Math.ceil(diffMs / 1000);
            updateTimerUI();
            if (diffMs <= 0) {
                handleJumbleTimeout();
            }
        }, 200);
    }

    function startTimer(seconds) {
        const wrap = byId('timer-wrap');
        clearInterval(timerId);
        timerId = null;
        timerEndMs = 0;
        if (mode !== 'survival' || !seconds) {
            wrap.classList.add('hidden');
            remainingSeconds = 0;
            maxSeconds = 0;
            return;
        }
        wrap.classList.remove('hidden');
        maxSeconds = seconds;
        remainingSeconds = seconds;
        timerEndMs = Date.now() + (seconds * 1000);
        updateTimerUI();
        runTimerLoop();
    }

    function updateTimerUI() {
        byId('timer-text').textContent = `${remainingSeconds}s`;
        byId('timer-bar').style.width = `${Math.max(0, remainingSeconds / maxSeconds * 100)}%`;
    }

    function speakText(text, rate) {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = rate;
        window.speechSynthesis.speak(utterance);
    }

    function speakWord() { if (current) speakText(current.word, 0.95); }
    function refreshAfterFilterChange() { resetQueues(); nextWord(); }

    window.pickJumbleTile = pickTile;
    window.removeJumbleTile = removeTile;
    window.clearJumbleAnswer = clearAnswer;
    window.useJumbleHint = useHint;
    window.skipJumbleWord = skipWord;
    window.nextJumbleWord = nextWord;
    window.selectJumbleMode = selectMode;
    window.showJumbleMode = showMode;
    window.startJumbleRun = startRun;
    window.retryJumbleScoreSave = saveSurvivalScore;
    window.refreshJumbleAfterFilterChange = refreshAfterFilterChange;
    window.speakJumbleWord = speakWord;
    window.closeJumbleSkipModal = closeJumbleSkipModal;
    window.speakJumbleModalWord = speakJumbleModalWord;

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeJumbleSkipModal();
        }
    });

    document.addEventListener('visibilitychange', () => {
        if (mode !== 'survival' || !maxSeconds || locked || !current) return;
        if (document.hidden) {
            if (timerEndMs > 0) {
                remainingSeconds = Math.max(0, Math.ceil((timerEndMs - Date.now()) / 1000));
                updateTimerUI();
            }
            clearInterval(timerId);
            timerId = null;
        } else if (remainingSeconds > 0) {
            timerEndMs = Date.now() + (remainingSeconds * 1000);
            runTimerLoop();
        }
    });

    window.addEventListener('DOMContentLoaded', () => {
        if (!vocab.length) {
            byId('clue').textContent = 'Belum ada kosakata game. Periksa js/word-jumble-data.js.';
        }
        best = Number(localStorage.getItem(BEST_KEY)) || 0;
        byId('best').textContent = String(best);
        renderLives();

        if (isDuelMode && duelRoom) {
            initDuelListener();
            mode = 'survival';
            startRun();
        }
    });
})();
