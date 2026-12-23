/**
 * js/extra-word-bank.js
 * ------------------------------------------------------------------
 * PUSAT PENGGABUNG KOSAKATA TAMBAHAN — KAURA LEARNING CENTRE
 * Otomatis mengambil & menyatukan kosakata dari:
 * 1. word-jumble-data.js      (window.wordJumbleData)
 * 2. speed-word-data.js       (window.speedWordData)
 * 3. word-blaster-data.js     (window.wordBlasterData)
 * 4. adjective-match-data.js  (window.adjectiveMatchData)
 *
 * Hasil akhir tersedia di: window.extraWordBank
 * Format tiap item: { en, id, track, source }
 */
(function () {
    const collectedWords = [];
    const seen = new Set();

    // ==============================================================
    // OPSIONAL: Tambahkan kosakata manual di sini jika ada
    // Format: { en: "Kata Inggris", id: "Arti Indonesia", track: "hosp" atau "gen" }
    // ==============================================================
    const manualExtraWords = [
        // { en: "Concierge", id: "Petugas layanan informasi tamu hotel", track: "hosp" },
        // { en: "Itinerary", id: "Rencana jadwal perjalanan wisata", track: "hosp" }
    ];

    /**
     * Memasukkan satu item kosakata ke collectedWords (tanpa duplikat)
     */
    function pushWord(enRaw, idRaw, trackRaw, sourceName) {
        const en = String(enRaw || "").trim();
        const id = String(idRaw || "").trim();
        if (!en) return;

        const key = en.toUpperCase();
        if (seen.has(key)) return;

        const track = (trackRaw === "hosp" || trackRaw === "hospitality") ? "hosp" : "gen";

        collectedWords.push({
            en,
            id: id || "-",
            track,
            source: sourceName
        });
        seen.add(key);
    }

    /**
     * Membaca data berbentuk Array maupun Object (misal: { hosp: [...], gen: [...] })
     */
    function collectFromSource(data, sourceName, defaultTrack) {
        if (!data) return;

        if (Array.isArray(data)) {
            data.forEach((item) => {
                if (!item || typeof item !== "object") return;

                const enRaw = item.en || item.word || item.english || item.term || item.answer || item.adj || item.adjective || "";
                const idRaw = item.id || item.clue || item.meaning || item.indonesian || item.translation || item.hint || item.desc || item.definition || "";
                const trackRaw = item.track || item.category || defaultTrack || "gen";

                pushWord(enRaw, idRaw, trackRaw, sourceName);
            });
            return;
        }

        if (typeof data === "object") {
            Object.keys(data).forEach((key) => {
                const group = data[key];
                if (Array.isArray(group)) {
                    const inferredTrack = key.toLowerCase().includes("hosp") ? "hosp" : (defaultTrack || "gen");
                    collectFromSource(group, sourceName, inferredTrack);
                }
            });
        }
    }

    // 1. Kosakata manual (jika diisi di atas)
    collectFromSource(manualExtraWords, "Manual Extra", "gen");

    // 2. Word Jumble (word-jumble-data.js)
    collectFromSource(window.wordJumbleData, "Word Jumble");

    // 3. Speed Word (speed-word-data.js)
    collectFromSource(
        window.speedWordData || window.speedWordsData || window.SPEED_WORD_DATA,
        "Speed Word"
    );

    // 4. Word Blaster (word-blaster-data.js)
    collectFromSource(
        window.wordBlasterData || window.wordBlasterWords || window.WORD_BLASTER_DATA,
        "Word Blaster"
    );

    // 5. Adjective Match (adjective-match-data.js)
    collectFromSource(
        window.adjectiveMatchData || window.adjectivesData || window.ADJECTIVE_MATCH_DATA,
        "Adjective Match"
    );

    // Simpan ke global window agar bisa dipakai app.js / halaman Word Bank / Buku Saku
    window.extraWordBank = collectedWords;

    // Helper opsional: fungsi untuk mengambil gabungan wordBank dari data-modules.js + extraWordBank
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

        collectedWords.forEach((w) => {
            const key = w.en.toUpperCase();
            if (used.has(key)) return;
            result.push(w);
            used.add(key);
        });

        return result;
    };

    // Info ringkas di Console browser (bisa dihapus jika tidak diperlukan)
    console.info(`[Kaura] extra-word-bank.js dimuat: ${collectedWords.length} kosakata unik dari mini-game.`);
})();
