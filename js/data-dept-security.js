/**
 * js/data-dept-security.js
 * Data Materi Security Track
 */
window.deptSecurity = [
    {
        id: "sec0",
        track: "security",
        code: "Security • Pembuka",
        shortTitle: "Gate & Inspection",
        title: "Welcoming & Standard Security Check",
        icon: "fa-shield-halved",
        goal: "Menyambut tamu di gerbang, meminta izin pemeriksaan bagasi, dan mengarahkan area parkir dengan sopan.",
        wordBank: [
            { en: "Trunk", id: "Bagasi mobil" },
            { en: "Standard procedure", id: "Prosedur standar" },
            { en: "Drop-off area", id: "Area menurunkan tamu" },
            { en: "Main parking", id: "Area parkir utama" }
        ],
        keyPhrases: [
            {
                situation: "Meminta izin cek bagasi",
                en: "Excuse me, Sir. May I check your trunk, please? It is our standard procedure.",
                id: "Permisi, Pak. Boleh saya periksa bagasi Anda? Ini prosedur standar kami."
            },
            {
                situation: "Mengarahkan parkir",
                en: "This area is for drop-off only. You can park in the main parking area over there.",
                id: "Area ini khusus turun penumpang. Anda bisa parkir di area parkir utama di sana."
            }
        ],
        sentenceBuilder: [
            {
                title: "Meminta Izin Pemeriksaan",
                formula: [
                    { text: "Excuse me, Sir. May I check", fixed: true },
                    { text: "[your trunk / your bag]", fixed: false },
                    { text: ", please?", fixed: true }
                ],
                tip: "Selalu tersenyum dan jelaskan bahwa itu prosedur keamanan standar.",
                exampleEn: "Excuse me, Sir. May I check your trunk, please?",
                exampleId: "Permisi, Pak. Boleh saya periksa bagasi Anda?"
            }
        ],
        quickResponses: [
            {
                guest: "Guest: \"Sure, go ahead.\"",
                staff: "Thank you very much, Sir. Everything is clear. Have a pleasant stay!",
                id: "Terima kasih banyak, Pak. Semuanya aman. Selamat menikmati masa menginap Anda!",
                tip: "Ucapkan terima kasih segera setelah pemeriksaan selesai."
            }
        ],
        quizzes: [
            {
                type: "mcq",
                question: "Apa arti frasa \"Drop-off area\"?",
                options: ["Area parkir menginap", "Area menurunkan tamu", "Area merokok"],
                answer: 1
            }
        ]
    }
];
