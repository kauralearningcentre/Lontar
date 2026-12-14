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

    const TABLE_COLUMNS = 10;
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
        if (selectedWeekStart.getTime() < thisWeekStart.getTime()) {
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
        return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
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

    function updateCurrentWeekButtonState(currentWeekStart) {
        if (!currentButton) return;
        const isCurrentWeek = selectedWeekStart.getTime() === currentWeekStart.getTime();
        currentButton.className = isCurrentWeek
            ? "btn-pill px-4 h-10 sm:h-11 rounded-xl border border-resort-emerald bg-resort-emerald text-xs sm:text-sm font-bold text-white shadow-sm transition"
            : "btn-pill px-4 h-10 sm:h-11 rounded-xl border border-stone-200 bg-white text-xs sm:text-sm font-bold text-resort-emerald hover:bg-emerald-50 hover:border-emerald-200 transition";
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
        const cell = createCell(row, message, "px-5 py-11 text-center text-sm text-stone-500");
        cell.colSpan = colspan;
        rowsContainer.appendChild(row);
    }

    function parseNonNegativeNumber(value, fallback = 0) {
        if (value == null || value === "") return fallback;
        const num = Number(value);
        return Number.isFinite(num) && num >= 0 ? num : NaN;
    }

    function calculatePoints({
        learningSeconds,
        achievements,
        wordJumbleScore,
        speedWordScore,
        storyTranslateScore,
        wordBlasterScore,
        adjectiveMatchScore
    }) {
        return (learningSeconds / 3600) * 10
            + achievements
            + wordJumbleScore / 100
            + speedWordScore / 100
            + storyTranslateScore / 100
            + wordBlasterScore / 100
            + adjectiveMatchScore / 100;
    }

    function normalizeEntry(entry) {
        if (!entry || typeof entry !== "object") return null;

        const achievements = Array.isArray(entry.achievements)
            ? entry.achievements.length
            : parseNonNegativeNumber(entry.achievementCount ?? entry.totalAchievements ?? entry.achievements, 0);

        let learningSeconds = parseNonNegativeNumber(
            entry.learningSeconds ?? entry.totalSeconds ?? entry.durationSec,
            0
        );
        const hoursValue = entry.learningHours ?? entry.hours;
        if (hoursValue != null && hoursValue !== "") {
            const parsedHours = Number(hoursValue);
            learningSeconds = Number.isFinite(parsedHours) && parsedHours >= 0 ? parsedHours * 3600 : NaN;
        }

        const wordJumbleScore = parseNonNegativeNumber(
            entry.wordJumbleScore ?? entry.word_jumble_score,
            0
        );
        const speedWordScore = parseNonNegativeNumber(
            entry.speedWordScore ?? entry.speed_word_score,
            0
        );
        const storyTranslateScore = parseNonNegativeNumber(
            entry.storyTranslateScore ?? entry.story_translate_score,
            0
        );
        const wordBlasterScore = parseNonNegativeNumber(
            entry.wordBlasterScore ?? entry.word_blaster_score,
            0
        );
        const adjectiveMatchScore = parseNonNegativeNumber(
            entry.adjectiveMatchScore ?? entry.adjective_match_score,
            0
        );

        if (
            !Number.isFinite(learningSeconds) ||
            !Number.isFinite(achievements) ||
            !Number.isFinite(wordJumbleScore) ||
            !Number.isFinite(speedWordScore) ||
            !Number.isFinite(storyTranslateScore) ||
            !Number.isFinite(wordBlasterScore) ||
            !Number.isFinite(adjectiveMatchScore)
        ) {
            return null;
        }

        const displayUsername = String(
            entry.username || entry.userName || entry.user_name || entry.name || entry.accountName || "Siswa"
        ).trim() || "Siswa";

        const normalized = {
            username: displayUsername,
            name: displayUsername,
            learningSeconds,
            achievements,
            wordJumbleScore,
            speedWordScore,
            storyTranslateScore,
            wordBlasterScore,
            adjectiveMatchScore,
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
            || b.wordBlasterScore - a.wordBlasterScore
            || b.adjectiveMatchScore - a.adjectiveMatchScore
            || a.username.localeCompare(b.username, "id");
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

    function createStatPill(labelText) {
        const pill = document.createElement("span");
        pill.className = "inline-flex items-center px-2 py-0.5 rounded-md bg-white/80 border border-stone-200/80 text-[11px] font-medium text-stone-600";
        pill.textContent = labelText;
        return pill;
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
            "1": "border-amber-300 bg-gradient-to-b from-amber-50/90 to-white shadow-md sm:-translate-y-3 ring-1 ring-amber-200/60",
            "2": "border-stone-200 bg-white shadow-sm",
            "3": "border-orange-200/90 bg-gradient-to-b from-orange-50/70 to-white shadow-sm"
        };

        const badgeStyles = {
            "1": "bg-amber-100 text-amber-800",
            "2": "bg-stone-100 text-stone-700",
            "3": "bg-orange-100 text-orange-800"
        };

        const fragment = document.createDocumentFragment();

        orderedItems.forEach(({ entry, rank }) => {
            const card = document.createElement("article");
            card.className = `resort-card rounded-3xl border p-5 sm:p-6 text-center transition ${cardStyles[rank] || "border-stone-200 bg-white"}`;

            const iconWrap = document.createElement("div");
            iconWrap.className = "w-12 h-12 rounded-2xl bg-white border border-stone-100 shadow-xs mx-auto flex items-center justify-center";

            const icon = document.createElement("i");
            icon.className = `fa-solid ${getMedalIconClass(rank)} text-xl`;
            icon.setAttribute("aria-hidden", "true");
            iconWrap.appendChild(icon);
            card.appendChild(iconWrap);

            const rankEl = document.createElement("span");
            rankEl.className = `inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full mt-3 ${badgeStyles[rank] || "bg-stone-100 text-stone-600"}`;
            rankEl.textContent = rank === "1" ? "Juara 1 · Peringkat 1" : `Peringkat ${rank}`;
            card.appendChild(rankEl);

            const nameEl = document.createElement("h3");
            nameEl.className = "font-serif font-extrabold text-lg sm:text-xl text-resort-charcoal mt-1.5 break-words";
            nameEl.textContent = entry.username;
            card.appendChild(nameEl);

            const pointsEl = document.createElement("p");
            pointsEl.className = "font-extrabold text-resort-emerald text-2xl mt-3 tabular-nums";
            pointsEl.textContent = `${entry.points.toFixed(1)} poin`;
            card.appendChild(pointsEl);

            const statsWrap = document.createElement("div");
            statsWrap.className = "flex flex-wrap items-center justify-center gap-1.5 mt-3.5 pt-3 border-t border-stone-100";
            statsWrap.appendChild(createStatPill(`${formatDuration(entry.learningSeconds)} belajar`));
            statsWrap.appendChild(createStatPill(`${entry.achievements} achievement`));
            statsWrap.appendChild(createStatPill(`WJ ${entry.wordJumbleScore}`));
            statsWrap.appendChild(createStatPill(`SW ${entry.speedWordScore}`));
            statsWrap.appendChild(createStatPill(`ST ${entry.storyTranslateScore}`));
            statsWrap.appendChild(createStatPill(`WB ${entry.wordBlasterScore}`));
            statsWrap.appendChild(createStatPill(`AM ${entry.adjectiveMatchScore}`));
            card.appendChild(statsWrap);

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
                row.className = "bg-white hover:bg-emerald-50/40 transition-colors";

                const rankCell = document.createElement("td");
                rankCell.className = "px-5 py-4";
                const rankBadge = document.createElement("span");
                rankBadge.className = "inline-flex items-center justify-center min-w-[2.25rem] px-2 py-1 rounded-lg bg-stone-100 text-xs font-extrabold text-resort-charcoal tabular-nums";
                rankBadge.textContent = `#${index + 4}`;
                rankCell.appendChild(rankBadge);
                row.appendChild(rankCell);

                createCell(row, entry.username, "px-5 py-4 text-sm font-bold text-resort-charcoal");
                createCell(row, formatDuration(entry.learningSeconds), "px-5 py-4 text-sm text-stone-700 tabular-nums");
                createCell(row, String(entry.achievements), "px-5 py-4 text-sm text-stone-700 tabular-nums");
                createCell(row, `${entry.wordJumbleScore} skor`, "px-5 py-4 text-sm text-stone-700 tabular-nums");
                createCell(row, `${entry.speedWordScore} skor`, "px-5 py-4 text-sm text-stone-700 tabular-nums");
                createCell(row, `${entry.storyTranslateScore} skor`, "px-5 py-4 text-sm text-stone-700 tabular-nums");
                createCell(row, `${entry.wordBlasterScore} skor`, "px-5 py-4 text-sm text-stone-700 tabular-nums");
                createCell(row, `${entry.adjectiveMatchScore} skor`, "px-5 py-4 text-sm text-stone-700 tabular-nums");

                const pointsCell = document.createElement("td");
                pointsCell.className = "px-5 py-4 text-right";
                const pointsBadge = document.createElement("span");
                pointsBadge.className = "inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-50 text-sm font-extrabold text-resort-emerald tabular-nums";
                pointsBadge.textContent = `${entry.points.toFixed(1)} poin`;
                pointsCell.appendChild(pointsBadge);
                row.appendChild(pointsCell);

                fragment.appendChild(row);
            });
            rowsContainer.appendChild(fragment);
        }

        renderPodium(entries.slice(0, 3));
    }

    function buildEndpointUrl(weekStart, weekEnd) {
        const url = new URL(apiUrl);
        url.searchParams.set("action", "get_weekly_leaderboard");
        url.searchParams.set("weekStart", dateString(weekStart));
        url.searchParams.set("weekEnd", dateString(weekEnd));
        return url.href;
    }

    async function fetchWeek(weekStart, signal, { forceRefresh = false } = {}) {
        const key = dateString(weekStart);
        if (!forceRefresh && weekCache.has(key)) {
            return weekCache.get(key);
        }

        const weekEnd = addDays(weekStart, 6);
        const endpoint = buildEndpointUrl(weekStart, weekEnd);

        const response = await fetch(endpoint, { signal });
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
        if (nextButton) {
            nextButton.disabled = disabled || selectedWeekStart.getTime() >= currentWeekStart.getTime();
        }
    }

    function getErrorMessage(reason, fallback) {
        if (!reason) return fallback;
        if (reason.name === "AbortError") return "";
        return reason.message || fallback;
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
        updateCurrentWeekButtonState(currentWeekStart);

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
                const msg = getErrorMessage(currentResult.reason, "Gagal memuat leaderboard.");
                renderTableMessage("Data belum dapat ditampilkan.");
                if (msg) {
                    applyStatusBox(statusBox, msg, "error");
                }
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
                const prevMsg = getErrorMessage(
                    previousResult.reason,
                    "Gagal memuat pemenang minggu sebelumnya."
                );
                if (prevMsg) {
                    applyStatusBox(previousWinnersStatus, prevMsg, "error", "mb-4");
                }
            }
        } finally {
            if (currentRequestId === requestId) {
                setNavigationDisabled(false, currentWeekStart);
            }
        }
    }

    loadLeaderboard();
})();
