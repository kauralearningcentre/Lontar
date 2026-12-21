/**
 * js/data-dept-fb.js
 * Data Materi F&B Service Track
 */
window.deptFB = [
    {
        id: "fb0",
        track: "fb",
        code: "F&B Service • Pembuka",
        shortTitle: "Welcoming & Menu",
        title: "Welcoming Guests & Offering Menu",
        icon: "fa-utensils",
        goal: "Menyambut tamu di restoran, mengantar ke meja, dan menawarkan menu dengan ramah.",
        wordBank: [
            { en: "Table for two", id: "Meja untuk dua orang" },
            { en: "Dietary restrictions", id: "Pantangan makanan / diet" },
            { en: "Chef's recommendation", id: "Rekomendasi koki" }
        ],
        keyPhrases: [
            {
                situation: "Menyambut tamu restoran",
                en: "Good evening, welcome to Kaura Restaurant. Table for two?",
                id: "Selamat malam, selamat datang di Restoran Kaura. Meja untuk dua orang?"
            },
            {
                situation: "Menanyakan alergi",
                en: "Do you have any food allergies or dietary restrictions?",
                id: "Apakah Anda memiliki alergi makanan atau pantangan diet?"
            }
        ],
        sentenceBuilder: [
            {
                title: "Menawarkan Minuman Pembuka",
                formula: [
                    { text: "Would you like to start with", fixed: true },
                    { text: "[something to drink / a fresh juice]", fixed: false },
                    { text: "?", fixed: true }
                ],
                tip: "Tawarkan minuman dulu agar tamu nyaman sambil memilih makanan utama.",
                exampleEn: "Here is the menu. Would you like to start with something to drink?",
                exampleId: "Ini menunya. Apakah Anda ingin memulai dengan sesuatu untuk diminum?"
            }
        ],
        quickResponses: [
            {
                guest: "Guest: \"What do you recommend here?\"",
                staff: "Our chef's recommendation today is the grilled snapper with sambal matah.",
                id: "Rekomendasi koki kami hari ini adalah kakap bakar dengan sambal matah.",
                tip: "Sebutkan sedikit rasa atau bahannya agar tamu tertarik mencoba."
            }
        ],
        quizzes: [
            {
                type: "mcq",
                question: "Apa arti frasa \"Dietary restrictions\"?",
                options: ["Harga menu", "Pantangan makanan / diet", "Diskon restoran"],
                answer: 1
            },
            {
                type: "wordbank",
                question: "Susun kalimat berikut:",
                words: ["Here", "is", "the", "menu,", "Sir."],
                answerText: "Here is the menu, Sir."
            }
        ]
    }
];
