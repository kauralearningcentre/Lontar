// =========================================================================
// js/sentence-quest.js
// ENGINE GAMEPLAY, APPS SCRIPT AI EVALUATOR, UI & INTEGRASI KAURA
// =========================================================================

const APPS_SCRIPT_EVALUATOR_URL = "https://script.google.com/macros/s/AKfycbwFixhNpoRuojtIE9lYqUdH7GruLhnI3B663_TvPFNYsrKsDrzRQ0RqMRV1TkBW8c7MAQ/exec";

function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function pickRandomItem(arr, excludeVal = null) {
    if (!arr || arr.length === 0) return null;
    if (arr.length === 1) return arr[0];
    let candidate = arr[Math.floor(Math.random() * arr.length)];
    let guard = 0;
    while (excludeVal && JSON.stringify(candidate) === JSON.stringify(excludeVal) && guard < 10) {
        candidate = arr[Math.floor(Math.random() * arr.length)];
        guard++;
    }
    return candidate;
}

// Menyaring FORBIDDEN_WORDS agar tidak bentrok dengan grammar wajib per World / Verb
function getSafeForbiddenWordsForContext(worldId, mode, verbObj) {
    const blocked = new Set();

    if (verbObj) {
        [verbObj.base, verbObj.third, verbObj.ing, verbObj.past, verbObj.pp].forEach(form => {
            if (form) blocked.add(String(form).toUpperCase());
        });
    }

    if (worldId === 5) {
        blocked.add("HAVE");
        blocked.add("HAS");
        blocked.add("HAD");
    }

    if (worldId === 1 || worldId === 3 || mode === "negative" || mode === "question") {
        blocked.add("DO");
        blocked.add("DOES");
        blocked.add("DID");
        blocked.add("DONE");
    }

    const filtered = FORBIDDEN_WORDS.filter(w => !blocked.has(String(w).toUpperCase()));
    return filtered.length > 0 ? filtered : ["VERY", "GOOD", "THING"];
}

let activeWorldId = 1;
function getCurrentWorld() {
    return ALL_WORLDS.find(w => w.id === activeWorldId) || ALL_WORLDS[0];
}

// =========================================================================
// 1. KAURA ANALYTICS & GOOGLE SHEETS SYNC HELPERS
// =========================================================================
function getKauraStorageKey() {
    const session = window.KAURA_AUTH && typeof window.KAURA_AUTH.getSession === "function"
        ? window.KAURA_AUTH.getSession()
        : null;
    const userTag = (session && (session.username || session.name))
        ? String(session.username || session.name).trim().toLowerCase()
        : "guest";
    return `kaura_sentence_quest_${userTag}_v1`;
}

function trackSentenceQuestActivity(label) {
    if (typeof window.updateTrackedTab === "function") {
        window.updateTrackedTab("Sentence Quest", label);
    } else if (typeof window.updateTrackedModule === "function") {
        window.updateTrackedModule(label);
    }
}

async function syncSentenceQuestProgressToKaura(stageId, score, starsEarned, isBoss = false) {
    const apiUrl = (window.KAURA_AUTH_CONFIG && window.KAURA_AUTH_CONFIG.apiUrl)
        || APPS_SCRIPT_EVALUATOR_URL;
    const session = window.KAURA_AUTH && typeof window.KAURA_AUTH.getSession === "function"
        ? window.KAURA_AUTH.getSession()
        : null;

    if (!apiUrl || !session || !session.token) return;

    const totalAllStars = Object.values(gameState.stageProgress).reduce((acc, p) => acc + (p.stars || 0), 0);

    try {
        await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
                action: "record_game_score",
                token: session.token,
                game: "sentence-quest",
                stageId: String(stageId),
                score: Number(score) || 0,
                stars: Number(starsEarned) || 0,
                totalStars: totalAllStars,
                isBoss: Boolean(isBoss)
            }),
            redirect: "follow"
        });
    } catch (e) {
        // Silent fallback: progress remains safely persisted in localStorage
    }
}

async function loadSentenceQuestProgressFromKaura() {
    const apiUrl = (window.KAURA_AUTH_CONFIG && window.KAURA_AUTH_CONFIG.apiUrl)
        || APPS_SCRIPT_EVALUATOR_URL;
    const session = window.KAURA_AUTH && typeof window.KAURA_AUTH.getSession === "function"
        ? window.KAURA_AUTH.getSession()
        : null;

    if (!apiUrl || !session || !session.token) return;

    try {
        const url = `${apiUrl}?action=get_game_progress&game=sentence-quest&token=${encodeURIComponent(session.token)}`;
        const resp = await fetch(url, {
            method: "GET",
            redirect: "follow"
        });
        if (!resp.ok) return;

        const result = await resp.json();
        if (!result || !result.success || !result.stageProgress) return;

        let changed = false;

        Object.entries(result.stageProgress).forEach(([stageId, remote]) => {
            const local = gameState.stageProgress[stageId] || { unlocked: false, stars: 0, bestScore: 0 };
            const remoteStars = Number(remote.stars) || 0;
            const remoteBestScore = Number(remote.bestScore) || 0;
            const mergedStars = Math.max(local.stars || 0, remoteStars);
            const mergedScore = Math.max(local.bestScore || 0, remoteBestScore);
            const shouldUnlock = Boolean(local.unlocked || remote.unlocked || mergedStars > 0);

            if (
                mergedStars !== (local.stars || 0) ||
                mergedScore !== (local.bestScore || 0) ||
                shouldUnlock !== Boolean(local.unlocked)
            ) {
                gameState.stageProgress[stageId] = {
                    unlocked: shouldUnlock,
                    stars: mergedStars,
                    bestScore: mergedScore
                };
                changed = true;
            }
        });

        // Pastikan stage berikutnya ikut terbuka jika stage sebelumnya sudah memiliki bintang
        ALL_WORLDS.forEach(w => {
            w.stages.forEach((st, idx) => {
                const curr = gameState.stageProgress[st.id];
                if (curr && (curr.stars || 0) > 0 && idx + 1 < w.stages.length) {
                    const nextSt = w.stages[idx + 1];
                    const nextProg = gameState.stageProgress[nextSt.id] || { unlocked: false, stars: 0, bestScore: 0 };
                    if (!nextProg.unlocked) {
                        gameState.stageProgress[nextSt.id] = { ...nextProg, unlocked: true };
                        changed = true;
                    }
                }
            });
        });

        if (changed) {
            saveGameState();
            renderWorldMap();
        }
    } catch (e) {
        // Silent fallback: tetap gunakan progres localStorage jika offline
    }
}

// =========================================================================
// 2. RUNTIME STATE & SOUND EFFECTS (SINGLETON AUDIO CONTEXT)
// =========================================================================
const STAGE_TOTAL_QUESTIONS = 5;
let currentStage = null;
let activeRoll = null;
let isCustomFormulaPracticeMode = false;
let briefingIntent = "stage";
let practiceSolvedCount = 0;
let stageQuestionStep = 0;
let stageQuestionScores = [];
let stageQuestionHistory = [];
let transformerStep = 0;
let transformerScores = [];
let transformerHistory = [];
let hintsUsedInRound = [];

let bossState = {
    active: false,
    bossHp: 240,
    bossMaxHp: 240,
    playerHp: 3,
    turn: 0,
    timerId: null,
    timeLeft: 30,
    history: []
};

const AudioFX = {
    ctx: null,
    playTone(freq, type = "sine", duration = 0.12, gainVal = 0.08) {
        if (!gameState || !gameState.soundEnabled) return;
        try {
            if (!this.ctx) {
                this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (this.ctx.state === "suspended") {
                this.ctx.resume();
            }
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
            gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) {}
    },
    click() { this.playTone(520, "triangle", 0.07, 0.05); },
    coin() { this.playTone(780, "sine", 0.15, 0.08); },
    success() {
        this.playTone(523, "triangle", 0.12, 0.08);
        setTimeout(() => this.playTone(659, "triangle", 0.12, 0.08), 90);
        setTimeout(() => this.playTone(784, "triangle", 0.2, 0.09), 180);
    },
    error() {
        this.playTone(220, "sawtooth", 0.18, 0.07);
        setTimeout(() => this.playTone(175, "sawtooth", 0.22, 0.07), 120);
    }
};

function generateDynamicStageRoll(stage, prevRoll = null) {
    const wCfg = getCurrentWorld();
    const verb = pickRandomItem(VERB_BANK, prevRoll ? prevRoll.verb : null);

    let mode = "positive";
    let anchor = null;
    let bridgeWord = null;
    let forbiddenWord = null;
    let targetGrammarLabel = wCfg.title;
    let mechanicLabel = stage.mechanicLabel || "Classic";
    let instruction = "";

    if (stage.mechanicType === "anchored") {
        anchor = pickRandomItem(SINGULAR_ANCHORS, prevRoll ? prevRoll.anchor : null);
        mode = "positive";
        targetGrammarLabel = `${wCfg.shortTitle} • Subjek Tunggal`;
        instruction = `Susun kalimat POSITIF (${wCfg.shortTitle}) memakai "${verb.base}" dengan subjek wajib "${anchor.text}".`;
    } else if (stage.mechanicType === "negative") {
        mode = "negative";
        targetGrammarLabel = `${wCfg.shortTitle} • Kalimat Negatif (-)`;
        instruction = `Susun kalimat NEGATIF (${wCfg.shortTitle}) menggunakan "${wCfg.forms.negAux}" + kata "${verb.base}".`;
    } else if (stage.mechanicType === "question") {
        mode = "question";
        targetGrammarLabel = `${wCfg.shortTitle} • Kalimat Tanya (?)`;
        instruction = `Susun kalimat TANYA (${wCfg.shortTitle}) memakai "${wCfg.forms.qAux}" + kata "${verb.base}", akhiri tanda tanya (?).`;
    } else if (stage.mechanicType === "bridge") {
        const bridges = WORLD_TIME_BRIDGES[wCfg.id] || WORLD_TIME_BRIDGES[1];
        bridgeWord = pickRandomItem(bridges, prevRoll ? prevRoll.bridgeWord : null);
        mode = "positive";
        targetGrammarLabel = `${wCfg.shortTitle} • The Bridge`;
        instruction = `Gabungkan kata kerja "${verb.base}" dan penanda "${bridgeWord}" dalam pola ${wCfg.title}.`;
    } else if (stage.mechanicType === "forbidden") {
        mode = "positive";
        const safeForbiddenPool = getSafeForbiddenWordsForContext(wCfg.id, mode, verb);
        forbiddenWord = pickRandomItem(safeForbiddenPool, prevRoll ? prevRoll.forbiddenWord : null);
        targetGrammarLabel = `${wCfg.shortTitle} • Forbidden Word`;
        instruction = `Buat kalimat ${wCfg.shortTitle} memakai "${verb.base}" TANPA menggunakan kata "${forbiddenWord}".`;
    } else if (stage.mechanicType === "transformer") {
        const trioModes = ["positive", "negative", "question"];
        mode = trioModes[transformerStep % 3];
        if (mode === "positive") {
            targetGrammarLabel = `Rapid Trio 1/3 • Positif (+)`;
            mechanicLabel = "Bentuk Positif (+)";
            instruction = `Langkah 1 dari 3: Susun kalimat POSITIF (${wCfg.shortTitle}) memakai "${verb.base}".`;
        } else if (mode === "negative") {
            targetGrammarLabel = `Rapid Trio 2/3 • Negatif (-)`;
            mechanicLabel = "Bentuk Negatif (-)";
            instruction = `Langkah 2 dari 3: Susun kalimat NEGATIF (${wCfg.forms.negAux}) memakai "${verb.base}".`;
        } else {
            targetGrammarLabel = `Rapid Trio 3/3 • Tanya (?)`;
            mechanicLabel = "Bentuk Tanya (?)";
            instruction = `Langkah 3 dari 3: Susun kalimat TANYA (${wCfg.forms.qAux}) memakai "${verb.base}"?`;
        }
    } else {
        mode = "positive";
        targetGrammarLabel = `${wCfg.shortTitle} • Pola Utama`;
        instruction = `Susun satu kalimat ${wCfg.title} lengkap menggunakan kata "${verb.base}" (${verb.meaning}).`;
    }

    const goodEx = wCfg.buildExample(verb, mode, anchor, bridgeWord);
    const badEx = wCfg.buildBadExample(verb, mode, anchor);

    return {
        worldId: wCfg.id,
        stageId: stage.id,
        verb,
        anchor,
        bridgeWord,
        forbiddenWord,
        mode,
        targetGrammarLabel,
        mechanicLabel,
        instruction,
        badEx,
        goodEx,
        placeholder: `Ketik kalimat ${wCfg.shortTitle} dalam bahasa Inggris...`
    };
}

function toggleInlineFormulaBar() {
    const bar = document.getElementById("inline-formula-bar");
    if (bar) bar.classList.toggle("hidden");
}

function toggleWorldCheatSheet() {
    const sheet = document.getElementById("world-cheat-sheet");
    if (!sheet) return;
    sheet.classList.toggle("hidden");
    if (!sheet.classList.contains("hidden")) {
        renderWorldCheatSheet();
    }
}

function renderWorldCheatSheet() {
    const wCfg = getCurrentWorld();
    const titleEl = document.getElementById("cheat-sheet-title");
    const gridEl = document.getElementById("cheat-sheet-grid");
    if (!gridEl) return;

    if (titleEl) titleEl.textContent = `Pola Inti ${wCfg.title}`;
    const f = wCfg.forms;
    const sampleVerb = VERB_BANK[0];

    gridEl.innerHTML = `
        <div class="rounded-xl bg-white border border-emerald-300 p-2.5 space-y-1">
            <div class="text-[10px] font-extrabold uppercase text-resort-emerald">Positif (+)</div>
            <div class="font-mono font-extrabold text-resort-charcoal text-[11px]">${f.posSubj} + ${f.posVerb}</div>
            <div class="text-[11px] text-stone-600 italic">"${wCfg.buildExample(sampleVerb, "positive", null, null)}"</div>
        </div>
        <div class="rounded-xl bg-white border border-rose-300 p-2.5 space-y-1">
            <div class="text-[10px] font-extrabold uppercase text-rose-700">Negatif (-)</div>
            <div class="font-mono font-extrabold text-resort-charcoal text-[11px]">Subjek + ${f.negAux} + ${f.negVerb}</div>
            <div class="text-[11px] text-stone-600 italic">"${wCfg.buildExample(sampleVerb, "negative", null, null)}"</div>
        </div>
        <div class="rounded-xl bg-white border border-cyan-300 p-2.5 space-y-1">
            <div class="text-[10px] font-extrabold uppercase text-cyan-700">Tanya (?)</div>
            <div class="font-mono font-extrabold text-resort-charcoal text-[11px]">${f.qAux} + Subjek + ${f.qVerb}</div>
            <div class="text-[11px] text-stone-600 italic">"${wCfg.buildExample(sampleVerb, "question", null, null)}"</div>
        </div>
    `;
}

function insertChipWord(word) {
    const inputEl = document.getElementById("sentence-input");
    if (!inputEl) return;
    AudioFX.click();

    const current = inputEl.value;
    const needsSpace = current.length > 0 && !/\s$/.test(current);
    const formatted = current.trim().length === 0
        ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        : word.toLowerCase();

    inputEl.value = current + (needsSpace ? " " : "") + formatted + " ";
    inputEl.focus();
    inputEl.dispatchEvent(new Event("input"));
}

function updateLiveRequirementChecklist() {
    const pillsEl = document.getElementById("live-requirement-pills");
    const inputEl = document.getElementById("sentence-input");
    if (!pillsEl || !activeRoll) return;

    const text = (inputEl ? inputEl.value : "").trim();
    const lower = text.toLowerCase();
    const v = activeRoll.verb;
    const validForms = Array.from(new Set([
        v.base.toLowerCase(),
        v.third.toLowerCase(),
        v.ing.toLowerCase(),
        v.past.toLowerCase(),
        v.pp.toLowerCase()
    ]));

    const hasVerb = validForms.some(f => new RegExp(`\\b${escapeRegExp(f)}\\b`, "i").test(lower));
    const checks = [
        { label: `Kata: ${v.base}`, met: hasVerb }
    ];

    if (activeRoll.anchor) {
        checks.push({
            label: `Subjek: ${activeRoll.anchor.text}`,
            met: lower.includes(activeRoll.anchor.text.toLowerCase())
        });
    }
    if (activeRoll.bridgeWord) {
        checks.push({
            label: `Penanda: ${activeRoll.bridgeWord}`,
            met: lower.includes(activeRoll.bridgeWord.toLowerCase())
        });
    }
    if (activeRoll.forbiddenWord) {
        const usedForbidden = new RegExp(`\\b${escapeRegExp(activeRoll.forbiddenWord.toLowerCase())}\\b`, "i").test(lower);
        checks.push({
            label: `Tanpa: ${activeRoll.forbiddenWord}`,
            met: text.length > 0 && !usedForbidden
        });
    }
    if (activeRoll.mode === "question") {
        checks.push({
            label: "Tanda Tanya (?)",
            met: text.endsWith("?")
        });
    } else {
        checks.push({
            label: "Tanda Titik (.)",
            met: /[.!]$/.test(text)
        });
    }

    pillsEl.innerHTML = checks.map(c => `
        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-extrabold transition-colors ${
            c.met
                ? "bg-emerald-100 border-emerald-300 text-resort-emerald"
                : "bg-resort-sand border-stone-300 text-stone-600"
        }">
            <i class="fa-solid ${c.met ? "fa-circle-check text-resort-emerald" : "fa-circle text-stone-400 text-[8px]"}"></i>
            <span>${c.label}</span>
        </span>
    `).join("");
}

function renderQuickInsertChips() {
    const chipsEl = document.getElementById("quick-insert-chips");
    if (!chipsEl || !activeRoll) return;

    const wCfg = getCurrentWorld();
    const v = activeRoll.verb;
    const suggestions = new Set([v.base]);

    if (wCfg.id === 1 && activeRoll.mode === "positive") suggestions.add(v.third.toUpperCase());
    if (wCfg.id === 2) suggestions.add(v.ing.toUpperCase());
    if (wCfg.id === 3 && activeRoll.mode === "positive") suggestions.add(v.past.toUpperCase());
    if (wCfg.id === 5) suggestions.add(v.pp.toUpperCase());

    if (activeRoll.anchor) suggestions.add(activeRoll.anchor.text);
    if (activeRoll.bridgeWord) suggestions.add(activeRoll.bridgeWord);
    if (activeRoll.mode === "negative") {
        const negStarter = wCfg.forms.negAux.split("/")[0].trim().toUpperCase();
        suggestions.add(negStarter);
    }
    if (activeRoll.mode === "question") {
        const qStarter = wCfg.forms.qAux.split("/")[0].trim().toUpperCase();
        suggestions.add(qStarter);
    }

    chipsEl.innerHTML = `
        <span class="text-[10px] font-extrabold uppercase tracking-wider text-stone-500 mr-1">Sisipkan:</span>
        ${Array.from(suggestions).map(word => `
            <button type="button" onclick="insertChipWord('${word.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-50 active:bg-emerald-100 border border-stone-300 hover:border-resort-emerald text-[11px] font-extrabold text-resort-charcoal transition shadow-2xs">
                + ${word}
            </button>
        `).join("")}
    `;
}

function showGameplayStatusBanner(message, type = "info") {
    const banner = document.getElementById("gameplay-status-banner");
    const iconEl = document.getElementById("gameplay-status-icon");
    const textEl = document.getElementById("gameplay-status-text");
    if (!banner || !textEl) return;

    const styles = {
        success: "rounded-2xl bg-emerald-100 border-2 border-emerald-300 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-emerald-950 flex items-center justify-between gap-2 animate-pop",
        error: "rounded-2xl bg-rose-100 border-2 border-rose-300 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-rose-900 flex items-center justify-between gap-2 animate-pop",
        info: "rounded-2xl bg-amber-50 border-2 border-amber-300 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-amber-950 flex items-center justify-between gap-2 animate-pop"
    };
    const icons = {
        success: "fa-solid fa-circle-check text-resort-emerald",
        error: "fa-solid fa-circle-exclamation text-rose-700",
        info: "fa-solid fa-circle-info text-resort-gold"
    };

    banner.className = styles[type] || styles.info;
    if (iconEl) iconEl.className = icons[type] || icons.info;
    textEl.textContent = message;
}

function hideGameplayStatusBanner() {
    const banner = document.getElementById("gameplay-status-banner");
    if (banner) banner.classList.add("hidden");
}

function skipPracticeWord() {
    if (!currentStage || !isCustomFormulaPracticeMode) return;
    AudioFX.click();
    hideGameplayStatusBanner();
    activeRoll = generateDynamicStageRoll(currentStage, activeRoll);
    const inlineEx = document.getElementById("inline-formula-example");
    if (inlineEx) inlineEx.innerHTML = `Contoh: <span class="text-resort-emerald font-bold">"${activeRoll.goodEx}"</span>`;
    startStageGameplay();
}

// =========================================================================
// 3. GAME STATE & PERSISTENCE (PER-USER STORAGE)
// =========================================================================
const PENALTY_DURATION_MS = 5 * 60 * 1000;
const MAX_STAGE_HEARTS = 3;

function buildDefaultStageProgress() {
    const map = {};
    ALL_WORLDS.forEach(w => {
        w.stages.forEach((st, idx) => {
            map[st.id] = { unlocked: idx === 0, stars: 0, bestScore: 0 };
        });
    });
    return map;
}

const DEFAULT_STATE = {
    hearts: MAX_STAGE_HEARTS,
    maxHearts: MAX_STAGE_HEARTS,
    cooldownUntil: 0,
    streak: 0,
    unlockAll: false,
    activeWorldId: 1,
    stageProgress: buildDefaultStageProgress(),
    soundEnabled: true
};

let gameState = loadGameState();
activeWorldId = gameState.activeWorldId || 1;
let cooldownTicker = null;

function loadGameState() {
    try {
        const raw = localStorage.getItem(getKauraStorageKey()) || localStorage.getItem("sentence_quest_6worlds_v1");
        if (raw) {
            const parsed = JSON.parse(raw);
            const merged = {
                ...DEFAULT_STATE,
                ...parsed,
                maxHearts: MAX_STAGE_HEARTS,
                hearts: typeof parsed.hearts === "number" ? Math.min(MAX_STAGE_HEARTS, Math.max(0, parsed.hearts)) : MAX_STAGE_HEARTS,
                stageProgress: {
                    ...buildDefaultStageProgress(),
                    ...(parsed.stageProgress || {})
                }
            };
            if (merged.cooldownUntil && Date.now() >= merged.cooldownUntil) {
                merged.cooldownUntil = 0;
                merged.hearts = MAX_STAGE_HEARTS;
            }
            return merged;
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveGameState() {
    gameState.activeWorldId = activeWorldId;
    try {
        localStorage.setItem(getKauraStorageKey(), JSON.stringify(gameState));
    } catch (e) {}
    updateTopBarUI();
}

function switchActiveWorld(wId) {
    if (activeWorldId === wId) return;
    AudioFX.click();
    activeWorldId = wId;
    saveGameState();
    renderWorldMap();
    const wCfg = getCurrentWorld();
    trackSentenceQuestActivity(`World ${wCfg.id}: ${wCfg.shortTitle}`);
}

function getRemainingCooldownMs() {
    if (!gameState.cooldownUntil) return 0;
    const rem = gameState.cooldownUntil - Date.now();
    if (rem <= 0) {
        gameState.cooldownUntil = 0;
        gameState.hearts = MAX_STAGE_HEARTS;
        saveGameState();
        if (document.getElementById("view-map") && !document.getElementById("view-map").classList.contains("hidden")) {
            renderWorldMap();
        }
        showToast("Waktu penalti selesai! 3 Nyawa Main Stage telah pulih.", "success");
        return 0;
    }
    return rem;
}

function formatCooldownTime(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${mins}:${secs}`;
}

function startCooldownTickerIfNeeded() {
    if (cooldownTicker) clearInterval(cooldownTicker);
    cooldownTicker = setInterval(() => {
        const rem = getRemainingCooldownMs();
        const hudBadge = document.getElementById("hud-cooldown-badge");
        const hudText = document.getElementById("hud-cooldown-text");
        const mapBanner = document.getElementById("map-cooldown-banner");
        const bannerText = document.getElementById("banner-cooldown-timer");

        if (rem > 0) {
            const formatted = formatCooldownTime(rem);
            if (hudBadge) {
                hudBadge.classList.remove("hidden");
                hudBadge.classList.add("flex");
            }
            if (hudText) hudText.textContent = formatted;
            if (mapBanner) mapBanner.classList.remove("hidden");
            if (bannerText) bannerText.textContent = formatted;
            document.querySelectorAll(".stage-cooldown-btn-label").forEach(el => {
                el.textContent = `Penalti ${formatted}`;
            });
        } else {
            if (hudBadge) {
                hudBadge.classList.add("hidden");
                hudBadge.classList.remove("flex");
            }
            if (mapBanner) mapBanner.classList.add("hidden");
        }
    }, 500);
}

function renderStageHeartsPill() {
    const pill = document.getElementById("stage-hearts-pill");
    const icons = document.getElementById("stage-hearts-icons");
    const label = document.getElementById("stage-hearts-label");
    if (!pill) return;

    if (isCustomFormulaPracticeMode || bossState.active) {
        pill.classList.add("hidden");
        pill.classList.remove("flex");
        return;
    }

    pill.classList.remove("hidden");
    pill.classList.add("flex");
    if (icons) {
        icons.innerHTML = [1, 2, 3].map(h =>
            `<i class="fa-solid fa-heart ${gameState.hearts >= h ? "text-rose-500" : "text-stone-300"}"></i>`
        ).join("");
    }
    if (label) {
        label.textContent = `${gameState.hearts}/${MAX_STAGE_HEARTS}`;
    }
}

function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

function updateTopBarUI() {
    const world = getCurrentWorld();
    const totalAllStars = Object.values(gameState.stageProgress).reduce((acc, p) => acc + (p.stars || 0), 0);
    const worldStars = world.stages.reduce((acc, st) => acc + (gameState.stageProgress[st.id]?.stars || 0), 0);

    setText("hud-world-subtitle", `World ${world.id} • ${world.shortTitle}`);
    setText("total-stars", totalAllStars);
    setText("total-worlds-stars-summary", `Total Bintang: ${totalAllStars} / ${ALL_WORLDS.length * 33}`);
    setText("world-stars-progress", `${worldStars} / 33`);

    const regularStages = world.stages.filter(s => !s.isBoss);
    const completedStages = regularStages.filter(s => (gameState.stageProgress[s.id]?.stars || 0) > 0).length;
    setText("world-stages-completed-text", `${completedStages} / ${regularStages.length}`);
    const pct = Math.round((completedStages / regularStages.length) * 100);
    const progBar = document.getElementById("world-stages-progress-bar");
    if (progBar) progBar.style.width = `${pct}%`;

    const streakBadge = document.getElementById("streak-badge");
    if (streakBadge) {
        if ((gameState.streak || 0) > 0) {
            streakBadge.classList.remove("hidden");
            streakBadge.classList.add("flex");
            setText("streak-text", `${gameState.streak}`);
        } else {
            streakBadge.classList.add("hidden");
            streakBadge.classList.remove("flex");
        }
    }
}

function navigateTo(viewName) {
    stopBossTimer();
    if (viewName === "map") {
        stageQuestionStep = 0;
        stageQuestionScores = [];
        stageQuestionHistory = [];
        transformerStep = 0;
        transformerScores = [];
        transformerHistory = [];
        bossState.active = false;
    }
    ["map", "briefing", "gameplay", "result"].forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) {
            if (v === viewName) el.classList.remove("hidden");
            else el.classList.add("hidden");
        }
    });
    if (viewName === "map") {
        renderWorldMap();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectStage(stageId, practiceOnly = false) {
    const world = getCurrentWorld();
    const found = world.stages.find(s => s.id === stageId);
    if (!found) return;

    const idx = world.stages.findIndex(s => s.id === stageId);
    const prevStage = idx > 0 ? world.stages[idx - 1] : null;
    const prevCompleted = prevStage ? (gameState.stageProgress[prevStage.id]?.stars || 0) > 0 : true;
    const isUnlocked = Boolean(gameState.unlockAll || idx === 0 || gameState.stageProgress[stageId]?.unlocked || prevCompleted);

    if (!isUnlocked) {
        AudioFX.error();
        showToast(`Selesaikan Stage ${prevStage ? prevStage.id : ""} terlebih dahulu untuk membuka stage ini.`, "warning");
        return;
    }

    if (!practiceOnly) {
        const rem = getRemainingCooldownMs();
        if (rem > 0 || gameState.hearts <= 0) {
            AudioFX.error();
            showToast(`Main Stage masih dalam penalti (${formatCooldownTime(rem)}). Gunakan mode Latih Rumus dulu!`, "warning");
            return;
        }
    }

    AudioFX.click();
    currentStage = found;
    stageQuestionStep = 0;
    stageQuestionScores = [];
    stageQuestionHistory = [];
    transformerStep = 0;
    transformerScores = [];
    transformerHistory = [];
    hideGameplayStatusBanner();
    trackSentenceQuestActivity(`Stage ${found.id} — ${found.title}`);

    if (found.isBoss) {
        startBossBattle();
        return;
    }

    if (practiceOnly) {
        isCustomFormulaPracticeMode = true;
        practiceSolvedCount = 0;
        showPreGameBriefing(found, "practice");
        return;
    }

    isCustomFormulaPracticeMode = false;
    showPreGameBriefing(found, "stage");
}

function showPreGameBriefing(stage, intent = "stage") {
    briefingIntent = intent;
    const previewRoll = generateDynamicStageRoll(stage);
    setText("briefing-stage-tag", intent === "practice" ? `Latih Rumus • Stage ${stage.id}` : `Stage ${stage.id}`);
    setText("briefing-title", stage.title);
    setText("briefing-subtitle", stage.subtitle);
    setText("briefing-when-text", stage.whenText);
    setText("briefing-bad-ex", previewRoll.badEx);
    setText("briefing-good-ex", previewRoll.goodEx);

    const practiceBtn = document.getElementById("briefing-practice-btn");
    const startBtn = document.getElementById("briefing-start-btn");

    if (intent === "practice") {
        if (practiceBtn) practiceBtn.classList.add("hidden");
        if (startBtn) {
            startBtn.className = "btn-game flex-1 py-3.5 px-5 rounded-2xl bg-cyan-600 hover:bg-cyan-500 border-cyan-800 text-white font-extrabold text-sm flex items-center justify-center gap-2";
            startBtn.innerHTML = `<i class="fa-solid fa-infinity"></i> <span>Mulai Latih Rumus</span>`;
        }
    } else {
        if (practiceBtn) practiceBtn.classList.remove("hidden");
        if (startBtn) {
            startBtn.className = "btn-game flex-1 py-3.5 px-5 rounded-2xl bg-resort-emerald hover:bg-emerald-800 border-emerald-950 text-white font-extrabold text-sm flex items-center justify-center gap-2";
            startBtn.innerHTML = `<i class="fa-solid fa-play"></i> <span>Mulai Tantangan (${stage.isTransformer ? "3 Bentuk" : "5 Soal"})</span>`;
        }
    }

    const blocksContainer = document.getElementById("briefing-formula-blocks");
    if (blocksContainer && stage.formulaBlocks) {
        blocksContainer.innerHTML = stage.formulaBlocks.map((b, i) => `
            <span class="px-3 py-1.5 rounded-xl border text-xs font-extrabold ${b.color}">${b.label}</span>
            ${i < stage.formulaBlocks.length - 1 ? '<span class="text-stone-500 font-bold">+</span>' : ''}
        `).join("");
    }

    const inlineText = document.getElementById("inline-formula-text");
    const inlineEx = document.getElementById("inline-formula-example");
    if (inlineText) inlineText.textContent = stage.formulaText;
    if (inlineEx) inlineEx.innerHTML = `Contoh: <span class="text-resort-emerald font-bold">"${previewRoll.goodEx}"</span>`;

    navigateTo("briefing");
}

function enterCustomFormulaPracticeFromBriefing() {
    if (!currentStage) return;
    AudioFX.click();
    isCustomFormulaPracticeMode = true;
    practiceSolvedCount = 0;
    transformerStep = 0;
    activeRoll = generateDynamicStageRoll(currentStage);
    startStageGameplay();
    showGameplayStatusBanner(`Mode Latih Rumus Stage ${currentStage.id} dimulai. Klik "Tantang Stage" kapan saja jika sudah PD!`, "info");
}

function switchFromPracticeToStageChallenge() {
    if (!currentStage) return;
    const rem = getRemainingCooldownMs();
    if (rem > 0 || gameState.hearts <= 0) {
        AudioFX.error();
        showToast(`Main Stage masih dalam penalti (${formatCooldownTime(rem)}). Terus berlatih di Latih Rumus dulu!`, "warning");
        return;
    }
    AudioFX.coin();
    isCustomFormulaPracticeMode = false;
    stageQuestionStep = 0;
    stageQuestionScores = [];
    stageQuestionHistory = [];
    transformerStep = 0;
    transformerScores = [];
    transformerHistory = [];
    activeRoll = generateDynamicStageRoll(currentStage);
    startStageGameplay();
    showGameplayStatusBanner(`Tantangan Stage ${currentStage.id} dimulai! Selesaikan ${currentStage.isTransformer ? 3 : STAGE_TOTAL_QUESTIONS} soal beruntun.`, "info");
}

// =========================================================================
// 4. GAMEPLAY ARENA & BOSS BATTLE SETUP
// =========================================================================
function updateHint3ButtonUI() {
    const btn3 = document.getElementById("hint-btn-3");
    if (!btn3) return;
    btn3.disabled = false;
    btn3.classList.remove("opacity-50", "cursor-not-allowed");

    if (isCustomFormulaPracticeMode) {
        btn3.className = "px-3 py-2 rounded-xl bg-resort-sand hover:bg-stone-200 border border-stone-300 text-xs font-extrabold text-resort-charcoal transition whitespace-nowrap shrink-0";
        btn3.textContent = "3. Contoh (Gratis)";
        btn3.title = "Gratis di Mode Latih Rumus";
    } else {
        btn3.className = "px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-300 text-xs font-extrabold text-rose-900 transition whitespace-nowrap shrink-0";
        btn3.textContent = "3. Contoh (-1 ❤️)";
        btn3.title = "Mengurangi 1 Nyawa di Main Stage / Boss Battle";
    }
}

function startStageGameplay() {
    if (!activeRoll && currentStage) {
        activeRoll = generateDynamicStageRoll(currentStage);
    }
    bossState.active = false;
    stopBossTimer();
    hintsUsedInRound = [];

    const bossHud = document.getElementById("boss-hud");
    if (bossHud) bossHud.classList.add("hidden");

    const practiceBadge = document.getElementById("practice-mode-badge");
    const switchChallengeBtn = document.getElementById("btn-switch-to-challenge");
    const practiceCounter = document.getElementById("practice-counter-badge");
    const skipBtn = document.getElementById("btn-skip-word");

    if (isCustomFormulaPracticeMode) {
        if (practiceBadge) practiceBadge.classList.remove("hidden");
        if (switchChallengeBtn) {
            switchChallengeBtn.classList.remove("hidden");
            switchChallengeBtn.classList.add("flex");
        }
        if (practiceCounter) {
            practiceCounter.classList.remove("hidden");
            practiceCounter.textContent = `Terjawab: ${practiceSolvedCount}`;
        }
        if (skipBtn) {
            skipBtn.classList.remove("hidden");
            skipBtn.classList.add("flex");
        }
    } else {
        if (practiceBadge) practiceBadge.classList.add("hidden");
        if (switchChallengeBtn) {
            switchChallengeBtn.classList.add("hidden");
            switchChallengeBtn.classList.remove("flex");
        }
        if (practiceCounter) practiceCounter.classList.add("hidden");
        if (skipBtn) {
            skipBtn.classList.add("hidden");
            skipBtn.classList.remove("flex");
        }
    }

    renderStageHeartsPill();

    [1, 2].forEach(t => {
        const btn = document.getElementById(`hint-btn-${t}`);
        if (btn) {
            btn.disabled = false;
            btn.classList.remove("opacity-50", "cursor-not-allowed");
        }
    });
    updateHint3ButtonUI();

    const activeHintsBox = document.getElementById("active-hints-box");
    const activeHintsList = document.getElementById("active-hints-list");
    if (activeHintsBox) activeHintsBox.classList.add("hidden");
    if (activeHintsList) activeHintsList.innerHTML = "";

    const stageHeader = currentStage.isTransformer
        ? `Stage ${currentStage.id} • Rapid Trio (${transformerStep + 1}/3)`
        : isCustomFormulaPracticeMode
            ? `Latih Rumus • Stage ${currentStage.id}`
            : `Stage ${currentStage.id} • Soal ${stageQuestionStep + 1}/${STAGE_TOTAL_QUESTIONS}`;

    setText("gameplay-stage-label", stageHeader);
    setText("gameplay-target-grammar", activeRoll.targetGrammarLabel);
    setText("gameplay-mechanic-label", activeRoll.mechanicLabel);
    setText("gameplay-instruction", activeRoll.instruction);

    renderQuestionProgressBoxes();
    renderPromptCards(activeRoll);
    renderQuickInsertChips();

    const inputEl = document.getElementById("sentence-input");
    if (inputEl) {
        inputEl.value = "";
        inputEl.placeholder = activeRoll.placeholder || "Ketik kalimat bahasa Inggris lengkap di sini...";
        setTimeout(() => inputEl.focus(), 50);
    }
    updateLiveRequirementChecklist();
    setText("word-count-label", "0 kata");
    navigateTo("gameplay");
}

function renderQuestionProgressBoxes() {
    const container = document.getElementById("question-progress-boxes");
    if (!container) return;

    if (isCustomFormulaPracticeMode || bossState.active) {
        container.classList.add("hidden");
        container.innerHTML = "";
        return;
    }

    const total = currentStage && currentStage.isTransformer ? 3 : STAGE_TOTAL_QUESTIONS;
    const completed = currentStage && currentStage.isTransformer ? transformerStep : stageQuestionStep;

    container.classList.remove("hidden");
    let boxesHtml = "";
    for (let i = 0; i < total; i++) {
        const isDone = i < completed;
        const isCurrent = i === completed;
        const boxClass = isDone
            ? "bg-resort-emerald border-emerald-800 text-white shadow-xs"
            : isCurrent
                ? "bg-amber-50 border-amber-400 text-amber-900 ring-2 ring-amber-400/20"
                : "bg-resort-sand border-stone-200 text-stone-400";
        boxesHtml += `
            <div class="w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-extrabold transition-all duration-300 ${boxClass}" title="Soal ${i + 1}">
                ${isDone ? '<i class="fa-solid fa-check"></i>' : i + 1}
            </div>
        `;
    }
    container.innerHTML = boxesHtml;
}

function renderPromptCards(roll) {
    const area = document.getElementById("prompt-cards-area");
    if (!area || !roll) return;

    const hasSecondCard = Boolean(roll.anchor || roll.bridgeWord || roll.forbiddenWord || roll.mode === "negative" || roll.mode === "question");
    area.className = hasSecondCard
        ? "grid grid-cols-2 sm:flex sm:flex-wrap items-stretch justify-center gap-2.5 sm:gap-3"
        : "flex flex-wrap items-stretch justify-center gap-2.5 sm:gap-3";

    let html = `
        <div class="px-3.5 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-center sm:min-w-[155px] shadow-2xs flex flex-col justify-center">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-resort-emerald">Kata Kunci</div>
            <div class="text-lg sm:text-2xl font-black text-resort-charcoal tracking-wide mt-0.5 break-words">${roll.verb.base}</div>
            <div class="text-[11px] sm:text-xs text-stone-600 font-semibold mt-0.5">(${roll.verb.meaning})</div>
        </div>
    `;

    if (roll.anchor) {
        html += `
            <div class="px-3.5 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-amber-100 border-2 border-amber-300 text-center sm:min-w-[155px] shadow-2xs flex flex-col justify-center">
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-amber-800">Subjek Wajib</div>
                <div class="text-lg sm:text-2xl font-black text-amber-950 tracking-wide mt-0.5 break-words">${roll.anchor.text}</div>
                <div class="text-[11px] sm:text-xs text-amber-800 font-semibold mt-0.5">(Tunggal)</div>
            </div>
        `;
    }

    if (roll.bridgeWord) {
        html += `
            <div class="px-3.5 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-cyan-100 border-2 border-cyan-300 text-center sm:min-w-[155px] shadow-2xs flex flex-col justify-center">
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-cyan-800">Penanda Wajib</div>
                <div class="text-base sm:text-2xl font-black text-cyan-950 tracking-wide mt-0.5 break-words">${roll.bridgeWord}</div>
                <div class="text-[11px] sm:text-xs text-cyan-800 font-semibold mt-0.5">(Gabungkan)</div>
            </div>
        `;
    }

    if (roll.forbiddenWord) {
        html += `
            <div class="px-3.5 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-rose-100 border-2 border-rose-300 text-center sm:min-w-[155px] shadow-2xs flex flex-col justify-center">
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-rose-800">Dilarang</div>
                <div class="text-lg sm:text-2xl font-black text-rose-900 tracking-wide mt-0.5 line-through">${roll.forbiddenWord}</div>
                <div class="text-[11px] sm:text-xs text-rose-800 font-semibold mt-0.5">(Hindari)</div>
            </div>
        `;
    }

    if (roll.mode === "negative") {
        html += `
            <div class="px-3.5 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-rose-100 border-2 border-rose-300 text-center sm:min-w-[155px] shadow-2xs flex flex-col justify-center">
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-rose-800">Pola Wajib</div>
                <div class="text-lg sm:text-2xl font-black text-rose-900 tracking-wide mt-0.5">NEGATIF (-)</div>
                <div class="text-[11px] sm:text-xs text-rose-800 font-semibold mt-0.5">(${getCurrentWorld().forms.negAux})</div>
            </div>
        `;
    } else if (roll.mode === "question") {
        html += `
            <div class="px-3.5 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-cyan-100 border-2 border-cyan-300 text-center sm:min-w-[155px] shadow-2xs flex flex-col justify-center">
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-cyan-800">Pola Wajib</div>
                <div class="text-lg sm:text-2xl font-black text-cyan-950 tracking-wide mt-0.5">TANYA (?)</div>
                <div class="text-[11px] sm:text-xs text-cyan-800 font-semibold mt-0.5">(${getCurrentWorld().forms.qAux} ... ?)</div>
            </div>
        `;
    }

    area.innerHTML = html;
}

function startBossBattle() {
    const wCfg = getCurrentWorld();
    isCustomFormulaPracticeMode = false;
    bossState = {
        active: true,
        bossHp: 240,
        bossMaxHp: 240,
        playerHp: 3,
        turn: 0,
        timerId: null,
        timeLeft: 30,
        history: []
    };

    setText("boss-world-subtitle", `World ${wCfg.id} Boss Battle`);
    setText("boss-name-title", wCfg.bossName);

    const bossHud = document.getElementById("boss-hud");
    if (bossHud) bossHud.classList.remove("hidden");

    ["practice-mode-badge", "practice-counter-badge"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
    });
    ["btn-switch-to-challenge", "btn-skip-word"].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.add("hidden");
            el.classList.remove("flex");
        }
    });

    renderStageHeartsPill();
    updateBossHudUI();
    nextBossTurn();
}

function nextBossTurn() {
    bossState.turn += 1;
    bossState.timeLeft = 30;
    hintsUsedInRound = [];

    const bossModes = [
        { mechanicType: "classic", mechanicLabel: "Boss • Positif Dasar" },
        { mechanicType: "anchored", mechanicLabel: "Boss • Subjek Tunggal" },
        { mechanicType: "negative", mechanicLabel: "Boss • Kalimat Negatif (-)" },
        { mechanicType: "question", mechanicLabel: "Boss • Kalimat Tanya (?)" },
        { mechanicType: "bridge", mechanicLabel: "Boss • Jembatan Penanda" }
    ];
    const picked = pickRandomItem(bossModes);
    activeRoll = generateDynamicStageRoll({ ...currentStage, ...picked }, activeRoll);

    [1, 2].forEach(t => {
        const btn = document.getElementById(`hint-btn-${t}`);
        if (btn) {
            btn.disabled = false;
            btn.classList.remove("opacity-50", "cursor-not-allowed");
        }
    });
    updateHint3ButtonUI();

    const activeHintsBox = document.getElementById("active-hints-box");
    const activeHintsList = document.getElementById("active-hints-list");
    if (activeHintsBox) activeHintsBox.classList.add("hidden");
    if (activeHintsList) activeHintsList.innerHTML = "";

    setText("gameplay-stage-label", `Boss Arena • Giliran #${bossState.turn}`);
    setText("gameplay-target-grammar", activeRoll.targetGrammarLabel);
    setText("gameplay-mechanic-label", activeRoll.mechanicLabel);
    setText("gameplay-instruction", activeRoll.instruction);

    renderQuestionProgressBoxes();
    renderPromptCards(activeRoll);
    renderQuickInsertChips();
    updateBossHudUI();

    const inputEl = document.getElementById("sentence-input");
    if (inputEl) {
        inputEl.value = "";
        inputEl.placeholder = "Cepat susun kalimat sebelum waktu habis!";
        setTimeout(() => inputEl.focus(), 50);
    }
    updateLiveRequirementChecklist();
    setText("word-count-label", "0 kata");
    navigateTo("gameplay");
    startBossTimer();
}

function stopBossTimer() {
    if (bossState && bossState.timerId) {
        clearInterval(bossState.timerId);
        bossState.timerId = null;
    }
}

function startBossTimer() {
    stopBossTimer();
    bossState.timerId = setInterval(() => {
        if (!bossState.active) {
            stopBossTimer();
            return;
        }
        bossState.timeLeft = Math.max(0, bossState.timeLeft - 1);
        updateBossHudUI();
        if (bossState.timeLeft <= 0) {
            stopBossTimer();
            const timeoutEval = {
                passed: false,
                totalScore: 0,
                grammarScore: 0,
                naturalScore: 0,
                creativeScore: 0,
                feedback: "Waktu habis (30 detik) sebelum jawaban dikirim!",
                upgrade: activeRoll ? activeRoll.goodEx : "I practice English grammar every day."
            };
            processBossTurnResult("(Waktu Habis)", timeoutEval);
        }
    }, 1000);
}

function updateBossHudUI() {
    const pct = Math.max(0, Math.min(100, Math.round((bossState.bossHp / bossState.bossMaxHp) * 100)));
    setText("boss-hp-text", `${Math.max(0, bossState.bossHp)} / ${bossState.bossMaxHp} HP`);
    const bar = document.getElementById("boss-hp-bar");
    if (bar) bar.style.width = `${pct}%`;

    setText("boss-timer-text", `${Math.max(0, bossState.timeLeft)}s`);

    const heartsRow = document.getElementById("boss-player-hearts");
    if (heartsRow) {
        heartsRow.innerHTML = [1, 2, 3].map(h =>
            `<i class="fa-solid fa-heart ${bossState.playerHp >= h ? "text-rose-500" : "text-stone-300"}"></i>`
        ).join("");
    }
}

// =========================================================================
// 5. 3-TIER HINT SYSTEM (DYNAMIC, ANTI-SPOILER & HEART COST ON TIER 3)
// =========================================================================
function useHint(tier) {
    if (!activeRoll || hintsUsedInRound.includes(tier)) return;

    const wCfg = getCurrentWorld();
    const vBase = activeRoll.verb.base.toLowerCase();
    let hintMessage = "";

    if (tier === 3) {
        // Mode Latih Rumus: Gratis tanpa potong nyawa
        if (!isCustomFormulaPracticeMode) {
            // Mode Boss Battle: Potong 1 HP Boss Battle
            if (bossState.active) {
                if (bossState.playerHp <= 1) {
                    AudioFX.error();
                    showGameplayStatusBanner("HP Boss Battle tinggal 1! Tidak cukup untuk menukar Hint 3.", "error");
                    return;
                }
                bossState.playerHp -= 1;
                updateBossHudUI();
                AudioFX.error();
                showGameplayStatusBanner(`Hint 3 dibuka! Kamu mengorbankan 1 HP (Sisa ${bossState.playerHp} HP).`, "info");
            } else {
                // Mode Main Stage: Potong 1 Nyawa Stage
                if (gameState.hearts <= 1) {
                    AudioFX.error();
                    showGameplayStatusBanner("Nyawa tinggal 1! Tidak cukup untuk menukar Hint 3.", "error");
                    return;
                }
                gameState.hearts = Math.max(0, gameState.hearts - 1);
                saveGameState();
                renderStageHeartsPill();
                AudioFX.error();
                showGameplayStatusBanner(`Hint 3 dibuka! Kamu mengorbankan 1 Nyawa (Sisa ${gameState.hearts}/${MAX_STAGE_HEARTS}).`, "info");
            }
        } else {
            AudioFX.click();
        }

        // Ambil kata kerja lain sebagai contoh agar tidak membocorkan jawaban soal aktif
        const exampleVerb = pickRandomItem(VERB_BANK, activeRoll.verb) || activeRoll.verb;
        const nonSpoilerExample = wCfg.buildExample(
            exampleVerb,
            activeRoll.mode,
            activeRoll.anchor,
            activeRoll.bridgeWord
        );
        hintMessage = `Contoh kerangka (pakai kata lain): "${nonSpoilerExample}"`;
    } else {
        AudioFX.click();
        if (tier === 1) {
            hintMessage = activeRoll.bridgeWord
                ? `Gunakan penanda wajib "${activeRoll.bridgeWord.toLowerCase()}" sesuai pola ${wCfg.shortTitle}.`
                : `Tambahkan konteks waktu atau situasi yang cocok untuk ${wCfg.shortTitle} (misalnya: "${wCfg.sampleTime}").`;
        } else if (tier === 2) {
            hintMessage = `Pola kata kerja ${wCfg.shortTitle}: ${wCfg.forms.formulaSummary} (kata kunci soal: "${vBase}").`;
        }
    }

    hintsUsedInRound.push(tier);

    const btn = document.getElementById(`hint-btn-${tier}`);
    if (btn) {
        btn.disabled = true;
        btn.classList.add("opacity-50", "cursor-not-allowed");
    }

    const box = document.getElementById("active-hints-box");
    const list = document.getElementById("active-hints-list");
    if (box && list) {
        box.classList.remove("hidden");
        const li = document.createElement("li");
        li.textContent = hintMessage;
        list.appendChild(li);
    }
}

// =========================================================================
// 6. APPS SCRIPT AI EVALUATOR + MULTI-WORLD LOCAL FALLBACK
// =========================================================================
function generateContextualUpgrade(cleanInput, ctx, isGrammarCorrect) {
    let polished = cleanInput.trim();
    if (!isGrammarCorrect) {
        return ctx.goodEx;
    }

    polished = polished.charAt(0).toUpperCase() + polished.slice(1);
    if (ctx.mode === "question") {
        polished = polished.replace(/[.!]+$/, "");
        if (!polished.endsWith("?")) polished += "?";
    } else {
        polished = polished.replace(/[?]+$/, "");
        if (!/[.!]$/.test(polished)) polished += ".";
    }
    return polished;
}

function smartMultiWorldEvaluator(rawSentence, ctx) {
    const sentence = rawSentence.trim();
    const lower = sentence.toLowerCase();
    const words = sentence.split(/\s+/).filter(Boolean);
    const vBase = ctx.verb.base.toLowerCase();
    const vThird = ctx.verb.third.toLowerCase();
    const vIng = ctx.verb.ing.toLowerCase();
    const vPast = ctx.verb.past.toLowerCase();
    const vPP = ctx.verb.pp.toLowerCase();
    const wId = ctx.worldId || activeWorldId || 1;

    const rxBase = escapeRegExp(vBase);
    const rxThird = escapeRegExp(vThird);
    const rxIng = escapeRegExp(vIng);
    const rxPast = escapeRegExp(vPast);
    const rxPP = escapeRegExp(vPP);

    let grammarScore = 50;
    let naturalScore = 30;
    let creativeScore = 20;
    const issues = [];

    if (words.length < 3) {
        return {
            passed: false,
            totalScore: 25,
            grammarScore: 10,
            naturalScore: 10,
            creativeScore: 5,
            feedback: "Kalimat terlalu pendek. Susun kalimat lengkap dengan Subjek, Kata Kerja, dan Objek/Keterangan.",
            upgrade: ctx.goodEx
        };
    }

    const allForms = Array.from(new Set([vBase, vThird, vIng, vPast, vPP]));
    const hasAnyVerbForm = allForms.some(f => new RegExp(`\\b${escapeRegExp(f)}\\b`, "i").test(lower));
    if (!hasAnyVerbForm) {
        return {
            passed: false,
            totalScore: 30,
            grammarScore: 15,
            naturalScore: 10,
            creativeScore: 5,
            feedback: `Kata kunci wajib "${ctx.verb.base}" belum ditemukan dalam kalimatmu.`,
            upgrade: ctx.goodEx
        };
    }

    if (wId === 1) {
        if (/\b(yesterday|last night|ago|tomorrow|next week)\b/i.test(lower)) {
            grammarScore -= 25;
            issues.push("Penanda waktu lampau/masa depan tidak cocok untuk Simple Present Tense.");
        }
        if (/\b(am|is|are|was|were)\s+\w+ing\b/i.test(lower)) {
            grammarScore -= 22;
            issues.push("Gunakan Verb 1 / Verb-s (Simple Present), bukan bentuk -ing.");
        }
        if (ctx.mode === "negative") {
            if (!/\b(don't|do not|doesn't|does not)\b/i.test(lower)) {
                grammarScore -= 28;
                issues.push("Kalimat negatif Simple Present wajib memakai 'don't' atau 'doesn't'.");
            }
            if (new RegExp(`\\b(doesn't|does not)\\s+${rxThird}\\b`, "i").test(lower) && vThird !== vBase) {
                grammarScore -= 25;
                issues.push(`Setelah 'doesn't', kata kerja kembali ke Verb 1 ("${vBase}").`);
            }
        } else if (ctx.mode === "question") {
            if (!/^\s*(do|does)\b/i.test(lower)) {
                grammarScore -= 28;
                issues.push("Kalimat tanya Simple Present harus diawali 'Do' atau 'Does'.");
            }
            if (new RegExp(`^\\s*does\\s+[\\w\\s]+?\\b${rxThird}\\b`, "i").test(lower) && vThird !== vBase) {
                grammarScore -= 25;
                issues.push(`Setelah 'Does', kata kerja wajib kembali ke Verb 1 ("${vBase}").`);
            }
        } else if (ctx.anchor) {
            if (!new RegExp(`\\b${rxThird}\\b`, "i").test(lower)) {
                grammarScore -= 25;
                issues.push(`Subjek tunggal (${ctx.anchor.text}) mewajibkan kata kerja "${vThird}".`);
            }
        }
    } else if (wId === 2) {
        if (!new RegExp(`\\b${rxIng}\\b`, "i").test(lower)) {
            grammarScore -= 26;
            issues.push(`Present Continuous wajib memakai bentuk -ing ("${vIng}").`);
        }
        if (!/\b(am|is|are|'m|'s|'re|isn't|aren't)\b/i.test(lower)) {
            grammarScore -= 25;
            issues.push("Jangan lupa menyertakan to be (am / is / are) sebelum Verb-ing.");
        }
        if (ctx.mode === "negative" && !/\b(not|isn't|aren't)\b/i.test(lower)) {
            grammarScore -= 25;
            issues.push("Kalimat negatif Present Continuous wajib memakai 'am not', 'isn't', atau 'aren't'.");
        }
        if (ctx.mode === "question" && !/^\s*(am|is|are)\b/i.test(lower)) {
            grammarScore -= 25;
            issues.push("Kalimat tanya Present Continuous harus diawali 'Am', 'Is', atau 'Are'.");
        }
    } else if (wId === 3) {
        if (/\b(tomorrow|next week|right now)\b/i.test(lower)) {
            grammarScore -= 24;
            issues.push("Gunakan konteks masa lampau (yesterday, last night, ago) untuk Simple Past.");
        }
        if (ctx.mode === "negative") {
            if (!/\b(didn't|did not)\b/i.test(lower)) {
                grammarScore -= 28;
                issues.push("Kalimat negatif Simple Past wajib menggunakan 'didn't' atau 'did not'.");
            }
            if (new RegExp(`\\b(didn't|did not)\\s+${rxPast}\\b`, "i").test(lower) && vPast !== vBase) {
                grammarScore -= 25;
                issues.push(`Setelah 'didn't', kata kerja wajib kembali ke Verb 1 ("${vBase}"), bukan "${vPast}".`);
            }
        } else if (ctx.mode === "question") {
            if (!/^\s*did\b/i.test(lower)) {
                grammarScore -= 28;
                issues.push("Kalimat tanya Simple Past harus diawali kata 'Did'.");
            }
            if (new RegExp(`^\\s*did\\s+[\\w\\s]+?\\b${rxPast}\\b`, "i").test(lower) && vPast !== vBase) {
                grammarScore -= 25;
                issues.push(`Setelah 'Did', kata kerja wajib kembali ke Verb 1 ("${vBase}").`);
            }
        } else if (!new RegExp(`\\b${rxPast}\\b`, "i").test(lower)) {
            grammarScore -= 26;
            issues.push(`Kalimat positif Simple Past wajib memakai bentuk Verb 2 ("${vPast}").`);
        }
    } else if (wId === 4) {
        if (ctx.mode === "negative") {
            if (!/\b(won't|will not)\b/i.test(lower)) {
                grammarScore -= 28;
                issues.push("Kalimat negatif Simple Future wajib memakai 'won't' atau 'will not'.");
            }
        } else if (ctx.mode === "question") {
            if (!/^\s*will\b/i.test(lower)) {
                grammarScore -= 28;
                issues.push("Kalimat tanya Simple Future harus diawali kata 'Will'.");
            }
        } else if (!/\b(will|'ll)\b/i.test(lower)) {
            grammarScore -= 28;
            issues.push("Kalimat Simple Future wajib menggunakan 'will' + Verb 1.");
        }
        if (!new RegExp(`\\b${rxBase}\\b`, "i").test(lower)) {
            grammarScore -= 24;
            issues.push(`Setelah 'will / won't', kata kerja wajib bentuk dasar Verb 1 ("${vBase}").`);
        }
    } else if (wId === 5) {
        if (!new RegExp(`\\b${rxPP}\\b`, "i").test(lower)) {
            grammarScore -= 26;
            issues.push(`Present Perfect wajib menggunakan kata kerja Verb 3 ("${vPP}").`);
        }
        if (ctx.mode === "negative") {
            if (!/\b(haven't|hasn't|have not|has not)\b/i.test(lower)) {
                grammarScore -= 28;
                issues.push("Kalimat negatif Present Perfect wajib memakai 'haven't' atau 'hasn't'.");
            }
        } else if (ctx.mode === "question") {
            if (!/^\s*(have|has)\b/i.test(lower)) {
                grammarScore -= 28;
                issues.push("Kalimat tanya Present Perfect harus diawali 'Have' atau 'Has'.");
            }
        } else {
            if (!/\b(have|has|'ve|'s)\b/i.test(lower)) {
                grammarScore -= 28;
                issues.push("Sertakan kata bantu 'have' atau 'has' sebelum Verb 3.");
            }
            if (ctx.anchor && !/\b(has|'s)\b/i.test(lower)) {
                grammarScore -= 22;
                issues.push(`Subjek tunggal (${ctx.anchor.text}) wajib memakai 'has' + Verb 3.`);
            }
        }
    } else if (wId === 6) {
        if (!/\bif\b/i.test(lower)) {
            grammarScore -= 25;
            issues.push("Second Conditional memerlukan klausa pengandaian yang memakai kata 'if'.");
        }
        if (ctx.mode === "negative") {
            if (!/\b(wouldn't|would not|didn't|weren't)\b/i.test(lower)) {
                grammarScore -= 25;
                issues.push("Sertakan bentuk negatif seperti 'wouldn't' atau 'didn't' pada pengandaian.");
            }
        } else if (!/\b(would|'d|wouldn't)\b/i.test(lower)) {
            grammarScore -= 26;
            issues.push("Klausa hasil pengandaian Second Conditional wajib menggunakan 'would' + Verb 1.");
        }
        if (!new RegExp(`\\b${rxBase}\\b`, "i").test(lower)) {
            grammarScore -= 22;
            issues.push(`Setelah 'would / wouldn't', gunakan kata kerja dasar Verb 1 ("${vBase}").`);
        }
    }

    if (ctx.anchor && !lower.includes(ctx.anchor.text.toLowerCase())) {
        grammarScore -= 24;
        issues.push(`Subjek wajib "${ctx.anchor.text}" belum digunakan di dalam kalimat.`);
    }
    if (ctx.bridgeWord && !lower.includes(ctx.bridgeWord.toLowerCase())) {
        grammarScore -= 22;
        issues.push(`Penanda wajib "${ctx.bridgeWord}" belum dimasukkan ke dalam kalimat.`);
    }
    if (ctx.forbiddenWord && new RegExp(`\\b${escapeRegExp(ctx.forbiddenWord.toLowerCase())}\\b`, "i").test(lower)) {
        grammarScore -= 25;
        issues.push(`Kata terlarang "${ctx.forbiddenWord}" terdeteksi di dalam kalimatmu.`);
    }
    if (ctx.mode === "question" && !sentence.endsWith("?")) {
        naturalScore -= 4;
        issues.push("Akhiri kalimat tanya dengan tanda tanya (?).");
    }
    if (!/^[A-Z]/.test(sentence)) {
        naturalScore -= 4;
        issues.push("Awali kalimat dengan huruf kapital.");
    }
    if (ctx.mode !== "question" && !/[.!]$/.test(sentence)) {
        naturalScore -= 3;
        issues.push("Akhiri kalimat pernyataan dengan tanda titik (.).");
    }

    creativeScore = words.length >= 6 ? 20 : words.length >= 4 ? 17 : 13;

    grammarScore = Math.max(0, Math.min(50, grammarScore));
    naturalScore = Math.max(0, Math.min(30, naturalScore));
    creativeScore = Math.max(0, Math.min(20, creativeScore));

    const totalScore = grammarScore + naturalScore + creativeScore;
    const passed = grammarScore >= 40 && totalScore >= 70;

    return {
        passed,
        totalScore,
        grammarScore,
        naturalScore,
        creativeScore,
        feedback: issues.length === 0
            ? `Sangat tepat! Kalimatmu memenuhi seluruh aturan ${getCurrentWorld().title} pada stage ini.`
            : issues.join(" "),
        upgrade: generateContextualUpgrade(sentence, ctx, grammarScore >= 45)
    };
}

async function callAppsScriptEvaluator(userSentence, ctx) {
    const wCfg = getCurrentWorld();
    const session = window.KAURA_AUTH && typeof window.KAURA_AUTH.getSession === "function"
        ? window.KAURA_AUTH.getSession()
        : null;
    const resolvedStageId =
        (ctx && (ctx.stageId || ctx.stage_id)) ||
        (currentStage && currentStage.id) ||
        "";

    try {
        const payload = {
            action: "evaluate_sentence",
            token: session && session.token ? session.token : "",
            stageId: resolvedStageId ? String(resolvedStageId) : "",
            worldId: wCfg.id,
            worldTitle: wCfg.title,
            targetGrammarLabel: ctx.targetGrammarLabel,
            mechanicLabel: ctx.mechanicLabel,
            mode: ctx.mode,
            verbBase: ctx.verb.base,
            verbMeaning: ctx.verb.meaning,
            anchor: ctx.anchor ? ctx.anchor.text : null,
            bridgeWord: ctx.bridgeWord || null,
            forbiddenWord: ctx.forbiddenWord || null,
            userSentence: userSentence
        };
        const resp = await fetch(APPS_SCRIPT_EVALUATOR_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload),
            redirect: "follow"
        });
        if (!resp.ok) return null;
        const parsed = await resp.json();
        if (!parsed || parsed.error || typeof parsed.passed !== "boolean") {
            return null;
        }
        const g = Math.max(0, Math.min(50, Number(parsed.grammarScore) || 0));
        const n = Math.max(0, Math.min(30, Number(parsed.naturalScore) || 0));
        const c = Math.max(0, Math.min(20, Number(parsed.creativeScore) || 0));
        return {
            passed: Boolean(parsed.passed),
            totalScore: g + n + c,
            grammarScore: g,
            naturalScore: n,
            creativeScore: c,
            feedback: parsed.feedback || "Evaluasi AI selesai.",
            upgrade: parsed.upgrade || userSentence
        };
    } catch (e) {
        return null;
    }
}

async function submitSentenceForEvaluation() {
    const inputEl = document.getElementById("sentence-input");
    const submitBtn = document.getElementById("submit-btn");
    if (!inputEl || !activeRoll || !currentStage) return;

    const userSentence = inputEl.value.trim();
    if (!userSentence) {
        AudioFX.error();
        showGameplayStatusBanner("Tulis kalimatmu terlebih dahulu sebelum mengirim jawaban.", "error");
        inputEl.focus();
        return;
    }

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Menilai dengan AI...</span>`;
    }

    let evalResult = await callAppsScriptEvaluator(userSentence, activeRoll);
    if (!evalResult) {
        evalResult = smartMultiWorldEvaluator(userSentence, activeRoll);
    }

    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>Kirim Jawaban</span> <i class="fa-solid fa-paper-plane text-xs"></i>`;
    }

    if (bossState.active) {
        processBossTurnResult(userSentence, evalResult);
        return;
    }

    if (isCustomFormulaPracticeMode) {
        if (evalResult.passed) {
            AudioFX.success();
            practiceSolvedCount += 1;
        } else {
            AudioFX.error();
        }
        renderResultScreen({
            isPractice: true,
            passed: evalResult.passed,
            title: evalResult.passed ? `Latihan #${practiceSolvedCount} Tepat!` : "Perlu Perbaikan",
            totalScore: evalResult.totalScore,
            stars: evalResult.totalScore >= 95 ? 3 : evalResult.totalScore >= 80 ? 2 : evalResult.passed ? 1 : 0,
            heartInfo: "Mode Latih Rumus (Bebas Penalti)",
            userSentence,
            evalResult
        });
        return;
    }

    if (currentStage.isTransformer) {
        processTransformerStepResult(userSentence, evalResult);
        return;
    }

    processFiveQuestionStageStep(userSentence, evalResult);
}

// =========================================================================
// 7. WORLD MAP RENDERING & STAGE PROGRESSION HANDLERS
// =========================================================================
function renderWorldSelectorStrip() {
    const strip = document.getElementById("world-selector-strip");
    if (!strip) return;

    strip.innerHTML = ALL_WORLDS.map(w => {
        const isSelected = w.id === activeWorldId;
        const wStars = w.stages.reduce((acc, st) => acc + (gameState.stageProgress[st.id]?.stars || 0), 0);
        const bossBeaten = (gameState.stageProgress[`${w.id}-BOSS`]?.stars || 0) > 0;
        return `
            <button onclick="switchActiveWorld(${w.id})" class="btn-game w-full p-2.5 sm:p-3 rounded-2xl border-2 text-left transition flex items-center gap-2.5 min-w-0 ${
                isSelected
                    ? "bg-resort-emerald border-emerald-950 text-white shadow-sm"
                    : bossBeaten
                        ? "bg-emerald-50/70 hover:bg-emerald-100/70 border-emerald-300 text-resort-charcoal"
                        : "bg-resort-sand hover:bg-stone-200/70 border-stone-300 text-resort-charcoal"
            }">
                <div class="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                    isSelected
                        ? "bg-white/20 text-amber-300"
                        : bossBeaten
                            ? "bg-emerald-100 text-resort-emerald border border-emerald-300"
                            : "bg-white text-resort-emerald border border-stone-300"
                }">
                    ${bossBeaten ? '<i class="fa-solid fa-crown text-amber-500"></i>' : `W${w.id}`}
                </div>
                <div class="min-w-0 flex-1">
                    <div class="text-xs font-extrabold leading-tight truncate">${w.shortTitle}</div>
                    <div class="text-[10px] font-bold mt-0.5 flex items-center gap-1 ${isSelected ? "text-emerald-100" : "text-stone-500"}">
                        <i class="fa-solid fa-star text-amber-400"></i>
                        <span>${wStars}/33</span>
                    </div>
                </div>
            </button>
        `;
    }).join("");
}

function renderWorldMap() {
    renderWorldSelectorStrip();
    updateTopBarUI();
    const cheatSheet = document.getElementById("world-cheat-sheet");
    if (cheatSheet && !cheatSheet.classList.contains("hidden")) {
        renderWorldCheatSheet();
    }

    const grid = document.getElementById("stages-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const world = getCurrentWorld();
    setText("world-badge-tag", world.badge);
    setText("world-main-title", world.title);
    setText("world-main-desc", world.desc);

    const regularStages = world.stages.filter(s => !s.isBoss);
    const completedCount = regularStages.filter(s => (gameState.stageProgress[s.id]?.stars || 0) > 0).length;

    world.stages.forEach((st, idx) => {
        const prog = gameState.stageProgress[st.id] || { unlocked: idx === 0, stars: 0, bestScore: 0 };
        const prevStage = idx > 0 ? world.stages[idx - 1] : null;
        const prevCompleted = prevStage ? (gameState.stageProgress[prevStage.id]?.stars || 0) > 0 : true;
        const isUnlocked = Boolean(gameState.unlockAll || idx === 0 || prog.unlocked || prevCompleted);
        const isCompleted = (prog.stars || 0) > 0;
        const cooldownRem = getRemainingCooldownMs();
        const inPenalty = cooldownRem > 0;
        const canPlayMain = isUnlocked && !inPenalty;

        const card = document.createElement("div");

        if (st.isBoss) {
            const bossStarsHtml = [1, 2, 3].map(s =>
                `<i class="fa-solid fa-star text-xs ${prog.stars >= s ? "text-amber-500" : "text-stone-300"}"></i>`
            ).join("");

            card.innerHTML = `
                <div class="md:col-span-2 rounded-3xl p-5 sm:p-6 border-2 transition ${
                    isUnlocked
                        ? "bg-gradient-to-r from-rose-50 via-white to-amber-50/40 border-rose-300 shadow-sm"
                        : "bg-stone-100/80 border-stone-300"
                }">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div class="flex items-start gap-3.5 sm:gap-4">
                            <div class="w-12 h-12 rounded-2xl border flex items-center justify-center text-xl shrink-0 ${
                                isUnlocked
                                    ? "bg-rose-100 border-rose-300 text-rose-600"
                                    : "bg-stone-200 border-stone-300 text-stone-400"
                            }">
                                <i class="fa-solid ${isUnlocked ? "fa-skull" : "fa-lock"}"></i>
                            </div>
                            <div class="space-y-1">
                                <div class="flex flex-wrap items-center gap-2">
                                    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-extrabold ${
                                        isUnlocked ? "bg-rose-100 text-rose-700" : "bg-stone-200 text-stone-600"
                                    }">
                                        World ${world.id} Boss • 240 HP (Min. 8 Soal)
                                    </span>
                                    <span class="inline-flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg border border-stone-300">
                                        ${bossStarsHtml}
                                    </span>
                                </div>
                                <h3 class="font-serif text-lg font-extrabold ${isUnlocked ? "text-resort-charcoal" : "text-stone-600"}">${st.title}</h3>
                                <p class="text-xs sm:text-sm text-stone-600">
                                    ${!isUnlocked
                                        ? `Terkunci! Selesaikan <strong class="text-resort-emerald">Stage ${world.id}-10</strong> terlebih dahulu untuk membuka gerbang Boss (Progres: ${completedCount}/10 Stage).`
                                        : st.bossDesc}
                                </p>
                            </div>
                        </div>
                        <button ${canPlayMain ? `onclick="selectStage('${st.id}', false)"` : "disabled"} class="btn-game px-5 py-3.5 rounded-2xl font-extrabold text-sm shrink-0 flex items-center justify-center gap-2 ${
                            canPlayMain
                                ? "bg-rose-600 hover:bg-rose-700 border-rose-800 text-white shadow-sm"
                                : "bg-stone-200 border-stone-300 text-stone-500 cursor-not-allowed"
                        }">
                            <i class="fa-solid ${!isUnlocked ? "fa-lock" : inPenalty ? "fa-hourglass-half" : "fa-swords"}"></i>
                            <span>${!isUnlocked
                                ? `Selesaikan ${world.id}-10`
                                : inPenalty
                                    ? `Penalti ${formatCooldownTime(cooldownRem)}`
                                    : "Lawan Boss"}</span>
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(card.firstElementChild);
            return;
        } else {
            const starsHtml = [1, 2, 3].map(s =>
                `<i class="fa-solid fa-star text-xs ${prog.stars >= s ? "text-amber-500" : "text-stone-300"}"></i>`
            ).join("");

            const statusPill = isCompleted
                ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-100 border border-emerald-300 text-resort-emerald text-[11px] font-extrabold"><i class="fa-solid fa-circle-check"></i> Selesai</span>`
                : isUnlocked
                    ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-extrabold"><i class="fa-solid fa-bolt"></i> Aktif</span>`
                    : `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-stone-200 border border-stone-300 text-stone-600 text-[11px] font-extrabold"><i class="fa-solid fa-lock"></i> Terkunci</span>`;

            card.className = `rounded-3xl p-4 sm:p-5 border transition-all flex flex-col justify-between gap-4 ${
                isCompleted
                    ? "bg-white border-emerald-300 hover:border-resort-emerald shadow-2xs"
                    : isUnlocked
                        ? "bg-white border-amber-300 hover:border-amber-400 shadow-sm"
                        : "bg-stone-100/90 border-stone-200"
            }`;

            card.innerHTML = `
                <div class="space-y-3">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                                isCompleted
                                    ? "bg-emerald-100 border border-emerald-300 text-resort-emerald"
                                    : isUnlocked
                                        ? "bg-amber-100 border border-amber-300 text-amber-950"
                                        : "bg-stone-200 border border-stone-300 text-stone-600"
                            }">
                                Stage ${st.id}
                            </span>
                            ${statusPill}
                        </div>
                        <div class="flex items-center gap-1 bg-resort-sand px-2.5 py-1 rounded-lg border border-stone-200">
                            ${starsHtml}
                        </div>
                    </div>

                    <div>
                        <h3 class="font-serif text-base sm:text-lg font-extrabold ${isUnlocked ? "text-resort-charcoal" : "text-stone-600"}">${st.title}</h3>
                        <p class="text-xs font-medium ${isUnlocked ? "text-stone-600" : "text-stone-500"} mt-0.5">${st.subtitle}</p>
                    </div>

                    <div class="px-3 py-2 rounded-xl bg-resort-sand border border-stone-200 text-xs font-mono font-bold ${isUnlocked ? "text-resort-emerald" : "text-stone-500"} truncate">
                        ${st.formulaText}
                    </div>
                </div>

                <div class="pt-1 grid grid-cols-2 gap-2.5">
                    <button
                        ${isUnlocked ? `onclick="selectStage('${st.id}', true)"` : "disabled"}
                        class="btn-game w-full py-3 px-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 ${
                            isUnlocked
                                ? "bg-cyan-100 hover:bg-cyan-200/80 border-cyan-400 text-cyan-950"
                                : "bg-stone-200 border-stone-300 text-stone-500 cursor-not-allowed"
                        }"
                    >
                        <i class="fa-solid ${isUnlocked ? "fa-infinity text-cyan-700" : "fa-lock"}"></i>
                        <span>Latih Rumus</span>
                    </button>

                    <button
                        ${canPlayMain ? `onclick="selectStage('${st.id}', false)"` : "disabled"}
                        class="btn-game w-full py-3 px-3 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 ${
                            canPlayMain
                                ? isCompleted
                                    ? "bg-resort-emerald hover:bg-emerald-800 border-emerald-950 text-white shadow-2xs"
                                    : "bg-amber-400 hover:bg-amber-300 border-amber-600 text-resort-charcoal shadow-2xs"
                                : "bg-stone-200 border-stone-300 text-stone-500 cursor-not-allowed"
                        }"
                    >
                        <i class="fa-solid ${!isUnlocked ? "fa-lock" : inPenalty ? "fa-hourglass-half" : isCompleted ? "fa-rotate-right" : "fa-play"}"></i>
                        <span class="${inPenalty && isUnlocked ? "stage-cooldown-btn-label" : ""} truncate">
                            ${!isUnlocked
                                ? `Stage ${prevStage ? prevStage.id : ""}`
                                : inPenalty
                                    ? `Penalti ${formatCooldownTime(cooldownRem)}`
                                    : isCompleted
                                        ? "Ulangi Stage"
                                        : "Mulai Stage"}
                        </span>
                    </button>
                </div>
            `;
        }

        grid.appendChild(card);
    });
}

function processFiveQuestionStageStep(userSentence, evalResult) {
    const currentNumber = stageQuestionStep + 1;
    const entry = {
        number: currentNumber,
        promptLabel: activeRoll ? `${activeRoll.verb.base}${activeRoll.anchor ? ` + ${activeRoll.anchor.text}` : ""}${activeRoll.bridgeWord ? ` + ${activeRoll.bridgeWord}` : ""}` : `Soal ${currentNumber}`,
        userSentence,
        passed: evalResult.passed,
        totalScore: evalResult.totalScore,
        grammarScore: evalResult.grammarScore,
        naturalScore: evalResult.naturalScore,
        creativeScore: evalResult.creativeScore,
        feedback: evalResult.feedback,
        upgrade: evalResult.upgrade
    };
    stageQuestionHistory.push(entry);

    if (!evalResult.passed) {
        AudioFX.error();
        const historySnapshot = [...stageQuestionHistory];
        handleMainStageFailure(userSentence, evalResult, historySnapshot);
        return;
    }

    AudioFX.success();
    stageQuestionScores.push(evalResult.totalScore);
    stageQuestionStep += 1;

    if (stageQuestionStep < STAGE_TOTAL_QUESTIONS) {
        showGameplayStatusBanner(`Soal ${stageQuestionStep}/${STAGE_TOTAL_QUESTIONS} Benar! (Skor: ${evalResult.totalScore}) — Lanjut soal berikutnya.`, "success");
        activeRoll = generateDynamicStageRoll(currentStage, activeRoll);
        startStageGameplay();
    } else {
        const avgScore = Math.round(stageQuestionScores.reduce((a, b) => a + b, 0) / STAGE_TOTAL_QUESTIONS);
        const avgGrammar = Math.round(stageQuestionHistory.reduce((a, h) => a + h.grammarScore, 0) / STAGE_TOTAL_QUESTIONS);
        const avgNatural = Math.round(stageQuestionHistory.reduce((a, h) => a + h.naturalScore, 0) / STAGE_TOTAL_QUESTIONS);
        const avgCreative = Math.round(stageQuestionHistory.reduce((a, h) => a + h.creativeScore, 0) / STAGE_TOTAL_QUESTIONS);
        const starsEarned = avgScore >= 95 ? 3 : avgScore >= 80 ? 2 : 1;
        const historySnapshot = [...stageQuestionHistory];
        completeStageVictory(avgScore, starsEarned, userSentence, {
            ...evalResult,
            grammarScore: avgGrammar,
            naturalScore: avgNatural,
            creativeScore: avgCreative
        }, historySnapshot);
    }
}

function processTransformerStepResult(userSentence, evalResult) {
    const currentNumber = transformerStep + 1;
    const entry = {
        number: currentNumber,
        promptLabel: activeRoll ? `${activeRoll.verb.base} (${activeRoll.mechanicLabel})` : `Bentuk ${currentNumber}`,
        userSentence,
        passed: evalResult.passed,
        totalScore: evalResult.totalScore,
        grammarScore: evalResult.grammarScore,
        naturalScore: evalResult.naturalScore,
        creativeScore: evalResult.creativeScore,
        feedback: evalResult.feedback,
        upgrade: evalResult.upgrade
    };
    transformerHistory.push(entry);

    if (!evalResult.passed) {
        AudioFX.error();
        const historySnapshot = [...transformerHistory];
        transformerStep = 0;
        transformerScores = [];
        transformerHistory = [];
        handleMainStageFailure(userSentence, evalResult, historySnapshot);
        return;
    }

    AudioFX.success();
    transformerScores.push(evalResult.totalScore);
    transformerStep += 1;

    if (transformerStep < 3) {
        showGameplayStatusBanner(`Bentuk ${transformerStep}/3 Tepat! (Skor: ${evalResult.totalScore}) — Bersiap untuk bentuk berikutnya.`, "success");
        activeRoll = generateDynamicStageRoll(currentStage, activeRoll);
        startStageGameplay();
    } else {
        const avgScore = Math.round(transformerScores.reduce((a, b) => a + b, 0) / 3);
        const avgGrammar = Math.round(transformerHistory.reduce((a, h) => a + h.grammarScore, 0) / 3);
        const avgNatural = Math.round(transformerHistory.reduce((a, h) => a + h.naturalScore, 0) / 3);
        const avgCreative = Math.round(transformerHistory.reduce((a, h) => a + h.creativeScore, 0) / 3);
        const starsEarned = avgScore >= 95 ? 3 : avgScore >= 80 ? 2 : 1;
        const historySnapshot = [...transformerHistory];
        transformerStep = 0;
        transformerScores = [];
        transformerHistory = [];
        completeStageVictory(avgScore, starsEarned, userSentence, {
            ...evalResult,
            grammarScore: avgGrammar,
            naturalScore: avgNatural,
            creativeScore: avgCreative
        }, historySnapshot);
    }
}

function handleMainStageFailure(userSentence, evalResult, questionHistory = []) {
    gameState.streak = 0;
    gameState.hearts = Math.max(0, gameState.hearts - 1);
    stageQuestionStep = 0;
    stageQuestionScores = [];
    stageQuestionHistory = [];

    let heartNote = `Sisa Kesempatan: ${gameState.hearts}/${MAX_STAGE_HEARTS}`;
    if (gameState.hearts <= 0) {
        gameState.cooldownUntil = Date.now() + PENALTY_DURATION_MS;
        heartNote = "Kesempatan Habis! Penalti 5 Menit Aktif";
    }
    saveGameState();

    renderResultScreen({
        isPractice: false,
        passed: false,
        title: gameState.hearts <= 0 ? "Penalti 5 Menit Aktif!" : `Gagal di Stage ${currentStage.id}`,
        totalScore: evalResult.totalScore,
        stars: 0,
        heartInfo: heartNote,
        userSentence,
        evalResult,
        questionHistory
    });
}

function completeStageVictory(avgScore, starsEarned, lastSentence, lastEval, questionHistory = []) {
    const world = getCurrentWorld();
    gameState.streak += 1;
    const prevProg = gameState.stageProgress[currentStage.id] || { unlocked: true, stars: 0, bestScore: 0 };
    gameState.stageProgress[currentStage.id] = {
        unlocked: true,
        stars: Math.max(prevProg.stars, starsEarned),
        bestScore: Math.max(prevProg.bestScore, avgScore)
    };

    const idx = world.stages.findIndex(s => s.id === currentStage.id);
    if (idx >= 0 && idx + 1 < world.stages.length) {
        const nextSt = world.stages[idx + 1];
        const nextProg = gameState.stageProgress[nextSt.id] || { unlocked: false, stars: 0, bestScore: 0 };
        gameState.stageProgress[nextSt.id] = { ...nextProg, unlocked: true };
    }

    saveGameState();
    syncSentenceQuestProgressToKaura(currentStage.id, avgScore, starsEarned, false);

    stageQuestionStep = 0;
    stageQuestionScores = [];
    stageQuestionHistory = [];

    renderResultScreen({
        isPractice: false,
        passed: true,
        title: `Stage ${currentStage.id} Selesai!`,
        totalScore: avgScore,
        stars: starsEarned,
        heartInfo: `Nyawa Aman (${gameState.hearts}/${MAX_STAGE_HEARTS})`,
        userSentence: lastSentence,
        evalResult: { ...lastEval, totalScore: avgScore },
        questionHistory
    });
}

function processBossTurnResult(userSentence, evalResult) {
    const wCfg = getCurrentWorld();
    stopBossTimer();
    const dmg = evalResult.passed
        ? (evalResult.totalScore >= 95 ? 30 : evalResult.totalScore >= 80 ? 22 : 15)
        : 0;

    bossState.history.push({
        number: bossState.turn,
        promptLabel: activeRoll
            ? `${activeRoll.verb.base} (${activeRoll.mechanicLabel}${dmg > 0 ? ` • -${dmg} HP` : ""})`
            : `Giliran #${bossState.turn}`,
        userSentence,
        passed: evalResult.passed,
        totalScore: evalResult.totalScore,
        grammarScore: evalResult.grammarScore,
        naturalScore: evalResult.naturalScore,
        creativeScore: evalResult.creativeScore,
        feedback: evalResult.feedback,
        upgrade: evalResult.upgrade
    });

    if (evalResult.passed) {
        AudioFX.success();
        bossState.bossHp = Math.max(0, bossState.bossHp - dmg);
        updateBossHudUI();

        if (bossState.bossHp <= 0) {
            finishBossVictory(userSentence, evalResult);
        } else {
            const hitLabel = dmg === 30 ? "Critical Hit!" : dmg === 22 ? "Strong Hit!" : "Normal Hit!";
            showGameplayStatusBanner(`${hitLabel} -${dmg} HP ke ${wCfg.bossName} (Sisa Boss HP: ${bossState.bossHp}/${bossState.bossMaxHp}).`, "success");
            nextBossTurn();
        }
    } else {
        AudioFX.error();
        bossState.playerHp -= 1;
        updateBossHudUI();

        if (bossState.playerHp <= 0) {
            finishBossDefeat(evalResult.feedback, userSentence, evalResult);
        } else {
            showGameplayStatusBanner(`Serangan Melenceng! Kamu kehilangan 1 HP (Sisa ${bossState.playerHp} HP). ${evalResult.feedback}`, "error");
            nextBossTurn();
        }
    }
}

function finishBossVictory(lastSentence, lastEval) {
    const wCfg = getCurrentWorld();
    const bossId = `${wCfg.id}-BOSS`;
    bossState.active = false;
    stopBossTimer();
    AudioFX.success();

    const historySnapshot = [...bossState.history];
    const totalTurns = Math.max(1, historySnapshot.length);
    const avgScore = Math.round(historySnapshot.reduce((acc, h) => acc + h.totalScore, 0) / totalTurns);
    const avgGrammar = Math.round(historySnapshot.reduce((acc, h) => acc + h.grammarScore, 0) / totalTurns);
    const avgNatural = Math.round(historySnapshot.reduce((acc, h) => acc + h.naturalScore, 0) / totalTurns);
    const avgCreative = Math.round(historySnapshot.reduce((acc, h) => acc + h.creativeScore, 0) / totalTurns);

    const starsEarned = bossState.playerHp === 3 && avgScore >= 90 ? 3 : bossState.playerHp >= 2 ? 2 : 1;
    const prevProg = gameState.stageProgress[bossId] || { unlocked: true, stars: 0, bestScore: 0 };
    gameState.stageProgress[bossId] = {
        unlocked: true,
        stars: Math.max(prevProg.stars, starsEarned),
        bestScore: Math.max(prevProg.bestScore, avgScore)
    };
    gameState.streak += 1;
    saveGameState();
    syncSentenceQuestProgressToKaura(bossId, avgScore, starsEarned, true);

    renderResultScreen({
        isPractice: false,
        passed: true,
        title: `${wCfg.bossName} Dikalahkan (${totalTurns} Giliran)!`,
        totalScore: avgScore,
        stars: starsEarned,
        heartInfo: `Sisa HP Boss Battle: ${bossState.playerHp}/3`,
        userSentence: lastSentence,
        evalResult: {
            ...lastEval,
            totalScore: avgScore,
            grammarScore: avgGrammar,
            naturalScore: avgNatural,
            creativeScore: avgCreative
        },
        questionHistory: historySnapshot
    });
}

function finishBossDefeat(reasonText, lastSentence = "-", lastEval = null) {
    const wCfg = getCurrentWorld();
    bossState.active = false;
    stopBossTimer();
    AudioFX.error();

    const historySnapshot = [...bossState.history];
    const totalTurns = Math.max(1, historySnapshot.length);
    const avgScore = historySnapshot.length > 0
        ? Math.round(historySnapshot.reduce((acc, h) => acc + h.totalScore, 0) / totalTurns)
        : 0;
    const avgGrammar = historySnapshot.length > 0
        ? Math.round(historySnapshot.reduce((acc, h) => acc + h.grammarScore, 0) / totalTurns)
        : 0;
    const avgNatural = historySnapshot.length > 0
        ? Math.round(historySnapshot.reduce((acc, h) => acc + h.naturalScore, 0) / totalTurns)
        : 0;
    const avgCreative = historySnapshot.length > 0
        ? Math.round(historySnapshot.reduce((acc, h) => acc + h.creativeScore, 0) / totalTurns)
        : 0;

    gameState.streak = 0;
    gameState.hearts = Math.max(0, gameState.hearts - 1);
    let heartNote = `Sisa Kesempatan: ${gameState.hearts}/${MAX_STAGE_HEARTS}`;
    if (gameState.hearts <= 0) {
        gameState.cooldownUntil = Date.now() + PENALTY_DURATION_MS;
        heartNote = "Kesempatan Habis! Penalti 5 Menit Aktif";
    }
    saveGameState();

    const fallbackEval = lastEval || {
        totalScore: avgScore,
        grammarScore: avgGrammar,
        naturalScore: avgNatural,
        creativeScore: avgCreative,
        feedback: reasonText,
        upgrade: activeRoll ? activeRoll.goodEx : "I practice English grammar every day."
    };

    renderResultScreen({
        isPractice: false,
        passed: false,
        title: `Kalah Melawan ${wCfg.bossName}`,
        totalScore: avgScore,
        stars: 0,
        heartInfo: heartNote,
        userSentence: lastSentence,
        evalResult: {
            ...fallbackEval,
            totalScore: avgScore,
            grammarScore: avgGrammar,
            naturalScore: avgNatural,
            creativeScore: avgCreative,
            feedback: reasonText
        },
        questionHistory: historySnapshot
    });
}

function renderResultScreen({ isPractice, passed, title, totalScore, stars, heartInfo, userSentence, evalResult, questionHistory = [] }) {
    hideGameplayStatusBanner();

    const badge = document.getElementById("result-status-badge");
    if (badge) {
        if (passed) {
            badge.className = "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-50 border border-emerald-200 text-resort-emerald";
            badge.innerHTML = `<i class="fa-solid fa-circle-check text-resort-emerald"></i> ${isPractice ? "Latihan Tepat!" : "Stage Selesai!"}`;
        } else {
            badge.className = "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-rose-50 border border-rose-200 text-rose-700";
            badge.innerHTML = `<i class="fa-solid fa-circle-xmark text-rose-600"></i> Belum Berhasil`;
        }
    }

    setText("result-title", title);
    setText("result-total-score", totalScore);
    setText("heart-change-text", heartInfo);
    setText("result-user-sentence", `"${userSentence}"`);
    setText("score-grammar-val", `${evalResult.grammarScore}/50`);
    setText("score-natural-val", `${evalResult.naturalScore}/30`);
    setText("score-creative-val", `${evalResult.creativeScore}/20`);
    setText("result-feedback-text", evalResult.feedback);
    setText("result-upgrade-text", evalResult.upgrade);

    const reviewContainer = document.getElementById("result-questions-review-container");
    const reviewList = document.getElementById("result-questions-review-list");
    const reviewSummary = document.getElementById("result-review-summary-count");
    const singleContainer = document.getElementById("result-single-review-container");

    if (!isPractice && questionHistory && questionHistory.length > 0 && reviewContainer && reviewList) {
        reviewContainer.classList.remove("hidden");
        if (singleContainer) singleContainer.classList.add("hidden");

        const correctCount = questionHistory.filter(q => q.passed).length;
        if (reviewSummary) {
            reviewSummary.textContent = `${correctCount} Benar • ${questionHistory.length - correctCount} Salah`;
        }

        reviewList.innerHTML = questionHistory.map(item => `
            <div class="rounded-2xl border p-4 space-y-2.5 ${
                item.passed
                    ? "bg-resort-sand/70 border-emerald-200"
                    : "bg-rose-50/60 border-rose-200"
            }">
                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <span class="px-2.5 py-0.5 rounded-lg text-xs font-extrabold ${
                            item.passed
                                ? "bg-emerald-100 text-resort-emerald"
                                : "bg-rose-100 text-rose-800"
                        }">
                            <i class="fa-solid ${item.passed ? "fa-check" : "fa-xmark"} mr-1"></i>
                            Soal ${item.number} (${item.passed ? "Benar" : "Salah"})
                        </span>
                        <span class="text-xs font-bold text-stone-500">${item.promptLabel}</span>
                    </div>
                    <span class="text-xs font-extrabold ${item.passed ? "text-resort-emerald" : "text-rose-700"}">
                        Skor: ${item.totalScore}/100
                    </span>
                </div>

                <div class="text-xs sm:text-sm font-bold text-resort-charcoal italic bg-white border border-stone-200 rounded-xl px-3 py-2">
                    "${item.userSentence}"
                </div>

                <div class="text-xs text-stone-700 leading-relaxed flex items-start gap-2">
                    <i class="fa-solid fa-robot text-indigo-600 mt-0.5 shrink-0"></i>
                    <span>${item.feedback}</span>
                </div>

                <div class="text-xs text-emerald-900 font-semibold bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 flex items-start gap-2">
                    <i class="fa-solid fa-wand-magic-sparkles text-resort-emerald mt-0.5 shrink-0"></i>
                    <div>
                        <span class="text-[11px] uppercase tracking-wider text-resort-emerald font-extrabold block">Rekomendasi:</span>
                        <span>"${item.upgrade}"</span>
                    </div>
                </div>
            </div>
        `).join("");
    } else {
        if (reviewContainer) reviewContainer.classList.add("hidden");
        if (singleContainer) singleContainer.classList.remove("hidden");
    }

    const starsRow = document.getElementById("result-stars-row");
    if (starsRow) {
        starsRow.innerHTML = [1, 2, 3].map(i =>
            `<i class="fa-solid fa-star text-2xl ${stars >= i ? "text-amber-400" : "text-stone-200"}"></i>`
        ).join("");
    }

    const readyBtn = document.getElementById("result-ready-challenge-btn");
    const retryBtn = document.getElementById("retry-stage-btn");
    const nextBtn = document.getElementById("next-stage-btn");

    if (isPractice) {
        if (readyBtn) readyBtn.classList.remove("hidden");
        if (retryBtn) {
            retryBtn.innerHTML = `<i class="fa-solid fa-forward"></i> <span>Lanjut Soal Baru (Rumus Ini)</span>`;
        }
        if (nextBtn) nextBtn.classList.add("hidden");
    } else {
        if (readyBtn) readyBtn.classList.add("hidden");
        const inPenalty = getRemainingCooldownMs() > 0;
        if (retryBtn) {
            if (inPenalty) {
                retryBtn.innerHTML = `<i class="fa-solid fa-infinity"></i> <span>Latih Rumus Sambil Menunggu</span>`;
            } else {
                retryBtn.innerHTML = `<i class="fa-solid fa-rotate-right"></i> <span>Main Lagi (Kata Baru)</span>`;
            }
        }
        if (nextBtn) {
            const world = getCurrentWorld();
            const idx = world.stages.findIndex(s => s.id === currentStage.id);
            const hasNext = passed && idx >= 0 && idx + 1 < world.stages.length && !inPenalty;
            if (hasNext) {
                nextBtn.classList.remove("hidden");
            } else {
                nextBtn.classList.add("hidden");
            }
        }
    }

    navigateTo("result");
}

function playAgainWithNewWord() {
    if (!currentStage) return;
    AudioFX.click();

    if (!isCustomFormulaPracticeMode && getRemainingCooldownMs() > 0) {
        isCustomFormulaPracticeMode = true;
        practiceSolvedCount = 0;
    }

    if (currentStage.isBoss && !isCustomFormulaPracticeMode) {
        startBossBattle();
        return;
    }

    stageQuestionStep = 0;
    stageQuestionScores = [];
    stageQuestionHistory = [];
    transformerStep = 0;
    transformerScores = [];
    transformerHistory = [];
    activeRoll = generateDynamicStageRoll(currentStage, activeRoll);
    startStageGameplay();
}

function goToNextStage() {
    if (!currentStage) return;
    const world = getCurrentWorld();
    const idx = world.stages.findIndex(s => s.id === currentStage.id);
    if (idx >= 0 && idx + 1 < world.stages.length) {
        const nextSt = world.stages[idx + 1];
        selectStage(nextSt.id, false);
    } else {
        navigateTo("map");
    }
}

// =========================================================================
// 8. SETTINGS MODAL, TOASTS & KEYBOARD SHORTCUTS
// =========================================================================
function openSettingsModal() {
    AudioFX.click();
    const modal = document.getElementById("modal-settings");
    if (modal) modal.classList.remove("hidden");
}

function closeSettingsModal() {
    const modal = document.getElementById("modal-settings");
    if (modal) modal.classList.add("hidden");
}

function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    saveGameState();
    const btn = document.getElementById("sound-btn");
    if (btn) {
        btn.innerHTML = gameState.soundEnabled
            ? `<i class="fa-solid fa-volume-high text-xs"></i>`
            : `<i class="fa-solid fa-volume-xmark text-xs text-rose-500"></i>`;
    }
    if (gameState.soundEnabled) AudioFX.click();
}

function resetAllProgress() {
    localStorage.removeItem(getKauraStorageKey());
    localStorage.removeItem("sentence_quest_6worlds_v1");
    gameState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    activeWorldId = 1;
    saveGameState();
    closeSettingsModal();
    navigateTo("map");
    showToast("Seluruh progres 6 World berhasil direset.", "info");
}

function unlockAllStages() {
    AudioFX.success();
    ALL_WORLDS.forEach(w => {
        w.stages.forEach(st => {
            const prev = gameState.stageProgress[st.id] || { stars: 0, bestScore: 0 };
            gameState.stageProgress[st.id] = { ...prev, unlocked: true };
        });
    });
    gameState.unlockAll = true;
    saveGameState();
    renderWorldMap();
    showToast("Semua stage & Boss Battle di 6 World telah dibuka!", "success");
}

function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const styles = {
        success: "bg-emerald-50 border-emerald-200 text-emerald-900",
        warning: "bg-amber-50 border-amber-200 text-amber-900",
        error: "bg-rose-50 border-rose-200 text-rose-900",
        info: "bg-white border-stone-200 text-resort-charcoal"
    };
    const icons = {
        success: "fa-solid fa-circle-check text-resort-emerald",
        warning: "fa-solid fa-triangle-exclamation text-amber-600",
        error: "fa-solid fa-circle-xmark text-rose-600",
        info: "fa-solid fa-circle-info text-resort-emerald"
    };

    const toast = document.createElement("div");
    toast.className = `pointer-events-auto rounded-2xl border px-4 py-3 shadow-lg text-xs sm:text-sm font-bold flex items-center gap-2.5 animate-pop ${styles[type] || styles.info}`;
    toast.innerHTML = `
        <i class="${icons[type] || icons.info}"></i>
        <span class="flex-1">${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.25s ease";
        setTimeout(() => toast.remove(), 260);
    }, 3200);
}

window.addEventListener("DOMContentLoaded", () => {
    const inputEl = document.getElementById("sentence-input");
    if (inputEl) {
        inputEl.addEventListener("input", () => {
            const count = inputEl.value.trim().split(/\s+/).filter(Boolean).length;
            setText("word-count-label", `${count} kata`);
            updateLiveRequirementChecklist();
        });

        inputEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitSentenceForEvaluation();
            }
        });
    }

    const soundBtn = document.getElementById("sound-btn");
    if (soundBtn && !gameState.soundEnabled) {
        soundBtn.innerHTML = `<i class="fa-solid fa-volume-xmark text-xs text-rose-500"></i>`;
    }

    trackSentenceQuestActivity(`World ${activeWorldId}: ${getCurrentWorld().shortTitle}`);
    updateTopBarUI();
    startCooldownTickerIfNeeded();
    renderWorldMap();
    loadSentenceQuestProgressFromKaura();
});
