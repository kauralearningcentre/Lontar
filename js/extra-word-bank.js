/**
 * js/extra-word-bank.js (v2)
 * ------------------------------------------------------------------
 * PUSAT PENGGABUNG KOSAKATA TAMBAHAN — KAURA LEARNING CENTRE
 * Otomatis mengambil & menyatukan kosakata dari:
 * 1. word-jumble-data.js      (window.wordJumbleData)
 * 2. speed-word-data.js       (window.speedWordData)
 * 3. word-blaster-data.js     (window.wordBlasterData)
 * 4. adjective-match-data.js  (window.adjectiveMatchData)
 *
 * Hasil akhir tersedia di:
 * - window.extraWordBank        -> array kosakata unik dari mini-game + manual
 * - window.extraWordBankReport  -> ringkasan jumlah kata per sumber (untuk debug)
 * - window.getAllKauraWords()   -> gabungan wordBank modul + extraWordBank
 * - window.refreshExtraWordBank() -> jalankan ulang penggabungan jika ada data baru
 */
(function () {
    // ==============================================================
    // OPSIONAL: Tambahkan kosakata manual di sini jika ada
    // Format: { en: "Kata Inggris", id: "Arti Indonesia", track: "hosp" atau "gen" }
    // ==============================================================
    const manualExtraWords = [
        // { en: "Concierge", id: "Petugas layanan informasi tamu hotel", track: "hosp" },
        // { en: "Itinerary", id: "Rencana jadwal perjalanan wisata", track: "hosp" }
    ];

    function buildExtraWordBank() {
        const collectedWords = [];
        const seen = new Set();
        const report = {
            manual: { found: false, count: 0 },
            wordJumble: { found: false, count: 0 },
            speedWord: { found: false, count: 0 },
            wordBlaster: { found: false, count: 0 },
            adjectiveMatch: { found: false, count: 0 },
            totalUnique: 0
        };

        /**
         * Memasukkan satu item kosakata ke collectedWords (tanpa duplikat)
         */
        function pushWord(enRaw, idRaw, trackRaw, sourceName) {
            const en = String(enRaw || "").trim();
            const id = String(idRaw || "").trim();
            if (!en) return false;

            const key = en.toUpperCase();
            if (seen.has(key)) return false;

            const normalizedTrack = String(trackRaw || "").toLowerCase();
            const track = (normalizedTrack === "hosp" || normalizedTrack === "hospitality") ? "hosp" : "gen";

            collectedWords.push({
                en,
                id: id || "-",
                track,
                source: sourceName
            });
            seen.add(key);
            return true;
        }

        /**
         * Membaca data berbentuk Array maupun Object (misal: { hosp: [...], gen: [...] })
         */
        function collectFromSource(data, sourceName, reportKey, defaultTrack) {
            if (!data) return;

            if (reportKey && report[reportKey]) {
                report[reportKey].found = true;
            }

            if (Array.isArray(data)) {
                data.forEach((item) => {
                    if (!item || typeof item !== "object") return;

                    const enRaw = item.en || item.word || item.english || item.term || item.answer || item.adj || item.adjective || "";
                    const idRaw = item.id || item.clue || item.meaning || item.indonesian || item.translation || item.hint || item.desc || item.definition || "";
                    const trackRaw = item.track || item.category || defaultTrack || "gen";

                    if (pushWord(enRaw, idRaw, trackRaw, sourceName) && reportKey && report[reportKey]) {
                        report[reportKey].count += 1;
                    }
                });
                return;
            }

            if (typeof data === "object") {
                Object.keys(data).forEach((key) => {
                    const group = data[key];
                    if (Array.isArray(group)) {
                        const inferredTrack = key.toLowerCase().includes("hosp") ? "hosp" : (defaultTrack || "gen");
                        collectFromSource(group, sourceName, reportKey, inferredTrack);
                    }
                });
            }
        }

        // 1. Kosakata manual
        collectFromSource(manualExtraWords, "Manual Extra", "manual", "gen");

        // 2. Word Jumble (word-jumble-data.js)
        collectFromSource(
            window.wordJumbleData || window.wordJumbleWords || window.WORD_JUMBLE_DATA,
            "Word Jumble",
            "wordJumble"
        );

        // 3. Speed Word (speed-word-data.js)
        collectFromSource(
            window.speedWordData || window.speedWordsData || window.SPEED_WORD_DATA,
            "Speed Word",
            "speedWord"
        );

        // 4. Word Blaster (word-blaster-data.js)
        collectFromSource(
            window.wordBlasterData || window.wordBlasterWords || window.WORD_BLASTER_DATA,
            "Word Blaster",
            "wordBlaster"
        );

        // 5. Adjective Match (adjective-match-data.js)
        collectFromSource(
            window.adjectiveMatchData || window.adjectivesData || window.ADJECTIVE_MATCH_DATA,
            "Adjective Match",
            "adjectiveMatch"
        );

        report.totalUnique = collectedWords.length;

        // Simpan ke global window agar bisa dipakai app.js / halaman Word Bank / Buku Saku
        window.extraWordBank = collectedWords;
        window.extraWordBankReport = report;

        // Info ringkas di Console browser
        console.info(`[Kaura] extra-word-bank.js v2 dimuat: ${collectedWords.length} kosakata unik.`, report);

        return collectedWords;
    }

    // Helper: fungsi untuk mengambil gabungan wordBank dari data-modules.js + extraWordBank
    window.getAllKauraWords = function () {
        const result = [];
        const used = new Set();

        if (Array.isArray(window.modulesData)) {
            window.modulesData.forEach((mod) => {
                if (!Array.isArray(mod.wordBank)) return;
                const modTrack = mod.track === "hosp" ? "hosp" : "gen";
                mod.wordBank.forEach((w) => {
                    const en = String(w.en || "").trim();
                    if (!en) return;
                    const key = en.toUpperCase();
                    if (used.has(key)) return;
                    result.push({
                        en,
                        id: w.id || "-",
                        track: modTrack,
                        source: mod.shortTitle || mod.code || "Modul"
                    });
                    used.add(key);
                });
            });
        }

        const extras = Array.isArray(window.extraWordBank) ? window.extraWordBank : [];
        extras.forEach((w) => {
            const en = String(w.en || "").trim();
            if (!en) return;
            const key = en.toUpperCase();
            if (used.has(key)) return;
            result.push(w);
            used.add(key);
        });

        return result;
    };

    // Ekspos fungsi refresh agar bisa dipanggil ulang setelah script async/defer selesai
    window.refreshExtraWordBank = buildExtraWordBank;

    // Jalankan pertama kali saat file ini dimuat
    buildExtraWordBank();
})();
