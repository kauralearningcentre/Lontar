/**
 * js/data-dept-spa.js
 * Data Materi SPA Track
 */
window.deptSPA = [
    {
        id: "spa0",
        track: "spa",
        code: "SPA • Pembuka",
        shortTitle: "Spa Consultation",
        title: "Welcoming & Massage Consultation",
        icon: "fa-spa",
        goal: "Menyambut tamu spa, menanyakan area fokus pijat, serta menyesuaikan tingkat tekanan.",
        wordBank: [
            { en: "Pressure", id: "Tekanan pijat (soft, medium, strong)" },
            { en: "Focus area", id: "Area tubuh yang difokuskan" },
            { en: "Essential oil", id: "Minyak aromaterapi" },
            { en: "Comfortable", id: "Nyaman" }
        ],
        keyPhrases: [
            {
                situation: "Menanyakan tekanan pijat",
                en: "Would you prefer soft, medium, or strong pressure today?",
                id: "Apakah Anda lebih suka tekanan pijat lembut, sedang, atau kuat hari ini?"
            },
            {
                situation: "Mengecek kenyamanan",
                en: "Is the room temperature and music volume comfortable for you?",
                id: "Apakah suhu ruangan dan volume musiknya nyaman untuk Anda?"
            }
        ],
        sentenceBuilder: [
            {
                title: "Menanyakan Area Fokus",
                formula: [
                    { text: "Which area would you like me to", fixed: true },
                    { text: "[focus on / avoid]", fixed: false },
                    { text: "today?", fixed: true }
                ],
                tip: "Tanyakan juga jika tamu memiliki cedera atau area yang tidak boleh ditekan.",
                exampleEn: "Which area would you like me to focus on today?",
                exampleId: "Area mana yang ingin saya fokuskan hari ini?"
            }
        ],
        quickResponses: [
            {
                guest: "Guest: \"My shoulders and lower back are very stiff.\"",
                staff: "Noted, Madam. I will focus more on your shoulders and lower back with medium pressure.",
                id: "Baik, Bu. Saya akan lebih fokus di area bahu dan punggung bawah dengan tekanan sedang.",
                tip: "Gunakan suara lembut dan tenang selama konsultasi."
            }
        ],
        quizzes: [
            {
                type: "mcq",
                question: "Kata untuk menanyakan kekuatan pijatan adalah...",
                options: ["Pressure", "Temperature", "Receipt"],
                answer: 0
            }
        ]
    }
];
