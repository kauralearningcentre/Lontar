// Data soal Word Jumble.
// Tambahkan soal baru di dalam array wordJumbleData.
// word  : jawaban dalam bahasa Inggris, huruf kapital, boleh memakai spasi
// clue  : petunjuk dalam bahasa Indonesia
// track : "hosp" untuk Hospitality atau "gen" untuk General
(function () {
    const wordJumbleData = [
        {
            word: "CHECK IN",
            clue: "Proses tamu mendaftar saat tiba di hotel",
            track: "hosp"
        },
        {
            word: "GOOD MORNING",
            clue: "Ucapan salam pada pagi hari",
            track: "gen"
        }

        // Paste soal berikutnya di sini, formatnya:
        // ,{
        //     word: "YOUR ANSWER",
        //     clue: "Petunjuk jawaban dalam bahasa Indonesia",
        //     track: "hosp" // atau "gen"
        // }
    ];

    window.wordJumbleData = wordJumbleData;
})();
