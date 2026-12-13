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
    let selectedWeekStart = getWeekStart(new Date());
    let requestId = 0;

    previousButton.addEventListener("click", function () {
        selectedWeekStart = addDays(selectedWeekStart, -7);
        loadLeaderboard();
    });

    currentButton.addEventListener("click", function () {
        selectedWeekStart = getWeekStart(new Date());
        loadLeaderboard();
    });

    nextButton.addEventListener("click", function () {
        const thisWeekStart = getWeekStart(new Date());
        if (selectedWeekStart < thisWeekStart) {
            selectedWeekStart = addDays(selectedWeekStart, 7);
            loadLeaderboard();
        }
    });

    document.getElementById("leaderboard-refresh").addEventListener("click", loadLeaderboard);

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
        return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(date);
    }

    function setStatus(message, type) {
        statusBox.textContent = message;
        statusBox.className = `rounded-2xl border px-4 py-3 text-sm font-semibold ${type === "error" ? "border-red-200 bg-red-50 text-red-800" : "border-amber-200 bg-amber-50 text-amber-900"}`;
    }

    function setPreviousStatus(message, type) {
        previousWinnersStatus.textContent = message;
        previousWinnersStatus.className = `rounded-2xl border px-4 py-3 text-sm font-semibold mb-4 ${type === "error" ? "border-red-200 bg-red-50 text-red-800" : "border-amber-200 bg-amber-50 text-amber-900"}`;
    }

    function clearStatus() {
        statusBox.textContent = "";
        statusBox.className = "hidden rounded-2xl border px-4 py-3 text-sm font-semibold";
    }

    function normalizeEntry(entry) {
        const achievements = Array.isArray(entry.achievements) ? entry.achievements.length : Number(entry.achievementCount ?? entry.totalAchievements ?? entry.achievements ?? 0);
        let learningSeconds = Number(entry.learningSeconds ?? entry.totalSeconds ?? entry.durationSec ?? 0);
        if (entry.learningHours !== undefined || entry.hours !== undefined) {
            learningSeconds = Number(entry.learningHours ?? entry.hours) * 3600;
        }
        const wordJumbleScore = Number(entry.wordJumbleScore ?? 0);
        const speedWordScore = Number(entry.speedWordScore ?? entry.speed_word_score ?? 0);

        if (!Number.isFinite(learningSeconds) || learningSeconds < 0 || !Number.isFinite(achievements) || achievements < 0 || !Number.isFinite(wordJumbleScore) || wordJumbleScore < 0 || !Number.isFinite(speedWordScore) || speedWordScore < 0) {
            return null;
        }

        return {
            name: String(entry.name || entry.accountName || entry.username || "Siswa"),
            learningSeconds,
            achievements,
            wordJumbleScore,
            speedWordScore,
            points: learningSeconds / 3600 * 10 + achievements + wordJumbleScore / 100 + speedWordScore / 100
        };
    }

    function formatDuration(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        if (hours > 0) return `${hours}j ${minutes}m`;
        return `${minutes}m`;
    }

    function createCell(row, text, className) {
        const cell = document.createElement("td");
        cell.className = className;
        cell.textContent = text;
        row.appendChild(cell);
        return cell;
    }

    function renderRows(entries) {
        rowsContainer.replaceChildren();
        if (!entries.length) {
            const row = document.createElement("tr");
            const cell = createCell(row, "Belum ada data untuk minggu ini.", "px-5 py-10 text-center text-sm text-stone-500");
            cell.colSpan = 7;
            rowsContainer.appendChild(row);
            podiumSection.classList.add("hidden");
            return;
        }

        const remainingEntries = entries.slice(3);
        if (!remainingEntries.length) {
            const row = document.createElement("tr");
            const cell = createCell(row, "Belum ada peserta lain di minggu ini.", "px-5 py-10 text-center text-sm text-stone-500");
            cell.colSpan = 7;
            rowsContainer.appendChild(row);
        }

        remainingEntries.forEach((entry, index) => {
            const row = document.createElement("tr");
            row.className = "bg-white";
            createCell(row, `#${index + 4}`, "px-5 py-4 text-sm font-extrabold text-resort-emerald");
            createCell(row, entry.name, "px-5 py-4 text-sm font-bold text-resort-charcoal");
            createCell(row, formatDuration(entry.learningSeconds), "px-5 py-4 text-sm text-stone-700");
            createCell(row, String(entry.achievements), "px-5 py-4 text-sm text-stone-700");
            createCell(row, `${entry.wordJumbleScore} skor`, "px-5 py-4 text-sm text-stone-700");
            createCell(row, `${entry.speedWordScore} skor`, "px-5 py-4 text-sm text-stone-700");
            createCell(row, `${entry.points.toFixed(1)} poin`, "px-5 py-4 text-sm font-extrabold text-resort-emerald text-right");
            rowsContainer.appendChild(row);
        });
        renderPodium(entries.slice(0, 3));
    }

    function renderPodium(entries, container = podiumContainer, section = podiumSection) {
        container.replaceChildren();
        if (!entries.length) {
            section.classList.add("hidden");
            return;
        }
        section.classList.remove("hidden");
        const order = entries.length >= 3 ? [entries[1], entries[0], entries[2]] : entries;
        const labels = entries.length >= 3 ? ["2", "1", "3"] : order.map((_, index) => String(index + 1));
        const styles = {
            "1": "border-amber-300 bg-amber-50 sm:-translate-y-3",
            "2": "border-stone-300 bg-white",
            "3": "border-orange-200 bg-orange-50"
        };

        order.forEach((entry, index) => {
            const card = document.createElement("article");
            card.className = `resort-card rounded-3xl border-2 p-5 text-center ${styles[labels[index]]}`;
            const icon = document.createElement("i");
            icon.className = `fa-solid ${labels[index] === "1" ? "fa-crown text-amber-500" : "fa-medal text-stone-400"} text-2xl`;
            icon.setAttribute("aria-hidden", "true");
            card.appendChild(icon);

            const rank = document.createElement("p");
            rank.className = "text-[11px] font-extrabold uppercase tracking-wider text-stone-500 mt-2";
            rank.textContent = `Peringkat ${labels[index]}`;
            card.appendChild(rank);

            const name = document.createElement("h3");
            name.className = "font-serif font-extrabold text-lg text-resort-charcoal mt-1 break-words";
            name.textContent = entry.name;
            card.appendChild(name);

            const points = document.createElement("p");
            points.className = "font-extrabold text-resort-emerald text-xl mt-3";
            points.textContent = `${entry.points.toFixed(1)} poin`;
            card.appendChild(points);

            const stats = document.createElement("p");
            stats.className = "text-xs text-stone-600 mt-1";
            stats.textContent = `${formatDuration(entry.learningSeconds)} belajar · ${entry.achievements} achievement · ${entry.wordJumbleScore} skor Word Jumble · ${entry.speedWordScore} skor Speed Word`;
            card.appendChild(stats);
            container.appendChild(card);
        });
    }

    async function fetchWeek(weekStart) {
        const weekEnd = addDays(weekStart, 6);
        const url = new URL(apiUrl);
        url.searchParams.set("action", "get_weekly_leaderboard");
        url.searchParams.set("weekStart", dateString(weekStart));
        url.searchParams.set("weekEnd", dateString(weekEnd));

        const response = await fetch(url.href);
        if (!response.ok) throw new Error("Server leaderboard tidak dapat dihubungi.");
        const result = await response.json();
        if (result.success !== true || !Array.isArray(result.leaderboard)) {
            throw new Error(result.message || "Respons Apps Script belum menyediakan data leaderboard mingguan.");
        }

        return result.leaderboard
            .map(normalizeEntry)
            .filter(Boolean)
            .sort((a, b) => b.points - a.points || b.learningSeconds - a.learningSeconds || b.achievements - a.achievements || b.wordJumbleScore - a.wordJumbleScore || b.speedWordScore - a.speedWordScore);
    }

    async function loadLeaderboard() {
        const currentRequestId = ++requestId;
        const weekEnd = addDays(selectedWeekStart, 6);
        const previousWeekStart = addDays(selectedWeekStart, -7);
        const previousWeekEnd = addDays(previousWeekStart, 6);
        const currentWeekStart = getWeekStart(new Date());
        weekLabel.textContent = `${displayDate(selectedWeekStart)} – ${displayDate(weekEnd)}`;
        nextButton.disabled = selectedWeekStart >= currentWeekStart;
        clearStatus();
        previousWinnersSection.classList.add("hidden");
        previousPodiumSection.classList.add("hidden");
        previousWinnersStatus.className = "hidden rounded-2xl border px-4 py-3 text-sm font-semibold mb-4";
        podiumSection.classList.add("hidden");
        rowsContainer.replaceChildren();
        const loadingRow = document.createElement("tr");
        const loadingCell = createCell(loadingRow, "Memuat data leaderboard...", "px-5 py-10 text-center text-sm text-stone-500");
        loadingCell.colSpan = 7;
        rowsContainer.appendChild(loadingRow);

        if (!apiUrl) {
            rowsContainer.replaceChildren();
            const errorRow = document.createElement("tr");
            const errorCell = createCell(errorRow, "Data belum dapat ditampilkan.", "px-5 py-10 text-center text-sm text-stone-500");
            errorCell.colSpan = 7;
            rowsContainer.appendChild(errorRow);
            setStatus("URL Google Apps Script belum dikonfigurasi.", "error");
            return;
        }

        const [currentResult, previousResult] = await Promise.allSettled([
            fetchWeek(selectedWeekStart),
            fetchWeek(previousWeekStart)
        ]);
        if (currentRequestId !== requestId) return;

        if (currentResult.status === "fulfilled") {
            renderRows(currentResult.value);
        } else {
            rowsContainer.replaceChildren();
            const errorRow = document.createElement("tr");
            const errorCell = createCell(errorRow, "Data belum dapat ditampilkan.", "px-5 py-10 text-center text-sm text-stone-500");
            errorCell.colSpan = 7;
            rowsContainer.appendChild(errorRow);
            setStatus(currentResult.reason.message || "Gagal memuat leaderboard.", "error");
        }

        previousWinnersSection.classList.remove("hidden");
        previousWinnersLabel.textContent = `${displayDate(previousWeekStart)} – ${displayDate(previousWeekEnd)}`;
        if (previousResult.status === "fulfilled") {
            renderPodium(previousResult.value.slice(0, 3), previousPodiumContainer, previousPodiumSection);
            if (!previousResult.value.length) {
                setPreviousStatus("Belum ada data pemenang untuk minggu sebelumnya.", "info");
            }
        } else {
            setPreviousStatus(previousResult.reason.message || "Gagal memuat pemenang minggu sebelumnya.", "error");
        }
    }

    loadLeaderboard();
})();
