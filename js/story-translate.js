(function () {
  const STORAGE_KEY = "kaura_story_translate_state_v1";
  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwFixhNpoRuojtIE9lYqUdH7GruLhnI3B663_TvPFNYsrKsDrzRQ0RqMRV1TkBW8c7MAQ/exec";
  const stories = Array.isArray(window.storyTranslateData) ? window.storyTranslateData : [];

  const RANKS = [
    { minPoints: 0, title: "Pemula", nextTitle: "Penjelajah Bahasa", nextPoints: 250 },
    { minPoints: 250, title: "Penjelajah Bahasa", nextTitle: "Penerjemah Andal", nextPoints: 600 },
    { minPoints: 600, title: "Penerjemah Andal", nextTitle: "Master Cerita", nextPoints: 1000 },
    { minPoints: 1000, title: "Master Cerita", nextTitle: null, nextPoints: null }
  ];

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  const saved = loadSavedState();

  function getStoryId(story, index) {
    return String(story?.id ?? story?.slug ?? `story-${index + 1}`);
  }

  function getStoryEnglish(story) {
    if (!story) return "";
    if (typeof story.en === "string" && story.en.trim()) return story.en.trim();
    if (typeof story.text === "string" && story.text.trim()) return story.text.trim();
    if (Array.isArray(story.sentences)) return story.sentences.join(" ").trim();
    return "";
  }

  function getStoryVocab(story) {
    if (!story) return [];
    const list = story.vocabHints ?? story.vocab ?? story.vocabulary ?? [];
    return Array.isArray(list) ? list : [];
  }

  const initialSelected = saved?.selectedId && stories.some((s, i) => getStoryId(s, i) === saved.selectedId)
    ? saved.selectedId
    : (stories[0] ? getStoryId(stories[0], 0) : null);

  const state = {
    level: saved?.level || "all",
    selectedId: initialSelected,
    showVocab: Boolean(saved?.showVocab),
    usedVocabByStoryId: saved?.usedVocabByStoryId && typeof saved.usedVocabByStoryId === "object" ? saved.usedVocabByStoryId : {},
    completedIds: new Set(Array.isArray(saved?.completedIds) ? saved.completedIds : []),
    scoresByStoryId: saved?.scoresByStoryId && typeof saved.scoresByStoryId === "object" ? saved.scoresByStoryId : {},
    streak: Number(saved?.streak) || 0,
    lastEvaluation: null,
    speakingMode: null
  };

  let pendingSyncPayload = null;
  let isEvaluating = false;

  const els = {
    levelFilter: document.getElementById("st-level-filter"),
    storySelect: document.getElementById("st-story-select"),
    numBadge: document.getElementById("st-num-badge"),
    levelBadge: document.getElementById("st-level-badge"),
    sentenceBadge: document.getElementById("st-sentence-badge"),
    passedBadge: document.getElementById("st-passed-badge"),
    topicTag: document.getElementById("st-topic-tag"),
    title: document.getElementById("st-title"),
    englishText: document.getElementById("st-english-text"),
    vocabCount: document.getElementById("st-vocab-count"),
    vocabBox: document.getElementById("st-vocab-box"),
    vocabChips: document.getElementById("st-vocab-chips"),
    userInput: document.getElementById("st-user-input"),
    wordCount: document.getElementById("st-word-count"),
    clearBtn: document.getElementById("st-clear-btn"),
    noticeBox: document.getElementById("st-inline-notice"),
    noticeText: document.getElementById("st-inline-notice-text"),
    resultBox: document.getElementById("st-result-box"),
    resultIcon: document.getElementById("st-result-icon"),
    resultStatus: document.getElementById("st-result-status"),
    resultHeadline: document.getElementById("st-result-headline"),
    scorePct: document.getElementById("st-score-pct"),
    aiFeedback: document.getElementById("st-ai-feedback"),
    inlineCheckpoints: document.getElementById("st-inline-checkpoints"),
    inlinePointsBox: document.getElementById("st-inline-points-box"),
    inlinePointsBadge: document.getElementById("st-inline-points-badge"),
    inlinePointsList: document.getElementById("st-inline-points-list"),
    syncStatus: document.getElementById("st-sync-status"),
    syncRetryBtn: document.getElementById("st-sync-retry-btn"),
    totalPoints: document.getElementById("st-total-points"),
    passedStat: document.getElementById("st-passed"),
    streakStat: document.getElementById("st-streak"),
    progressPct: document.getElementById("st-progress-pct"),
    overallBar: document.getElementById("st-overall-bar"),
    rankTitle: document.getElementById("st-rank-title"),
    nextRankInfo: document.getElementById("st-next-rank-info"),
    resetModal: document.getElementById("st-reset-modal"),
    evalModal: document.getElementById("st-eval-modal"),
    modalIcon: document.getElementById("st-modal-icon"),
    modalBadge: document.getElementById("st-modal-badge"),
    modalPointsPill: document.getElementById("st-modal-points-pill"),
    modalPointsEarned: document.getElementById("st-modal-points-earned"),
    modalTitle: document.getElementById("st-modal-title"),
    modalGrade: document.getElementById("st-modal-grade"),
    modalScore: document.getElementById("st-modal-score"),
    modalBar: document.getElementById("st-modal-bar"),
    modalPointsBreakdown: document.getElementById("st-modal-points-breakdown"),
    modalPointsMode: document.getElementById("st-modal-points-mode"),
    modalPointsRows: document.getElementById("st-modal-points-rows"),
    modalFeedback: document.getElementById("st-modal-feedback"),
    modalCheckpoints: document.getElementById("st-modal-checkpoints"),
    modalPrimaryBtn: document.getElementById("st-modal-primary-btn"),
    pointToast: document.getElementById("st-point-toast"),
    pointToastText: document.getElementById("st-point-toast-text"),
    speakNormalIcon: document.getElementById("st-icon-speak-normal"),
    speakNormalLabel: document.getElementById("st-label-speak-normal"),
    speakSlowIcon: document.getElementById("st-icon-speak-slow"),
    speakSlowLabel: document.getElementById("st-label-speak-slow")
  };

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          level: state.level,
          selectedId: state.selectedId,
          showVocab: state.showVocab,
          usedVocabByStoryId: state.usedVocabByStoryId,
          completedIds: Array.from(state.completedIds),
          scoresByStoryId: state.scoresByStoryId,
          streak: state.streak
        })
      );
    } catch (_) {}
  }

  function clearEvaluationResult() {
    state.lastEvaluation = null;
    pendingSyncPayload = null;
    if (els.resultBox) {
      els.resultBox.classList.add("hidden");
    }
    if (els.inlinePointsBox) {
      els.inlinePointsBox.classList.add("hidden");
    }
  }

  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sanitizeEvaluationResult(evalRes) {
    if (evalRes.passed) return evalRes;

    const cleanedFeedback = String(evalRes.feedback || "")
      .replace(/(contoh terjemahan|jawaban yang benar|terjemahan yang tepat|referensi)\s*:[\s\S]*/i, "")
      .replace(/["“][^"”]{15,}["”]/g, "[disembunyikan]")
      .trim();

    return {
      ...evalRes,
      feedback:
        cleanedFeedback ||
        "Beberapa gagasan penting belum terlihat jelas. Periksa kembali kosakata dan makna setiap kalimat, lalu perbaiki terjemahanmu.",
      checkpointResults: (evalRes.checkpointResults || []).map((cp, index) => ({
        ...cp,
        label: `Kalimat #${index + 1} ${cp.hit ? "(Sudah Tepat)" : "(Perlu Diperbaiki)"}`,
        hint: ""
      }))
    };
  }

  function getFilteredStories() {
    return stories
      .map((story, idx) => ({ story, idx, id: getStoryId(story, idx) }))
      .filter(({ story }) => state.level === "all" || String(story.level ?? "") === String(state.level));
  }

  function getCurrentStoryItem() {
    const idx = stories.findIndex((s, i) => getStoryId(s, i) === state.selectedId);
    if (idx >= 0) return { story: stories[idx], idx, id: getStoryId(stories[idx], idx) };
    if (stories[0]) return { story: stories[0], idx: 0, id: getStoryId(stories[0], 0) };
    return null;
  }

  function calculateStoryPoints(story, storyId, scorePct) {
    const cleanPct = Math.max(0, Math.min(100, Number(scorePct) || 0));
    if (cleanPct <= 0) return 0;

    const lvl = Number(story?.level) || 1;
    const levelMultiplier = lvl === 1 ? 0.6 : lvl === 2 ? 0.85 : 1.1;
    const usedHint = Boolean(state.usedVocabByStoryId[storyId]);
    const hintFactor = usedHint ? 0.85 : 1.0;

    return Math.max(1, Math.round(cleanPct * levelMultiplier * hintFactor));
  }

  function getTotalStoryTranslateScore() {
    return Object.values(state.scoresByStoryId).reduce((acc, val) => {
      const n = Number(val);
      return acc + (Number.isFinite(n) && n > 0 ? n : 0);
    }, 0);
  }

  window.getStoryTranslateScore = getTotalStoryTranslateScore;

  function countSentences(text) {
    const parts = String(text || "")
      .split(/[.!?]+(?=\s|$)/)
      .map((s) => s.trim())
      .filter(Boolean);
    return parts.length || 1;
  }

  function showInlineNotice(msg) {
    if (!els.noticeBox || !els.noticeText) return;
    els.noticeText.textContent = msg;
    els.noticeBox.classList.remove("hidden");
  }

  window.hideInlineNotice = function () {
    els.noticeBox?.classList.add("hidden");
  };

  window.updateStoryWordCount = function () {
    const raw = els.userInput?.value || "";
    const words = raw.trim() ? raw.trim().split(/\s+/).length : 0;
    if (els.wordCount) els.wordCount.textContent = `${words} kata`;
    els.clearBtn?.classList.toggle("hidden", raw.length === 0);
  };

  window.clearUserInput = function () {
    if (!els.userInput) return;
    els.userInput.value = "";
    window.updateStoryWordCount();
    window.hideInlineNotice();
  };

  window.handleTextareaKeydown = function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      window.evaluateStoryTranslation();
    }
  };

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    state.speakingMode = null;
    if (els.speakNormalIcon) els.speakNormalIcon.className = "fa-solid fa-volume-high";
    if (els.speakNormalLabel) els.speakNormalLabel.textContent = "Dengar Cerita";
    if (els.speakSlowLabel) els.speakSlowLabel.textContent = "Pelan";
  }

  window.toggleSpeakStory = function (rate = 0.95, mode = "normal") {
    if (!("speechSynthesis" in window)) return;
    if (state.speakingMode === mode) {
      stopSpeech();
      return;
    }
    const current = getCurrentStoryItem();
    const text = getStoryEnglish(current?.story);
    if (!text) return;
    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = rate;
    utterance.onend = stopSpeech;
    utterance.onerror = stopSpeech;
    state.speakingMode = mode;
    if (mode === "normal") {
      if (els.speakNormalIcon) els.speakNormalIcon.className = "fa-solid fa-stop";
      if (els.speakNormalLabel) els.speakNormalLabel.textContent = "Hentikan";
    } else {
      if (els.speakSlowLabel) els.speakSlowLabel.textContent = "Hentikan";
    }
    window.speechSynthesis.speak(utterance);
  };

  window.toggleVocabHints = function () {
    state.showVocab = !state.showVocab;
    if (state.showVocab && state.selectedId) {
      state.usedVocabByStoryId[state.selectedId] = true;
    }
    saveState();
    els.vocabBox?.classList.toggle("hidden", !state.showVocab);
  };

  function renderStats() {
    const totalScore = getTotalStoryTranslateScore();
    const completedCount = state.completedIds.size;
    const totalCount = stories.length;
    const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    if (els.totalPoints) els.totalPoints.textContent = String(totalScore);
    if (els.passedStat) els.passedStat.textContent = `${completedCount} / ${totalCount}`;
    if (els.streakStat) els.streakStat.textContent = String(state.streak);
    if (els.progressPct) els.progressPct.textContent = `${pct}% Selesai`;
    if (els.overallBar) els.overallBar.style.width = `${pct}%`;

    const rank = [...RANKS].reverse().find((r) => totalScore >= r.minPoints) || RANKS[0];
    if (els.rankTitle) els.rankTitle.textContent = rank.title;
    if (els.nextRankInfo) {
      els.nextRankInfo.innerHTML = rank.nextTitle
        ? `Target berikutnya: ${escapeHtml(rank.nextTitle)} (${rank.nextPoints} Poin)`
        : `Peringkat tertinggi tercapai: ${escapeHtml(rank.title)}`;
    }
  }

  function renderStorySelector() {
    if (!els.storySelect) return;
    const filtered = getFilteredStories();
    els.storySelect.innerHTML = "";

    if (!filtered.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Tidak ada cerita pada tingkat ini";
      els.storySelect.appendChild(opt);
      return;
    }

    const activeInFilter = filtered.some((item) => item.id === state.selectedId);
    if (!activeInFilter) {
      state.selectedId = filtered[0].id;
    }

    filtered.forEach(({ story, idx, id }) => {
      const opt = document.createElement("option");
      opt.value = id;
      const doneMark = state.completedIds.has(id) ? " ✓" : "";
      const numStr = String(idx + 1).padStart(2, "0");
      opt.textContent = `#${numStr} — ${story.title || "Cerita"}${doneMark}`;
      if (id === state.selectedId) opt.selected = true;
      els.storySelect.appendChild(opt);
    });
  }

  function renderCurrentStory() {
    const current = getCurrentStoryItem();
    if (!current) {
      if (els.title) els.title.textContent = "Data cerita belum tersedia";
      if (els.englishText) els.englishText.textContent = "Periksa file js/story-translate-data.js.";
      return;
    }

    const { story, idx, id } = current;
    state.selectedId = id;
    if (state.showVocab) {
      state.usedVocabByStoryId[id] = true;
      saveState();
    }

    const english = getStoryEnglish(story);
    const vocab = getStoryVocab(story);
    const totalStories = String(stories.length || 1).padStart(2, "0");
    const numStr = String(idx + 1).padStart(2, "0");

    if (els.numBadge) els.numBadge.textContent = `Cerita #${numStr} / ${totalStories}`;
    if (els.levelBadge) els.levelBadge.textContent = `Level ${story.level ?? 1}`;
    if (els.sentenceBadge) els.sentenceBadge.textContent = `${countSentences(english)} Kalimat`;
    if (els.passedBadge) els.passedBadge.classList.toggle("hidden", !state.completedIds.has(id));
    if (els.topicTag) els.topicTag.textContent = story.tag || story.category || `Level ${story.level ?? 1}`;
    if (els.title) els.title.textContent = story.title || "Tanpa Judul";
    if (els.englishText) els.englishText.textContent = english;
    if (els.vocabCount) els.vocabCount.textContent = String(vocab.length);
    if (els.vocabBox) els.vocabBox.classList.toggle("hidden", !state.showVocab);

    if (els.vocabChips) {
      els.vocabChips.innerHTML = "";
      vocab.forEach((item) => {
        const card = document.createElement("div");
        card.className = "bg-white rounded-xl p-2.5 border border-amber-200/80 flex flex-col gap-0.5";
        card.innerHTML = `<span class="font-bold text-xs text-resort-charcoal">${escapeHtml(item.en ?? item.word ?? "")}</span><span class="text-xs text-stone-600">${escapeHtml(item.id ?? item.meaning ?? "")}</span>`;
        els.vocabChips.appendChild(card);
      });
    }
  }

  window.filterStoryTranslateList = function () {
    stopSpeech();
    clearEvaluationResult();
    state.level = els.levelFilter?.value || "all";
    saveState();
    renderStorySelector();
    renderCurrentStory();
  };

  window.selectStoryTranslateById = function (id) {
    if (!id) return;
    stopSpeech();
    clearEvaluationResult();
    state.selectedId = id;
    saveState();
    renderCurrentStory();
  };

  function stepStory(delta) {
    const filtered = getFilteredStories();
    const pool = filtered.length ? filtered : stories.map((story, idx) => ({ story, idx, id: getStoryId(story, idx) }));
    if (!pool.length) return;
    const pos = pool.findIndex((item) => item.id === state.selectedId);
    const nextPos = ((pos >= 0 ? pos : 0) + delta + pool.length) % pool.length;
    state.selectedId = pool[nextPos].id;
    stopSpeech();
    clearEvaluationResult();
    if (els.userInput) els.userInput.value = "";
    window.updateStoryWordCount();
    window.hideInlineNotice();
    saveState();
    renderStorySelector();
    renderCurrentStory();
  }

  window.prevStoryTranslate = function () {
    stepStory(-1);
  };

  window.nextStoryTranslate = function () {
    stepStory(1);
  };

  window.randomStoryTranslate = function () {
    const pool = stories
      .map((story, idx) => ({ story, idx, id: getStoryId(story, idx) }))
      .filter((item) => item.id !== state.selectedId);
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    state.selectedId = pick.id;
    stopSpeech();
    clearEvaluationResult();
    if (els.userInput) els.userInput.value = "";
    window.updateStoryWordCount();
    window.hideInlineNotice();
    saveState();
    renderStorySelector();
    renderCurrentStory();
  };

  function showPointToast(pointsAdded) {
    if (!els.pointToast || !els.pointToastText || pointsAdded <= 0) return;
    els.pointToastText.textContent = `+${pointsAdded} Poin!`;
    els.pointToast.classList.remove("hidden", "animate-point-toast");
    void els.pointToast.offsetWidth;
    els.pointToast.classList.add("animate-point-toast");
    setTimeout(() => {
      els.pointToast?.classList.add("hidden");
    }, 2400);
  }

  function computeFallbackEvaluation(story, rawInput) {
    const userNorm = normalizeText(rawInput);
    const checkpoints = Array.isArray(story.checkpoints) ? story.checkpoints : [];

    if (!checkpoints.length) {
      const englishWords = normalizeText(getStoryEnglish(story)).split(" ").filter(Boolean);
      const userWords = new Set(userNorm.split(" ").filter(Boolean));
      const overlap = englishWords.length
        ? Math.min(100, Math.round((userWords.size / Math.max(4, Math.min(englishWords.length, 15))) * 100))
        : 0;
      const passed = overlap >= 80;
      return {
        scorePct: passed ? Math.max(80, overlap) : overlap,
        passed,
        checkpointResults: [],
        feedback: passed
          ? "Terjemahan sudah mencakup makna utama cerita dengan baik (mode cadangan)."
          : "Coba lengkapi terjemahan agar seluruh kalimat dan gagasan cerita tersampaikan."
      };
    }

    let earned = 0;
    let total = 0;
    const checkpointResults = checkpoints.map((cp, i) => {
      const weight = Number(cp.weight) || 1;
      total += weight;
      const groups = Array.isArray(cp.concepts) ? cp.concepts : [];
      const matched = groups.filter((group) =>
        (Array.isArray(group) ? group : [group]).some((kw) => {
          const nkw = normalizeText(kw);
          return nkw && userNorm.includes(nkw);
        })
      );
      const ratio = groups.length > 0 ? matched.length / groups.length : 0;
      const hit = ratio >= 0.5;
      if (hit) earned += weight * ratio;
      return {
        label: cp.label || `Bagian ${i + 1}`,
        hint: cp.hint || "",
        pct: Math.round(ratio * 100),
        hit
      };
    });

    const scorePct = total > 0 ? Math.min(100, Math.round((earned / total) * 100)) : 0;
    const passed = scorePct >= 80;
    const feedback = passed
      ? "Bagus sekali! Makna utama cerita sudah tertangkap dengan jelas dan lengkap."
      : "Beberapa gagasan penting belum terlihat jelas. Periksa kembali kosakata dan makna setiap kalimat, lalu perbaiki terjemahanmu.";
    return { scorePct, passed, checkpointResults, feedback };
  }

  function getAuthAndSessionIdentity() {
    let parsedSession = null;
    for (const jsonKey of ["kaura_session", "kaura_user", "kaura_auth", "user", "session"]) {
      try {
        const raw = sessionStorage.getItem(jsonKey) || localStorage.getItem(jsonKey);
        if (raw) {
          const obj = JSON.parse(raw);
          if (obj && typeof obj === "object") {
            parsedSession = obj;
            break;
          }
        }
      } catch (_) {}
    }

    const token =
      localStorage.getItem("kaura_auth_token") ||
      sessionStorage.getItem("kaura_auth_token") ||
      localStorage.getItem("token") ||
      parsedSession?.token ||
      parsedSession?.authToken ||
      "";
    const username =
      localStorage.getItem("kaura_username") ||
      sessionStorage.getItem("kaura_username") ||
      parsedSession?.username ||
      "";
    const accountName =
      localStorage.getItem("kaura_account_name") ||
      sessionStorage.getItem("kaura_account_name") ||
      parsedSession?.accountName ||
      parsedSession?.name ||
      "";
    const visitorId =
      localStorage.getItem("kaura_visitor_id") ||
      sessionStorage.getItem("kaura_visitor_id") ||
      parsedSession?.visitorId ||
      "";
    const sessionId =
      sessionStorage.getItem("kaura_session_id") ||
      localStorage.getItem("kaura_session_id") ||
      parsedSession?.sessionId ||
      "";

    return { token, username, accountName, visitorId, sessionId };
  }

  function updatePointsAndSyncUI({ scorePct, deltaPoints, passed, statusText, showRetry }) {
    if (els.inlinePointsBox) {
      els.inlinePointsBox.classList.remove("hidden");
    }
    if (els.inlinePointsBadge) {
      els.inlinePointsBadge.textContent = `+${deltaPoints} Poin`;
    }
    if (els.inlinePointsList) {
      els.inlinePointsList.innerHTML = `<span>Akurasi ${scorePct}%</span><span>Status ${passed ? "Lulus" : "Belum Lulus"}</span><span>Poin Baru +${deltaPoints}</span><span>Streak ${state.streak}x</span>`;
    }
    if (els.syncStatus) {
      els.syncStatus.textContent = statusText;
    }
    if (els.syncRetryBtn) {
      els.syncRetryBtn.classList.toggle("hidden", !showRetry);
    }
  }

  async function syncScoreToGoogleSheet(payload, meta) {
    pendingSyncPayload = { payload, meta };
    updatePointsAndSyncUI({
      ...meta,
      statusText: "Menyimpan skor ke Google Sheet...",
      showRetry: false
    });

    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok || data.success === false || data.status === "error") {
        throw new Error(data?.message || data?.error || `HTTP ${res.status}`);
      }
      pendingSyncPayload = null;
      updatePointsAndSyncUI({
        ...meta,
        statusText: "Tersimpan ke Google Sheet",
        showRetry: false
      });
    } catch (err) {
      console.warn("Google Sheet score sync failed:", err);
      updatePointsAndSyncUI({
        ...meta,
        statusText: "Gagal menyimpan skor ke Google Sheet",
        showRetry: true
      });
    }
  }

  window.retryStoryScoreSync = function () {
    if (!pendingSyncPayload) return;
    syncScoreToGoogleSheet(pendingSyncPayload.payload, pendingSyncPayload.meta);
  };

  async function evaluateWithAi(story, rawInput, storyIdx = 0, runId = "") {
    const englishText = getStoryEnglish(story);
    const checkpoints = Array.isArray(story.checkpoints) ? story.checkpoints : [];
    const { token, username, accountName, visitorId, sessionId } = getAuthAndSessionIdentity();

    const payload = {
      action: "evaluateStoryTranslation",
      hideAnswerOnFail: true,
      runId,
      run_id: runId,
      token,
      username,
      accountName,
      visitorId,
      sessionId,
      storyId: getStoryId(story, storyIdx),
      title: story.title || "",
      level: story.level ?? 1,
      englishText,
      userTranslation: rawInput,
      checkpoints: checkpoints.map((cp, i) => ({
        label: cp.label || `Bagian ${i + 1}`,
        hint: cp.hint || "",
        weight: Number(cp.weight) || 1,
        concepts: Array.isArray(cp.concepts) ? cp.concepts : []
      }))
    };

    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    if (!data || data.ok === false || typeof data.scorePct !== "number") {
      throw new Error(data?.error || data?.message || "Invalid AI evaluation response");
    }

    const scorePct = Math.max(0, Math.min(100, Math.round(Number(data.scorePct))));
    const passed = typeof data.passed === "boolean" ? data.passed : scorePct >= 80;
    const checkpointResults = Array.isArray(data.checkpointResults)
      ? data.checkpointResults.map((cp, i) => ({
          label: String(cp.label || `Bagian ${i + 1}`),
          hint: String(cp.hint || ""),
          pct: Math.max(0, Math.min(100, Math.round(Number(cp.pct) || 0))),
          hit: Boolean(cp.hit)
        }))
      : [];

    return {
      scorePct,
      passed,
      checkpointResults,
      recorded: data.recorded !== false,
      recordError: String(data.error || ""),
      feedback: String(
        data.feedback ||
          (passed
            ? "Bagus sekali! Makna utama cerita sudah tertangkap dengan jelas dan lengkap."
            : "Beberapa gagasan penting belum terlihat jelas. Periksa kembali kosakata dan makna setiap kalimat, lalu perbaiki terjemahanmu.")
      )
    };
  }

  window.evaluateStoryTranslation = async function () {
    if (isEvaluating) return;
    const current = getCurrentStoryItem();
    if (!current) return;

    const rawInput = els.userInput?.value?.trim() || "";
    if (!rawInput) {
      showInlineNotice("Tuliskan terjemahan lengkap cerita terlebih dahulu.");
      return;
    }

    window.hideInlineNotice();
    const { story, idx, id } = current;
    const runId = `story_${id}_${Date.now()}`;
    isEvaluating = true;

    const submitBtns = document.querySelectorAll('#st-check-btn, button[onclick*="evaluateStoryTranslation"]');
    const prevBtnHtmlMap = new Map();
    submitBtns.forEach((btn) => {
      prevBtnHtmlMap.set(btn, btn.innerHTML);
      btn.disabled = true;
      btn.innerHTML = "Menilai...";
    });

    let evalRes;
    let syncedViaAiEndpoint = false;
    try {
      evalRes = await evaluateWithAi(story, rawInput, idx, runId);
      syncedViaAiEndpoint = true;
    } catch (err) {
      console.warn("AI evaluation failed, falling back to local check:", err);
      evalRes = computeFallbackEvaluation(story, rawInput);
    } finally {
      isEvaluating = false;
      submitBtns.forEach((btn) => {
        btn.disabled = false;
        if (prevBtnHtmlMap.has(btn)) {
          btn.innerHTML = prevBtnHtmlMap.get(btn);
        }
      });
    }

    evalRes = sanitizeEvaluationResult(evalRes);

    const earnedStoryPoints = calculateStoryPoints(story, id, evalRes.scorePct);
    const prevBest = Number(state.scoresByStoryId[id] || 0);
    const deltaPoints = earnedStoryPoints > prevBest ? earnedStoryPoints - prevBest : 0;
    if (earnedStoryPoints > prevBest) {
      state.scoresByStoryId[id] = earnedStoryPoints;
    }

    if (evalRes.passed) {
      state.completedIds.add(id);
      state.streak += 1;
    } else {
      state.streak = 0;
    }

    state.lastEvaluation = { ...evalRes, earnedStoryPoints, deltaPoints, id };
    saveState();
    renderStats();
    renderStorySelector();
    renderCurrentStory();
    renderInlineResult(evalRes, deltaPoints);

    const syncMeta = { scorePct: evalRes.scorePct, deltaPoints, passed: evalRes.passed };
    const identity = getAuthAndSessionIdentity();

    if (syncedViaAiEndpoint && evalRes.recorded) {
      pendingSyncPayload = null;
      updatePointsAndSyncUI({
        ...syncMeta,
        statusText: "Tersimpan otomatis ke Google Sheet",
        showRetry: false
      });
    } else {
      if (syncedViaAiEndpoint && !evalRes.recorded) {
        console.warn("AI evaluation succeeded, but sheet recording failed:", evalRes.recordError);
      }
      syncScoreToGoogleSheet(
        {
          action: "record_game_score",
          ...identity,
          game_name: "Story Translate",
          mode: `story_${id}`,
          score: earnedStoryPoints,
          scorePct: evalRes.scorePct,
          solved: evalRes.passed ? 1 : 0,
          run_id: runId,
          storyId: id,
          title: story.title || "",
          level: story.level ?? 1,
          userTranslation: rawInput,
          passed: evalRes.passed,
          feedback: evalRes.feedback || ""
        },
        syncMeta
      );
    }

    openEvalModal(evalRes, deltaPoints);
    if (deltaPoints > 0) showPointToast(deltaPoints);
  };

  function renderInlineResult(evalRes, deltaPoints) {
    if (!els.resultBox) return;
    els.resultBox.classList.remove("hidden");
    els.resultBox.className = `animate-fade-up rounded-2xl p-4 sm:p-5 border-2 space-y-3 ${
      evalRes.passed ? "bg-emerald-50/70 border-emerald-300" : "bg-amber-50/70 border-amber-300"
    }`;

    if (els.resultIcon) {
      els.resultIcon.className = `w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 ${
        evalRes.passed ? "bg-emerald-600 text-white" : "bg-amber-500 text-white"
      }`;
      els.resultIcon.innerHTML = `<i class="fa-solid ${evalRes.passed ? "fa-check" : "fa-rotate-right"}"></i>`;
    }
    if (els.resultStatus) {
      els.resultStatus.textContent = evalRes.passed ? "Memenuhi Standar" : "Perlu Penyempurnaan";
      els.resultStatus.className = `text-[11px] font-extrabold uppercase tracking-wider block ${
        evalRes.passed ? "text-resort-emerald" : "text-amber-800"
      }`;
    }
    if (els.resultHeadline) {
      els.resultHeadline.textContent = evalRes.passed
        ? `Terjemahan Tuntas${deltaPoints > 0 ? ` (+${deltaPoints} Poin)` : ""}`
        : "Tambahkan Detail Makna Cerita";
    }
    if (els.scorePct) {
      els.scorePct.textContent = `${evalRes.scorePct}%`;
      els.scorePct.className = `font-serif font-extrabold text-2xl sm:text-3xl ${
        evalRes.passed ? "text-resort-emerald" : "text-amber-700"
      }`;
    }
    if (els.aiFeedback) {
      els.aiFeedback.textContent = evalRes.passed
        ? evalRes.feedback
        : "Beberapa gagasan penting belum terlihat jelas. Periksa kembali kosakata dan makna setiap kalimat, lalu perbaiki terjemahanmu.";
    }

    if (els.inlineCheckpoints) {
      els.inlineCheckpoints.innerHTML = "";
      evalRes.checkpointResults.forEach((cp, index) => {
        const li = document.createElement("li");
        li.className = `flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-white border ${
          cp.hit ? "border-emerald-200 text-resort-charcoal" : "border-stone-200 text-stone-600"
        }`;
        const displayLabel = evalRes.passed
          ? cp.label
          : `Kalimat #${index + 1} ${cp.hit ? "(Sudah Tepat)" : "(Perlu Diperbaiki)"}`;
        li.innerHTML = `<span>${escapeHtml(displayLabel)}</span><span class="font-bold">${cp.pct}%</span>`;
        els.inlineCheckpoints.appendChild(li);
      });
    }
  }

  function openEvalModal(evalRes, deltaPoints) {
    if (!els.evalModal) return;
    els.evalModal.classList.remove("hidden");
    els.evalModal.classList.add("flex");

    if (els.modalIcon) {
      els.modalIcon.className = `w-16 h-16 mx-auto rounded-full flex items-center justify-center text-3xl mb-3 ${
        evalRes.passed ? "bg-emerald-100 text-resort-emerald" : "bg-amber-100 text-amber-700"
      }`;
      els.modalIcon.innerHTML = `<i class="fa-solid ${evalRes.passed ? "fa-trophy" : "fa-pen-to-square"}"></i>`;
    }
    if (els.modalBadge) {
      els.modalBadge.textContent = evalRes.passed ? "Tuntas" : "Coba Lagi";
      els.modalBadge.className = `inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
        evalRes.passed ? "bg-emerald-100 text-resort-emerald" : "bg-amber-100 text-amber-800"
      }`;
    }
    if (els.modalPointsPill && els.modalPointsEarned) {
      if (deltaPoints > 0) {
        els.modalPointsEarned.textContent = `+${deltaPoints} Poin!`;
        els.modalPointsPill.classList.remove("hidden");
        els.modalPointsPill.classList.add("inline-flex");
      } else {
        els.modalPointsPill.classList.add("hidden");
        els.modalPointsPill.classList.remove("inline-flex");
      }
    }
    if (els.modalTitle) {
      els.modalTitle.textContent = evalRes.passed ? "Hebat! Makna Tersampaikan" : "Hampir Tepat!";
    }
    if (els.modalGrade) {
      els.modalGrade.textContent = evalRes.scorePct >= 90 ? "Sangat Baik" : evalRes.scorePct >= 80 ? "Baik" : "Perlu Latihan";
    }
    if (els.modalScore) {
      els.modalScore.textContent = `${evalRes.scorePct}%`;
      els.modalScore.className = `font-serif font-extrabold text-2xl ${
        evalRes.passed ? "text-resort-emerald" : "text-amber-700"
      }`;
    }
    if (els.modalBar) {
      els.modalBar.style.width = `${evalRes.scorePct}%`;
      els.modalBar.className = `h-full rounded-full transition-all duration-500 ${
        evalRes.passed ? "bg-resort-emerald" : "bg-amber-500"
      }`;
    }
    if (els.modalFeedback) {
      els.modalFeedback.textContent = evalRes.passed
        ? evalRes.feedback
        : "Beberapa gagasan penting belum terlihat jelas. Coba perbaiki terjemahanmu untuk membuka kunci jawaban.";
    }

    if (els.modalCheckpoints) {
      els.modalCheckpoints.innerHTML = "";
      evalRes.checkpointResults.forEach((cp, index) => {
        const li = document.createElement("li");
        li.className = "flex items-center justify-between gap-2";
        const displayLabel = evalRes.passed
          ? cp.label
          : `Kalimat #${index + 1} ${cp.hit ? "(Sudah Tepat)" : "(Perlu Diperbaiki)"}`;
        li.innerHTML = `<span>${escapeHtml(displayLabel)}</span><span class="font-bold">${cp.pct}%</span>`;
        els.modalCheckpoints.appendChild(li);
      });
    }
    if (els.modalPrimaryBtn) {
      els.modalPrimaryBtn.textContent = evalRes.passed ? "Cerita Berikutnya →" : "Perbaiki Terjemahan";
    }
  }

  window.closeStoryEvalModal = function () {
    els.evalModal?.classList.add("hidden");
    els.evalModal?.classList.remove("flex");
  };

  window.handleStoryModalPrimaryAction = function () {
    const passed = Boolean(state.lastEvaluation?.passed);
    window.closeStoryEvalModal();
    if (passed) {
      window.nextStoryTranslate();
    } else {
      els.userInput?.focus();
    }
  };

  window.confirmResetProgress = function () {
    els.resetModal?.classList.remove("hidden");
    els.resetModal?.classList.add("flex");
  };

  window.closeResetModal = function () {
    els.resetModal?.classList.add("hidden");
    els.resetModal?.classList.remove("flex");
  };

  window.executeResetProgress = function () {
    state.completedIds.clear();
    state.scoresByStoryId = {};
    state.usedVocabByStoryId = {};
    state.streak = 0;
    clearEvaluationResult();
    saveState();
    window.closeResetModal();
    renderStats();
    renderStorySelector();
    renderCurrentStory();
  };

  if (els.levelFilter) els.levelFilter.value = state.level;
  renderStats();
  renderStorySelector();
  renderCurrentStory();
  window.updateStoryWordCount();
})();
