/**
 * js/data-dept-fo.js
 * Mockup / Template Data untuk 1 Departemen (contoh: Front Office)
 * -----------------------------------------------------------------
 * CARA PAKAI UNTUK DEPARTEMEN LAIN:
 * - Housekeeping  -> window.deptHK = [ ... ];          (track: "hk")
 * - F&B Service   -> window.deptFB = [ ... ];          (track: "fb")
 * - Kitchen       -> window.deptKitchen = [ ... ];     (track: "kitchen")
 * - SPA           -> window.deptSPA = [ ... ];         (track: "spa")
 * - Security      -> window.deptSecurity = [ ... ];    (track: "security")
 * - Engineering   -> window.deptEngineering = [ ... ]; (track: "engineering")
 */

window.deptFO = [
    {
        id: "r0",                          // ID unik (jangan sama dengan modul lain)
        track: "fo",                       // Wajib sesuai id filter di DEPT_META
        code: "Front Office • Pembuka",    // Label kecil di pojok kiri atas kartu
        shortTitle: "Receptionist Greeting",
        title: "Receptionist Greeting & First Impression",
        icon: "fa-bell-concierge",         // Ikon Font Awesome
        goal: "Menyambut tamu di area meja depan dengan profesional, ramah, dan standar perhotelan tinggi.",

        // A. Kosakata Kunci
        wordBank: [
            { en: "Welcome", id: "Selamat datang" },
            { en: "Front Desk / Reception", id: "Meja depan / resepsionis" },
            { en: "Assist / Help", id: "Membantu / melayani" },
            { en: "Reservation", id: "Reservasi / pemesanan kamar" }
        ],

        // B. Kalimat Praktis
        keyPhrases: [
            {
                situation: "Menyambut Kedatangan",
                en: "Good morning, Sir. Welcome to Kaura Front Desk. How may I help you?",
                id: "Selamat pagi, Pak. Selamat datang di Front Desk Kaura. Ada yang bisa saya bantu?"
            },
            {
                situation: "Konfirmasi Kedatangan",
                en: "Do you have a reservation with us today, Madam?",
                id: "Apakah Anda memiliki reservasi bersama kami hari ini, Bu?"
            }
        ],

        // C. Rumus Susun Kalimat
        sentenceBuilder: [
            {
                title: "Sapaan Awal di Meja Depan",
                formula: [
                    { text: "Good", fixed: true },
                    { text: "[morning / afternoon]", fixed: false },
                    { text: ", welcome to", fixed: true },
                    { text: "[Hotel Name]", fixed: false },
                    { text: ". How may I assist you today?", fixed: true }
                ],
                tip: "Gunakan 'How may I assist you today?' agar terdengar lebih profesional.",
                exampleEn: "Good morning, welcome to Kaura. How may I assist you today?",
                exampleId: "Selamat pagi, selamat datang di Kaura. Ada yang bisa saya bantu hari ini?"
            }
        ],

        // D. Respon Cepat Dialog
        quickResponses: [
            {
                guest: "Guest: \"Hello, I would like to check in.\"",
                staff: "Good afternoon! I would be delighted to assist you with check-in. May I have your name, please?",
                id: "Selamat siang! Dengan senang hati saya bantu proses check-in Anda. Boleh saya tahu nama Anda?",
                tip: "Ungkapan 'I would be delighted' memberi kesan ramah dan antusias."
            }
        ],

        // E. Kuis (MCQ & Wordbank)
        quizzes: [
            {
                type: "mcq",
                question: "Bagaimanakah kalimat sapaan awal resepsionis yang paling tepat?",
                options: [
                    "Good morning, welcome to Kaura. How may I assist you today?",
                    "What do you want here?",
                    "Please sit down and wait for me."
                ],
                answer: 0 // Indeks jawaban benar (dimulai dari 0)
            },
            {
                type: "wordbank",
                question: "Susun kalimat perkenalan resepsionis berikut:",
                words: ["Welcome", "to", "Kaura.", "How", "may", "I", "assist", "you", "today?"],
                answerText: "Welcome to Kaura. How may I assist you today?"
            }
        ]
    }
    // Tambahkan objek modul ke-2, ke-3, dst. di sini (pisahkan dengan koma)
];
