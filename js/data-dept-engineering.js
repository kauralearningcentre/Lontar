/**
 * js/data-dept-engineering.js
 * Data Materi Engineering Track
 */
window.deptEngineering = [
    {
        id: "eng0",
        track: "engineering",
        code: "Engineering • Pembuka",
        shortTitle: "Room Maintenance",
        title: "Checking AC & Room Facilities",
        icon: "fa-screwdriver-wrench",
        goal: "Meminta izin masuk untuk memeriksa atau memperbaiki fasilitas kamar seperti AC, lampu, atau air.",
        wordBank: [
            { en: "Air conditioner (AC)", id: "Pendingin ruangan" },
            { en: "Leak / Leaking", id: "Bocor" },
            { en: "Power outlet / Socket", id: "Stopkontak listrik" },
            { en: "Fix / Repair", id: "Memperbaiki" }
        ],
        keyPhrases: [
            {
                situation: "Saat mengetuk pintu kamar",
                en: "Good morning, Engineering department. We received a report about the AC. May I come in?",
                id: "Selamat pagi, departemen Engineering. Kami menerima laporan tentang AC. Boleh saya masuk?"
            },
            {
                situation: "Setelah perbaikan selesai",
                en: "Everything is working properly now. Please let us know if you need any further help.",
                id: "Semuanya sudah berfungsi dengan baik sekarang. Beri tahu kami jika butuh bantuan lain."
            }
        ],
        sentenceBuilder: [
            {
                title: "Meminta Izin Memeriksa Fasilitas",
                formula: [
                    { text: "Engineering! May I come in to check", fixed: true },
                    { text: "[the AC / the shower / the light]", fixed: false },
                    { text: ", please?", fixed: true }
                ],
                tip: "Selalu sebutkan departemen dan masalah yang akan dicek agar tamu merasa aman.",
                exampleEn: "Engineering! May I come in to check the AC, please?",
                exampleId: "Engineering! Boleh saya masuk untuk memeriksa AC-nya?"
            }
        ],
        quickResponses: [
            {
                guest: "Guest: \"How long will it take to fix?\"",
                staff: "It will only take about 15 minutes, Sir. Thank you for your patience.",
                id: "Ini hanya butuh sekitar 15 menit, Pak. Terima kasih atas kesabaran Anda.",
                tip: "Berikan estimasi waktu yang jelas agar tamu bisa menunggu dengan nyaman."
            }
        ],
        quizzes: [
            {
                type: "mcq",
                question: "Apa arti kata \"Leaking\" dalam laporan perbaikan kamar?",
                options: ["Mati total", "Bocor", "Berisik"],
                answer: 1
            }
        ]
    }
];
