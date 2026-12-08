/**
 * js/data-modules.js
 * PUSAT DATA KONTEN & KURIKULUM KAURA LEARNING CENTRE
 * ------------------------------------------------------------------
 * CARA EDIT & MENAMBAH KONTEN:
 * 1. Untuk menambah modul baru, salin salah satu objek di dalam `modulesData`
 * 2. Ubah `id`, `track` ("hosp" atau "lvl1"-"lvl4"), `title`, `wordBank`, `keyPhrases`, dan `quizzes`
 * 3. Simpan file ini — perubahan otomatis muncul di Halaman Modul, Buku Saku, Word Bank, dan Mini-Games!
 */

const trackMeta = {
    hosp: { badge: "Hospitality Track", title: "Hospitality Mastery: Standar Pelayanan Tamu", subtitle: "Modul Pembuka s/d 08 • Bahasa Inggris praktis untuk menyambut tamu, memberi informasi fasilitas, dan melayani dengan ramah." },
    lvl1: { badge: "Tahap 1", title: "English Kickstart: Fondasi Bicara", subtitle: "Modul 01 s/d 11 • Membangun kepercayaan diri menyapa, mengenalkan diri, mendeskripsikan benda & bertanya dasar." },
    lvl2: { badge: "Tahap 2", title: "Everyday Talk: Obrolan Praktis Harian", subtitle: "Modul 12 s/d 21 • Siap ngobrol lancar soal waktu, kuliner, belanja, petunjuk arah, kesehatan & etika budaya." },
    lvl3: { badge: "Tahap 3", title: "Stories, Plans & Comparisons", subtitle: "Modul 22 s/d 29 • Menyusun rencana masa depan, bercerita kejadian lampau, membandingkan & memberi saran." },
    lvl4: { badge: "Tahap 4", title: "Pro Fluency & Survival Boosters", subtitle: "Modul 30 s/d 36 • Kosakata inti, angka & mata uang, etika telepon/pesan, menyampaikan pendapat & bicara natural." }
};

const modulesData = [
    {
        id: "h0", track: "hosp", code: "Hospitality • Pembuka", shortTitle: "Self-Introduction",
        title: "Self-Introduction in Hospitality",
        icon: "fa-id-card-clip",
        goal: "Memperkenalkan nama, posisi kerja, dan kesiapan membantu tamu dengan ramah.",
        wordBank: [
            { en: "Introduce", id: "Memperkenalkan" },
            { en: "My name is", id: "Nama saya" },
            { en: "Position / Role", id: "Posisi / jabatan" },
            { en: "Department / Team", id: "Departemen / tim" },
            { en: "Pleasure to meet you", id: "Senang bertemu Anda" },
            { en: "Take care of / Look after", id: "Melayani / mengurus" },
            { en: "Reach out / Let me know", id: "Menghubungi / beri tahu saya" }
        ],
        sentenceBuilder: [
            {
                title: "Memperkenalkan Nama & Bagian Kerja",
                formula: [
                    { text: "Hello, my name is", fixed: true },
                    { text: "[Nama]", fixed: false },
                    { text: "from", fixed: true },
                    { text: "[Departemen]", fixed: false }
                ],
                tip: "Sebutkan nama depan dan bagian kerja dengan ramah.",
                exampleEn: "Good morning, Sir. My name is Alex from Front Office.",
                exampleId: "Selamat pagi, Pak. Nama saya Alex dari bagian Front Office."
            }
        ],
        keyPhrases: [
            { situation: "Perkenalan di lobi / resepsionis", en: "Good morning, Sir. Welcome to Kaura. My name is David from Front Office.", id: "Selamat pagi, Pak. Selamat datang di Kaura. Nama saya David dari Front Office." },
            { situation: "Perkenalan staf Housekeeping", en: "Good morning, Madam. My name is Emma, I am your room attendant today.", id: "Selamat pagi, Bu. Nama saya Emma, saya petugas kamar Anda hari ini." },
            { situation: "Perkenalan staf Security", en: "Good morning, Sir. My name is Alex, May I check your trunk please, it is our standar procedure. Thank you..", id: "Selamat pagi, Bu. Nama saya Emma, saya petugas kamar Anda hari ini." }
        ],
        quickResponses: [
            {
                guest: "Tamu balik menyapa: \"Nice to meet you, David!\"",
                staff: "It is a pleasure to meet you too, Sir. Welcome to Kaura!",
                id: "Senang bertemu Anda juga, Pak. Selamat datang di Kaura!",
                formula: [{ text: "It is a pleasure to meet you too,", fixed: true }, { text: "[Sir / Madam]", fixed: false }],
                tip: "Tambahkan kata 'too' (juga) untuk membalas sapaan tamu dengan sopan."
            }
        ],
        quizzes: [
            { type: "mcq", question: "Bagaimana cara memperkenalkan nama dan bagian kerja yang sopan?", options: ["My name is Alex from Front Office.", "I am worker here.", "Call me now."], answer: 0 },
            { type: "wordbank", question: "Susun kalimat perkenalan diri berikut:", words: ["My", "name", "is", "David", "from", "Front", "Office"], answerText: "My name is David from Front Office" }
        ]
    }
    // Tambahkan sisa modul (h1-h8 dan 1-36) dari file aslimu ke dalam array modulesData ini!
];

const roleplayChallenges = [
    {
        id: "rp-hosp-1",
        tag: "Hospitality • Check-Out Emergency",
        title: "Tamu Terburu-buru & Paspor Tertinggal",
        desc: "Menangani tamu yang terburu-buru ke bandara lalu sadar paspornya tertinggal di brankas.",
        dialogue: [
            { role: "Staff", en: "Good morning, Sir! Are you checking out today? How was your stay at Kaura?", id: "Selamat pagi, Pak! Apakah check-out hari ini? Bagaimana menginapnya di Kaura?" },
            { role: "Guest", en: "It was wonderful, thank you! Can you help put my bags in the taxi? I am in a hurry for my flight.", id: "Sangat menyenangkan, terima kasih! Bisa bantu masukkan tas saya ke taksi? Saya sedang terburu-buru mengejar pesawat." }
        ]
    }
    // Tambahkan sisa skenario roleplay dari file aslimu ke dalam array roleplayChallenges ini!
];
