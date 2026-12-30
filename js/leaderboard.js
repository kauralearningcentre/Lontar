(function () {
    const apiUrl = window.KAURA_AUTH_CONFIG && window.KAURA_AUTH_CONFIG.apiUrl;
    const weekLabel = document.getElementById("leaderboard-week");
    const statusBox = document.getElementById("leaderboard-status");
    const modeDesc = document.getElementById("leaderboard-mode-desc");
    const otherDesc = document.getElementById("other-participants-desc");
    const theadEl = document.getElementById("leaderboard-thead");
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
    const tabOverall = document.getElementById("tab-overall");
    const tabModules = document.getElementById("tab-modules");
    const tabGames = document.getElementById("tab-games");
    const tabSq = document.getElementById("tab-sq");
    const tabStory = document.getElementById("tab-story");
    const tabWc = document.getElementById("tab-wc");

    const weekCache = new Map();

    // Expose cache invalidation hook so games/modules can force fresh data
    window.invalidateLeaderboardCache = function () {
        weekCache.clear();
    };

    let activeTab = "overall"; // "overall" | "modules" | "games" | "sq" | "story" | "wc"
    let selectedWeekStart = getWeekStart(new Date());
    let requestId = 0;
    let activeController = null;
    let currentWeekData = [];
    let previousWeekData = [];
    let currentUserIdentifiers = new Set();

    function setActiveTab(nextTab) {
        if (activeTab === nextTab) return;
        activeTab = nextTab;
        updateTabUI();
        renderActiveViews();
    }

    function updateTabUI() {
        const tabs = [
            { id: "overall", el: tabOverall },
            { id: "modules", el: tabModules },
            { id: "games", el: tabGames },
            { id: "sq", el: tabSq },
            { id: "story", el: tabStory },
            { id: "wc", el: tabWc }
        ];

        tabs.forEach(({ id, el }) => {
            if (!el) return;
            const selected = activeTab === id;
            el.setAttribute("aria-selected", String(selected));
            el.className = selected
                ? "shrink-0 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-extrabold bg-resort-emerald text-white shadow-xs transition inline-flex items-center gap-2"
                : "shrink-0 whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 transition inline-flex items-center gap-2";
        });

        if (modeDesc) {
            if (activeTab === "modules") {
                modeDesc.textContent = "Peringkat khusus penyelesaian modul (diurutkan dari jumlah modul selesai, poin modul, dan waktu belajar).";
            } else if (activeTab === "games") {
                modeDesc.textContent = "Peringkat khusus skor mini-game (diurutkan dari akumulasi skor 6 mini-game termasuk Sentence Quest pada minggu terpilih).";
            } else if (activeTab === "sq") {
                modeDesc.textContent = "Peringkat khusus Sentence Quest (diurutkan dari perolehan skor & bintang Grammar Arena pada minggu terpilih).";
            } else if (activeTab === "story") {
                modeDesc.textContent = "Peringkat khusus Story Quest (diurutkan dari skor Story Quest / Story Translate pada minggu terpilih).";
            } else if (activeTab === "wc") {
                modeDesc.textContent = "Peringkat khusus Weekly Challenge (19 MC × 15 poin + 1 Essay maks. 65 poin = maks. 350 poin).";
            } else {
                modeDesc.textContent = "Peringkat berdasarkan total poin gabungan modul, waktu belajar, badge, 6 mini-game, dan Weekly Challenge.";
            }
        }

        if (otherDesc) {
            if (activeTab === "modules") {
                otherDesc.textContent = "Daftar peserta peringkat ke-4 ke atas berdasarkan penyelesaian modul minggu ini.";
            } else if (activeTab === "games") {
                otherDesc.textContent = "Daftar peserta peringkat ke-4 ke atas berdasarkan skor mini-game minggu ini.";
            } else if (activeTab === "sq") {
                otherDesc.textContent = "Daftar peserta peringkat ke-4 ke atas khusus Sentence Quest minggu ini.";
            } else if (activeTab === "story") {
                otherDesc.textContent = "Daftar peserta peringkat ke-4 ke atas khusus Story Quest minggu ini.";
            } else if (activeTab === "wc") {
                otherDesc.textContent = "Daftar peserta peringkat ke-4 ke atas khusus Weekly Challenge minggu ini.";
            } else {
                otherDesc.textContent = "Daftar peserta setelah posisi tiga besar pada periode ini.";
            }
        }
    }

    tabOverall?.addEventListener("click", function () {
        setActiveTab("overall");
    });

    tabModules?.addEventListener("click", function () {
        setActiveTab("modules");
    });

    tabGames?.addEventListener("click", function () {
        setActiveTab("games");
    });

    tabSq?.addEventListener("click", function () {
        setActiveTab("sq");
    });

    tabStory?.addEventListener("click", function () {
        setActiveTab("story");
    });

    tabWc?.addEventListener("click", function () {
        setActiveTab("wc");
    });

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

    function normalizeIdentity(value) {
        return String(value || "").trim().toLowerCase();
    }

    function getCurrentUserIdentifiers() {
        const identifiers = new Set();
        const addCandidate = (candidate) => {
            if (!candidate) return;
            if (typeof candidate === "string") {
                const trimmed = candidate.trim();
                if (trimmed && !trimmed.startsWith("{") && !trimmed.startsWith("[")) {
                    identifiers.add(normalizeIdentity(trimmed));
                } else if (trimmed.startsWith("{")) {
                    try {
                        addCandidate(JSON.parse(trimmed));
                    } catch (_) {
                        // Ignore malformed JSON string
                    }
                }
                return;
            }
            if (typeof candidate === "object") {
                const userObj = candidate.user || candidate.currentUser || candidate.profile || candidate;
                [
                    userObj.username,
                    userObj.userName,
                    userObj.user_name,
                    userObj.name,
                    userObj.fullName,
                    userObj.full_name,
                    userObj.displayName,
                    userObj.accountName
                ].forEach((val) => {
                    if (typeof val === "string" && val.trim()) {
                        identifiers.add(normalizeIdentity(val));
                    }
                });
            }
        };

        [
            window.KAURA_AUTH,
            window.kauraAuth,
            window.CURRENT_USER,
            window.currentUser
        ].forEach((globalAuth) => {
            if (!globalAuth) return;
            addCandidate(globalAuth);
            if (typeof globalAuth.getSession === "function") {
                try {
                    addCandidate(globalAuth.getSession());
                } catch (_) {
                    // Ignore helper errors
                }
            }
            if (typeof globalAuth.getUser === "function") {
                try {
                    addCandidate(globalAuth.getUser());
                } catch (_) {
                    // Ignore helper errors
                }
            }
            if (typeof globalAuth.getCurrentUser === "function") {
                try {
                    addCandidate(globalAuth.getCurrentUser());
                } catch (_) {
                    // Ignore helper errors
                }
            }
        });

        const storageKeys = [
            window.KAURA_AUTH_CONFIG && window.KAURA_AUTH_CONFIG.sessionKey,
            "kaura_auth_session",
            "kaura_user",
            "kauraUser",
            "kaura_auth_user",
            "kaura_session",
            "user",
            "currentUser",
            "username"
        ].filter(Boolean);

        [window.localStorage, window.sessionStorage].forEach((storage) => {
            if (!storage) return;
            storageKeys.forEach((key) => {
                try {
                    const raw = storage.getItem(key);
                    if (raw) addCandidate(raw);
                } catch (_) {
                    // Ignore storage access errors
                }
            });
        });

        return identifiers;
    }

    function isCurrentUser(entry) {
        if (!entry || !currentUserIdentifiers.size) return false;
        const candidates = [entry.username, entry.name, entry.rawUsername, entry.rawName];
        return candidates.some((val) => currentUserIdentifiers.has(normalizeIdentity(val)));
    }

    function createYouBadge(variant = "table") {
        const badge = document.createElement("span");
        badge.className = variant === "podium"
            ? "ml-1.5 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-emerald-600 text-white align-middle"
            : "ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-emerald-100 text-emerald-800 border border-emerald-200/80";
        badge.textContent = "Kamu";
        return badge;
    }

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
            ? "px-3.5 h-9 rounded-xl bg-amber-300 text-emerald-950 text-xs font-extrabold shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
            : "px-3.5 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition disabled:opacity-40 disabled:cursor-not-allowed";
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

    function getColumnCountForTab() {
        if (activeTab === "modules") return 7;
        if (activeTab === "games") return 9;
        if (activeTab === "sq") return 5;
        if (activeTab === "story") return 5;
        if (activeTab === "wc") return 5;
        return 13;
    }

    function renderTableMessage(message, colspan = getColumnCountForTab()) {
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
        moduleCount,
        learningSeconds,
        achievements,
        wordJumbleScore,
        speedWordScore,
        storyTranslateScore,
        wordBlasterScore,
        adjectiveMatchScore,
        sentenceQuestScore,
        weeklyChallengePoints = 0
    }) {
        const totalGameScore = wordJumbleScore
            + speedWordScore
            + storyTranslateScore
            + wordBlasterScore
            + adjectiveMatchScore
            + sentenceQuestScore;

        return Math.round((
            (moduleCount * 25)
            + weeklyChallengePoints
            + ((learningSeconds / 3600) * 15)
            + (achievements * 4)
            + (totalGameScore / 120)
        ) * 100) / 100;
    }

    function normalizeEntry(entry) {
        if (!entry || typeof entry !== "object") return null;

        const moduleCount = Array.isArray(entry.completedModules)
            ? entry.completedModules.length
            : parseNonNegativeNumber(
                entry.moduleCount ?? entry.module_count ?? entry.completedModulesCount ?? entry.modulesCompleted,
                0
            );

        const achievements = Array.isArray(entry.achievements)
            ? entry.achievements.length
            : parseNonNegativeNumber(entry.achievementCount ?? entry.totalAchievements ?? entry.achievements, 0);

        const rawSeconds = entry.learningSeconds ?? entry.totalSeconds ?? entry.durationSec;
        const hoursValue = entry.learningHours ?? entry.hours;

        let learningSeconds = 0;
        if (rawSeconds != null && rawSeconds !== "") {
            learningSeconds = parseNonNegativeNumber(rawSeconds, 0);
        } else if (hoursValue != null && hoursValue !== "") {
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
            entry.storyTranslateScore ?? entry.story_translate_score ?? entry.storyQuestScore ?? entry.story_quest_score,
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
        const sentenceQuestScore = parseNonNegativeNumber(
            entry.sentenceQuestScore ?? entry.sentence_quest_score ?? entry.sentenceQuest,
            0
        );

        const weeklyChallengeMcCorrect = parseNonNegativeNumber(
            entry.weeklyChallengeMcCorrect ?? entry.wcMcCorrect ?? entry.skorMC,
            0
        );
        const weeklyChallengeEssayPoints = parseNonNegativeNumber(
            entry.weeklyChallengeEssayPoints ?? entry.wcEssayPoints ?? entry.poinEssay,
            0
        );
        const weeklyChallengeRawTotal = entry.weeklyChallengePoints ?? entry.wcPoints ?? entry.totalPoinWc;
        const weeklyChallengePoints = (weeklyChallengeRawTotal != null && weeklyChallengeRawTotal !== "")
            ? Math.min(350, parseNonNegativeNumber(weeklyChallengeRawTotal, 0))
            : Math.min(350, (Math.min(19, weeklyChallengeMcCorrect) * 15) + Math.min(65, weeklyChallengeEssayPoints));

        if (
            !Number.isFinite(moduleCount) ||
            !Number.isFinite(learningSeconds) ||
            !Number.isFinite(achievements) ||
            !Number.isFinite(wordJumbleScore) ||
            !Number.isFinite(speedWordScore) ||
            !Number.isFinite(storyTranslateScore) ||
            !Number.isFinite(wordBlasterScore) ||
            !Number.isFinite(adjectiveMatchScore) ||
            !Number.isFinite(sentenceQuestScore) ||
            !Number.isFinite(weeklyChallengeMcCorrect) ||
            !Number.isFinite(weeklyChallengeEssayPoints) ||
            !Number.isFinite(weeklyChallengePoints)
        ) {
            return null;
        }

        const displayUsername = String(
            entry.username || entry.userName || entry.user_name || entry.name || entry.accountName || "Siswa"
        ).trim() || "Siswa";

        const roundedModules = Math.round(moduleCount);
        const totalGameScore = wordJumbleScore
            + speedWordScore
            + storyTranslateScore
            + wordBlasterScore
            + adjectiveMatchScore
            + sentenceQuestScore;

        const normalized = {
            username: displayUsername,
            name: displayUsername,
            rawUsername: entry.username || "",
            rawName: entry.name || "",
            moduleCount: roundedModules,
            modulePoints: roundedModules * 25,
            learningSeconds,
            achievements,
            wordJumbleScore,
            speedWordScore,
            storyTranslateScore,
            wordBlasterScore,
            adjectiveMatchScore,
            sentenceQuestScore,
            weeklyChallengeMcCorrect: Math.round(weeklyChallengeMcCorrect),
            weeklyChallengeEssayPoints: Math.round(weeklyChallengeEssayPoints),
            weeklyChallengePoints: Math.round(weeklyChallengePoints * 100) / 100,
            totalGameScore,
            points: 0
        };

        const serverPoints = Number(entry.totalPoints ?? entry.points);
        normalized.points = Number.isFinite(serverPoints) && serverPoints >= 0
            ? Math.round(serverPoints * 100) / 100
            : calculatePoints(normalized);

        return normalized;
    }

    function sortForActiveTab(entries) {
        const list = [...entries];
        if (activeTab === "modules") {
            return list.sort((a, b) =>
                b.moduleCount - a.moduleCount
                || b.modulePoints - a.modulePoints
                || b.learningSeconds - a.learningSeconds
                || b.achievements - a.achievements
                || a.username.localeCompare(b.username, "id")
            );
        }
        if (activeTab === "games") {
            return list.sort((a, b) =>
                b.totalGameScore - a.totalGameScore
                || b.sentenceQuestScore - a.sentenceQuestScore
                || b.wordBlasterScore - a.wordBlasterScore
                || b.wordJumbleScore - a.wordJumbleScore
                || b.speedWordScore - a.speedWordScore
                || b.storyTranslateScore - a.storyTranslateScore
                || b.adjectiveMatchScore - a.adjectiveMatchScore
                || a.username.localeCompare(b.username, "id")
            );
        }
        if (activeTab === "sq") {
            return list.sort((a, b) =>
                b.sentenceQuestScore - a.sentenceQuestScore
                || b.totalGameScore - a.totalGameScore
                || b.points - a.points
                || a.username.localeCompare(b.username, "id")
            );
        }
        if (activeTab === "story") {
            return list.sort((a, b) =>
                b.storyTranslateScore - a.storyTranslateScore
                || b.totalGameScore - a.totalGameScore
                || b.points - a.points
                || a.username.localeCompare(b.username, "id")
            );
        }
        if (activeTab === "wc") {
            return list.sort((a, b) =>
                b.weeklyChallengePoints - a.weeklyChallengePoints
                || b.points - a.points
                || b.moduleCount - a.moduleCount
                || a.username.localeCompare(b.username, "id")
            );
        }
        return list.sort((a, b) =>
            b.points - a.points
            || b.moduleCount - a.moduleCount
            || b.learningSeconds - a.learningSeconds
            || b.achievements - a.achievements
            || b.totalGameScore - a.totalGameScore
            || b.weeklyChallengePoints - a.weeklyChallengePoints
            || a.username.localeCompare(b.username, "id")
        );
    }

    function getPrimaryMetricText(entry) {
        if (activeTab === "modules") {
            return `${entry.moduleCount} modul`;
        }
        if (activeTab === "games") {
            return `${entry.totalGameScore} skor`;
        }
        if (activeTab === "sq") {
            return `${entry.sentenceQuestScore} SQ`;
        }
        if (activeTab === "story") {
            return `${entry.storyTranslateScore} Story`;
        }
        if (activeTab === "wc") {
            return `${entry.weeklyChallengePoints} poin`;
        }
        return `${entry.points.toFixed(1)} poin`;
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

    function createHighlightStat(label, value) {
        const box = document.createElement("div");
        box.className = "rounded-xl bg-stone-50/90 border border-stone-200/70 px-2.5 py-2 text-center";

        const valueEl = document.createElement("div");
        valueEl.className = "text-xs font-extrabold text-resort-charcoal tabular-nums";
        valueEl.textContent = value;

        const labelEl = document.createElement("div");
        labelEl.className = "text-[10px] font-medium text-stone-500 mt-0.5";
        labelEl.textContent = label;

        box.appendChild(valueEl);
        box.appendChild(labelEl);
        return box;
    }

    function renderPodium(entries, container = podiumContainer, section = podiumSection) {
        if (!container || !section) return;
        container.replaceChildren();

        if (!entries.length) {
            section.classList.add("hidden");
            return;
        }

        section.classList.remove("hidden");

        const orderedItems = entries.map((entry, idx) => ({
            entry,
            rank: String(idx + 1)
        }));

        const cardStyles = {
            "1": "order-1 md:order-2 md:-translate-y-2 border-amber-300 bg-gradient-to-b from-amber-50/90 via-white to-white shadow-lg ring-2 ring-amber-300/60",
            "2": "order-2 md:order-1 border-stone-200 bg-white shadow-sm",
            "3": "order-3 md:order-3 border-orange-200/90 bg-gradient-to-b from-orange-50/60 via-white to-white shadow-sm"
        };

        const badgeStyles = {
            "1": "bg-amber-100 text-amber-900 border border-amber-200/80",
            "2": "bg-stone-100 text-stone-700 border border-stone-200/70",
            "3": "bg-orange-100 text-orange-800 border border-orange-200/70"
        };

        const fragment = document.createDocumentFragment();

        orderedItems.forEach(({ entry, rank }) => {
            const isSelf = isCurrentUser(entry);
            const card = document.createElement("article");
            const selfRingClass = isSelf ? "ring-2 ring-emerald-500/80 bg-emerald-50/30" : "";
            card.className = `resort-card rounded-3xl border p-5 sm:p-6 text-center transition ${cardStyles[rank] || "border-stone-200 bg-white"} ${selfRingClass}`.trim();

            const iconWrap = document.createElement("div");
            iconWrap.className = "w-12 h-12 rounded-2xl bg-white border border-stone-200/70 shadow-xs mx-auto flex items-center justify-center";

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
            if (isSelf) {
                nameEl.appendChild(createYouBadge("podium"));
            }
            card.appendChild(nameEl);

            const pointsEl = document.createElement("p");
            pointsEl.className = "font-extrabold text-resort-emerald text-2xl sm:text-3xl mt-2.5 tabular-nums";
            pointsEl.textContent = getPrimaryMetricText(entry);
            card.appendChild(pointsEl);

            const primaryStats = document.createElement("div");
            if (activeTab === "modules") {
                primaryStats.className = "grid grid-cols-2 gap-2 mt-4";
                primaryStats.appendChild(createHighlightStat("Poin Modul", `${entry.modulePoints} poin`));
                primaryStats.appendChild(createHighlightStat("Belajar", formatDuration(entry.learningSeconds)));
            } else if (activeTab === "games") {
                primaryStats.className = "grid grid-cols-2 gap-2 mt-4";
                primaryStats.appendChild(createHighlightStat("Skor Game", `${entry.totalGameScore} pts`));
                primaryStats.appendChild(createHighlightStat("Poin Mingguan", `${entry.points.toFixed(1)} poin`));
            } else if (activeTab === "sq") {
                primaryStats.className = "grid grid-cols-2 gap-2 mt-4";
                primaryStats.appendChild(createHighlightStat("Skor SQ", `${entry.sentenceQuestScore} pts`));
                primaryStats.appendChild(createHighlightStat("Total Game", `${entry.totalGameScore} pts`));
            } else if (activeTab === "story") {
                primaryStats.className = "grid grid-cols-2 gap-2 mt-4";
                primaryStats.appendChild(createHighlightStat("Skor Story", `${entry.storyTranslateScore} pts`));
                primaryStats.appendChild(createHighlightStat("Total Game", `${entry.totalGameScore} pts`));
            } else if (activeTab === "wc") {
                primaryStats.className = "grid grid-cols-2 gap-2 mt-4";
                primaryStats.appendChild(createHighlightStat("Benar MC", `${entry.weeklyChallengeMcCorrect} / 19`));
                primaryStats.appendChild(createHighlightStat("Essay", `${entry.weeklyChallengeEssayPoints} / 65`));
            } else {
                primaryStats.className = "grid grid-cols-3 gap-2 mt-4";
                primaryStats.appendChild(createHighlightStat("Modul", `${entry.moduleCount} modul`));
                primaryStats.appendChild(createHighlightStat("Belajar", formatDuration(entry.learningSeconds)));
                primaryStats.appendChild(createHighlightStat("Weekly Ch.", `${entry.weeklyChallengePoints} poin`));
            }
            card.appendChild(primaryStats);

            const gamesStrip = document.createElement("div");
            gamesStrip.className = "mt-2.5 rounded-xl bg-stone-50 border border-stone-200/60 px-2.5 py-2 text-[11px] text-stone-500 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 tabular-nums";
            const gameItems = [
                ["WJ", entry.wordJumbleScore],
                ["SW", entry.speedWordScore],
                ["ST", entry.storyTranslateScore],
                ["WB", entry.wordBlasterScore],
                ["AM", entry.adjectiveMatchScore],
                ["SQ", entry.sentenceQuestScore],
                ["WC", entry.weeklyChallengePoints]
            ];
            gameItems.forEach(([code, score], idx) => {
                const span = document.createElement("span");
                if ((code === "SQ" || code === "ST" || code === "WC") && score > 0) {
                    span.className = "font-bold text-resort-emerald";
                }
                span.textContent = `${code} ${score}`;
                gamesStrip.appendChild(span);
                if (idx < gameItems.length - 1) {
                    const dot = document.createElement("span");
                    dot.className = "text-stone-300";
                    dot.textContent = "·";
                    dot.setAttribute("aria-hidden", "true");
                    gamesStrip.appendChild(dot);
                }
            });
            card.appendChild(gamesStrip);

            fragment.appendChild(card);
        });

        container.appendChild(fragment);
    }

    function renderTableHeader() {
        if (!theadEl) return;
        if (activeTab === "modules") {
            theadEl.innerHTML = `
                <tr>
                    <th scope="col" class="px-5 py-3.5 font-extrabold w-20 text-center">Rank</th>
                    <th scope="col" class="px-5 py-3.5 font-extrabold sticky left-0 bg-stone-50/95 z-10">Siswa</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold text-resort-emerald">Modul Selesai</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold">Waktu Belajar</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold">Badge</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold">Poin Modul</th>
                    <th scope="col" class="px-6 py-3.5 font-extrabold text-right text-resort-emerald">Total Poin</th>
                </tr>
            `;
            return;
        }

        if (activeTab === "games") {
            theadEl.innerHTML = `
                <tr>
                    <th scope="col" class="px-5 py-3.5 font-extrabold w-20 text-center">Rank</th>
                    <th scope="col" class="px-5 py-3.5 font-extrabold sticky left-0 bg-stone-50/95 z-10">Siswa</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold">Word Jumble</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold">Speed Word</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold">Story Translate</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold">Word Blaster</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold">Adj. Match</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold text-amber-700">Sentence Quest</th>
                    <th scope="col" class="px-6 py-3.5 font-extrabold text-right text-resort-emerald">Total Skor Game</th>
                </tr>
            `;
            return;
        }

        if (activeTab === "sq") {
            theadEl.innerHTML = `
                <tr>
                    <th scope="col" class="px-5 py-3.5 font-extrabold w-20 text-center">Rank</th>
                    <th scope="col" class="px-5 py-3.5 font-extrabold sticky left-0 bg-stone-50/95 z-10">Siswa</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold text-amber-700">Skor Sentence Quest</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold">Total Skor 6 Game</th>
                    <th scope="col" class="px-6 py-3.5 font-extrabold text-right text-resort-emerald">Total Poin Mingguan</th>
                </tr>
            `;
            return;
        }

        if (activeTab === "story") {
            theadEl.innerHTML = `
                <tr>
                    <th scope="col" class="px-5 py-3.5 font-extrabold w-20 text-center">Rank</th>
                    <th scope="col" class="px-5 py-3.5 font-extrabold sticky left-0 bg-stone-50/95 z-10">Siswa</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold text-amber-700">Skor Story Quest</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold">Total Skor 6 Game</th>
                    <th scope="col" class="px-6 py-3.5 font-extrabold text-right text-resort-emerald">Total Poin Mingguan</th>
                </tr>
            `;
            return;
        }

        if (activeTab === "wc") {
            theadEl.innerHTML = `
                <tr>
                    <th scope="col" class="px-5 py-3.5 font-extrabold w-20 text-center">Rank</th>
                    <th scope="col" class="px-5 py-3.5 font-extrabold sticky left-0 bg-stone-50/95 z-10">Siswa</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold text-amber-700">Benar MC (×15)</th>
                    <th scope="col" class="px-4 py-3.5 font-extrabold text-amber-700">Essay (maks 65)</th>
                    <th scope="col" class="px-6 py-3.5 font-extrabold text-right text-resort-emerald">Total Poin WC</th>
                </tr>
            `;
            return;
        }

        theadEl.innerHTML = `
            <tr>
                <th scope="col" class="px-5 py-3.5 font-extrabold w-20 text-center">Rank</th>
                <th scope="col" class="px-5 py-3.5 font-extrabold sticky left-0 bg-stone-50/95 z-10">Siswa</th>
                <th scope="col" class="px-4 py-3.5 font-extrabold text-resort-emerald">Modul</th>
                <th scope="col" class="px-4 py-3.5 font-extrabold">Belajar</th>
                <th scope="col" class="px-4 py-3.5 font-extrabold">Badge</th>
                <th scope="col" class="px-4 py-3.5 font-extrabold text-stone-400">Word Jumble</th>
                <th scope="col" class="px-4 py-3.5 font-extrabold text-stone-400">Speed Word</th>
                <th scope="col" class="px-4 py-3.5 font-extrabold text-stone-400">Story Translate</th>
                <th scope="col" class="px-4 py-3.5 font-extrabold text-stone-400">Word Blaster</th>
                <th scope="col" class="px-4 py-3.5 font-extrabold text-stone-400">Adj. Match</th>
                <th scope="col" class="px-4 py-3.5 font-extrabold text-amber-700">Sentence Quest</th>
                <th scope="col" class="px-4 py-3.5 font-extrabold text-amber-700">Weekly Ch.</th>
                <th scope="col" class="px-6 py-3.5 font-extrabold text-right text-resort-emerald">Total Poin</th>
            </tr>
        `;
    }

    function renderRows(entries) {
        renderTableHeader();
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
                const isSelf = isCurrentUser(entry);
                const row = document.createElement("tr");
                row.className = isSelf
                    ? "bg-emerald-50/75 hover:bg-emerald-100/70 transition-colors"
                    : "bg-white hover:bg-emerald-50/40 transition-colors";

                const rankCell = document.createElement("td");
                rankCell.className = "px-5 py-3.5 text-center";
                const rankBadge = document.createElement("span");
                rankBadge.className = isSelf
                    ? "inline-flex items-center justify-center min-w-[2.25rem] px-2 py-1 rounded-lg bg-emerald-600 text-xs font-extrabold text-white tabular-nums"
                    : "inline-flex items-center justify-center min-w-[2.25rem] px-2 py-1 rounded-lg bg-stone-100 text-xs font-extrabold text-resort-charcoal tabular-nums";
                rankBadge.textContent = `#${index + 4}`;
                rankCell.appendChild(rankBadge);
                row.appendChild(rankCell);

                const nameCell = document.createElement("td");
                nameCell.className = isSelf
                    ? "px-5 py-3.5 text-sm font-extrabold text-emerald-950 sticky left-0 bg-emerald-50/95 z-10 border-l-4 border-emerald-600"
                    : "px-5 py-3.5 text-sm font-bold text-resort-charcoal sticky left-0 bg-white z-10";
                nameCell.appendChild(document.createTextNode(entry.username));
                if (isSelf) {
                    nameCell.appendChild(createYouBadge("table"));
                }
                row.appendChild(nameCell);

                if (activeTab === "modules") {
                    createCell(row, `${entry.moduleCount} modul`, "px-4 py-3.5 text-sm font-bold text-resort-emerald tabular-nums");
                    createCell(row, formatDuration(entry.learningSeconds), "px-4 py-3.5 text-sm font-medium text-stone-700 tabular-nums");
                    createCell(row, String(entry.achievements), "px-4 py-3.5 text-sm text-stone-700 tabular-nums");
                    createCell(row, `${entry.modulePoints} poin`, "px-4 py-3.5 text-sm font-semibold text-stone-700 tabular-nums");
                } else if (activeTab === "games") {
                    createCell(row, `${entry.wordJumbleScore}`, "px-4 py-3.5 text-sm text-stone-600 tabular-nums");
                    createCell(row, `${entry.speedWordScore}`, "px-4 py-3.5 text-sm text-stone-600 tabular-nums");
                    createCell(row, `${entry.storyTranslateScore}`, "px-4 py-3.5 text-sm text-stone-600 tabular-nums");
                    createCell(row, `${entry.wordBlasterScore}`, "px-4 py-3.5 text-sm text-stone-600 tabular-nums");
                    createCell(row, `${entry.adjectiveMatchScore}`, "px-4 py-3.5 text-sm text-stone-600 tabular-nums");
                    createCell(row, `${entry.sentenceQuestScore}`, "px-4 py-3.5 text-sm font-bold text-amber-700 tabular-nums");
                } else if (activeTab === "sq") {
                    createCell(row, `${entry.sentenceQuestScore} pts`, "px-4 py-3.5 text-sm font-bold text-amber-700 tabular-nums");
                    createCell(row, `${entry.totalGameScore} pts`, "px-4 py-3.5 text-sm text-stone-700 tabular-nums");
                } else if (activeTab === "story") {
                    createCell(row, `${entry.storyTranslateScore} pts`, "px-4 py-3.5 text-sm font-bold text-amber-700 tabular-nums");
                    createCell(row, `${entry.totalGameScore} pts`, "px-4 py-3.5 text-sm text-stone-700 tabular-nums");
                } else if (activeTab === "wc") {
                    createCell(row, `${entry.weeklyChallengeMcCorrect} / 19`, "px-4 py-3.5 text-sm font-bold text-amber-700 tabular-nums");
                    createCell(row, `${entry.weeklyChallengeEssayPoints} pts`, "px-4 py-3.5 text-sm font-semibold text-stone-700 tabular-nums");
                } else {
                    createCell(row, `${entry.moduleCount} modul`, "px-4 py-3.5 text-sm font-semibold text-resort-emerald tabular-nums");
                    createCell(row, formatDuration(entry.learningSeconds), "px-4 py-3.5 text-sm font-medium text-stone-700 tabular-nums");
                    createCell(row, String(entry.achievements), "px-4 py-3.5 text-sm text-stone-700 tabular-nums");
                    createCell(row, `${entry.wordJumbleScore}`, "px-4 py-3.5 text-sm text-stone-600 tabular-nums");
                    createCell(row, `${entry.speedWordScore}`, "px-4 py-3.5 text-sm text-stone-600 tabular-nums");
                    createCell(row, `${entry.storyTranslateScore}`, "px-4 py-3.5 text-sm text-stone-600 tabular-nums");
                    createCell(row, `${entry.wordBlasterScore}`, "px-4 py-3.5 text-sm text-stone-600 tabular-nums");
                    createCell(row, `${entry.adjectiveMatchScore}`, "px-4 py-3.5 text-sm text-stone-600 tabular-nums");
                    createCell(row, `${entry.sentenceQuestScore}`, "px-4 py-3.5 text-sm font-bold text-amber-700 tabular-nums");
                    createCell(row, entry.weeklyChallengePoints > 0 ? `${entry.weeklyChallengePoints}` : "-", "px-4 py-3.5 text-sm font-bold text-amber-700 tabular-nums");
                }

                const pointsCell = document.createElement("td");
                pointsCell.className = "px-6 py-3.5 text-right";
                const pointsBadge = document.createElement("span");
                pointsBadge.className = isSelf
                    ? "inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-600 text-sm font-extrabold text-white tabular-nums"
                    : "inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-50 text-sm font-extrabold text-resort-emerald tabular-nums";
                pointsBadge.textContent = activeTab === "games"
                    ? `${entry.totalGameScore} skor`
                    : activeTab === "wc"
                        ? `${entry.weeklyChallengePoints} poin`
                        : `${entry.points.toFixed(1)} poin`;
                pointsCell.appendChild(pointsBadge);
                row.appendChild(pointsCell);

                fragment.appendChild(row);
            });
            rowsContainer.appendChild(fragment);
        }

        renderPodium(entries.slice(0, 3));
    }

    function renderActiveViews() {
        currentUserIdentifiers = getCurrentUserIdentifiers();
        const sortedCurrent = sortForActiveTab(currentWeekData);
        renderRows(sortedCurrent);

        if (previousWinnersSection && previousWinnersSection.dataset.ready === "true") {
            const sortedPrevious = sortForActiveTab(previousWeekData);
            renderPodium(
                sortedPrevious.slice(0, 3),
                previousPodiumContainer,
                previousPodiumSection
            );
        }
    }

    function buildEndpointUrl(weekStart, weekEnd, { forceRefresh = false } = {}) {
        const url = new URL(apiUrl);
        url.searchParams.set("action", "get_weekly_leaderboard");
        url.searchParams.set("weekStart", dateString(weekStart));
        url.searchParams.set("weekEnd", dateString(weekEnd));
        if (forceRefresh) {
            url.searchParams.set("nocache", "1");
        }
        return url.href;
    }

    async function fetchWeek(weekStart, signal, { forceRefresh = false } = {}) {
        const key = dateString(weekStart);
        if (!forceRefresh && weekCache.has(key)) {
            return weekCache.get(key);
        }

        const weekEnd = addDays(weekStart, 6);
        const endpoint = buildEndpointUrl(weekStart, weekEnd, { forceRefresh });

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
            .filter(Boolean);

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

        currentUserIdentifiers = getCurrentUserIdentifiers();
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
        if (previousWinnersSection) {
            previousWinnersSection.classList.add("hidden");
            previousWinnersSection.dataset.ready = "false";
        }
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
                currentWeekData = currentResult.value;
                renderRows(sortForActiveTab(currentWeekData));
            } else {
                currentWeekData = [];
                const msg = getErrorMessage(currentResult.reason, "Gagal memuat leaderboard.");
                renderTableMessage("Data belum dapat ditampilkan.");
                if (msg) {
                    applyStatusBox(statusBox, msg, "error");
                }
            }

            if (previousWinnersSection) {
                previousWinnersSection.classList.remove("hidden");
                previousWinnersSection.dataset.ready = "true";
            }
            if (previousWinnersLabel) {
                previousWinnersLabel.textContent = formatWeekRange(previousWeekStart);
            }

            if (previousResult.status === "fulfilled") {
                previousWeekData = previousResult.value;
                renderPodium(
                    sortForActiveTab(previousWeekData).slice(0, 3),
                    previousPodiumContainer,
                    previousPodiumSection
                );
                if (!previousWeekData.length) {
                    applyStatusBox(
                        previousWinnersStatus,
                        "Belum ada data pemenang untuk minggu sebelumnya.",
                        "info",
                        "mb-4"
                    );
                }
            } else {
                previousWeekData = [];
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

    // Helper untuk halaman lain (seperti index.html) mengecek apakah user yang login masuk Juara 1, 2, atau 3 pada minggu tertentu
    window.KauraLeaderboardHelper = {
        getWeekStart,
        addDays,
        dateString,
        formatWeekRange,
        normalizeEntry,
        sortForActiveTab,
        isCurrentUser,
        async getWeeklyTopThree(targetDate = new Date(), { forceRefresh = false } = {}) {
            if (!apiUrl) return null;
            const weekStart = getWeekStart(targetDate);
            const entries = await fetchWeek(weekStart, new AbortController().signal, { forceRefresh });
            if (!entries.length) return null;

            const prevTab = activeTab;
            activeTab = "overall";
            const sorted = sortForActiveTab(entries);
            activeTab = prevTab;

            const topThree = sorted.slice(0, 3);
            currentUserIdentifiers = getCurrentUserIdentifiers();

            let matchedRank = 0;
            let matchedEntry = null;
            for (let i = 0; i < topThree.length; i++) {
                if (isCurrentUser(topThree[i])) {
                    matchedRank = i + 1;
                    matchedEntry = topThree[i];
                    break;
                }
            }

            return {
                topThree,
                winner: topThree[0] || null,
                matchedRank,
                matchedEntry,
                weekRange: formatWeekRange(weekStart),
                isTopThreeWinner: matchedRank >= 1 && matchedRank <= 3
            };
        }
    };

    // Hanya jalankan render/fetch penuh halaman leaderboard jika elemen utamanya ada di DOM
    if (rowsContainer || podiumContainer || previousPodiumContainer || weekLabel) {
        updateTabUI();
        loadLeaderboard();
    }
})();
