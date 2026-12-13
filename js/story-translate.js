(function () {
  const stories = Array.isArray(window.storyTranslateData) ? window.storyTranslateData : [];

  const state = {
    level: "all",
    search: "",
    selectedId: stories[0] ? stories[0].id : null,
    showReference: false,
    showHints: true,
    completedIds: new Set()
  };

  const els = {
    levelFilter: document.getElementById("levelFilter"),
    searchInput: document.getElementById("searchInput"),
    storyList: document.getElementById("storyList"),
    storyCount: document.getElementById("storyCount"),
    storyTag: document.getElementById("storyTag"),
    storyTitle: document.getElementById("storyTitle"),
    storyEnglish: document.getElementById("storyEnglish"),
    vocabList: document.getElementById("vocabList"),
    userTranslation: document.getElementById("userTranslation"),
    checkBtn: document.getElementById("checkBtn"),
    toggleRefBtn: document.getElementById("toggleRefBtn"),
    clearBtn: document.getElementById("clearBtn"),
    markDoneBtn: document.getElementById("markDoneBtn"),
    referenceBox: document.getElementById("referenceBox"),
    referenceText: document.getElementById("referenceText"),
    checkpointList: document.getElementById("checkpointList"),
    scoreSummary: document.getElementById("scoreSummary"),
    progressText: document.getElementById("progressText"),
    prevStoryBtn: document.getElementById("prevStoryBtn"),
    nextStoryBtn: document.getElementById("nextStoryBtn")
  };

  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getFilteredStories() {
    const q = normalizeText(state.search);
    return stories.filter((s) => {
      const matchLevel = state.level === "all" || String(s.level) === String(state.level);
      const hay = normalizeText(`${s.id} ${s.title} ${s.tag} ${s.en}`);
      const matchSearch = !q || hay.includes(q);
      return matchLevel && matchSearch;
    });
  }

  function getCurrentStory() {
    return stories.find((s) => s.id === state.selectedId) || stories[0] || null;
  }

  function renderProgress() {
    if (!els.progressText) return;
    els.progressText.textContent = `Selesai: ${state.completedIds.size} / ${stories.length} cerita`;
  }

  function renderStoryList() {
    if (!els.storyList) return;
    const filtered = getFilteredStories();
    if (els.storyCount) {
      els.storyCount.textContent = `${filtered.length} cerita`;
    }
    els.storyList.innerHTML = "";

    filtered.forEach((story) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "story-item" + (story.id === state.selectedId ? " active" : "");
      const isDone = state.completedIds.has(story.id);
      item.innerHTML = `
        <div class="story-item-top">
          <span class="story-id">${story.id.toUpperCase()}</span>
          <span class="story-badge">${isDone ? "✓ Selesai" : "Level " + story.level}</span>
        </div>
        <div class="story-item-title">${escapeHtml(story.title)}</div>
      `;
      item.addEventListener("click", () => {
        state.selectedId = story.id;
        state.showReference = false;
        if (els.userTranslation) els.userTranslation.value = "";
        renderAll();
      });
      els.storyList.appendChild(item);
    });
  }

  function renderCurrentStory() {
    const story = getCurrentStory();
    if (!story) return;

    state.selectedId = story.id;
    if (els.storyTag) els.storyTag.textContent = story.tag;
    if (els.storyTitle) els.storyTitle.textContent = `${story.id.toUpperCase()} — ${story.title}`;
    if (els.storyEnglish) els.storyEnglish.textContent = story.en;

    if (els.vocabList) {
      els.vocabList.innerHTML = "";
      (story.vocabHints || []).forEach((vh) => {
        const chip = document.createElement("div");
        chip.className = "vocab-chip";
        chip.innerHTML = `<strong>${escapeHtml(vh.en)}</strong><span>${escapeHtml(vh.id)}</span>`;
        els.vocabList.appendChild(chip);
      });
    }

    if (els.referenceBox && els.referenceText) {
      els.referenceText.textContent = story.idRef || "";
      els.referenceBox.classList.toggle("hidden", !state.showReference);
    }

    if (els.markDoneBtn) {
      const done = state.completedIds.has(story.id);
      els.markDoneBtn.textContent = done ? "✓ Sudah Selesai" : "Tandai Selesai";
    }

    evaluateTranslation();
  }

  function evaluateTranslation() {
    const story = getCurrentStory();
    if (!story || !els.checkpointList) return;

    const userNorm = normalizeText(els.userTranslation ? els.userTranslation.value : "");
    const checkpoints = story.checkpoints || [];
    let earnedWeight = 0;
    let totalWeight = 0;

    els.checkpointList.innerHTML = "";

    checkpoints.forEach((cp) => {
      const w = Number(cp.weight) || 1;
      totalWeight += w;

      const conceptGroups = Array.isArray(cp.concepts) ? cp.concepts : [];
      const matchedGroups = conceptGroups.filter((group) =>
        (group || []).some((word) => {
          const nw = normalizeText(word);
          return nw && userNorm.includes(nw);
        })
      );

      const ratio = conceptGroups.length > 0 ? matchedGroups.length / conceptGroups.length : 0;
      const isHit = ratio >= 0.5;
      if (isHit) {
        earnedWeight += w * ratio;
      }

      const li = document.createElement("li");
      li.className = "checkpoint-item " + (isHit ? "hit" : "miss");
      li.innerHTML = `
        <div class="checkpoint-head">
          <span class="status-dot">${isHit ? "✓" : "•"}</span>
          <span class="checkpoint-label">${escapeHtml(cp.label)}</span>
          <span class="checkpoint-pct">${Math.round(ratio * 100)}%</span>
        </div>
        ${state.showHints && cp.hint ? `<div class="checkpoint-hint">${escapeHtml(cp.hint)}</div>` : ""}
      `;
      els.checkpointList.appendChild(li);
    });

    const scorePct = totalWeight > 0 ? Math.min(100, Math.round((earnedWeight / totalWeight) * 100)) : 0;
    if (els.scoreSummary) {
      els.scoreSummary.textContent = `Skor Gagasan: ${scorePct}%`;
    }
  }

  function stepStory(delta) {
    const list = getFilteredStories();
    const pool = list.length > 0 ? list : stories;
    if (!pool.length) return;
    const idx = pool.findIndex((s) => s.id === state.selectedId);
    const nextIdx = (idx + delta + pool.length) % pool.length;
    state.selectedId = pool[nextIdx].id;
    state.showReference = false;
    if (els.userTranslation) els.userTranslation.value = "";
    renderAll();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bindEvents() {
    if (els.levelFilter) {
      els.levelFilter.addEventListener("change", (e) => {
        state.level = e.target.value;
        renderStoryList();
      });
    }
    if (els.searchInput) {
      els.searchInput.addEventListener("input", (e) => {
        state.search = e.target.value;
        renderStoryList();
      });
    }
    if (els.userTranslation) {
      els.userTranslation.addEventListener("input", evaluateTranslation);
    }
    if (els.checkBtn) {
      els.checkBtn.addEventListener("click", evaluateTranslation);
    }
    if (els.toggleRefBtn) {
      els.toggleRefBtn.addEventListener("click", () => {
        state.showReference = !state.showReference;
        renderCurrentStory();
      });
    }
    if (els.clearBtn) {
      els.clearBtn.addEventListener("click", () => {
        if (els.userTranslation) els.userTranslation.value = "";
        evaluateTranslation();
      });
    }
    if (els.markDoneBtn) {
      els.markDoneBtn.addEventListener("click", () => {
        const story = getCurrentStory();
        if (!story) return;
        if (state.completedIds.has(story.id)) {
          state.completedIds.delete(story.id);
        } else {
          state.completedIds.add(story.id);
        }
        renderProgress();
        renderStoryList();
        renderCurrentStory();
      });
    }
    if (els.prevStoryBtn) {
      els.prevStoryBtn.addEventListener("click", () => stepStory(-1));
    }
    if (els.nextStoryBtn) {
      els.nextStoryBtn.addEventListener("click", () => stepStory(1));
    }
  }

  function renderAll() {
    renderProgress();
    renderStoryList();
    renderCurrentStory();
  }

  bindEvents();
  renderAll();
})();
