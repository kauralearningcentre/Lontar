/**
 * js/data-dept-hk.js
 * Data Materi Housekeeping Track
 */
window.deptHK = [
    {
        id: "hk0",
        track: "hk",
        code: "Housekeeping • Pembuka",
        shortTitle: "Entering Guest Room",
        title: "Knocking & Entering Guest Room",
        icon: "fa-broom",
        goal: "Meminta izin masuk untuk membersihkan kamar tamu dengan etika mengetuk pintu yang benar.",
        wordBank: [
            { en: "Make up the room", id: "Membersihkan & merapikan kamar" },
            { en: "Do Not Disturb (DND)", id: "Tanda jangan ganggu" },
            { en: "Convenient", id: "Waktu yang nyaman" }
        ],
        keyPhrases: [
            {
                situation: "Saat mengetuk pintu kamar",
                en: "Housekeeping! Good morning. May I come in to make up your room?",
                id: "Housekeeping! Selamat pagi. Boleh saya masuk untuk membersihkan kamar Anda?"
            },
            {
                situation: "Jika tamu sedang istirahat",
                en: "Would you like me to come back later at a more convenient time?",
                id: "Apakah Anda ingin saya kembali nanti di waktu yang lebih nyaman?"
            }
        ],
        sentenceBuilder: [
            {
                title: "Meminta Izin Masuk Kamar",
                formula: [
                    { text: "Housekeeping! May I", fixed: true },
                    { text: "[clean your room / come in]", fixed: false },
                    { text: "now?", fixed: true }
                ],
                tip: "Ketuk pintu maksimal 3 kali dengan jeda sopan dan sebutkan 'Housekeeping!' dengan jelas.",
                exampleEn: "Housekeeping! May I clean your room now?",
                exampleId: "Housekeeping! Boleh saya bersihkan kamar Anda sekarang?"
            }
        ],
        quickResponses: [
            {
                guest: "Guest: \"Not right now, maybe in an hour.\"",
                staff: "Certainly, Madam. I will come back in an hour. Have a nice day!",
                id: "Tentu, Bu. Saya akan kembali satu jam lagi. Semoga harinya menyenangkan!",
                tip: "Catat waktu permintaan tamu agar tidak mengganggu lebih awal."
            }
        ],
        quizzes: [
            {
                type: "mcq",
                question: "Apa arti frasa \"Make up the room\"?",
                options: ["Membersihkan & merapikan kamar", "Mengunci kamar", "Memperbaiki AC"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat izin masuk berikut:",
                words: ["May", "I", "come", "in", "now?"],
                answerText: "May I come in now?"
            }
        ]
    }
];
