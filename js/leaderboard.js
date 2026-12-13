(function () {
    const apiUrl = window.KAURA_AUTH_CONFIG && window.KAURA_AUTH_CONFIG.apiUrl;
    const weekLabel = document.getElementById("leaderboard-week");
    const statusBox = document.getElementById("leaderboard-status");
    const rowsContainer = document.getElementById("leaderboard-rows");
    const podiumSection = document.getElementById("podium-section");
    const podiumContainer = document.getElementById("leaderboard-podium");
    const previousWinnersSection = document.getElementById("previous-winners-section");
    const previousWinnersLabel = document.getElementById("previous-winners-week");
    const previousWinnersStatus = document.getElementById("previous-winners-status");
    const previousPodiumSection = document.getElementById("previous-winners-podium-section");
    const previousPodiumContainer = document.getElementById("previous-winners-podium");
    const previousButton = document.getElementById("week-previous");
    const currentButton = document.getElementById("week-current");
    const nextButton = document.getElementById("week-next");
    const refreshButton = document.getElementById("leaderboard-refresh");

    const TABLE_COLUMNS = 8;
    const weekCache = new Map();

    let selectedWeekStart = getWeekStart(new Date());
    let requestId = 0;
    let activeController = null;

    previousButton?.addEventListener("click", function () {
        selectedWeekStart = addDays(selectedWeekStart, -7);
        loadLeaderboard();
    });

    currentButton?.addEventListener("click", function () {
        selectedWeekStart = getWeekStart(new Date());
        loadLeaderboard();
    });

    nextButton?.addEventListener("click", function () {
        const thisWeekStart = getWeekStart(new Date());
        if (selectedWeekStart < thisWeekStart) {
            selectedWeekStart = addDays(selectedWeekStart, 7);
            loadLeaderboard();
        }
    });

    refreshButton?.addEventListener("click", function () {
        loadLeaderboard({ forceRefresh: true });
    });

    function getWeekStart(date) {
        const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const daysSinceMonday = (start.getDay() + 6) % 7;
        start.setDate(start.getDate() - daysSinceMonday);
        return start;
    }

    function addDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    }

    function dateString(date) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    }

    function displayDate(date) {
        return new Intl.DateTimeFormat("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric"
        }).format(date);
    }

    function formatWeekRange(weekStart) {
        return `${displayDate(weekStart)} – ${displayDate(addDays(weekStart, 6))}`;
    }

    function applyStatusBox(element, message, type, extraClasses = "") {
        if (!element) return;
        element.textContent = message;
        const toneClasses = type === "error"
            ? "border-red-200 bg-red-50 text-red-800"
            : "border-amber-200 bg-amber-50 text-amber-900";
        element.className = `rounded-2xl border px-4 py-3 text-sm font-semibold ${toneClasses} ${extraClasses}`.trim();
    }

    function hideStatusBox(element, extraClasses = "") {
        if (!element) return;
        element.textContent = "";
        element.className = `hidden rounded-2xl border px-4 py-3 text-sm font-semibold ${extraClasses}`.trim();
    }

    function createCell(row, text, className) {
        const cell = document.createElement("td");
        cell.className = className;
        cell.textContent = text;
        row.appendChild(cell);
        return cell;
    }

    function renderTableMessage(message, colspan = TABLE_COLUMNS) {
        if (!rowsContainer) return;
        rowsContainer.replaceChildren();
        const row = document.createElement("tr");
        const cell = createCell(row, message, "px-5 py-10 text-center text-sm text-stone-500");
        cell.colSpan = colspan;
        rowsContainer.appendChild(row);
    }

    function calculatePoints({ learningSeconds, achievements, wordJumbleScore, speedWordScore, storyTranslateScore }) {
        return (learningSeconds / 3600) * 10
            + achievements
            + wordJumbleScore / 100
            + speedWordScore / 100
            + storyTranslateScore / 100;
    }

    function normalizeEntry(entry) {
        if (!entry || typeof entry !== "object") return null;

        const achievements = Array.isArray(entry.achievements)
            ? entry.achievements.length
            : Number(entry.achievementCount ?? entry.totalAchievements ?? entry.achievements ?? 0);

        let learningSeconds = Number(entry.learningSeconds ?? entry.totalSeconds ?? entry.durationSec ?? 0);
        const hoursValue = entry.learningHours ?? entry.hours;
        if (hoursValue != null && hoursValue !== "") {
            learningSeconds = Number(hoursValue) * 3600;
        }

        const wordJumbleScore = Number(entry.wordJumbleScore ?? 0);
        const speedWordScore = Number(entry.speedWordScore ?? entry.speed_word_score ?? 0);
        const storyTranslateScore = Number(entry.storyTranslateScore ?? entry.story_translate_score ?? 0);

        if (
            !Number.isFinite(learningSeconds) || learningSeconds < 0 ||
            !Number.isFinite(achievements) || achievements < 0 ||
            !Number.isFinite(wordJumbleScore) || wordJumbleScore < 0 ||
            !Number.isFinite(speedWordScore) || speedWordScore < 0 ||
            !Number.isFinite(storyTranslateScore) || storyTranslateScore < 0
        ) {
            return null;
        }

        const normalized = {
            name: String(entry.name || entry.accountName || entry.username || "Siswa").trim() || "Siswa",
            learningSeconds,
            achievements,
            wordJumbleScore,
            speedWordScore,
            storyTranslateScore,
            points: 0
        };
        normalized.points = calculatePoints(normalized);
        return normalized;
    }

    function compareEntries(a, b) {
        return b.points - a.points
            || b.learningSeconds - a.learningSeconds
            || b.achievements - a.achievements
            || b.wordJumbleScore - a.wordJumbleScore
            || b.speedWordScore - a.speedWordScore
            || b.storyTranslateScore - a.storyTranslateScore
            || a.name.localeCompare(b.name, "id");
    }

    function formatDuration(seconds) {
        const totalMinutes = Math.max(0, Math.floor(seconds / 60));
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        return hours > 0 ? `${hours}j ${minutes}m` : `${minutes}m`;
    }

    function getMedalIconClass(rankLabel) {
        if (rankLabel === "1") return "fa-crown text-amber-500";
        if (rankLabel === "3") return "fa-medal text-amber-700";
        return "fa-medal text-stone-400";
    }

    function renderPodium(entries, container = podiumContainer, section = podiumSection) {
        if (!container || !section) return;
        container.replaceChildren();

        if (!entries.length) {
            section.classList.add("hidden");
            return;
        }

        section.classList.remove("hidden");

        let orderedItems;
        if (entries.length >= 3) {
            orderedItems = [
                { entry: entries[1], rank: "2" },
                { entry: entries[0], rank: "1" },
                { entry: entries[2], rank: "3" }
            ];
        } else {
            orderedItems = entries.map((entry, idx) => ({
                entry,
                rank: String(idx + 1)
            }));
        }

        const cardStyles = {
            "1": "border-amber-300 bg-amber-50 sm:-translate-y-3",
            "2": "border-stone-300 bg-white",
            "3": "border-orange-200 bg-orange-50"
        };

        const fragment = document.createDocumentFragment();

        orderedItems.forEach(({ entry, rank }) => {
            const card = document.createElement("article");
            card.className = `resort-card rounded-3xl border-2 p-5 text-center ${cardStyles[rank] || "border-stone-200 bg-white"}`;

            const icon = document.createElement("i");
            icon.className = `fa-solid ${getMedalIconClass(rank)} text-2xl`;
            icon.setAttribute("aria-hidden", "true");
            card.appendChild(icon);

            const rankEl = document.createElement("p");
            rankEl.className = "text-[11px] font-extrabold uppercase tracking-wider text-stone-500 mt-2";
            rankEl.textContent = `Peringkat ${rank}`;
            card.appendChild(rankEl);

            const nameEl = document.createElement("h3");
            nameEl.className = "font-serif font-extrabold text-lg text-resort-charcoal mt-1 break-words";
            nameEl.textContent = entry.name;
            card.appendChild(nameEl);

            const pointsEl = document.createElement("p");
            pointsEl.className = "font-extrabold text-resort-emerald text-xl mt-3";
            pointsEl.textContent = `${entry.points.toFixed(1)} poin`;
            card.appendChild(pointsEl);

            const statsEl = document.createElement("p");
            statsEl.className = "text-xs text-stone-600 mt-1";
            statsEl.textContent = `${formatDuration(entry.learningSeconds)} belajar · ${entry.achievements} achievement · ${entry.wordJumbleScore} skor Word Jumble · ${entry.speedWordScore} skor Speed Word · ${entry.storyTranslateScore} skor Story Translate`;
            card.appendChild(statsEl);

            fragment.appendChild(card);
        });

        container.appendChild(fragment);
    }

    function renderRows(entries) {
        if (!rowsContainer) return;
        rowsContainer.replaceChildren();

        if (!entries.length) {
            renderTableMessage("Belum ada data untuk minggu ini.");
            podiumSection?.classList.add("hidden");
            return;
        }

        const remainingEntries = entries.slice(3);
        if (!remainingEntries.length) {
            renderTableMessage("Belum ada peserta lain di minggu ini.");
        } else {
            const fragment = document.createDocumentFragment();
            remainingEntries.forEach((entry, index) => {
                const row = document.createElement("tr");
                row.className = "bg-white";
                createCell(row, `#${index + 4}`, "px-5 py-4 text-sm font-extrabold text-resort-emerald");
                createCell(row, entry.name, "px-5 py-4 text-sm font-bold text-resort-charcoal");
                createCell(row, formatDuration(entry.learningSeconds), "px-5 py-4 text-sm text-stone-700");
                createCell(row, String(entry.achievements), "px-5 py-4 text-sm text-stone-700");
                createCell(row, `${entry.wordJumbleScore} skor`, "px-5 py-4 text-sm text-stone-700");
                createCell(row, `${entry.speedWordScore} skor`, "px-5 py-4 text-sm text-stone-700");
                createCell(row, `${entry.storyTranslateScore} skor`, "px-5 py-4 text-sm text-stone-700");
                createCell(row, `${entry.points.toFixed(1)} poin`, "px-5 py-4 text-sm font-extrabold text-resort-emerald text-right");
                fragment.appendChild(row);
            });
            rowsContainer.appendChild(fragment);
        }

        renderPodium(entries.slice(0, 3));
    }

    async function fetchWeek(weekStart, signal, { forceRefresh = false } = {}) {
        const key = dateString(weekStart);
        if (!forceRefresh && weekCache.has(key)) {
            return weekCache.get(key);
        }

        const weekEnd = addDays(weekStart, 6);
        const url = new URL(apiUrl);
        url.searchParams.set("action", "get_weekly_leaderboard");
        url.searchParams.set("weekStart", key);
        url.searchParams.set("weekEnd", dateString(weekEnd));

        const response = await fetch(url.href, { signal });
        if (!response.ok) {
            throw new Error("Server leaderboard tidak dapat dihubungi.");
        }

        const result = await response.json();
        if (result.success !== true || !Array.isArray(result.leaderboard)) {
            throw new Error(result.message || "Respons Apps Script belum menyediakan data leaderboard mingguan.");
        }

        const normalized = result.leaderboard
            .map(normalizeEntry)
            .filter(Boolean)
            .sort(compareEntries);

        weekCache.set(key, normalized);
        return normalized;
    }

    function setNavigationDisabled(disabled, currentWeekStart) {
        if (previousButton) previousButton.disabled = disabled;
        if (currentButton) currentButton.disabled = disabled;
        if (refreshButton) refreshButton.disabled = disabled;
        if (nextButton) nextButton.disabled = disabled || selectedWeekStart >= currentWeekStart;
    }

    async function loadLeaderboard({ forceRefresh = false } = {}) {
        if (activeController) {
            activeController.abort();
        }
        const controller = new AbortController();
        activeController = controller;

        const currentRequestId = ++requestId;
        const previousWeekStart = addDays(selectedWeekStart, -7);
        const currentWeekStart = getWeekStart(new Date());

        if (weekLabel) {
            weekLabel.textContent = formatWeekRange(selectedWeekStart);
        }

        setNavigationDisabled(true, currentWeekStart);
        hideStatusBox(statusBox);
        hideStatusBox(previousWinnersStatus, "mb-4");
        previousWinnersSection?.classList.add("hidden");
        previousPodiumSection?.classList.add("hidden");
        podiumSection?.classList.add("hidden");
        renderTableMessage("Memuat data leaderboard...");

        if (!apiUrl) {
            setNavigationDisabled(false, currentWeekStart);
            renderTableMessage("Data belum dapat ditampilkan.");
            applyStatusBox(statusBox, "URL Google Apps Script belum dikonfigurasi.", "error");
            return;
        }

        try {
            const [currentResult, previousResult] = await Promise.allSettled([
                fetchWeek(selectedWeekStart, controller.signal, { forceRefresh }),
                fetchWeek(previousWeekStart, controller.signal, { forceRefresh })
            ]);

            if (currentRequestId !== requestId || controller.signal.aborted) return;

            if (currentResult.status === "fulfilled") {
                renderRows(currentResult.value);
            } else {
                renderTableMessage("Data belum dapat ditampilkan.");
                applyStatusBox(
                    statusBox,
                    currentResult.reason?.message || "Gagal memuat leaderboard.",
                    "error"
                );
            }

            if (previousWinnersSection) {
                previousWinnersSection.classList.remove("hidden");
            }
            if (previousWinnersLabel) {
                previousWinnersLabel.textContent = formatWeekRange(previousWeekStart);
            }

            if (previousResult.status === "fulfilled") {
                renderPodium(
                    previousResult.value.slice(0, 3),
                    previousPodiumContainer,
                    previousPodiumSection
                );
                if (!previousResult.value.length) {
                    applyStatusBox(
                        previousWinnersStatus,
                        "Belum ada data pemenang untuk minggu sebelumnya.",
                        "info",
                        "mb-4"
                    );
                }
            } else {
                applyStatusBox(
                    previousWinnersStatus,
                    previousResult.reason?.message || "Gagal memuat pemenang minggu sebelumnya.",
                    "error",
                    "mb-4"
                );
            }
        } finally {
            if (currentRequestId === requestId) {
                setNavigationDisabled(false, currentWeekStart);
            }
        }
    }

    loadLeaderboard();
})();
