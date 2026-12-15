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
            // ================= HOSPITALITY TRACK (H0 - H8) =================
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
                    },
                    {
                        title: "Menawarkan Bantuan di Awal",
                        formula: [
                            { text: "I will be looking after", fixed: true },
                            { text: "[your room / you]", fixed: false },
                            { text: "today.", fixed: true }
                        ],
                        tip: "Memberi tahu tamu siapa yang siap membantu selama shift.",
                        exampleEn: "I will be looking after your room today. Please let me know if you need anything.",
                        exampleId: "Saya yang akan mengurus kamar Anda hari ini. Beri tahu saya jika butuh apa pun."
                    }
                ],
                keyPhrases: [
                    { situation: "Perkenalan di lobi / resepsionis", en: "Good morning, Sir. Welcome to Kaura. My name is David from Front Office.", id: "Selamat pagi, Pak. Selamat datang di Kaura. Nama saya David dari Front Office." },
                    { situation: "Perkenalan staf Housekeeping", en: "Good morning, Madam. My name is Emma, I am your room attendant today.", id: "Selamat pagi, Bu. Nama saya Emma, saya petugas kamar Anda hari ini." },
                    { situation: "Perkenalan staf Security / Bellboy", en: "Hello, Sir. My name is Leo. Let me help you with your luggage.", id: "Halo, Pak. Nama saya Leo. Biar saya bantu barang bawaan Anda." },
                    { situation: "Menawarkan bantuan lanjutan", en: "It is a pleasure to meet you. Please reach out to us anytime if you need help.", id: "Senang bertemu Anda. Silakan hubungi kami kapan saja jika butuh bantuan." }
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
                    { type: "mcq", question: "Apa arti frasa \"Pleasure to meet you\"?", options: ["Sampai jumpa besok", "Senang bertemu Anda", "Permisi mau lewat"], answer: 1 },
                    { type: "mcq", question: "Apa arti dari \"Look after\" dalam pelayanan hotel?", options: ["Melihat ke luar", "Melayani / mengurus", "Mencari barang"], answer: 1 },
                    { type: "wordbank", question: "Susun kalimat perkenalan diri berikut:", words: ["My", "name", "is", "David", "from", "Front", "Office"], answerText: "My name is David from Front Office" }
                ]
            },
            {
                id: "h1", track: "hosp", code: "Hospitality • 01", shortTitle: "First Impression",
                title: "First Impression & Asking Permission",
                icon: "fa-handshake",
                goal: "Menyambut tamu dengan hangat, meminta izin cek barang, dan mengetuk kamar dengan sopan.",
                wordBank: [
                    { en: "Help / Assist", id: "Membantu" },
                    { en: "Trunk", id: "Bagasi mobil" },
                    { en: "Luggage / Suitcases", id: "Barang bawaan / koper" },
                    { en: "Check / Inspect", id: "Memeriksa / mengecek" },
                    { en: "Make up the room", id: "Membersihkan kamar" },
                    { en: "Convenient", id: "Waktu yang nyaman" }
                ],
                sentenceBuilder: [
                    {
                        title: "Meminta Izin dengan Sopan",
                        formula: [
                            { text: "Excuse me, Sir. May I", fixed: true },
                            { text: "[check your bag / clean your room]", fixed: false },
                            { text: "please?", fixed: true }
                        ],
                        tip: "Gunakan 'May I' diikuti kata kerja dasar (tanpa 'to') agar terdengar sangat sopan.",
                        exampleEn: "Excuse me, Sir. May I check your trunk, please?",
                        exampleId: "Permisi Pak. Boleh saya periksa bagasi mobil Anda?"
                    }
                ],
                keyPhrases: [
                    { situation: "Menyapa di lobi / gerbang", en: "Good morning, Sir. Welcome to Kaura. How can I help you today?", id: "Selamat pagi, Pak. Selamat datang di Kaura. Ada yang bisa saya bantu hari ini?" },
                    { situation: "Memeriksa bagasi / tas", en: "Excuse me, Sir. May I check your trunk, please? It is standard procedure.", id: "Permisi Pak. Boleh saya periksa bagasi Anda? Ini prosedur standar." },
                    { situation: "Mengetuk pintu kamar (3x)", en: "Housekeeping! Good morning. May I clean your room now?", id: "Housekeeping! Selamat pagi. Boleh saya bersihkan kamar Anda sekarang?" },
                    { situation: "Menawarkan waktu lain", en: "Should I come back later? What time is good for you?", id: "Apakah saya kembali nanti saja? Jam berapa waktu yang pas untuk Anda?" }
                ],
                quickResponses: [
                    {
                        guest: "Tamu mengizinkan: \"Sure, go ahead.\"",
                        staff: "Thank you very much, Sir. It will only take a moment.",
                        id: "Terima kasih banyak, Pak. Ini hanya sebentar saja.",
                        formula: [{ text: "Thank you very much,", fixed: true }, { text: "[Sir / Madam]", fixed: false }, { text: "It will only take a moment.", fixed: true }],
                        tip: "Selalu ucapkan terima kasih dan beri tahu bahwa prosesnya cepat."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Apa arti frasa \"Make up the room\"?", options: ["Memperbaiki kunci kamar", "Membersihkan dan merapikan kamar", "Memindahkan barang tamu"], answer: 1 },
                    { type: "mcq", question: "Kalimat paling sopan untuk meminta izin memeriksa bagasi mobil tamu adalah...", options: ["Open your trunk now, please.", "Excuse me, Sir. May I check your trunk, please?", "Give me your bag to inspect."], answer: 1 },
                    { type: "mcq", question: "Sinonim dari kata \"Luggage\" adalah...", options: ["Receipt", "Suitcases", "Keys"], answer: 1 },
                    { type: "wordbank", question: "Susun kalimat sapaan pagi di lobi berikut:", words: ["Welcome", "to", "Kaura.", "How", "can", "I", "help", "you?"], answerText: "Welcome to Kaura. How can I help you?" }
                ]
            },
            {
                id: "h2", track: "hosp", code: "Hospitality • 02", shortTitle: "Guest Small Talk",
                title: "Friendly Small Talk with Guests",
                icon: "fa-mug-hot",
                goal: "Membangun keakraban lewat obrolan ringan soal tidur, sarapan, dan rencana liburan tamu.",
                wordBank: [
                    { en: "Sleep / Rest", id: "Tidur / istirahat" },
                    { en: "Stay", id: "Masa menginap" },
                    { en: "So far / Until now", id: "Sejauh ini / sampai sekarang" },
                    { en: "Fun plans", id: "Rencana seru" },
                    { en: "Activities", id: "Kegiatan / aktivitas" },
                    { en: "Glad to hear that", id: "Senang mendengarnya" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menanyakan Pengalaman Tamu",
                        formula: [
                            { text: "How was", fixed: true },
                            { text: "[your sleep / breakfast]", fixed: false },
                            { text: "?", fixed: true }
                        ],
                        tip: "Gunakan 'How was...' untuk menanyakan hal yang sudah selesai (tidur semalam atau sarapan pagi tadi).",
                        exampleEn: "How was your sleep? Did you sleep well last night?",
                        exampleId: "Bagaimana tidurnya? Apakah tidurnya nyenyak semalam?"
                    }
                ],
                keyPhrases: [
                    { situation: "Menanyakan tidur (pagi)", en: "How was your sleep? Did you sleep well last night?", id: "Bagaimana tidurnya? Apakah tidurnya nyenyak semalam?" },
                    { situation: "Menanyakan masa menginap", en: "How is your stay so far? Is everything alright with your room?", id: "Bagaimana menginapnya sejauh ini? Apakah kamar Anda aman semua?" },
                    { situation: "Menanyakan sarapan", en: "How was breakfast this morning? Did you enjoy it?", id: "Bagaimana sarapannya pagi ini? Apakah Anda menikmatinya?" },
                    { situation: "Menanyakan rencana hari ini", en: "Do you have any fun plans for today?", id: "Apakah ada rencana seru hari ini?" }
                ],
                quickResponses: [
                    {
                        guest: "Keluhan Tamu: \"Actually, the AC was a bit noisy.\"",
                        staff: "I am so sorry to hear that, Sir. Let me have our Engineering team check it right away.",
                        id: "Mohon maaf mendengarnya, Pak. Biar tim Engineering kami periksa sekarang juga.",
                        formula: [{ text: "I am so sorry to hear that. Let me have", fixed: true }, { text: "[our Engineering team]", fixed: false }, { text: "check it right away.", fixed: true }],
                        tip: "Minta maaf dengan tulus terlebih dahulu, lalu sebutkan tindakan cepatnya."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Jika tamu berkata \"We are going to Virgin Beach today!\", respons terbaik adalah...", options: ["That is wonderful! Enjoy your trip!", "Sorry to hear that, Sir.", "You must stay in your room."], answer: 0 },
                    { type: "mcq", question: "Pertanyaan sopan di pagi hari untuk menanyakan kualitas tidur tamu adalah...", options: ["Where are your bags?", "Did you sleep well last night?", "Do you want to check out now?"], answer: 1 },
                    { type: "mcq", question: "Apa arti frasa \"Glad to hear that\"?", options: ["Senang mendengarnya", "Maaf mengganggu", "Sulit dipercaya"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat respons positif berikut:", words: ["I", "am", "glad", "to", "hear", "that!", "Have", "a", "wonderful", "day!"], answerText: "I am glad to hear that! Have a wonderful day!" }
                ]
            },
            {
                id: "h3", track: "hosp", code: "Hospitality • 03", shortTitle: "Area & Directions",
                title: "Resort Directions & Area Control",
                icon: "fa-compass",
                goal: "Memberi petunjuk arah fasilitas hotel dengan jelas serta mengatur parkir dan keselamatan area.",
                wordBank: [
                    { en: "Straight ahead / Go straight", id: "Lurus ke depan / jalan lurus" },
                    { en: "Turn left", id: "Belok kiri" },
                    { en: "Turn right", id: "Belok kanan" },
                    { en: "Elevator / Lift", id: "Lift" },
                    { en: "Restroom / Toilet", id: "Toilet / kamar kecil" },
                    { en: "Drop-off area", id: "Area menurunkan tamu" },
                    { en: "Pick-up point", id: "Titik penjemputan tamu" },
                    { en: "Slippery floor", id: "Lantai licin" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menunjukkan Lokasi Fasilitas",
                        formula: [
                            { text: "The", fixed: true },
                            { text: "[pool / restroom]", fixed: false },
                            { text: "is", fixed: true },
                            { text: "[straight ahead / next to the lobby]", fixed: false }
                        ],
                        tip: "Sebutkan nama tempatnya dulu, lalu arah paling mudah diikuti.",
                        exampleEn: "The pool is straight ahead, just past the restaurant.",
                        exampleId: "Kolam renang lurus ke depan, tepat setelah restoran."
                    }
                ],
                keyPhrases: [
                    { situation: "Menunjukkan kolam renang", en: "The pool is straight ahead, just past the restaurant.", id: "Kolam renang lurus ke depan, tepat setelah restoran." },
                    { situation: "Menunjukkan arah lift & belok", en: "Take the elevator to the third floor, and turn right.", id: "Naik lift ke lantai tiga, lalu belok kanan." },
                    { situation: "Mengatur area drop-off", en: "I am sorry, this area is for drop-off only. You can park over there.", id: "Maaf, area ini hanya untuk turun penumpang. Anda bisa parkir di sana." },
                    { situation: "Peringatan lantai basah", en: "Excuse me, please be careful, the floor is wet and slippery.", id: "Permisi, harap berhati-hati, lantainya basah dan licin." }
                ],
                quickResponses: [
                    {
                        guest: "Supir bertanya parkir: \"Can I park my car here?\"",
                        staff: "I am sorry, this area is for drop-off only. You can park over there.",
                        id: "Maaf, area ini hanya untuk turun penumpang. Anda bisa parkir di sana.",
                        formula: [{ text: "I am sorry, this area is for drop-off only. You can park", fixed: true }, { text: "[over there]", fixed: false }],
                        tip: "Beri tahu aturan area dengan sopan dan langsung tunjukkan tempat parkir alternatif."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Apa arti dari frasa \"Straight ahead\"?", options: ["Belok kiri", "Lurus ke depan", "Di lantai bawah"], answer: 1 },
                    { type: "mcq", question: "Bagaimana peringatan sopan saat lantai sedang basah dan licin?", options: ["Do not walk here!", "Please be careful, the floor is slippery.", "The floor is very clean."], answer: 1 },
                    { type: "mcq", question: "Apa arti frasa \"Turn left\" dan \"Turn right\"?", options: ["Belok kiri dan belok kanan", "Naik tangga dan turun lift", "Lurus terus dan berhenti"], answer: 0 },
                    { type: "wordbank", question: "Susun petunjuk arah menuju lift berikut:", words: ["Take", "the", "elevator", "to", "the", "third", "floor,", "and", "turn", "right."], answerText: "Take the elevator to the third floor, and turn right." }
                ]
            },
            {
                id: "h4", track: "hosp", code: "Hospitality • 04", shortTitle: "Room Amenities",
                title: "Room Amenities & Special Requests",
                icon: "fa-bed",
                goal: "Melayani permintaan perlengkapan kamar, kebutuhan keluarga, dan permintaan khusus tamu.",
                wordBank: [
                    { en: "Towel", id: "Handuk" },
                    { en: "Bath mat", id: "Keset kamar mandi" },
                    { en: "Pillow", id: "Bantal" },
                    { en: "Blanket / Duvet", id: "Selimut" },
                    { en: "Bottled water", id: "Air mineral botol" },
                    { en: "Hair dryer", id: "Pengering rambut" },
                    { en: "Iron", id: "Setrika" },
                    { en: "Extra bed", id: "Kasur tambahan" },
                    { en: "Baby cot / Crib", id: "Boks bayi" },
                    { en: "Mosquito repellent", id: "Obat anti-nyamuk" },
                    { en: "Free / Complimentary", id: "Gratis / tanpa biaya" },
                    { en: "Extra charge", id: "Biaya tambahan" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menyerahkan Perlengkapan Tambahan",
                        formula: [
                            { text: "Here are your", fixed: true },
                            { text: "[extra towels / pillows]", fixed: false },
                            { text: "Do you need anything else?", fixed: true }
                        ],
                        tip: "Gunakan 'Here are...' untuk barang lebih dari satu, dan 'Here is...' untuk satu barang.",
                        exampleEn: "Here are your extra towels and bottled water. Need anything else?",
                        exampleId: "Ini handuk tambahan dan air mineral Anda. Butuh hal lain?"
                    }
                ],
                keyPhrases: [
                    { situation: "Mengantar perlengkapan", en: "Here are your extra towels and bottled water. Need anything else?", id: "Ini handuk tambahan dan air mineral Anda. Butuh hal lain?" },
                    { situation: "Anti-nyamuk", en: "Would you like an electric mosquito repellent in your room?", id: "Apakah Anda mau obat nyamuk elektrik di kamar Anda?" },
                    { situation: "Layanan sore (Turndown)", en: "Good evening. I am here for the turndown service. May I come in?", id: "Selamat malam. Saya ke sini untuk layanan turndown. Boleh saya masuk?" },
                    { situation: "Konfirmasi gratis", en: "It is complimentary, I will bring it in 10 minutes.", id: "Ini gratis, saya bawakan 10 menit lagi." }
                ],
                quickResponses: [
                    {
                        guest: "Tamu minta handuk tambahan: \"Could we have two extra towels, please?\"",
                        staff: "Certainly, Madam. They are complimentary, I will bring them in 10 minutes.",
                        id: "Tentu, Bu. Ini gratis, saya akan bawakan dalam 10 menit.",
                        formula: [{ text: "Certainly, Madam. They are", fixed: true }, { text: "[complimentary]", fixed: false }, { text: "I will bring them in 10 minutes.", fixed: true }],
                        tip: "Sebutkan estimasi waktu pengantaran agar tamu tenang menunggu."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Istilah Bahasa Inggris untuk obat anti-nyamuk elektrik adalah...", options: ["Electric mosquito repellent", "Air conditioner", "Turndown service"], answer: 0 },
                    { type: "mcq", question: "Kata \"Complimentary\" dalam pelayanan hotel berarti...", options: ["Berbayar mahal", "Gratis / tanpa biaya tambahan", "Sedang rusak"], answer: 1 },
                    { type: "mcq", question: "Layanan merapikan kamar tamu di sore atau malam hari disebut...", options: ["Turndown service", "Check-in service", "Laundry service"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat pengantar perlengkapan kamar berikut:", words: ["Here", "are", "your", "extra", "towels", "and", "bottled", "water."], answerText: "Here are your extra towels and bottled water." }
                ]
            },
            {
                id: "h5", track: "hosp", code: "Hospitality • 05", shortTitle: "Warnings & Safety",
                title: "Polite Warnings, Complaints & Emergencies",
                icon: "fa-shield-halved",
                goal: "Menegur pelanggaran aturan dengan halus, menangani keluhan, dan sigap saat darurat.",
                wordBank: [
                    { en: "Non-smoking area", id: "Area bebas rokok" },
                    { en: "Smoking area", id: "Area merokok" },
                    { en: "Lower your voice", id: "Pelankan suara" },
                    { en: "Not allowed / Prohibited", id: "Tidak boleh / dilarang" },
                    { en: "Stay calm", id: "Tetap tenang" },
                    { en: "Assembly point", id: "Titik kumpul evakuasi" },
                    { en: "Ambulance", id: "Ambulans" }
                ],
                sentenceBuilder: [
                    {
                        title: "Instruksi Evakuasi Darurat",
                        formula: [
                            { text: "Please stay calm. Follow me to", fixed: true },
                            { text: "[the assembly point]", fixed: false }
                        ],
                        tip: "Gunakan kalimat pendek, jelas, dan tenang saat situasi darurat.",
                        exampleEn: "Please stay calm. Follow me to the assembly point.",
                        exampleId: "Harap tetap tenang. Ikuti saya ke titik kumpul."
                    }
                ],
                keyPhrases: [
                    { situation: "Menegur area bebas rokok", en: "I am sorry, this is a non-smoking area. The smoking area is near the garden.", id: "Maaf, ini area bebas rokok. Area merokok ada di dekat taman." },
                    { situation: "Menegur kebisingan", en: "Excuse me, could you please lower your voice? Other guests are resting.", id: "Permisi, bisakah mengecilkan suara? Tamu lain sedang beristirahat." },
                    { situation: "Evakuasi gempa / darurat", en: "Please stay calm. Follow me to the assembly point.", id: "Harap tetap tenang. Ikuti saya ke titik kumpul." },
                    { situation: "Pertolongan medis", en: "Are you hurt? Do you need a doctor or an ambulance?", id: "Apakah Anda terluka? Apakah Anda butuh dokter atau ambulans?" }
                ],
                quickResponses: [
                    {
                        guest: "Tamu bertanya area merokok: \"Oh sorry, where can I smoke?\"",
                        staff: "Thank you for understanding, Sir. The smoking area is near the garden.",
                        id: "Terima kasih atas pengertiannya, Pak. Area merokok ada di dekat taman.",
                        formula: [{ text: "Thank you for understanding. The smoking area is", fixed: true }, { text: "[near the garden]", fixed: false }],
                        tip: "Apresiasi kerja sama tamu dan tunjukkan lokasi area merokok dengan jelas."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Cara sopan menegur tamu yang berbicara terlalu keras di malam hari adalah...", options: ["Stop talking so loud!", "Excuse me, could you please lower your voice? Other guests are resting.", "You are breaking the rules."], answer: 1 },
                    { type: "mcq", question: "Saat terjadi gempa bumi, instruksi yang tepat untuk tamu adalah...", options: ["Run outside fast!", "Please stay calm. Follow me to the assembly point.", "Lock your room door."], answer: 1 },
                    { type: "mcq", question: "Apa arti istilah \"Assembly point\"?", options: ["Ruang makan malam", "Titik kumpul evakuasi", "Tempat parkir taksi"], answer: 1 },
                    { type: "wordbank", question: "Susun kalimat teguran area bebas rokok berikut:", words: ["I", "am", "sorry,", "this", "is", "a", "non-smoking", "area."], answerText: "I am sorry, this is a non-smoking area." }
                ]
            },
            {
                id: "h6", track: "hosp", code: "Hospitality • 06", shortTitle: "Bali Culture & Guide",
                title: "Bali Culture & Local Travel Guide",
                icon: "fa-umbrella-beach",
                goal: "Menjelaskan budaya Bali, aturan adat, dan rekomendasi pantai/sunset terbaik di dekat sini.",
                wordBank: [
                    { en: "Canang Sari", id: "Sesajen harian Bali" },
                    { en: "Temple", id: "Pura" },
                    { en: "Sarong", id: "Kain sarung" },
                    { en: "Sash", id: "Selendang" },
                    { en: "White sand beach", id: "Pantai pasir putih" },
                    { en: "Strong current", id: "Arus laut kuat" },
                    { en: "Sunset spot", id: "Tempat melihat sunset" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menjelaskan Etika Budaya Bali",
                        formula: [
                            { text: "To enter a temple, you need to wear", fixed: true },
                            { text: "[a sarong and a sash]", fixed: false }
                        ],
                        tip: "Gunakan 'you need to...' untuk memberi tahu aturan adat secara sopan.",
                        exampleEn: "To enter a temple, you need to wear a sarong and a sash around your waist.",
                        exampleId: "Untuk masuk pura, Anda harus memakai kain sarung dan selendang di pinggang."
                    }
                ],
                keyPhrases: [
                    { situation: "Sesajen (Canang Sari)", en: "That is a Balinese daily offering. Please be careful not to step on it.", id: "Itu sesajen harian Bali. Harap berhati-hati agar tidak terinjak." },
                    { situation: "Etika masuk Pura", en: "To enter a temple, you need to wear a sarong and a sash around your waist.", id: "Untuk masuk pura, Anda harus memakai kain sarung dan selendang di pinggang." },
                    { situation: "Rekomendasi Sunset", en: "For an amazing sunset nearby, you can visit Bukit Asah or enjoy it right by the beachfront.", id: "Untuk sunset indah di dekat sini, Anda bisa ke Bukit Asah atau tepi pantai." },
                    { situation: "Rekomendasi Pantai Pasir Putih", en: "If you want a white sand beach for swimming, Virgin Beach is only 15 minutes away.", id: "Jika ingin pantai pasir putih untuk berenang, Virgin Beach hanya 15 menit dari sini." }
                ],
                quickResponses: [
                    {
                        guest: "Tamu bertanya soal Canang Sari: \"What are these small flower baskets on the ground?\"",
                        staff: "Those are Balinese daily offerings called Canang Sari. Please be careful not to step on them.",
                        id: "Itu adalah sesajen harian Bali bernama Canang Sari. Harap berhati-hati agar tidak terinjak.",
                        formula: [{ text: "Those are Balinese daily offerings. Please be careful not to", fixed: true }, { text: "[step on them]", fixed: false }],
                        tip: "Jelaskan dengan ramah bahwa itu bagian dari doa harian masyarakat Bali."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Apa yang wajib dipakai tamu saat masuk ke area Pura di Bali?", options: ["Swimsuit and sunglasses", "Sarong and a sash around the waist", "Jacket and boots"], answer: 1 },
                    { type: "mcq", question: "Pantai pasir putih dekat sini (sekitar 15 menit) yang cocok untuk berenang adalah...", options: ["Virgin Beach", "Kuta Beach", "Sanur Beach"], answer: 0 },
                    { type: "mcq", question: "Tempat rekomendasi terbaik untuk melihat sunset di atas bukit adalah...", options: ["Bukit Asah", "Denpasar City Center", "Airport Terminal"], answer: 0 },
                    { type: "wordbank", question: "Susun peringatan sopan tentang Canang Sari berikut:", words: ["Please", "be", "careful", "not", "to", "step", "on", "it."], answerText: "Please be careful not to step on it." }
                ]
            },
            {
                id: "h7", track: "hosp", code: "Hospitality • 07", shortTitle: "Check-Out & Farewell",
                title: "Guest Check-Out & Farewell",
                icon: "fa-plane-departure",
                goal: "Memberi kesan perpisahan terbaik, cek barang bawaan tamu, dan info waktu ke bandara.",
                wordBank: [
                    { en: "Check out / Depart", id: "Keluar / berangkat" },
                    { en: "Double-check", id: "Periksa ulang" },
                    { en: "Belongings", id: "Barang-barang pribadi" },
                    { en: "Passport", id: "Paspor" },
                    { en: "Safe flight", id: "Penerbangan aman" },
                    { en: "Safe trip", id: "Perjalanan aman" }
                ],
                sentenceBuilder: [
                    {
                        title: "Mengingatkan Barang Pribadi",
                        formula: [
                            { text: "Please double-check your", fixed: true },
                            { text: "[belongings, passport, and phone]", fixed: false },
                            { text: "before we close the trunk.", fixed: true }
                        ],
                        tip: "Selalu sebutkan 'passport' dan 'phone' karena dua barang ini paling sering tertinggal.",
                        exampleEn: "Please double-check your belongings, passport, and phone before we close the trunk.",
                        exampleId: "Mohon periksa kembali barang pribadi, paspor, dan ponsel sebelum bagasi ditutup."
                    }
                ],
                keyPhrases: [
                    { situation: "Tanya kesan & koper", en: "Are you checking out today? How was your stay? Can I help with your luggage?", id: "Apakah check-out hari ini? Bagaimana menginapnya? Boleh saya bantu kopernya?" },
                    { situation: "Cek barang terakhir", en: "Please double-check your belongings, passport, and phone before we close the trunk.", id: "Mohon periksa kembali barang pribadi, paspor, dan ponsel sebelum bagasi ditutup." },
                    { situation: "Info waktu tempuh ke bandara", en: "Heading to the airport? From Kaura, it usually takes about 1.5 to 2 hours depending on traffic.", id: "Menuju bandara? Dari Kaura, biasanya memakan waktu sekitar 1,5 sampai 2 jam tergantung lalu lintas." },
                    { situation: "Ucapan perpisahan", en: "Thank you for staying at Kaura. Have a safe flight and hope to see you again!", id: "Terima kasih telah menginap di Kaura. Semoga penerbangannya aman dan sampai jumpa lagi!" }
                ],
                quickResponses: [
                    {
                        guest: "Tamu bertanya waktu ke bandara: \"How long does it take to get to the airport?\"",
                        staff: "From Kaura, it usually takes about 1.5 to 2 hours depending on traffic.",
                        id: "Dari Kaura, biasanya memakan waktu sekitar 1,5 sampai 2 jam tergantung lalu lintas.",
                        formula: [{ text: "From Kaura, it usually takes about", fixed: true }, { text: "[1.5 to 2 hours]", fixed: false }, { text: "depending on traffic.", fixed: true }],
                        tip: "Selalu tambahkan 'depending on traffic' sebagai antisipasi kondisi jalan."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Apa yang wajib diingatkan kepada tamu sebelum menutup bagasi taksi?", options: ["Double-check personal belongings, passport, and phone", "Buy more souvenirs", "Pay for extra breakfast"], answer: 0 },
                    { type: "mcq", question: "Estimasi waktu tempuh normal dari Kaura ke Bandara Ngurah Rai adalah...", options: ["15-30 minutes", "1.5 to 2 hours", "5 to 6 hours"], answer: 1 },
                    { type: "mcq", question: "Ucapan perpisahan dan doa penerbangan aman yang paling tepat adalah...", options: ["Thank you for staying at Kaura. Have a safe flight and hope to see you again!", "Goodbye, do not come back.", "Pay your bill now."], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat doa penerbangan aman berikut:", words: ["Have", "a", "safe", "flight", "and", "hope", "to", "see", "you", "again!"], answerText: "Have a safe flight and hope to see you again!" }
                ]
            },
            {
                id: "h8", track: "hosp", code: "Hospitality • 08", shortTitle: "Hospitality Roleplay",
                title: "Hospitality Roleplay Challenges",
                icon: "fa-masks-theater",
                goal: "Gabungkan semua skill pelayanan hotel buat menghadapi situasi nyata di lapangan.",
                wordBank: [
                    { en: "In a hurry", id: "Sedang terburu-buru" },
                    { en: "Safety box", id: "Brankas kamar" },
                    { en: "Radio the team", id: "Hubungi tim lewat HT" },
                    { en: "Noisy / Loud", id: "Berisik / bising" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menenangkan Tamu Panik / Terburu-buru",
                        formula: [
                            { text: "Do not worry, Sir. I will radio", fixed: true },
                            { text: "[our Housekeeping team]", fixed: false },
                            { text: "to bring it right away.", fixed: true }
                        ],
                        tip: "Berikan kepastian bahwa tim hotel yang akan berlari mengurusnya, tamu cukup menunggu.",
                        exampleEn: "Do not worry, Sir. I will radio our Housekeeping team to bring it down right away.",
                        exampleId: "Jangan khawatir, Pak. Saya akan hubungi tim Housekeeping lewat HT untuk membawanya turun sekarang juga."
                    }
                ],
                keyPhrases: [
                    { situation: "Menenangkan tamu panik", en: "Do not worry, Sir. Please wait here by the taxi. I will radio our team right away.", id: "Jangan khawatir, Pak. Silakan tunggu di dekat taksi. Saya akan hubungi tim kami lewat HT sekarang juga." },
                    { situation: "Solusi cepat saat tamu pergi", en: "Let me have our Engineering team check and fix it right away while you are out.", id: "Biar tim Engineering kami periksa dan perbaiki sekarang juga selagi Anda keluar." }
                ],
                quickResponses: [
                    {
                        guest: "Tamu panik: \"Oh no! I left my passport inside the safety box in Room 302!\"",
                        staff: "Do not worry, Sir. Please wait here. I will radio our team to bring it down right away.",
                        id: "Jangan khawatir, Pak. Silakan tunggu di sini. Saya akan hubungi tim lewat HT untuk membawakannya sekarang juga.",
                        formula: [{ text: "Do not worry. Please wait here. I will radio", fixed: true }, { text: "[our Housekeeping team]", fixed: false }, { text: "right away.", fixed: true }],
                        tip: "Jangan biarkan tamu berlari sendiri; koordinasikan langsung lewat HT/radio."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Tindakan terbaik jika tamu terburu-buru sadar paspornya tertinggal di brankas kamar adalah...", options: ["Menyuruh tamu berlari sendiri ke kamar", "Menenangkan tamu dan menghubungi tim via radio/HT untuk membawakannya segera", "Menyuruh taksi berangkat dulu"], answer: 1 },
                    { type: "mcq", question: "Frasa \"I am in a hurry\" berarti...", options: ["Saya sedang terburu-buru", "Saya sedang santai", "Saya sedang bingung"], answer: 0 },
                    { type: "mcq", question: "Istilah \"Safety box\" di kamar berfungsi untuk...", options: ["Menyimpan pakaian kotor", "Menyimpan paspor dan barang berharga", "Menyimpan makanan"], answer: 1 },
                    { type: "wordbank", question: "Susun kalimat menenangkan tamu berikut:", words: ["Do", "not", "worry,", "Sir.", "I", "will", "radio", "our", "team", "right", "away."], answerText: "Do not worry, Sir. I will radio our team right away." }
                ]
            },


            // ================= TAHAP 1: ENGLISH KICKSTART (1-11) =================
            {
                id: 1, track: "lvl1", code: "Module 01", shortTitle: "Warm Greetings",
                title: "Warm Greetings: Menyapa, Berkenalan & Berpamitan dengan Ramah",
                icon: "fa-hand-wave",
                goal: "Mampu menyapa orang lain sesuai waktu, memperkenalkan nama dan asal dengan percaya diri, serta berpamitan dengan sopan.",
                wordBank: [
                    { en: "Hello / Hi", id: "Halo / Hai" },
                    { en: "Good morning", id: "Selamat pagi" },
                    { en: "Good afternoon", id: "Selamat siang / sore" },
                    { en: "Good evening", id: "Selamat petang / malam (sapaan)" },
                    { en: "Good night", id: "Selamat malam (berpisah / mau tidur)" },
                    { en: "My name is / I am", id: "Nama saya / Saya adalah" },
                    { en: "Nice to meet you / Pleased to meet you", id: "Senang bertemu dengan Anda" },
                    { en: "Goodbye / See you later / Take care", id: "Selamat tinggal / Sampai jumpa / Hati-hati" }
                ],
                sentenceBuilder: [
                    {
                        title: "Memperkenalkan Nama & Asal",
                        formula: [
                            { text: "Hi, my name is", fixed: true },
                            { text: "[Nama]", fixed: false },
                            { text: "I am from", fixed: true },
                            { text: "[Kota / Daerah]", fixed: false }
                        ],
                        tip: "Gunakan 'I am from' diikuti nama kota atau daerah asalmu.",
                        exampleEn: "Hi, my name is Alex. I am from Bali.",
                        exampleId: "Hai, nama saya Alex. Saya berasal dari Bali."
                    }
                ],
                keyPhrases: [
                    { situation: "Menyapa pagi", en: "Good morning! How are you today?", id: "Selamat pagi! Apa kabar hari ini?" },
                    { situation: "Memperkenalkan nama", en: "Hi, my name is Alex.", id: "Hai, nama saya Alex." },
                    { situation: "Menyebutkan asal", en: "I am from Bali.", id: "Saya berasal dari Bali." },
                    { situation: "Merespons perkenalan", en: "Nice to meet you!", id: "Senang bertemu dengan Anda!" },
                    { situation: "Berpamitan sopan", en: "Have a nice day! See you later.", id: "Semoga harinya menyenangkan! Sampai jumpa nanti." }
                ],
                quickResponses: [
                    {
                        guest: "Orang lain berkata: \"Nice to meet you!\"",
                        staff: "Nice to meet you too! How are you today?",
                        id: "Senang bertemu dengan Anda juga! Apa kabar hari ini?",
                        formula: [{ text: "Nice to meet you too!", fixed: true }, { text: "[Sapaan lanjutan]", fixed: false }],
                        tip: "Tambahkan kata 'too' (juga) di akhir kalimat."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Ucapan selamat malam saat berpisah untuk tidur adalah...", options: ["Good evening", "Good night", "Good afternoon"], answer: 1 },
                    { type: "mcq", question: "Bagaimana cara merespons ucapan \"Nice to meet you\"?", options: ["Nice to meet you too!", "I am fine", "Goodbye"], answer: 0 },
                    { type: "mcq", question: "Manakah sapaan yang tepat digunakan pada pukul 09.00 pagi?", options: ["Good morning", "Good afternoon", "Good evening"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat perkenalan diri berikut:", words: ["Hi,", "my", "name", "is", "Alex.", "I", "am", "from", "Bali."], answerText: "Hi, my name is Alex. I am from Bali." }
                ]
            },
            {
                id: 2, track: "lvl1", code: "Module 02", shortTitle: "To Be Mastery",
                title: "To Be Mastery: Pakai 'Am, Is, Are' dengan Mudah",
                icon: "fa-equals",
                goal: "Menggunakan am, is, are untuk menjelaskan identitas, profesi, lokasi, dan perasaan tanpa kata kerja tindakan.",
                wordBank: [
                    { en: "I am", id: "Saya adalah / berada" },
                    { en: "You are / We are / They are", id: "Kamu / Kami / Mereka adalah" },
                    { en: "He is / She is / It is", id: "Dia (lk / pr / benda) adalah" },
                    { en: "Am not / Is not / Are not", id: "Bentuk negatif (bukan / tidak)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Kalimat Positif, Negatif & Tanya Tanpa Kata Kerja",
                        formula: [
                            { text: "[Subjek]", fixed: false },
                            { text: "am / is / are", fixed: true },
                            { text: "[Profesi / Sifat / Lokasi]", fixed: false }
                        ],
                        tip: "Untuk kalimat tanya, cukup tukar posisi 'Am/Is/Are' ke depan subjek.",
                        exampleEn: "She is a receptionist.",
                        exampleId: "Dia seorang resepsionis."
                    }
                ],
                keyPhrases: [
                    { situation: "Positif (+) — Tunggal", en: "She is a receptionist.", id: "Dia seorang resepsionis." },
                    { situation: "Positif (+) — Jamak", en: "We are ready.", id: "Kami siap." },
                    { situation: "Negatif (-) — Tunggal", en: "I am not tired.", id: "Saya tidak lelah." },
                    { situation: "Negatif (-) — Jamak", en: "They are not here.", id: "Mereka tidak di sini." },
                    { situation: "Tanya (?) — Jamak", en: "Are you busy?", id: "Apakah kamu sibuk?" },
                    { situation: "Tanya (?) — Tunggal", en: "Is he from Australia?", id: "Apakah dia dari Australia?" }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Are you busy right now?\"",
                        staff: "No, I am not busy. How can I help you?",
                        id: "Tidak, saya tidak sibuk. Ada yang bisa saya bantu?",
                        formula: [{ text: "No, I am not", fixed: true }, { text: "[Kata Sifat]", fixed: false }],
                        tip: "Gunakan 'I am not' untuk menjawab negatif."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "My parents _____ in Ubud right now.", options: ["is", "am", "are"], answer: 2 },
                    { type: "mcq", question: "_____ your brother a student?", options: ["Is", "Are", "Am"], answer: 0 },
                    { type: "mcq", question: "I _____ very happy to meet you today.", options: ["am", "is", "are"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat tanya menggunakan To Be berikut:", words: ["Is", "he", "from", "Australia?"], answerText: "Is he from Australia?" }
                ]
            },
            {
                id: 3, track: "lvl1", code: "Module 03", shortTitle: "Action & Existence",
                title: "Action & Existence: Rahasia Do/Does & There Is/Are",
                icon: "fa-list-ol",
                goal: "Menguasai kata ganti orang, penambahan akhiran -s/-es pada kata kerja, kata bantu tanya do/does, serta menyatakan keberadaan benda.",
                wordBank: [
                    { en: "Work / Works", id: "Bekerja (+s khusus untuk He, She, It)" },
                    { en: "Go / Goes", id: "Pergi (+es khusus untuk He, She, It)" },
                    { en: "Do / Do not", id: "Kata bantu tanya & negatif (I, You, We, They)" },
                    { en: "Does / Does not", id: "Kata bantu tanya & negatif (He, She, It)" },
                    { en: "There is", id: "Ada (untuk 1 benda tunggal)" },
                    { en: "There are", id: "Ada (untuk 2+ benda jamak)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menyatakan Keberadaan Benda",
                        formula: [
                            { text: "There is / There are", fixed: true },
                            { text: "[Jumlah & Nama Benda]", fixed: false }
                        ],
                        tip: "Pakai 'There is' jika bendanya cuma satu, dan 'There are' jika lebih dari satu.",
                        exampleEn: "There is a swimming pool.",
                        exampleId: "Ada satu kolam renang."
                    }
                ],
                keyPhrases: [
                    { situation: "Kata kerja orang ketiga (1)", en: "She works in a hotel.", id: "Dia bekerja di hotel." },
                    { situation: "Kata kerja orang ketiga (2)", en: "He speaks English.", id: "Dia berbicara bahasa Inggris." },
                    { situation: "Bertanya dengan Do", en: "Do you like coffee?", id: "Apakah kamu suka kopi?" },
                    { situation: "Bertanya dengan Does", en: "Does she live here?", id: "Apakah dia tinggal di sini?" },
                    { situation: "Keberadaan benda tunggal", en: "There is a pool.", id: "Ada satu kolam renang." },
                    { situation: "Keberadaan benda jamak", en: "There are two towels.", id: "Ada dua handuk." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Are there any extra pillows in the room?\"",
                        staff: "Yes, there are two extra pillows inside the wardrobe.",
                        id: "Ya, ada dua bantal tambahan di dalam lemari pakaian.",
                        formula: [{ text: "Yes, there are", fixed: true }, { text: "[Jumlah & Benda]", fixed: false }],
                        tip: "Jawab pertanyaan 'Are there...' dengan 'Yes, there are...'."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "_____ there any extra pillows in the room?", options: ["Is", "Are", "Does"], answer: 1 },
                    { type: "mcq", question: "My father _____ in Denpasar every day.", options: ["work", "works", "working"], answer: 1 },
                    { type: "mcq", question: "_____ she speak English fluently?", options: ["Does", "Do", "Is"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat keberadaan benda berikut:", words: ["There", "is", "a", "big", "swimming", "pool."], answerText: "There is a big swimming pool." }
                ]
            },
            {
                id: 4, track: "lvl1", code: "Module 04", shortTitle: "Everyday Routines",
                title: "Everyday Routines: Kebiasaan Harian & Menunjuk Benda",
                icon: "fa-repeat",
                goal: "Menceritakan fakta dan kebiasaan sehari-hari, mengubah kata benda tunggal menjadi jamak, serta menunjuk benda dekat atau jauh.",
                wordBank: [
                    { en: "Always / Usually / Often", id: "Selalu / Biasanya / Sering" },
                    { en: "Sometimes / Never", id: "Kadang-kadang / Tidak pernah" },
                    { en: "This / These", id: "Ini (tunggal) / Ini (jamak) — benda dekat" },
                    { en: "That / Those", id: "Itu (tunggal) / Itu (jamak) — benda jauh" },
                    { en: "Child / Children", id: "Anak (tunggal) / Anak-anak (jamak)" },
                    { en: "Person / People", id: "Orang (tunggal) / Orang-orang (jamak)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menunjuk Benda Dekat vs Jauh",
                        formula: [
                            { text: "This / That is", fixed: true },
                            { text: "[1 Benda]", fixed: false },
                            { text: "/ These / Those are", fixed: true },
                            { text: "[Banyak Benda]", fixed: false }
                        ],
                        tip: "Dekat = This (1), These (banyak). Jauh = That (1), Those (banyak).",
                        exampleEn: "This is my room key.",
                        exampleId: "Ini kunci kamar saya."
                    }
                ],
                keyPhrases: [
                    { situation: "Kebiasaan harian", en: "I always drink water in the morning.", id: "Saya selalu minum air di pagi hari." },
                    { situation: "Menunjuk 1 benda dekat", en: "This is my key.", id: "Ini kunci saya." },
                    { situation: "Menunjuk banyak benda dekat", en: "These are your bags.", id: "Ini adalah tas-tas Anda." },
                    { situation: "Menunjuk 1 benda jauh", en: "That is the lobby.", id: "Itu adalah lobi." },
                    { situation: "Menunjuk banyak benda jauh", en: "Those are our rooms.", id: "Itu adalah kamar-kamar kami." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Which one is the lobby?\"",
                        staff: "That building over there is the lobby.",
                        id: "Bangunan yang di sebelah sana itu adalah lobinya.",
                        formula: [{ text: "That", fixed: true }, { text: "[Nama Tempat]", fixed: false }, { text: "is over there.", fixed: true }],
                        tip: "Gunakan 'That' karena lokasinya berada agak jauh."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Look at _____ birds in the sky! (jauh dan banyak)", options: ["this", "that", "those"], answer: 2 },
                    { type: "mcq", question: "Bentuk jamak dari kata \"Person\" adalah...", options: ["Persons", "People", "Peoples"], answer: 1 },
                    { type: "mcq", question: "_____ book in my hand is very interesting. (dekat dan tunggal)", options: ["This", "These", "Those"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat kebiasaan harian berikut:", words: ["I", "always", "drink", "water", "in", "the", "morning."], answerText: "I always drink water in the morning." }
                ]
            },
            {
                id: 5, track: "lvl1", code: "Module 05", shortTitle: "Family Circle",
                title: "Family Circle: Cerita Keluarga & Kerabat Dekat",
                icon: "fa-people-roof",
                goal: "Mengenalkan anggota keluarga dan memahami kosakata hubungan kekerabatan.",
                wordBank: [
                    { en: "Parents", id: "Orang tua" },
                    { en: "Father / Mother", id: "Ayah / Ibu" },
                    { en: "Brother / Sister", id: "Saudara laki-laki / Saudara perempuan" },
                    { en: "Siblings", id: "Saudara kandung (umum)" },
                    { en: "Husband / Wife", id: "Suami / Istri" },
                    { en: "Son / Daughter", id: "Anak laki-laki / Anak perempuan" },
                    { en: "Uncle / Aunt / Cousin", id: "Paman / Bibi / Sepupu" },
                    { en: "Nephew / Niece", id: "Keponakan laki-laki / Keponakan perempuan" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menceritakan Jumlah Anggota Keluarga",
                        formula: [
                            { text: "I have", fixed: true },
                            { text: "[Jumlah & Anggota Keluarga]", fixed: false }
                        ],
                        tip: "Gunakan 'I have...' untuk menyebutkan saudara atau anak yang kamu miliki.",
                        exampleEn: "I am married and I have two kids.",
                        exampleId: "Saya sudah menikah dan punya dua anak."
                    }
                ],
                keyPhrases: [
                    { situation: "Menanyakan saudara", en: "Do you have any brothers or sisters?", id: "Apakah kamu punya saudara laki-laki atau perempuan?" },
                    { situation: "Menanyakan jumlah saudara", en: "How many siblings do you have?", id: "Berapa banyak saudara kandung yang kamu punya?" },
                    { situation: "Menjelaskan status menikah", en: "I am married.", id: "Saya sudah menikah." },
                    { situation: "Menyebutkan jumlah anak", en: "I have two kids.", id: "Saya punya dua anak." },
                    { situation: "Menceritakan orang tua", en: "My parents live in Bali.", id: "Orang tua saya tinggal di Bali." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Do you have any brothers or sisters?\"",
                        staff: "Yes, I have one older brother and one younger sister.",
                        id: "Ya, saya punya satu kakak laki-laki dan satu adik perempuan.",
                        formula: [{ text: "Yes, I have", fixed: true }, { text: "[Jumlah & Saudara]", fixed: false }],
                        tip: "Tambahkan 'older' (kakak) atau 'younger' (adik) agar lebih jelas."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Anak perempuan dari saudara laki-laki kita disebut...", options: ["Cousin", "Niece", "Aunt"], answer: 1 },
                    { type: "mcq", question: "Anak laki-laki dari saudara perempuan kita disebut...", options: ["Nephew", "Uncle", "Brother"], answer: 0 },
                    { type: "mcq", question: "Kata untuk menyebut saudara kandung secara umum adalah...", options: ["Siblings", "Parents", "Cousins"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat tentang keluarga berikut:", words: ["I", "am", "married", "and", "I", "have", "two", "kids."], answerText: "I am married and I have two kids." }
                ]
            },
            {
                id: 6, track: "lvl1", code: "Module 06", shortTitle: "Whose Is It?",
                title: "Whose Is It? Cara Tepat Menyatakan Kepemilikan",
                icon: "fa-key",
                goal: "Menyatakan kepemilikan barang menggunakan my, your, his, her, our, their serta tanda petik 's.",
                wordBank: [
                    { en: "My / Mine", id: "Milik saya (my + benda / mine berdiri sendiri)" },
                    { en: "Your / Yours", id: "Milik kamu / Anda" },
                    { en: "His / Her / Hers", id: "Milik dia laki-laki / perempuan" },
                    { en: "Our / Ours", id: "Milik kami" },
                    { en: "Their / Theirs", id: "Milik mereka" },
                    { en: "The guest's passport", id: "Paspor milik tamu (tanda 's = milik)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Membedakan 'My' dan 'Mine'",
                        formula: [
                            { text: "This is my", fixed: true },
                            { text: "[Nama Benda]", fixed: false },
                            { text: "= This", fixed: true },
                            { text: "[Nama Benda]", fixed: false },
                            { text: "is mine.", fixed: true }
                        ],
                        tip: "'My/Your/Her' selalu diikuti benda. 'Mine/Yours/Hers' ditaruh di akhir tanpa benda.",
                        exampleEn: "Whose bag is this? Yes, it is mine.",
                        exampleId: "Tas milik siapa ini? Ya, itu milik saya."
                    }
                ],
                keyPhrases: [
                    { situation: "Menanyakan pemilik (1)", en: "Whose bag is this?", id: "Tas milik siapa ini?" },
                    { situation: "Menanyakan pemilik (2)", en: "Is this yours?", id: "Apakah ini milik Anda?" },
                    { situation: "Menjawab milik sendiri", en: "Yes, it is mine.", id: "Ya, itu milik saya." },
                    { situation: "Menjawab milik orang lain", en: "No, that is her bag.", id: "Bukan, itu tas miliknya (pr)." },
                    { situation: "Kepemilikan dengan tanda ('s)", en: "This is the guest's passport.", id: "Ini adalah paspor milik tamu." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Excuse me, is this your phone?\"",
                        staff: "Oh yes, thank you! That phone is mine.",
                        id: "Oh ya, terima kasih! Ponsel itu milik saya.",
                        formula: [{ text: "Yes, that", fixed: true }, { text: "[Nama Benda]", fixed: false }, { text: "is mine.", fixed: true }],
                        tip: "Gunakan 'mine' di akhir kalimat."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Excuse me, Sir. You forgot _____ phone on the table.", options: ["your", "yours", "you"], answer: 0 },
                    { type: "mcq", question: "This red car belongs to Sarah. It is _____.", options: ["hers", "her", "she"], answer: 0 },
                    { type: "mcq", question: "We have lived here for five years. This house is _____.", options: ["ours", "our", "we"], answer: 0 },
                    { type: "wordbank", question: "Susun pertanyaan menanyakan pemilik barang:", words: ["Whose", "bag", "is", "this?", "Is", "this", "yours?"], answerText: "Whose bag is this? Is this yours?" }
                ]
            },
            {
                id: 7, track: "lvl1", code: "Module 07", shortTitle: "Article Rules",
                title: "Article Rules: Kapan Pakai A, An, dan The?",
                icon: "fa-font",
                goal: "Menentukan kapan memakai kata sandang umum (a/an) dan kata sandang spesifik (the).",
                wordBank: [
                    { en: "A (konsonan)", id: "Sebuah (bunyi konsonan: a towel, a car, a university)" },
                    { en: "An (vokal)", id: "Sebuah (bunyi vokal a,i,u,e,o: an apple, an umbrella, an hour)" },
                    { en: "The (spesifik)", id: "Itu / tersebut (benda sudah jelas: the lobby, the sun)" },
                    { en: "An organic farm", id: "Sebuah kebun organik (bunyi vokal)" },
                    { en: "The ocean view", id: "Pemandangan laut (sudah jelas yang dimaksud)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Pola Umum ke Spesifik (A/An → The)",
                        formula: [
                            { text: "I see a", fixed: true },
                            { text: "[Benda Pertama Kali]", fixed: false },
                            { text: ". The", fixed: true },
                            { text: "[Benda Sama]", fixed: false },
                            { text: "is blue.", fixed: true }
                        ],
                        tip: "Saat disebut pertama kali pakai 'a/an'. Saat disebut kedua kalinya pakai 'the'.",
                        exampleEn: "I see a taxi outside. The taxi is blue.",
                        exampleId: "Saya lihat sebuah taksi di luar. Taksi itu berwarna biru."
                    }
                ],
                keyPhrases: [
                    { situation: "Umum ke Spesifik", en: "I see a taxi outside. The taxi is blue.", id: "Saya lihat sebuah taksi di luar. Taksi itu berwarna biru." },
                    { situation: "Bunyi Vokal", en: "Please take an umbrella, it is raining in Manggis.", id: "Silakan ambil payung, sedang hujan di Manggis." },
                    { situation: "Tempat Spesifik di Retreat", en: "Breakfast is served at the restaurant overlooking the valley.", id: "Sarapan disajikan di restoran yang menghadap lembah." },
                    { situation: "Menawarkan Buah Lokal", en: "Would you like an orange or a banana from our village garden?", id: "Apakah Anda mau jeruk atau pisang dari kebun desa kami?" }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"How far is the airport from Manggis?\"",
                        staff: "It is about an hour and a half by car.",
                        id: "Sekitar satu setengah jam perjalanan dengan mobil.",
                        formula: [{ text: "It is about an hour", fixed: true }, { text: "[by car / on foot]", fixed: false }],
                        tip: "Gunakan 'an hour' karena diawali bunyi vokal."
                    },
                    {
                        guest: "Pertanyaan: \"Where can we see the sunrise?\"",
                        staff: "You can walk to the east terrace to see the sun rise over the sea.",
                        id: "Anda bisa berjalan ke teras timur untuk melihat matahari terbit di atas laut.",
                        formula: [{ text: "You can go to the", fixed: true }, { text: "[Lokasi Spesifik]", fixed: false }],
                        tip: "Gunakan 'the' untuk benda alam yang hanya ada satu seperti 'the sun' dan 'the sea'."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "The airport is about _____ hour from here.", options: ["a", "an", "the"], answer: 1 },
                    { type: "mcq", question: "We visited _____ organic farm in Manggis yesterday.", options: ["a", "an", "the"], answer: 1 },
                    { type: "mcq", audio: true, audioText: "Look at the sun! It is so bright over the ocean today.", question: "Dengarkan audio: Kata sandang apa yang dipakai sebelum kata 'sun' dan 'ocean'?", options: ["the", "a", "an"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat dengan kata sandang 'an':", words: ["Please", "take", "an", "umbrella,", "it", "is", "raining."], answerText: "Please take an umbrella, it is raining." }
                ]
            },
            {
                id: 8, track: "lvl1", code: "Module 08", shortTitle: "Describing Things",
                title: "Describing Things: Menggambarkan Ciri Benda & Suasana",
                icon: "fa-palette",
                goal: "Mendeskripsikan sifat benda/orang dengan urutan kata yang benar (Kata Sifat selalu di depan Kata Benda).",
                wordBank: [
                    { en: "Big / Large / Spacious", id: "Besar / Luas" },
                    { en: "Small / Tiny", id: "Kecil / Mungil" },
                    { en: "Clean / Dirty", id: "Bersih / Kotor" },
                    { en: "Hot / Cold / Warm", id: "Panas / Dingin / Hangat" },
                    { en: "Expensive / Cheap", id: "Mahal / Murah" },
                    { en: "Friendly / Polite", id: "Ramah / Sopan" },
                    { en: "Peaceful / Quiet", id: "Damai / Tenang" }
                ],
                sentenceBuilder: [
                    {
                        title: "Urutan Kata Sifat + Kata Benda",
                        formula: [
                            { text: "A +", fixed: true },
                            { text: "[Ukuran]", fixed: false },
                            { text: "+", fixed: true },
                            { text: "[Warna]", fixed: false },
                            { text: "+", fixed: true },
                            { text: "[Kata Benda]", fixed: false }
                        ],
                        tip: "Berbeda dengan bahasa Indonesia, di bahasa Inggris kata sifat selalu ditaruh SEBELUM kata benda.",
                        exampleEn: "A small black bag. A clean white towel.",
                        exampleId: "Sebuah tas hitam kecil. Handuk putih yang bersih."
                    }
                ],
                keyPhrases: [
                    { situation: "Sifat + Benda (1)", en: "A clean and peaceful pavilion.", id: "Paviliun yang bersih dan tenang." },
                    { situation: "Sifat + Benda (2)", en: "Friendly local villagers.", id: "Warga desa setempat yang ramah." },
                    { situation: "Ukuran + Warna + Benda", en: "A small black leather bag.", id: "Sebuah tas kulit hitam kecil." },
                    { situation: "Menggambarkan Kuliner", en: "Fresh tropical fruit and warm ginger tea.", id: "Buah tropis segar dan teh jahe hangat." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"What does your lost bag look like?\"",
                        staff: "It is a small black bag with a red tag.",
                        id: "Tas hitam kecil dengan gantungan merah.",
                        formula: [{ text: "It is a", fixed: true }, { text: "[Ukuran + Warna + Benda]", fixed: false }],
                        tip: "Sebutkan ukuran dulu, baru warna, lalu nama bendanya."
                    },
                    {
                        guest: "Tamu memuji suasana: \"This village is so quiet!\"",
                        staff: "Yes, Manggis is a very peaceful and green village.",
                        id: "Ya, Manggis adalah desa yang sangat damai dan hijau.",
                        formula: [{ text: "It is a very", fixed: true }, { text: "[Kata Sifat 1 + and + Kata Sifat 2]", fixed: false }, { text: "place.", fixed: true }],
                        tip: "Gabungkan dua kata sifat positif dengan 'and'."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Terjemahan yang benar untuk \"handuk putih yang bersih\" adalah...", options: ["Towel white clean", "Clean white towel", "White towel clean"], answer: 1 },
                    { type: "mcq", question: "Lawan kata (Opposite) dari \"Expensive\" adalah...", options: ["Cheap", "Clean", "Small"], answer: 0 },
                    { type: "mcq", question: "Manakah kalimat yang susunannya BENAR?", options: ["We serve fresh organic vegetables.", "We serve vegetables organic fresh.", "We serve organic vegetables fresh."], answer: 0 },
                    { type: "wordbank", question: "Susun frasa deskripsi benda berikut:", words: ["It", "is", "a", "small", "black", "bag."], answerText: "It is a small black bag." }
                ]
            },
            {
                id: 9, track: "lvl1", code: "Module 09", shortTitle: "Asking Questions",
                title: "Asking Questions: Cara Bertanya Jelas dengan 5W + 1H",
                icon: "fa-circle-question",
                goal: "Mengajukan berbagai jenis pertanyaan informasi (5W + 1H) secara akurat.",
                wordBank: [
                    { en: "Who / Whose", id: "Siapa / Milik siapa" },
                    { en: "What / Which", id: "Apa / Yang mana (pilihan)" },
                    { en: "When / What time", id: "Kapan / Jam berapa" },
                    { en: "Where", id: "Di mana / Ke mana (tempat)" },
                    { en: "Why", id: "Mengapa (dijawab dengan Because...)" },
                    { en: "How much / How many", id: "Berapa harga / Berapa jumlah" },
                    { en: "How long / How far", id: "Berapa lama / Berapa jauh" }
                ],
                sentenceBuilder: [
                    {
                        title: "Membuat Kalimat Tanya Informasi",
                        formula: [
                            { text: "[5W + 1H]", fixed: false },
                            { text: "+ is / are / do / did +", fixed: true },
                            { text: "[Subjek & Keterangan]", fixed: false }
                        ],
                        tip: "Taruh kata tanya (Where, When, How much) paling depan sebelum kata bantu.",
                        exampleEn: "Where is the swimming pool? How much is this?",
                        exampleId: "Di mana kolam renangnya? Berapa harga ini?"
                    }
                ],
                keyPhrases: [
                    { situation: "Menanyakan lokasi", en: "Where did you last see your phone?", id: "Di mana terakhir kali Anda melihat ponsel Anda?" },
                    { situation: "Menanyakan waktu", en: "When are you checking out?", id: "Kapan Anda akan check-out?" },
                    { situation: "Menanyakan harga di pasar", en: "How much is a kilo of mangosteen?", id: "Berapa harga satu kilo buah manggis?" },
                    { situation: "Menanyakan durasi perjalanan", en: "How long does it take to walk to the village temple?", id: "Berapa lama waktu berjalan kaki ke pura desa?" }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Why is the village road closed this morning?\"",
                        staff: "Because there is a traditional Balinese ceremony right now.",
                        id: "Karena sedang ada upacara adat Bali sekarang.",
                        formula: [{ text: "Because", fixed: true }, { text: "[Alasan / Penyebab]", fixed: false }],
                        tip: "Pertanyaan 'Why' selalu dijawab dengan kata 'Because...'."
                    },
                    {
                        guest: "Pertanyaan: \"How far is Virgin Beach from here?\"",
                        staff: "It is only 15 minutes away by scooter or car.",
                        id: "Hanya sekitar 15 menit dari sini naik motor atau mobil.",
                        formula: [{ text: "It is about", fixed: true }, { text: "[Durasi / Jarak]", fixed: false }, { text: "from here.", fixed: true }],
                        tip: "Jawab pertanyaan 'How far' dengan estimasi waktu tempuh yang mudah dibayangkan tamu."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "_____ is the swimming pool? — It is next to the restaurant.", options: ["When", "Where", "Who"], answer: 1 },
                    { type: "mcq", question: "_____ does it take to reach Padang Bai harbor? — About 20 minutes.", options: ["How long", "How many", "Who"], answer: 0 },
                    { type: "mcq", audio: true, audioText: "How much is a bottle of coconut water at the local market?", question: "Dengarkan audio: Apa yang sedang ditanyakan pembicara?", options: ["Harga air kelapa", "Lokasi pasar lokal", "Jam buka pasar"], answer: 0 },
                    { type: "wordbank", question: "Susun pertanyaan menanyakan waktu check-out:", words: ["When", "are", "you", "checking", "out?"], answerText: "When are you checking out?" }
                ]
            },
            {
                id: 10, track: "lvl1", code: "Module 10", shortTitle: "Polite Permissions",
                title: "Polite Permissions: Minta Izin & Arahan yang Sopan",
                icon: "fa-hand-holding-heart",
                goal: "Menyatakan kemampuan, meminta izin/bantuan secara sopan, serta memberikan instruksi atau larangan singkat.",
                wordBank: [
                    { en: "Can / May", id: "Bisa / boleh (+ kata kerja dasar V1)" },
                    { en: "Cannot / May not", id: "Tidak bisa / tidak boleh" },
                    { en: "Please", id: "Tolong / silakan (memperhalus perintah)" },
                    { en: "Please do not", id: "Mohon jangan (larangan sopan)" },
                    { en: "Take off your shoes", id: "Lepas alas kaki Anda" }
                ],
                sentenceBuilder: [
                    {
                        title: "Memperhalus Perintah & Larangan",
                        formula: [
                            { text: "Please (do not) +", fixed: true },
                            { text: "[Kata Kerja Dasar / V1]", fixed: false }
                        ],
                        tip: "Tambahkan 'Please' di awal agar perintah terdengar ramah dan sopan.",
                        exampleEn: "Please have a seat. Please do not park in this area.",
                        exampleId: "Silakan duduk. Mohon jangan parkir di area ini."
                    }
                ],
                keyPhrases: [
                    { situation: "Menawarkan bantuan", en: "Can I help you with your luggage?", id: "Bisa saya bantu dengan koper Anda?" },
                    { situation: "Instruksi sopan di lobi", en: "Please have a seat and enjoy your welcome drink.", id: "Silakan duduk dan nikmati minuman selamat datang Anda." },
                    { situation: "Aturan masuk rumah / pura", en: "Please take off your shoes before entering.", id: "Mohon lepas alas kaki Anda sebelum masuk." },
                    { situation: "Larangan sopan", en: "Please do not feed the monkeys near the hill.", id: "Mohon jangan memberi makan monyet di dekat bukit." }
                ],
                quickResponses: [
                    {
                        guest: "Permintaan: \"Can I smoke on this balcony?\"",
                        staff: "I am sorry, you cannot smoke here. Please use the garden area.",
                        id: "Maaf, Anda tidak boleh merokok di sini. Silakan gunakan area taman.",
                        formula: [{ text: "I am sorry, you cannot", fixed: true }, { text: "[Tindakan]", fixed: false }],
                        tip: "Awali penolakan dengan 'I am sorry' agar tetap sopan."
                    },
                    {
                        guest: "Tamu bertanya: \"May I take photos inside the village temple?\"",
                        staff: "Yes, you may take photos from the outer courtyard, please do not disturb the prayer.",
                        id: "Ya, Anda boleh mengambil foto dari halaman luar, mohon tidak mengganggu jalannya persembahyangan.",
                        formula: [{ text: "Yes, you may", fixed: true }, { text: "[Tindakan]", fixed: false }, { text: ", please do not", fixed: true }, { text: "[Batasan]", fixed: false }],
                        tip: "Berikan izin disertai batasan sopan agar etika lokal tetap terjaga."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "I am sorry, you _____ bring durian into the hotel room.", options: ["can", "cannot", "please"], answer: 1 },
                    { type: "mcq", question: "_____ I borrow a sarong for the temple visit?", options: ["May", "Do not", "Are not"], answer: 0 },
                    { type: "mcq", question: "Please _____ step on the Canang Sari offerings on the ground.", options: ["do not", "can", "are"], answer: 0 },
                    { type: "wordbank", question: "Susun tawaran bantuan sopan berikut:", words: ["Can", "I", "help", "you", "with", "your", "luggage?"], answerText: "Can I help you with your luggage?" }
                ]
            },
            {
                id: 11, track: "lvl1", code: "Module 11", shortTitle: "In, On & At",
                title: "In, On & At: Panduan Praktis Waktu dan Lokasi",
                icon: "fa-location-dot",
                goal: "Memahami aturan dasar penggunaan in, on, at untuk menunjukkan posisi benda dan keterangan waktu.",
                wordBank: [
                    { en: "In (tempat/waktu luas)", id: "Di dalam ruangan/kota (in Manggis, in Bali) & bulan/tahun (in July)" },
                    { en: "On (permukaan/hari)", id: "Di atas permukaan/jalan (on the table) & hari/tanggal (on Monday)" },
                    { en: "At (titik/jam spesifik)", id: "Titik lokasi (at the lobby) & jam tepat (at 7 AM)" },
                    { en: "In the morning / afternoon", id: "Pada pagi / siang hari (pengecualian waktu pakai 'in')" }
                ],
                sentenceBuilder: [
                    {
                        title: "Segitiga Preposisi In → On → At",
                        formula: [
                            { text: "In", fixed: true },
                            { text: "[Kota / Bulan]", fixed: false },
                            { text: "• On", fixed: true },
                            { text: "[Jalan / Hari]", fixed: false },
                            { text: "• At", fixed: true },
                            { text: "[Titik / Jam]", fixed: false }
                        ],
                        tip: "Makin spesifik lokasi atau waktunya, gunakan 'at'.",
                        exampleEn: "We will arrive on Friday at 2 PM.",
                        exampleId: "Kami akan tiba pada hari Jumat jam 2 siang."
                    }
                ],
                keyPhrases: [
                    { situation: "Preposisi IN (wilayah)", en: "Kaura is located in Manggis, East Bali.", id: "Kaura berlokasi di Manggis, Bali Timur." },
                    { situation: "Preposisi ON (permukaan)", en: "Your room key and welcome letter are on the table.", id: "Kunci kamar dan surat selamat datang Anda ada di atas meja." },
                    { situation: "Preposisi AT (titik lokasi)", en: "The driver is waiting at the main entrance.", id: "Sopir sedang menunggu di pintu masuk utama." },
                    { situation: "Preposisi ON & AT (hari & jam)", en: "Our village cooking class starts on Wednesday at 10 AM.", id: "Kelas memasak desa kami mulai pada hari Rabu jam 10 pagi." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Where is our tour driver waiting?\"",
                        staff: "He is waiting at the lobby right now.",
                        id: "Beliau sedang menunggu di lobi sekarang.",
                        formula: [{ text: "He is waiting at", fixed: true }, { text: "[Titik Lokasi]", fixed: false }],
                        tip: "Gunakan 'at' untuk titik temu seperti 'at the lobby' atau 'at the gate'."
                    },
                    {
                        guest: "Pertanyaan: \"When is the traditional market open?\"",
                        staff: "It is busiest in the morning, especially on Sundays.",
                        id: "Pasar paling ramai di pagi hari, terutama pada hari Minggu.",
                        formula: [{ text: "It is open in the", fixed: true }, { text: "[morning / afternoon]", fixed: false }, { text: "on", fixed: true }, { text: "[Hari]", fixed: false }],
                        tip: "Ingat: 'in the morning', tetapi 'on Sunday'."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Your breakfast starts _____ 7:00 AM _____ the restaurant.", options: ["in / on", "at / in", "on / at"], answer: 1 },
                    { type: "mcq", question: "The cooking class is _____ Monday morning.", options: ["on", "in", "at"], answer: 0 },
                    { type: "mcq", audio: true, audioText: "We arrived in Bali in August and stayed at a quiet retreat.", question: "Dengarkan audio: Preposisi apa yang dipakai sebelum 'August'?", options: ["in", "on", "at"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat informasi jadwal kedatangan berikut:", words: ["We", "will", "arrive", "on", "Friday", "at", "2", "PM."], answerText: "We will arrive on Friday at 2 PM." }
                ]
            },
 // ================= TAHAP 2: EVERYDAY TALK (12-21) =================
            {
                id: 12, track: "lvl2", code: "Module 12", shortTitle: "Telling Time",
                title: "Telling Time: Menyebutkan Jam & Jadwal Kegiatan",
                icon: "fa-clock",
                goal: "Membaca jam dengan benar dan menceritakan jadwal kegiatan dari bangun tidur hingga istirahat malam.",
                wordBank: [
                    { en: "Wake up / Get up", id: "Bangun tidur / Beranjak dari kasur" },
                    { en: "Take a shower", id: "Mandi" },
                    { en: "Have breakfast / lunch / dinner", id: "Sarapan / Makan siang / Makan malam" },
                    { en: "O'clock", id: "Jam tepat (contoh: 7 o'clock = 07:00)" },
                    { en: "Half past", id: "Lewat 30 menit (half past eight = 08:30)" },
                    { en: "Quarter past", id: "Lewat 15 menit (quarter past nine = 09:15)" },
                    { en: "Quarter to", id: "Kurang 15 menit (quarter to eleven = 10:45)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menyebutkan Jam dengan Quarter & Half",
                        formula: [
                            { text: "It is", fixed: true },
                            { text: "[quarter past / half past / quarter to]", fixed: false },
                            { text: "[Angka Jam]", fixed: false }
                        ],
                        tip: "Untuk 'quarter to' (kurang 15 menit), sebutkan angka jam BERIKUTNYA (10:45 = quarter to eleven).",
                        exampleEn: "What time is it now? It is half past eight.",
                        exampleId: "Jam berapa sekarang? Jam setengah sembilan (08:30)."
                    }
                ],
                keyPhrases: [
                    { situation: "Menanyakan jam", en: "What time is it now?", id: "Jam berapa sekarang?" },
                    { situation: "Menyebutkan jam (lewat 30)", en: "It is half past eight.", id: "Sekarang jam setengah sembilan (08:30)." },
                    { situation: "Rutinitas pagi hari", en: "I wake up and take a shower at 6 o'clock.", id: "Saya bangun tidur dan mandi pada jam 6 tepat." },
                    { situation: "Jadwal makan pagi", en: "We usually have breakfast at quarter past seven.", id: "Kami biasanya sarapan pada jam 07:15." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"What time does breakfast start?\"",
                        staff: "Breakfast starts at 7 o'clock in the morning.",
                        id: "Sarapan dimulai pada jam 7 tepat pagi hari.",
                        formula: [{ text: "It starts at", fixed: true }, { text: "[Jam]", fixed: false }],
                        tip: "Selalu pakai preposisi 'at' sebelum menyebutkan jam."
                    },
                    {
                        guest: "Pertanyaan: \"What time is check-out?\"",
                        staff: "Standard check-out time is at 12 noon.",
                        id: "Waktu check-out standar adalah jam 12 siang.",
                        formula: [{ text: "Check-out time is at", fixed: true }, { text: "[Jam]", fixed: false }],
                        tip: "Gunakan '12 noon' untuk jam 12 siang dan '12 midnight' untuk jam 12 malam."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Jam 09:15 dalam bahasa Inggris dibaca...", options: ["Quarter past nine", "Quarter to nine", "Half past nine"], answer: 0 },
                    { type: "mcq", question: "Jam 10:45 dalam bahasa Inggris dibaca...", options: ["Quarter to eleven", "Quarter past ten", "Half past ten"], answer: 0 },
                    { type: "mcq", audio: true, audioText: "Your airport transfer will pick you up at half past eight.", question: "Dengarkan audio: Jam berapa mobil antar-jemput akan datang?", options: ["08:30", "08:15", "07:30"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat jadwal kerja pagi berikut:", words: ["My", "morning", "shift", "starts", "at", "7", "o'clock."], answerText: "My morning shift starts at 7 o'clock." }
                ]
            },
            {
                id: 13, track: "lvl2", code: "Module 13", shortTitle: "Right Now (-ing)",
                title: "Right Now (-ing): Melaporkan Aktivitas yang Sedang Berjalan",
                icon: "fa-spinner",
                goal: "Menjelaskan aktivitas yang sedang berlangsung tepat pada saat berbicara.",
                wordBank: [
                    { en: "Right now / At the moment", id: "Sekarang ini / Pada saat ini" },
                    { en: "Currently", id: "Saat ini" },
                    { en: "Cleaning / Preparing", id: "Sedang membersihkan / Sedang menyiapkan" },
                    { en: "Checking", id: "Sedang memeriksa" },
                    { en: "Waiting", id: "Sedang menunggu" },
                    { en: "Coming", id: "Sedang datang / menuju" }
                ],
                sentenceBuilder: [
                    {
                        title: "Pola Aktivitas yang Sedang Terjadi",
                        formula: [
                            { text: "[Subjek]", fixed: false },
                            { text: "+ am / is / are +", fixed: true },
                            { text: "[Verb-ing]", fixed: false },
                            { text: "right now.", fixed: true }
                        ],
                        tip: "Jangan lupa pasang 'am/is/are' sebelum kata kerja berakhiran '-ing'.",
                        exampleEn: "Our staff is cleaning your room right now.",
                        exampleId: "Staf kami sedang membersihkan kamar Anda sekarang."
                    }
                ],
                keyPhrases: [
                    { situation: "Aktivitas staf (right now)", en: "Our staff is cleaning your pavilion right now.", id: "Staf kami sedang membersihkan paviliun Anda sekarang." },
                    { situation: "Info kedatangan (now)", en: "Your driver is coming to the lobby now.", id: "Sopir Anda sedang menuju ke lobi sekarang." },
                    { situation: "Menanyakan aktivitas (at the moment)", en: "What are you doing at the moment?", id: "Apa yang sedang kamu lakukan saat ini?" },
                    { situation: "Info dapur (currently)", en: "The chef is currently preparing your fresh lunch.", id: "Koki saat ini sedang menyiapkan makan siang segar Anda." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Is our pavilion ready yet?\"",
                        staff: "Our housekeeping team is finishing it right now. Just 5 more minutes.",
                        id: "Tim housekeeping kami sedang menyelesaikannya sekarang. Tinggal 5 menit lagi.",
                        formula: [{ text: "Our team is", fixed: true }, { text: "[Verb-ing]", fixed: false }, { text: "right now.", fixed: true }],
                        tip: "Memberi info progres secara real-time membuat tamu lebih sabar menunggu."
                    },
                    {
                        guest: "Pertanyaan: \"Why is the water pressure low?\"",
                        staff: "Our engineering team is checking the water pump at the moment.",
                        id: "Tim teknisi kami sedang memeriksa pompa air saat ini.",
                        formula: [{ text: "Our team is checking", fixed: true }, { text: "[Nama Alat]", fixed: false }, { text: "at the moment.", fixed: true }],
                        tip: "Gunakan 'is checking' untuk menunjukkan tim sudah langsung bekerja."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Please be quiet, the baby _____ right now.", options: ["sleeps", "is sleeping", "sleeping"], answer: 1 },
                    { type: "mcq", question: "They _____ having breakfast at the restaurant at the moment.", options: ["are", "is", "am"], answer: 0 },
                    { type: "mcq", question: "Look! The chef _____ preparing fresh satay lilit.", options: ["is", "are", "am"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat informasi kedatangan sopir berikut:", words: ["Your", "driver", "is", "coming", "to", "the", "lobby", "now."], answerText: "Your driver is coming to the lobby now." }
                ]
            },
            {
                id: 14, track: "lvl2", code: "Module 14", shortTitle: "Food & Ordering",
                title: "Food & Ordering: Memesan Makanan, Rasa & Tagihan",
                icon: "fa-utensils",
                goal: "Memesan makanan/minuman, menanyakan menu, dan menyampaikan preferensi rasa atau alergi makanan.",
                wordBank: [
                    { en: "Menu / Bill / Order", id: "Daftar menu / Tagihan / Memesan" },
                    { en: "Spicy / Sweet / Salty / Delicious", id: "Pedas / Manis / Asin / Lezat" },
                    { en: "Dine in", id: "Makan di tempat" },
                    { en: "Take away / To go", id: "Bungkus bawa pulang" },
                    { en: "Allergic to / Vegetarian / No ice", id: "Alergi terhadap / Vegetarian / Tanpa es" },
                    { en: "Nut allergy / Gluten-free", id: "Alergi kacang / Bebas gluten" }
                ],
                sentenceBuilder: [
                    {
                        title: "Memesan Makanan dengan Sopan",
                        formula: [
                            { text: "I would like to order", fixed: true },
                            { text: "[Nama Makanan/Minuman]", fixed: false },
                            { text: ", please.", fixed: true }
                        ],
                        tip: "'I would like...' jauh lebih sopan daripada 'I want...' saat memesan di restoran.",
                        exampleEn: "I would like to order fried rice, not spicy please.",
                        exampleId: "Saya mau pesan nasi goreng, tolong tidak pedas."
                    }
                ],
                keyPhrases: [
                    { situation: "Memesan makanan tanpa pedas", en: "I would like to order fried rice, not spicy please.", id: "Saya mau pesan nasi goreng, tolong tidak pedas." },
                    { situation: "Menyampaikan alergi kacang", en: "I am allergic to peanuts. Does this dish have peanut sauce?", id: "Saya alergi kacang. Apakah hidangan ini memakai saus kacang?" },
                    { situation: "Memesan minuman lokal", en: "One fresh young coconut and ginger tea, please.", id: "Satu kelapa muda segar dan teh jahe, tolong." },
                    { situation: "Meminta tagihan restoran", en: "Excuse me, could we have the bill, please?", id: "Permisi, boleh kami minta tagihannya?" }
                ],
                quickResponses: [
                    {
                        guest: "Pelayan bertanya: \"Would you like to dine in or take away?\"",
                        staff: "Dine in, please. And could we have two glasses of water?",
                        id: "Makan di tempat, tolong. Dan boleh kami minta dua gelas air?",
                        formula: [{ text: "Dine in / Take away, please.", fixed: true }],
                        tip: "Jawab singkat lalu tambahkan permintaan tambahan jika ada."
                    },
                    {
                        guest: "Tamu bertanya: \"Is Balinese Sambal Matah very spicy?\"",
                        staff: "It is mildly spicy and very fresh, made with shallots and lemongrass.",
                        id: "Pedasnya sedang dan sangat segar, dibuat dari bawang merah dan serai.",
                        formula: [{ text: "It is", fixed: true }, { text: "[mildly spicy / sweet / savory]", fixed: false }, { text: "and fresh.", fixed: true }],
                        tip: "Jelaskan tingkat rasa dan bahan utamanya agar tamu mudah memilih."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Jika ingin membungkus makanan untuk dibawa pulang, istilah yang dipakai adalah...", options: ["Dine in", "Take away / To go", "Check out"], answer: 1 },
                    { type: "mcq", question: "Bagaimana cara menyampaikan alergi kacang dengan jelas?", options: ["I am allergic to peanuts.", "I am spicy peanuts.", "I have menu peanuts."], answer: 0 },
                    { type: "mcq", audio: true, audioText: "Could I have a glass of fresh orange juice with no ice, please?", question: "Dengarkan audio: Minuman apa yang dipesan?", options: ["Jus jeruk tanpa es", "Teh hangat dengan gula", "Kopi hitam dingin"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat sopan meminta tagihan restoran:", words: ["Excuse", "me,", "could", "we", "have", "the", "bill,", "please?"], answerText: "Excuse me, could we have the bill, please?" }
                ]
            },
            {
                id: 15, track: "lvl2", code: "Module 15", shortTitle: "Shopping & Sizes",
                title: "Shopping & Sizes: Cek Harga, Ukuran & Pembayaran",
                icon: "fa-bag-shopping",
                goal: "Menanyakan harga, ukuran pakaian, mencoba baju di kamar pas, dan melakukan transaksi pembayaran.",
                wordBank: [
                    { en: "Shirt / T-shirt / Pants / Dress", id: "Kemeja / Kaos / Celana panjang / Gaun" },
                    { en: "Size / Fitting room", id: "Ukuran (S, M, L) / Kamar pas" },
                    { en: "Price / Discount / Receipt", id: "Harga / Diskon / Struk belanja" },
                    { en: "Cash / Credit card / QR code", id: "Tunai / Kartu kredit / Pembayaran QR" },
                    { en: "Fixed price / Bargain", id: "Harga pas / Tawar-menawar" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menanyakan Ukuran & Mencoba Baju",
                        formula: [
                            { text: "Do you have this in size", fixed: true },
                            { text: "[S / M / L / XL]", fixed: false },
                            { text: "? Can I try this on?", fixed: true }
                        ],
                        tip: "'Try on' artinya mencoba memakai pakaian untuk mengecek ukuran.",
                        exampleEn: "How much is this shirt? Do you have it in size L?",
                        exampleId: "Berapa harga kemeja ini? Apakah ada ukuran L?"
                    }
                ],
                keyPhrases: [
                    { situation: "Menanyakan harga baju", en: "How much is this white linen shirt?", id: "Berapa harga kemeja linen putih ini?" },
                    { situation: "Menanyakan ukuran pakaian", en: "Do you have this sarong in a larger size?", id: "Apakah ada kain sarung ini dalam ukuran lebih besar?" },
                    { situation: "Meminta izin mencoba baju", en: "Can I try this on? Where is the fitting room?", id: "Boleh saya coba ini? Di mana kamar pasnya?" },
                    { situation: "Menanyakan metode bayar", en: "Can I pay by credit card, QR code, or cash?", id: "Bisakah saya bayar dengan kartu kredit, QR, atau tunai?" }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Where is the fitting room?\"",
                        staff: "The fitting room is in the back, on your right.",
                        id: "Kamar pasnya ada di bagian belakang, di sebelah kanan Anda.",
                        formula: [{ text: "The fitting room is", fixed: true }, { text: "[Lokasi]", fixed: false }],
                        tip: "Tunjukkan arah menuju kamar pas dengan jelas."
                    },
                    {
                        guest: "Pertanyaan: \"Do you accept credit cards here?\"",
                        staff: "Yes, we accept Visa, Mastercard, and local cash.",
                        id: "Ya, kami menerima Visa, Mastercard, dan uang tunai lokal.",
                        formula: [{ text: "Yes, we accept", fixed: true }, { text: "[Metode Pembayaran]", fixed: false }],
                        tip: "Beri tahu metode pembayaran yang tersedia dengan jelas."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "\"Can I try this on?\" artinya...", options: ["Berapa harganya?", "Boleh saya coba pakai ini?", "Apakah ada diskon?"], answer: 1 },
                    { type: "mcq", question: "Ruangan tempat mencoba pakaian di toko pakaian disebut...", options: ["Fitting room", "Living room", "Waiting room"], answer: 0 },
                    { type: "mcq", question: "Bukti pembayaran setelah melakukan belanja disebut...", options: ["Receipt", "Discount", "Price"], answer: 0 },
                    { type: "wordbank", question: "Susun pertanyaan mencari kamar pas:", words: ["Can", "I", "try", "this", "on?", "Where", "is", "the", "fitting", "room?"], answerText: "Can I try this on? Where is the fitting room?" }
                ]
            },
            {
                id: 16, track: "lvl2", code: "Module 16", shortTitle: "Getting Around",
                title: "Getting Around: Penunjuk Arah & Transportasi Kota",
                icon: "fa-signs-post",
                goal: "Memberikan dan memahami petunjuk arah di jalan raya serta berkomunikasi seputar transportasi.",
                wordBank: [
                    { en: "Go straight", id: "Jalan lurus" },
                    { en: "Turn left / Turn right", id: "Belok kiri / Belok kanan" },
                    { en: "Crossroads / Intersection", id: "Perempatan jalan" },
                    { en: "Traffic light", id: "Lampu merah / lalu lintas" },
                    { en: "Across from / Opposite", id: "Di seberang" },
                    { en: "Between / On the corner", id: "Di antara / Di pojok" },
                    { en: "Taxi / Scooter / Harbor / Airport", id: "Taksi / Motor matic / Pelabuhan / Bandara" }
                ],
                sentenceBuilder: [
                    {
                        title: "Memberikan Petunjuk Arah Jalan Raya",
                        formula: [
                            { text: "Go straight, then", fixed: true },
                            { text: "[turn left / turn right]", fixed: false },
                            { text: "at the", fixed: true },
                            { text: "[traffic light / corner]", fixed: false }
                        ],
                        tip: "Gunakan patokan jelas seperti lampu merah (traffic light) atau perempatan (intersection).",
                        exampleEn: "Go straight, then turn left at the traffic light.",
                        exampleId: "Jalan lurus, lalu belok kiri di lampu merah."
                    }
                ],
                keyPhrases: [
                    { situation: "Memberi arah", en: "Go straight, then turn left at the traffic light.", id: "Jalan lurus, lalu belok kiri di lampu merah." },
                    { situation: "Menunjukkan posisi", en: "The bank is across from the traditional market.", id: "Bank berada di seberang pasar tradisional." },
                    { situation: "Arah ke pelabuhan", en: "Follow the main road south for 15 minutes to reach Padang Bai harbor.", id: "Ikuti jalan utama ke arah selatan selama 15 menit untuk sampai ke pelabuhan Padang Bai." },
                    { situation: "Patokan di antara dua tempat", en: "The pharmacy is between the bakery and the mini market.", id: "Apotek berada di antara toko roti dan minimarket." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Excuse me, where is the nearest ATM?\"",
                        staff: "Walk straight ahead, it is across from the supermarket.",
                        id: "Jalan lurus ke depan, lokasinya di seberang supermarket.",
                        formula: [{ text: "It is across from", fixed: true }, { text: "[Patokan Tempat]", fixed: false }],
                        tip: "'Across from' artinya berada tepat di seberang jalan."
                    },
                    {
                        guest: "Pertanyaan: \"How can we get to Candidasa from here?\"",
                        staff: "It is just 10 minutes east along the main coastal road.",
                        id: "Hanya 10 menit ke arah timur menyusuri jalan utama pesisir.",
                        formula: [{ text: "It is about", fixed: true }, { text: "[Waktu]", fixed: false }, { text: "along the main road.", fixed: true }],
                        tip: "Berikan arah jalan utama beserta estimasi waktunya."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Kata yang berarti \"di seberang\" adalah...", options: ["Next to", "Across from / Opposite", "Behind"], answer: 1 },
                    { type: "mcq", question: "\"Turn left\" dalam petunjuk arah berarti...", options: ["Belok kiri", "Belok kanan", "Jalan lurus"], answer: 0 },
                    { type: "mcq", audio: true, audioText: "The clinic is on the corner, right next to the pharmacy.", question: "Dengarkan audio: Di mana posisi klinik tersebut?", options: ["Di pojok jalan sebelah apotek", "Di belakang pasar", "Di dalam bandara"], answer: 0 },
                    { type: "wordbank", question: "Susun petunjuk arah jalan berikut:", words: ["Go", "straight,", "then", "turn", "left", "at", "the", "traffic", "light."], answerText: "Go straight, then turn left at the traffic light." }
                ]
            },
            {
                id: 17, track: "lvl2", code: "Module 17", shortTitle: "Weather & Seasons",
                title: "Weather & Seasons: Cerita Cuaca & Pergantian Musim",
                icon: "fa-cloud-sun",
                goal: "Membahas kondisi cuaca harian dan perbedaan musim (tropis maupun empat musim).",
                wordBank: [
                    { en: "Sunny / Cloudy / Rainy / Windy", id: "Cerah / Berawan / Hujan / Berangin" },
                    { en: "Humid / Hot / Chilly / Freezing", id: "Lembap / Panas / Sejuk dingin / Sangat dingin" },
                    { en: "Dry season / Rainy season", id: "Musim kemarau / Musim hujan" },
                    { en: "Summer / Autumn (Fall)", id: "Musim panas / Musim gugur" },
                    { en: "Winter / Spring", id: "Musim dingin / Musim semi" },
                    { en: "Ocean breeze / Tropical shower", id: "Angin laut sejuk / Hujan tropis singkat" }
                ],
                sentenceBuilder: [
                    {
                        title: "Membahas Cuaca Hari Ini",
                        formula: [
                            { text: "It is very", fixed: true },
                            { text: "[sunny / rainy / hot and humid]", fixed: false },
                            { text: "today!", fixed: true }
                        ],
                        tip: "Selalu awali kalimat cuaca dengan 'It is...'.",
                        exampleEn: "It is very sunny today! Perfect for the beach.",
                        exampleId: "Hari ini cerah sekali! Cocok untuk ke pantai."
                    }
                ],
                keyPhrases: [
                    { situation: "Basa-basi cuaca (1)", en: "It is very sunny today! Perfect for swimming at Virgin Beach.", id: "Hari ini cerah sekali! Cocok untuk berenang di Virgin Beach." },
                    { situation: "Cuaca sore di perbukitan", en: "There is a nice cool breeze in Manggis this evening.", id: "Ada angin sejuk yang nyaman di Manggis malam ini." },
                    { situation: "Info musim Bali", en: "In Bali, the dry season is from April to October.", id: "Di Bali, musim kemarau dari April sampai Oktober." },
                    { situation: "Info musim hujan", en: "During the rainy season, we usually get short tropical showers in the afternoon.", id: "Selama musim hujan, biasanya turun hujan tropis singkat pada sore hari." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"When is the best time to visit Bali?\"",
                        staff: "The dry season from April to October has the best sunny weather.",
                        id: "Musim kemarau dari April sampai Oktober punya cuaca cerah terbaik.",
                        formula: [{ text: "The dry season is from", fixed: true }, { text: "[Bulan]", fixed: false }, { text: "to", fixed: true }, { text: "[Bulan]", fixed: false }],
                        tip: "Beri tahu bulan musim kemarau agar tamu bisa merencanakan liburan."
                    },
                    {
                        guest: "Pertanyaan: \"Does it rain all day during the rainy season?\"",
                        staff: "Usually no, mornings are often clear and rain falls briefly in the afternoon.",
                        id: "Biasanya tidak, pagi hari sering cerah dan hujan turun sebentar di sore hari.",
                        formula: [{ text: "Mornings are often", fixed: true }, { text: "[clear / sunny]", fixed: false }, { text: "and rain falls in the afternoon.", fixed: true }],
                        tip: "Tenangkan tamu bahwa pagi hari tetap bisa dipakai beraktivitas luar ruangan."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Jika udara terasa panas dan gerah berkeringat, cuaca disebut...", options: ["Freezing", "Hot and humid", "Snowy"], answer: 1 },
                    { type: "mcq", question: "Musim kemarau dalam bahasa Inggris dikenal dengan istilah...", options: ["Dry season", "Rainy season", "Winter"], answer: 0 },
                    { type: "mcq", question: "Musim gugur dalam istilah bahasa Inggris Amerika dinamakan...", options: ["Fall", "Spring", "Summer"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat informasi musim di Bali berikut:", words: ["In", "Bali,", "the", "dry", "season", "is", "from", "April", "to", "October."], answerText: "In Bali, the dry season is from April to October." }
                ]
            },
            {
                id: 18, track: "lvl2", code: "Module 18", shortTitle: "Hobbies & Free Time",
                title: "Hobbies & Free Time: Cerita Kesukaan di Akhir Pekan",
                icon: "fa-person-swimming",
                goal: "Menceritakan aktivitas kesukaan di waktu senggang menggunakan pola like / love / enjoy + Verb-ing.",
                wordBank: [
                    { en: "In my free time / On weekends", id: "Di waktu luang saya / Pada akhir pekan" },
                    { en: "Swimming / Snorkeling", id: "Berenang / Snorkeling" },
                    { en: "Hiking / Fishing", id: "Mendaki / Memancing" },
                    { en: "Listening to music / Watching movies", id: "Mendengarkan musik / Menonton film" },
                    { en: "Cooking / Gardening", id: "Memasak / Berkebun" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menceritakan Hobi (Like / Enjoy + Verb-ing)",
                        formula: [
                            { text: "I enjoy / love", fixed: true },
                            { text: "[Kata Kerja + -ing]", fixed: false },
                            { text: "in my free time.", fixed: true }
                        ],
                        tip: "Setelah kata 'enjoy', kata kerja wajib ditambah '-ing' (contoh: enjoy swimming).",
                        exampleEn: "I enjoy swimming and playing football.",
                        exampleId: "Saya suka berenang dan bermain sepak bola."
                    }
                ],
                keyPhrases: [
                    { situation: "Menanyakan hobi", en: "What do you like doing in your free time?", id: "Apa yang suka kamu lakukan di waktu luang?" },
                    { situation: "Menyebutkan hobi laut", en: "I enjoy swimming and snorkeling at Blue Lagoon.", id: "Saya suka berenang dan snorkeling di Blue Lagoon." },
                    { situation: "Aktivitas akhir pekan", en: "On weekends, I love hiking in the hills and cooking.", id: "Pada akhir pekan, saya suka mendaki bukit dan memasak." },
                    { situation: "Hobi santai di rumah", en: "I like gardening and listening to music.", id: "Saya suka berkebun dan mendengarkan musik." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"What do you like doing on weekends?\"",
                        staff: "On weekends, I love hiking and cooking traditional Balinese food.",
                        id: "Pada akhir pekan, saya suka mendaki dan memasak makanan tradisional Bali.",
                        formula: [{ text: "On weekends, I love", fixed: true }, { text: "[Aktivitas -ing]", fixed: false }],
                        tip: "Gunakan pola 'I love + -ing' untuk hobi favoritmu."
                    },
                    {
                        guest: "Tamu bertanya: \"Do you enjoy fishing?\"",
                        staff: "Yes, I enjoy fishing early in the morning near the coast.",
                        id: "Ya, saya suka memancing pagi-pagi sekali di dekat pesisir.",
                        formula: [{ text: "Yes, I enjoy", fixed: true }, { text: "[Aktivitas -ing]", fixed: false }],
                        tip: "Gunakan bentuk '-ing' setelah kata 'enjoy'."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "My sister loves _____ traditional Balinese food.", options: ["cook", "cooking", "cooked"], answer: 1 },
                    { type: "mcq", question: "I enjoy _____ to pop music in my free time.", options: ["listening", "listen", "listened"], answer: 0 },
                    { type: "mcq", question: "What do you like _____ on weekends?", options: ["doing", "do", "did"], answer: 0 },
                    { type: "wordbank", question: "Susun pertanyaan tentang hobi berikut:", words: ["What", "do", "you", "like", "doing", "in", "your", "free", "time?"], answerText: "What do you like doing in your free time?" }
                ]
            },
            {
                id: 19, track: "lvl2", code: "Module 19", shortTitle: "Health & Medical",
                title: "Health & Medical: Menyampaikan Keluhan & Cari Obat",
                icon: "fa-kit-medical",
                goal: "Menjelaskan keluhan sakit ringan, bagian tubuh yang terluka, dan meminta bantuan medis/obat.",
                wordBank: [
                    { en: "Head / Stomach / Throat / Back / Tooth", id: "Kepala / Perut / Tenggorokan / Punggung / Gigi" },
                    { en: "Headache / Stomachache", id: "Sakit kepala / Sakit perut" },
                    { en: "Fever / Flu / Sunburn", id: "Demam / Flu / Kulit terbakar matahari" },
                    { en: "Dizzy / Nauseous", id: "Pusing / Mual" },
                    { en: "Hurt / Injured", id: "Sakit-terluka / Cedera" },
                    { en: "Medicine / Pharmacy / Clinic / Doctor", id: "Obat / Apotek / Klinik / Dokter" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menyampaikan Keluhan Sakit (I have a...)",
                        formula: [
                            { text: "I have a", fixed: true },
                            { text: "[headache / stomachache / fever]", fixed: false }
                        ],
                        tip: "Akhiran '-ache' berarti rasa nyeri/sakit pada bagian tubuh tersebut.",
                        exampleEn: "I have a stomachache. I need a pharmacy.",
                        exampleId: "Saya sakit perut. Saya butuh apotek."
                    }
                ],
                keyPhrases: [
                    { situation: "Menanyakan kondisi kesehatan", en: "Are you feeling okay?", id: "Apakah Anda merasa baik-baik saja?" },
                    { situation: "Menanyakan bagian yang sakit", en: "Where does it hurt?", id: "Bagian mana yang sakit?" },
                    { situation: "Menyampaikan sakit perut", en: "I have a stomachache.", id: "Saya sakit perut." },
                    { situation: "Menyampaikan pusing & demam", en: "I feel dizzy and I have a fever.", id: "Saya merasa pusing dan demam." },
                    { situation: "Meminta bantuan apotek", en: "I need a pharmacy to buy some medicine.", id: "Saya butuh apotek untuk membeli obat." }
                ],
                quickResponses: [
                    {
                        guest: "Keluhan: \"I feel very dizzy and nauseous after hiking.\"",
                        staff: "I am sorry to hear that. Please sit down and let me call a doctor for you.",
                        id: "Mohon maaf mendengarnya. Silakan duduk dan biar saya panggilkan dokter untuk Anda.",
                        formula: [{ text: "Would you like me to call", fixed: true }, { text: "[a doctor / an ambulance]", fixed: false }, { text: "?", fixed: true }],
                        tip: "Tawarkan bantuan medis segera saat seseorang terlihat pusing atau mual."
                    },
                    {
                        guest: "Tamu bertanya: \"Do you have anything for sunburn?\"",
                        staff: "Yes, we have soothing aloe vera gel, or I can get medicine from the pharmacy.",
                        id: "Ya, kami punya gel lidah buaya penyejuk, atau saya bisa ambilkan obat dari apotek.",
                        formula: [{ text: "We have", fixed: true }, { text: "[Obat / Perawatan]", fixed: false }, { text: "for that.", fixed: true }],
                        tip: "Berikan pertolongan pertama ringan atau tawarkan membelikan obat di apotek."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Jika tamu mengalami sakit perut akibat makanan/air, kalimatnya adalah...", options: ["I have a stomachache.", "I have a headache.", "My leg hurts."], answer: 0 },
                    { type: "mcq", question: "Sakit kepala dalam bahasa Inggris disebut...", options: ["Headache", "Toothache", "Backache"], answer: 0 },
                    { type: "mcq", audio: true, audioText: "I feel a bit dizzy, could you bring me a glass of water?", question: "Dengarkan audio: Apa keluhan yang dirasakan pembicara?", options: ["Merasa pusing", "Sakit gigi", "Tangan terkilir"], answer: 0 },
                    { type: "wordbank", question: "Susun pertanyaan menanyakan kondisi kesehatan:", words: ["Are", "you", "feeling", "okay?", "Where", "does", "it", "hurt?"], answerText: "Are you feeling okay? Where does it hurt?" }
                ]
            },
            {
                id: 20, track: "lvl2", code: "Module 20", shortTitle: "Home & Rooms",
                title: "Home & Rooms: Nama Ruangan & Perabotan di Dalamnya",
                icon: "fa-couch",
                goal: "Mengenal nama ruangan dan perabotan di dalam rumah atau kamar penginapan.",
                wordBank: [
                    { en: "Living room / Bedroom / Bathroom / Kitchen", id: "Ruang tamu / Kamar tidur / Kamar mandi / Dapur" },
                    { en: "Balcony / Veranda / Garden", id: "Balkon / Beranda / Taman" },
                    { en: "Bed / Wardrobe (Closet)", id: "Tempat tidur / Lemari pakaian" },
                    { en: "Mirror / Curtain", id: "Cermin / Tirai" },
                    { en: "Sofa / Table / Chair / Lamp", id: "Sofa / Meja / Kursi / Lampu" },
                    { en: "Refrigerator / Fridge", id: "Kulkas / Lemari pendingin" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menjelaskan Letak Perabotan di Ruangan",
                        formula: [
                            { text: "The", fixed: true },
                            { text: "[Nama Barang]", fixed: false },
                            { text: "is inside the", fixed: true },
                            { text: "[wardrobe / bedroom / fridge]", fixed: false }
                        ],
                        tip: "Gunakan 'inside' untuk barang yang tersimpan di dalam lemari atau kulkas.",
                        exampleEn: "The extra blanket is inside the wardrobe.",
                        exampleId: "Selimut tambahan ada di dalam lemari pakaian."
                    }
                ],
                keyPhrases: [
                    { situation: "Menjelaskan fasilitas ruangan", en: "The pavilion has a private veranda and a mini fridge.", id: "Paviliun ini punya beranda pribadi dan kulkas mini." },
                    { situation: "Menunjukkan letak selimut", en: "The extra blanket and pillows are inside the wardrobe.", id: "Selimut dan bantal tambahan ada di dalam lemari pakaian." },
                    { situation: "Menyebutkan perabotan ruang tamu", en: "There is a comfortable sofa and a wooden table in the living room.", id: "Ada sofa nyaman dan meja kayu di ruang tamu." },
                    { situation: "Menjelaskan kamar mandi", en: "The bathroom has a large mirror and a hot shower.", id: "Kamar mandi dilengkapi cermin besar dan pancuran air hangat." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Where can I find the extra blanket?\"",
                        staff: "The extra blanket is inside the wardrobe in your bedroom.",
                        id: "Selimut tambahan ada di dalam lemari pakaian di kamar tidur Anda.",
                        formula: [{ text: "It is inside the", fixed: true }, { text: "[Perabotan]", fixed: false }],
                        tip: "Sebutkan nama perabotan secara spesifik agar mudah ditemukan."
                    },
                    {
                        guest: "Pertanyaan: \"Where can I keep my fresh fruit cold?\"",
                        staff: "You can put it inside the mini fridge next to the wardrobe.",
                        id: "Anda bisa menaruhnya di dalam kulkas mini di sebelah lemari.",
                        formula: [{ text: "You can put it inside the", fixed: true }, { text: "[mini fridge / wardrobe]", fixed: false }],
                        tip: "Gunakan 'next to' untuk menjelaskan posisi kulkas."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Tempat untuk menggantung dan menyimpan pakaian di kamar disebut...", options: ["Fridge", "Wardrobe / Closet", "Curtain"], answer: 1 },
                    { type: "mcq", question: "Ruang tamu dalam bahasa Inggris disebut...", options: ["Living room", "Bedroom", "Bathroom"], answer: 0 },
                    { type: "mcq", question: "Alat untuk mendinginkan atau menyimpan makanan agar tetap segar adalah...", options: ["Refrigerator / Fridge", "Mirror", "Sofa"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat penjelasan fasilitas kamar berikut:", words: ["The", "room", "has", "a", "private", "balcony", "and", "a", "mini", "fridge."], answerText: "The room has a private balcony and a mini fridge." }
                ]
            },
            {
                id: 21, track: "lvl2", code: "Module 21", shortTitle: "Social Etiquette",
                title: "Social Etiquette: Etika Basa-Basi, Privasi & Uang Tip",
                icon: "fa-comments",
                goal: "Memahami etika budaya penutur bahasa Inggris dalam hal basa-basi (small talk), kesopanan, dan budaya memberi tip.",
                wordBank: [
                    { en: "Small talk", id: "Obrolan ringan pembuka suasana (cuaca, liburan)" },
                    { en: "Personal space / Privacy", id: "Menghindari tanya usia, gaji, status menikah" },
                    { en: "Tipping / Gratuity", id: "Uang tip sebagai tanda terima kasih pelayanan" },
                    { en: "Please / Thank you / Excuse me / I am sorry", id: "4 kata ajaib kesopanan wajib" },
                    { en: "Appreciate / Kindness", id: "Menghargai / Kebaikan hati" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menerima Apresiasi / Tip dengan Sopan",
                        formula: [
                            { text: "Thank you very much! I really", fixed: true },
                            { text: "[appreciate it]", fixed: false }
                        ],
                        tip: "Ucapkan terima kasih dengan tulus dan senyuman hangat tanpa menghitung uang di depan tamu.",
                        exampleEn: "Thank you very much! I really appreciate it.",
                        exampleId: "Terima kasih banyak! Saya sangat menghargainya."
                    }
                ],
                keyPhrases: [
                    { situation: "Basa-basi ramah", en: "How was your sleep? How is your stay in Manggis so far?", id: "Bagaimana tidurnya? Bagaimana menginapnya di Manggis sejauh ini?" },
                    { situation: "Menerima tip dengan sopan", en: "Thank you very much! I really appreciate your kindness.", id: "Terima kasih banyak! Saya sangat menghargai kebaikan Anda." },
                    { situation: "Topik aman saat mengobrol", en: "Have you tried any local Balinese dishes yet?", id: "Apakah Anda sudah mencoba hidangan lokal Bali?" },
                    { situation: "Menghormati privasi tamu", en: "Enjoy your quiet afternoon! Let us know if you need anything.", id: "Selamat menikmati sore yang tenang! Beri tahu kami jika butuh apa pun." }
                ],
                quickResponses: [
                    {
                        guest: "Tamu memberi tip: \"Here is a little something for your great service.\"",
                        staff: "Thank you very much! I really appreciate your kindness.",
                        id: "Terima kasih banyak! Saya sangat menghargai kebaikan Anda.",
                        formula: [{ text: "Thank you very much! I really appreciate", fixed: true }, { text: "[it / your kindness]", fixed: false }],
                        tip: "Hindari menanyakan hal pribadi (usia/gaji) saat mengobrol santai."
                    },
                    {
                        guest: "Tamu memuji keramahan tim: \"Everyone here is so welcoming!\"",
                        staff: "Thank you! It is our pleasure to take care of you.",
                        id: "Terima kasih! Suatu kehormatan bagi kami untuk melayani Anda.",
                        formula: [{ text: "Thank you! It is our pleasure to", fixed: true }, { text: "[take care of you / assist you]", fixed: false }],
                        tip: "'It is our pleasure' adalah balasan paling elegan atas pujian tamu."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Topik mana yang SEBAIKNYA DIHINDARI saat basa-basi dengan turis asing?", options: ["Cuaca hari ini", "Rencana wisata", "Usia dan gaji mereka"], answer: 2 },
                    { type: "mcq", question: "Obrolan ringan pembuka suasana dalam bahasa Inggris disebut...", options: ["Small talk", "Deep Talk", "Big talk"], answer: 0 },
                    { type: "mcq", question: "Salah satu dari 4 kata ajaib kesopanan (magic words) adalah...", options: ["Excuse me", "Hey", "What"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat menerima apresiasi dengan sopan:", words: ["Thank", "you", "very", "much!", "I", "really", "appreciate", "it."], answerText: "Thank you very much! I really appreciate it." }
                ]
            },
 // ================= TAHAP 3: STORIES, PLANS & COMPARISONS (22-29) =================
            {
                id: 22, track: "lvl3", code: "Module 22", shortTitle: "Talking Future",
                title: "Talking Future: Rencana Terjadwal vs Janji Spontan",
                icon: "fa-calendar-days",
                goal: "Membedakan cara menyatakan rencana matang (going to / present continuous) dan keputusan spontan/janji (will).",
                wordBank: [
                    { en: "Be going to", id: "Rencana yang sudah diniatkan sebelumnya" },
                    { en: "Will", id: "Keputusan spontan saat itu juga atau janji" },
                    { en: "Tomorrow / Next week / Tonight / Soon", id: "Besok / Minggu depan / Malam ini / Segera" },
                    { en: "I promise / I will make sure", id: "Saya berjanji / Saya akan pastikan" }
                ],
                sentenceBuilder: [
                    {
                        title: "Spontan (Will) vs Rencana Matang (Going To)",
                        formula: [
                            { text: "Spontan: I will", fixed: true },
                            { text: "[V1]", fixed: false },
                            { text: "• Rencana: I am going to", fixed: true },
                            { text: "[V1]", fixed: false }
                        ],
                        tip: "Pakai 'will' kalau baru memutuskan detik itu juga. Pakai 'going to' kalau sudah direncanakan.",
                        exampleEn: "Your bag looks heavy. I will help you carry it!",
                        exampleId: "Tas Anda terlihat berat. Saya bantu bawakan!"
                    }
                ],
                keyPhrases: [
                    { situation: "Keputusan spontan", en: "Your bag looks heavy. I will help you carry it!", id: "Tas Anda terlihat berat. Saya bantu bawakan!" },
                    { situation: "Rencana matang", en: "We are going to have dinner at Pratiwi Restaurant tonight.", id: "Kami berencana makan malam di Restoran Pratiwi malam ini." },
                    { situation: "Janji pelayanan", en: "I will inform our kitchen team right away.", id: "Saya akan segera memberi tahu tim dapur kami." },
                    { situation: "Rencana wisata besok", en: "They are going to visit Tirta Gangga tomorrow morning.", id: "Mereka berencana mengunjungi Tirta Gangga besok pagi." }
                ],
                quickResponses: [
                    {
                        guest: "Situasi: \"The lobby phone is ringing.\"",
                        staff: "Okay, I will answer it right away.",
                        id: "Baik, saya akan mengangkatnya sekarang juga.",
                        formula: [{ text: "I will", fixed: true }, { text: "[Tindakan Spontan]", fixed: false }],
                        tip: "Karena spontan merespons telepon berdering, gunakan 'will'."
                    },
                    {
                        guest: "Pertanyaan: \"What are your plans for next weekend?\"",
                        staff: "I am going to visit my family in Karangasem.",
                        id: "Saya berencana mengunjungi keluarga saya di Karangasem.",
                        formula: [{ text: "I am going to", fixed: true }, { text: "[Rencana]", fixed: false }],
                        tip: "Gunakan 'am going to' karena rencana akhir pekan sudah dipikirkan sebelumnya."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "\"The phone is ringing.\" — \"Okay, I _____ answer it.\"", options: ["will", "am going to", "answered"], answer: 0 },
                    { type: "mcq", question: "We _____ visit Tirta Gangga tomorrow. We already booked the driver.", options: ["are going to", "will", "visited"], answer: 0 },
                    { type: "mcq", question: "I promise I _____ send you the confirmation right away.", options: ["will", "am going to", "was"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat rencana makan malam berikut:", words: ["We", "are", "going", "to", "have", "dinner", "tonight."], answerText: "We are going to have dinner tonight." }
                ]
            },
            {
                id: 23, track: "lvl3", code: "Module 23", shortTitle: "Talking Past",
                title: "Talking Past: Berbagi Cerita Masa Lalu dengan Verb 2",
                icon: "fa-clock-rotate-left",
                goal: "Menceritakan kejadian yang sudah selesai di masa lalu menggunakan kata kerja bentuk kedua (Verb 2).",
                wordBank: [
                    { en: "Cleaned / Checked / Arrived", id: "Regular Verbs (V1 + -d / -ed)" },
                    { en: "Go → Went / See → Saw", id: "Irregular Verbs (Pergi / Melihat)" },
                    { en: "Buy → Bought / Leave → Left", id: "Irregular Verbs (Membeli / Meninggalkan)" },
                    { en: "Take → Took / Eat → Ate", id: "Irregular Verbs (Mengambil / Makan)" },
                    { en: "Was / Were", id: "Bentuk lampau dari to be (am/is → was, are → were)" },
                    { en: "Did / Did not", id: "Kata bantu tanya & negatif masa lampau (+ V1)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Positif (V2) vs Tanya (Did + V1)",
                        formula: [
                            { text: "Positif: I", fixed: true },
                            { text: "[Verb 2]", fixed: false },
                            { text: "• Tanya: Did you", fixed: true },
                            { text: "[Verb 1]", fixed: false },
                            { text: "?", fixed: true }
                        ],
                        tip: "Jika sudah ada kata 'Did' atau 'Did not', kata kerjanya kembali ke bentuk pertama (V1).",
                        exampleEn: "I cleaned Room 205 an hour ago. Did you go yesterday?",
                        exampleId: "Saya sudah membersihkan Kamar 205 satu jam lalu. Apakah Anda pergi kemarin?"
                    }
                ],
                keyPhrases: [
                    { situation: "Kejadian selesai (Regular V2)", en: "I cleaned Pavilion 4 an hour ago.", id: "Saya sudah membersihkan Paviliun 4 satu jam lalu." },
                    { situation: "Bertanya masa lalu (Did + V1)", en: "Did you go to Virgin Beach yesterday?", id: "Apakah Anda pergi ke Virgin Beach kemarin?" },
                    { situation: "Cerita wisata (Irregular V2)", en: "We went to the morning market and bought fresh mangoes.", id: "Kami pergi ke pasar pagi dan membeli mangga segar." },
                    { situation: "Pengalaman makan malam", en: "They ate grilled fish and saw a traditional dance last night.", id: "Mereka makan ikan bakar dan menonton tarian tradisional semalam." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Did anyone clean our pavilion this morning?\"",
                        staff: "Yes, our housekeeping staff cleaned it at 10 AM.",
                        id: "Ya, staf housekeeping kami membersihkannya pada jam 10 pagi.",
                        formula: [{ text: "Yes, our staff", fixed: true }, { text: "[Verb 2]", fixed: false }, { text: "[Waktu Lampau]", fixed: false }],
                        tip: "Gunakan Verb 2 ('cleaned') untuk jawaban positif masa lampau."
                    },
                    {
                        guest: "Pertanyaan: \"How was your trip to Bukit Asah yesterday?\"",
                        staff: "It was amazing! We saw a beautiful sunset and took many photos.",
                        id: "Luar biasa! Kami melihat matahari terbenam yang indah dan mengambil banyak foto.",
                        formula: [{ text: "It was great! We", fixed: true }, { text: "[Verb 2]", fixed: false }],
                        tip: "Gunakan 'saw' (V2 dari see) dan 'took' (V2 dari take)."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "I _____ my passport inside the safety box last night.", options: ["leave", "left", "leaving"], answer: 1 },
                    { type: "mcq", question: "Did you _____ the room yesterday?", options: ["clean", "cleaned", "cleaning"], answer: 0 },
                    { type: "mcq", audio: true, audioText: "We went to Virgin Beach yesterday and bought fresh coconuts.", question: "Dengarkan audio: Kata kerja bentuk kedua (V2) apa saja yang diucapkan?", options: ["went dan bought", "go dan buy", "going dan buying"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat masa lampau berikut:", words: ["I", "cleaned", "Room", "205", "an", "hour", "ago."], answerText: "I cleaned Room 205 an hour ago." }
                ]
            },
            {
                id: 24, track: "lvl3", code: "Module 24", shortTitle: "Past Moments",
                title: "Past Moments: Merangkai Alur Cerita dengan When & While",
                icon: "fa-timeline",
                goal: "Menceritakan aktivitas yang sedang berlangsung di masa lampau ketika kejadian lain menyela.",
                wordBank: [
                    { en: "Was / Were + Verb-ing", id: "Sedang melakukan sesuatu di masa lampau" },
                    { en: "When", id: "Ketika (diikuti kejadian singkat V2 yang menyela)" },
                    { en: "While", id: "Sementara / Selagi (diikuti aktivitas sedang berlangsung)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menggabungkan Aktivitas Berjalan & Kejadian Menyela",
                        formula: [
                            { text: "I was", fixed: true },
                            { text: "[Verb-ing]", fixed: false },
                            { text: "when", fixed: true },
                            { text: "[Kejadian V2]", fixed: false }
                        ],
                        tip: "Aktivitas panjang pakai 'was/were + -ing'; kejadian singkat yang memotong pakai 'when + V2'.",
                        exampleEn: "I was checking the gate when the rain started.",
                        exampleId: "Saya sedang memeriksa gerbang ketika hujan mulai turun."
                    }
                ],
                keyPhrases: [
                    { situation: "Kejadian menyela", en: "I was checking the garden path when the rain started.", id: "Saya sedang memeriksa jalan setapak taman ketika hujan mulai turun." },
                    { situation: "Dua aktivitas", en: "While we were sleeping, the AC stopped working.", id: "Selagi kami sedang tidur, AC-nya mati." },
                    { situation: "Kejadian di lobi", en: "David was welcoming a guest when the phone rang.", id: "David sedang menyambut tamu ketika telepon berdering." },
                    { situation: "Saat tur jalan kaki", en: "While they were walking through the rice fields, they saw farmers harvesting.", id: "Selagi mereka berjalan melewati sawah, mereka melihat petani memanen padi." }
                ],
                quickResponses: [
                    {
                        guest: "Keluhan: \"The AC stopped working while we were sleeping!\"",
                        staff: "I am so sorry about that. Let me check the AC right away.",
                        id: "Mohon maaf atas hal itu. Biar saya periksa AC-nya sekarang juga.",
                        formula: [{ text: "I am so sorry about that. Let me", fixed: true }, { text: "[Solusi]", fixed: false }],
                        tip: "Pahami kronologi keluhan tamu dan langsung tawarkan pengecekan."
                    },
                    {
                        guest: "Cerita Tamu: \"It started raining while we were swimming!\"",
                        staff: "Here are some warm dry towels for you both!",
                        id: "Ini handuk kering yang hangat untuk Anda berdua!",
                        formula: [{ text: "Here are some", fixed: true }, { text: "[Benda Bantuan]", fixed: false }, { text: "for you!", fixed: true }],
                        tip: "Segera berikan handuk kering atau teh hangat saat tamu kehujanan."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "They _____ dinner when I called their pavilion.", options: ["had", "were having", "are having"], answer: 1 },
                    { type: "mcq", question: "I was sleeping when the telephone _____.", options: ["rang", "is ringing", "rings"], answer: 0 },
                    { type: "mcq", question: "_____ we were driving to the beach, it started to rain.", options: ["While", "When", "Where"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat kronologi masa lampau berikut:", words: ["I", "was", "checking", "the", "gate", "when", "the", "rain", "started."], answerText: "I was checking the gate when the rain started." }
                ]
            },
            {
                id: 25, track: "lvl3", code: "Module 25", shortTitle: "Counting Things",
                title: "Counting Things: Beda Much, Many, Few & Little",
                icon: "fa-cubes-stacked",
                goal: "Menyatakan jumlah benda yang bisa dihitung (countable) dan tidak bisa dihitung (uncountable) secara tepat.",
                wordBank: [
                    { en: "Many / A few", id: "Banyak / Sedikit (benda bisa dihitung: bags, towels)" },
                    { en: "Much / A little", id: "Banyak / Sedikit (tidak bisa dihitung: water, traffic, time)" },
                    { en: "A lot of / Some / Any", id: "Bisa dipakai untuk keduanya" }
                ],
                sentenceBuilder: [
                    {
                        title: "Memilih Pasangan Jumlah yang Tepat",
                        formula: [
                            { text: "Bisa dihitung:", fixed: true },
                            { text: "many / a few", fixed: false },
                            { text: "• Tak terhitung:", fixed: true },
                            { text: "much / a little", fixed: false }
                        ],
                        tip: "Air, gula, waktu, dan kemacetan tidak dihitung satuan → pakai 'much' atau 'a little'.",
                        exampleEn: "Please wait a few minutes. There is a little traffic.",
                        exampleId: "Mohon tunggu beberapa menit. Ada sedikit kemacetan."
                    }
                ],
                keyPhrases: [
                    { situation: "Menanyakan jumlah", en: "How many bags do you have? How much time do we have?", id: "Berapa banyak tas Anda? Berapa banyak waktu kita?" },
                    { situation: "Jumlah sedikit", en: "Please wait a few minutes. There is a little traffic.", id: "Mohon tunggu beberapa menit. Ada sedikit kemacetan." },
                    { situation: "Persediaan barang", en: "We have a lot of fresh towels and a few extra pillows.", id: "Kami punya banyak handuk bersih dan beberapa bantal tambahan." },
                    { situation: "Menanyakan bahan makanan", en: "How much sugar would you like in your Balinese coffee?", id: "Berapa banyak gula yang Anda mau di kopi Bali Anda?" }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"How much time do we have before check-out?\"",
                        staff: "You still have a few hours before check-out at 12 noon.",
                        id: "Anda masih punya beberapa jam sebelum check-out jam 12 siang.",
                        formula: [{ text: "You still have a few", fixed: true }, { text: "[hours / minutes]", fixed: false }],
                        tip: "'Hours' dan 'minutes' bisa dihitung, jadi pakai 'a few'."
                    },
                    {
                        guest: "Pertanyaan: \"Is there much traffic on the road to Ubud today?\"",
                        staff: "There is only a little traffic this morning, so the drive will be smooth.",
                        id: "Hanya ada sedikit kemacetan pagi ini, jadi perjalanannya akan lancar.",
                        formula: [{ text: "There is only a little", fixed: true }, { text: "[traffic / rain]", fixed: false }],
                        tip: "'Traffic' tidak bisa dihitung satuan, jadi pakai 'a little'."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "How _____ bottles of water do you need?", options: ["much", "many", "a little"], answer: 1 },
                    { type: "mcq", question: "How _____ sugar would you like in your tea?", options: ["much", "many", "a few"], answer: 0 },
                    { type: "mcq", question: "We only have _____ towels left in the storage room.", options: ["a few", "a little", "much"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat pernyataan waktu & kemacetan berikut:", words: ["Please", "wait", "a", "few", "minutes.", "There", "is", "a", "little", "traffic."], answerText: "Please wait a few minutes. There is a little traffic." }
                ]
            },
            {
                id: 26, track: "lvl3", code: "Module 26", shortTitle: "Comparing Choices",
                title: "Comparing Choices: Menyatakan Lebih Baik & Paling Unggul",
                icon: "fa-ranking-star",
                goal: "Membandingkan dua hal (lebih...) dan menyatakan tingkat tertinggi (paling...).",
                wordBank: [
                    { en: "Faster / The fastest", id: "Lebih cepat / Paling cepat (kata pendek +er / +est)" },
                    { en: "Bigger / The biggest", id: "Lebih besar / Paling besar" },
                    { en: "Quieter / The quietest", id: "Lebih tenang / Paling tenang" },
                    { en: "More comfortable / The most comfortable", id: "Lebih nyaman / Paling nyaman (kata panjang)" },
                    { en: "Good → Better → The best", id: "Baik → Lebih baik → Terbaik (irregular)" },
                    { en: "Bad → Worse → The worst", id: "Buruk → Lebih buruk → Terburuk (irregular)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Membandingkan (Than) vs Paling Unggul (The)",
                        formula: [
                            { text: "[A] is", fixed: true },
                            { text: "[bigger / more + adj]", fixed: false },
                            { text: "than [B]", fixed: true },
                            { text: "• The", fixed: true },
                            { text: "[best / most + adj]", fixed: false }
                        ],
                        tip: "Untuk membandingkan 2 hal, wajib pakai kata 'than' (daripada).",
                        exampleEn: "Virgin Beach is quieter than Kuta Beach.",
                        exampleId: "Virgin Beach lebih tenang daripada Pantai Kuta."
                    }
                ],
                keyPhrases: [
                    { situation: "Membandingkan Pantai (Than)", en: "Virgin Beach is quieter than Kuta Beach.", id: "Virgin Beach lebih tenang daripada Pantai Kuta." },
                    { situation: "Paling unggul", en: "Bukit Asah is the best spot for sunset here.", id: "Bukit Asah adalah tempat terbaik untuk sunset di sini." },
                    { situation: "Membandingkan Rute", en: "The coastal road is faster than the mountain road.", id: "Jalan pesisir lebih cepat daripada jalan pegunungan." },
                    { situation: "Memilih Kamar", en: "The family pavilion is more spacious than the standard room.", id: "Paviliun keluarga lebih luas daripada kamar standar." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Which beach is quieter for swimming?\"",
                        staff: "Virgin Beach is much quieter than the main tourist beaches.",
                        id: "Virgin Beach jauh lebih tenang daripada pantai-pantai wisata utama.",
                        formula: [{ text: "[Tempat A] is quieter than", fixed: true }, { text: "[Tempat B]", fixed: false }],
                        tip: "Gunakan perbandingan untuk membantu tamu memilih destinasi."
                    },
                    {
                        guest: "Pertanyaan: \"What is the best local dish on your menu?\"",
                        staff: "Our grilled fish with sambal matah is the most popular dish here.",
                        id: "Ikan bakar sambal matah kami adalah hidangan paling populer di sini.",
                        formula: [{ text: "[Nama Menu] is the", fixed: true }, { text: "[best / most popular]", fixed: false }, { text: "dish here.", fixed: true }],
                        tip: "Gunakan 'the best' atau 'the most popular' saat merekomendasikan menu."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "This pavilion is _____ than the previous one.", options: ["more big", "bigger", "biggest"], answer: 1 },
                    { type: "mcq", question: "Private transfer is _____ comfortable than taking a public bus.", options: ["more", "most", "-er"], answer: 0 },
                    { type: "mcq", question: "Bentuk superlative (paling) dari kata \"Good\" adalah...", options: ["The best", "Better", "Gooder"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat rekomendasi terbaik berikut:", words: ["Bukit", "Asah", "is", "the", "best", "spot", "for", "sunset", "here."], answerText: "Bukit Asah is the best spot for sunset here." }
                ]
            },
            {
                id: 27, track: "lvl3", code: "Module 27", shortTitle: "Movement & Timing",
                title: "Movement & Timing: Tepat Waktu & Arah Naik-Turun Kendaraan",
                icon: "fa-right-to-bracket",
                goal: "Menguasai penggunaan in, on, at tingkat lanjut termasuk preposisi arah dan perpindahan gerak (into, out of, get on, get in).",
                wordBank: [
                    { en: "In time", id: "Sempat sebelum terlambat (masih ada waktu cadangan)" },
                    { en: "On time", id: "Tepat waktu sesuai jadwal" },
                    { en: "Into / Out of", id: "Masuk ke dalam / Keluar dari ruangan atau mobil" },
                    { en: "Get on / Get off", id: "Naik / Turun kendaraan besar (bus, pesawat, kapal)" },
                    { en: "Get in / Get out of", id: "Masuk / Keluar mobil pribadi atau taksi" }
                ],
                sentenceBuilder: [
                    {
                        title: "Membedakan Kendaraan Besar vs Mobil/Taksi",
                        formula: [
                            { text: "Bus/Pesawat:", fixed: true },
                            { text: "get on / get off", fixed: false },
                            { text: "• Mobil/Taksi:", fixed: true },
                            { text: "get in / get out of", fixed: false }
                        ],
                        tip: "Jika bisa berdiri berjalan di dalamnya (bus/kapal), pakai 'get on/off'. Jika duduk membungkuk (taksi), pakai 'get in/out of'.",
                        exampleEn: "Let me put your luggage into the trunk.",
                        exampleId: "Biar saya masukkan koper Anda ke dalam bagasi."
                    }
                ],
                keyPhrases: [
                    { situation: "Memasukkan barang", en: "Let me put your luggage into the trunk.", id: "Biar saya masukkan koper Anda ke dalam bagasi." },
                    { situation: "Ketepatan waktu", en: "The driver arrived right on time at 8 AM.", id: "Sopir tiba tepat waktu pada jam 8 pagi." },
                    { situation: "Naik fast boat ke Nusa Penida", en: "Please get on the fast boat carefully at Padang Bai harbor.", id: "Silakan naik kapal cepat dengan hati-hati di pelabuhan Padang Bai." },
                    { situation: "Sempat mengejar pesawat", en: "We reached the airport just in time for check-in.", id: "Kami sampai di bandara tepat sempat untuk check-in." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Did our airport taxi arrive yet?\"",
                        staff: "Yes, the driver arrived right on time at 8 AM.",
                        id: "Ya, sopirnya tiba tepat waktu pada jam 8 pagi.",
                        formula: [{ text: "The driver arrived right on time at", fixed: true }, { text: "[Jam]", fixed: false }],
                        tip: "Gunakan 'on time' untuk menyatakan kedatangan sesuai jadwal."
                    },
                    {
                        guest: "Pertanyaan: \"Where do we get off the boat?\"",
                        staff: "You will get off the boat at Banjar Nyuh harbor.",
                        id: "Anda akan turun dari kapal di pelabuhan Banjar Nyuh.",
                        formula: [{ text: "You will get off the", fixed: true }, { text: "[boat / bus]", fixed: false }, { text: "at", fixed: true }, { text: "[Lokasi]", fixed: false }],
                        tip: "Gunakan 'get off' untuk kapal dan bus."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "We arrived at the airport just _____ to catch our flight!", options: ["in time", "on time", "at time"], answer: 0 },
                    { type: "mcq", question: "Please get _____ the fast boat carefully.", options: ["on", "into", "in"], answer: 0 },
                    { type: "mcq", question: "He got _____ the taxi and paid the fare.", options: ["out of", "off", "onto"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat memasukkan koper ke bagasi:", words: ["Let", "me", "put", "your", "luggage", "into", "the", "trunk."], answerText: "Let me put your luggage into the trunk." }
                ]
            },
            {
                id: 28, track: "lvl3", code: "Module 28", shortTitle: "Giving Advice",
                title: "Giving Advice: Aturan Wajib, Saran Ramah & Permintaan Halus",
                icon: "fa-scale-balanced",
                goal: "Menyatakan aturan wajib (must), memberikan saran terbaik (should), dan meminta izin/kemungkinan secara sangat sopan (could).",
                wordBank: [
                    { en: "Must / Must not", id: "Wajib / Dilarang keras (aturan mutlak)" },
                    { en: "Should / Should not", id: "Sebaiknya / Seharusnya (saran ramah)" },
                    { en: "Could / Would", id: "Bisakah / Maukah (permintaan sopan tingkat tinggi)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Membedakan Tingkat Keharusan",
                        formula: [
                            { text: "Aturan Wajib:", fixed: true },
                            { text: "You must + V1", fixed: false },
                            { text: "• Saran Ramah:", fixed: true },
                            { text: "You should + V1", fixed: false }
                        ],
                        tip: "Semua modal verb (must, should, could) selalu diikuti kata kerja dasar (V1) tanpa 'to'.",
                        exampleEn: "You must wear a helmet. You should visit Bukit Asah.",
                        exampleId: "Anda wajib memakai helm. Anda sebaiknya mengunjungi Bukit Asah."
                    }
                ],
                keyPhrases: [
                    { situation: "Memberi saran wisata", en: "You should visit Bukit Asah for sunset.", id: "Anda sebaiknya mengunjungi Bukit Asah untuk sunset." },
                    { situation: "Aturan wajib berkendara", en: "You must wear a helmet when riding a scooter.", id: "Anda wajib memakai helm saat mengendarai motor." },
                    { situation: "Saran kesehatan", en: "You should drink plenty of water in this sunny weather.", id: "Anda sebaiknya banyak minum air putih di cuaca cerah ini." },
                    { situation: "Permintaan sangat sopan", en: "Could you please lower your voice after 10 PM?", id: "Bisakah Anda mengecilkan suara setelah jam 10 malam?" }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"What should we do during Nyepi day?\"",
                        staff: "During Nyepi, everyone must stay inside and keep lights low.",
                        id: "Selama Nyepi, semua orang wajib tetap di dalam dan meredupkan lampu.",
                        formula: [{ text: "During Nyepi, everyone must", fixed: true }, { text: "[Aturan Wajib]", fixed: false }],
                        tip: "Gunakan 'must' untuk aturan adat/hukum yang wajib dipatuhi."
                    },
                    {
                        guest: "Pertanyaan: \"What should we bring for the morning rice field walk?\"",
                        staff: "You should wear comfortable walking shoes and bring a hat.",
                        id: "Anda sebaiknya memakai sepatu jalan yang nyaman dan membawa topi.",
                        formula: [{ text: "You should", fixed: true }, { text: "[Saran Praktis]", fixed: false }],
                        tip: "Gunakan 'should' untuk saran ramah yang membantu kenyamanan tamu."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "During Nyepi day, everyone _____ stay inside their house or hotel.", options: ["must", "could", "should not"], answer: 0 },
                    { type: "mcq", question: "You have a fever. You _____ see a doctor.", options: ["should", "must not", "could not"], answer: 0 },
                    { type: "mcq", question: "_____ you please open the window?", options: ["Could", "Must", "Should"], answer: 0 },
                    { type: "wordbank", question: "Susun saran tempat wisata berikut:", words: ["You", "should", "visit", "Bukit", "Asah", "for", "sunset."], answerText: "You should visit Bukit Asah for sunset." }
                ]
            },
            {
                id: 29, track: "lvl3", code: "Module 29", shortTitle: "Experiences",
                title: "Experiences: Menceritakan Pengalaman & Hasil Pekerjaan",
                icon: "fa-check-double",
                goal: "Menceritakan pengalaman hidup (pernah/belum pernah) dan tindakan yang baru saja selesai dan hasilnya masih terasa sekarang.",
                wordBank: [
                    { en: "Have / Has + Verb 3", id: "Sudah / Telah / Pernah" },
                    { en: "Been / Tried / Seen / Done", id: "Irregular V3 (Pernah ke / Mencoba / Melihat / Melakukan)" },
                    { en: "Already / Just / Yet", id: "Sudah / Baru saja / Belum" },
                    { en: "Ever / Never", id: "Pernah / Tidak pernah (pengalaman hidup)" },
                    { en: "For / Since", id: "Selama (durasi: for 3 years) / Sejak (titik awal: since 2023)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menanyakan Pengalaman & Pekerjaan Selesai",
                        formula: [
                            { text: "Have you ever", fixed: true },
                            { text: "[Verb 3]", fixed: false },
                            { text: "? • I have already", fixed: true },
                            { text: "[Verb 3]", fixed: false }
                        ],
                        tip: "Gunakan 'for' untuk hitungan lama waktu (for two years), dan 'since' untuk tahun/bulan mulai (since 2020).",
                        exampleEn: "Have you ever been to Bali before? I have already cleaned your room.",
                        exampleId: "Apakah Anda pernah ke Bali sebelumnya? Saya sudah membersihkan kamar Anda."
                    }
                ],
                keyPhrases: [
                    { situation: "Menanyakan pengalaman", en: "Have you ever been to East Bali before?", id: "Apakah Anda pernah ke Bali Timur sebelumnya?" },
                    { situation: "Pekerjaan selesai", en: "I have already cleaned and refreshed your pavilion.", id: "Saya sudah membersihkan dan merapikan paviliun Anda." },
                    { situation: "Baru saja terjadi", en: "Your taxi has just arrived at the lobby.", id: "Taksi Anda baru saja tiba di lobi." },
                    { situation: "Durasi bekerja", en: "I have worked at Kaura in Manggis for three years.", id: "Saya sudah bekerja di Kaura di Manggis selama tiga tahun." }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"Has our taxi arrived yet?\"",
                        staff: "Yes, your taxi has just arrived at the lobby.",
                        id: "Ya, taksi Anda baru saja tiba di lobi.",
                        formula: [{ text: "Yes, your taxi has just", fixed: true }, { text: "[Verb 3]", fixed: false }],
                        tip: "'Has just + V3' menunjukkan kejadian yang baru saja terjadi beberapa detik/menit lalu."
                    },
                    {
                        guest: "Pertanyaan: \"How long have you worked here?\"",
                        staff: "I have worked here since 2023, and I love meeting guests from around the world.",
                        id: "Saya sudah bekerja di sini sejak 2023, dan saya senang bertemu tamu dari seluruh dunia.",
                        formula: [{ text: "I have worked here since", fixed: true }, { text: "[Tahun]", fixed: false }],
                        tip: "Gunakan 'since' jika menyebut tahun spesifik."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "_____ you ever tried Balinese Lawar?", options: ["Have", "Has", "Did"], answer: 0 },
                    { type: "mcq", question: "She _____ already finished her work.", options: ["has", "have", "is"], answer: 0 },
                    { type: "mcq", question: "I have lived in Manggis _____ 2020.", options: ["since", "for", "yet"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat informasi taksi baru saja tiba:", words: ["Your", "taxi", "has", "just", "arrived", "at", "the", "lobby."], answerText: "Your taxi has just arrived at the lobby." }
                ]
            },

            // ================= TAHAP 4: PRO FLUENCY & SURVIVAL BOOSTERS (30-36) =================
            {
                id: 30, track: "lvl4", code: "Module 30", shortTitle: "Essential Words",
                title: "Essential Words: 30 Kosakata Inti Percakapan Harian",
                icon: "fa-star",
                goal: "Menguasai 30 kata kerja, kata benda, dan kata keterangan paling sering muncul dalam percakapan nyata sehari-hari.",
                wordBank: [
                    { en: "Need / Want / Know / Think", id: "Butuh / Ingin / Tahu / Pikir" },
                    { en: "Look for / Find", id: "Mencari / Menemukan" },
                    { en: "Bring / Take / Wait / Ask / Tell", id: "Membawa / Menunggu / Bertanya / Memberi tahu" },
                    { en: "Time / Way / Thing / Place", id: "Waktu / Jalan-arah / Benda / Tempat" },
                    { en: "Problem / Information / Schedule", id: "Masalah / Informasi / Jadwal" },
                    { en: "Driver / Key / Phone / Charger", id: "Sopir / Kunci / Ponsel / Pengisi daya" },
                    { en: "Actually / Maybe / Of course", id: "Sebenarnya / Mungkin / Tentu saja" },
                    { en: "Wait a moment / Everything / Anything else", id: "Tunggu sebentar / Segalanya / Ada hal lain" },
                    { en: "Almost / Enough / Busy / Ready", id: "Hampir / Cukup / Sibuk / Siap" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menggabungkan Kata Inti di Lapangan",
                        formula: [
                            { text: "Everything is", fixed: true },
                            { text: "[ready]", fixed: false },
                            { text: ". Do you need", fixed: true },
                            { text: "[anything else]", fixed: false },
                            { text: "?", fixed: true }
                        ],
                        tip: "Kombinasi kata inti ini bisa dipakai di hampir semua situasi pelayanan.",
                        exampleEn: "Everything is ready. Do you need anything else?",
                        exampleId: "Semuanya sudah siap. Apakah Anda butuh hal lain?"
                    }
                ],
                keyPhrases: [
                    { situation: "Mencari barang", en: "I am looking for my room key and phone charger.", id: "Saya sedang mencari kunci kamar dan pengisi daya ponsel saya." },
                    { situation: "Memastikan kesiapan", en: "Everything is ready for your morning tour.", id: "Semuanya sudah siap untuk tur pagi Anda." },
                    { situation: "Menawarkan bantuan lain", en: "Do you need anything else at the moment?", id: "Apakah Anda butuh hal lain saat ini?" },
                    { situation: "Menjelaskan situasi sebenarnya", en: "Actually, the beach is only ten minutes away from here.", id: "Sebenarnya, pantainya hanya sepuluh menit dari sini." }
                ],
                quickResponses: [
                    {
                        guest: "Situasi: \"Excuse me, I need some information about tomorrow's schedule.\"",
                        staff: "Of course! Wait a moment, I will check the schedule for you.",
                        id: "Tentu saja! Tunggu sebentar, saya akan cek jadwalnya untuk Anda.",
                        formula: [{ text: "Of course! Wait a moment, I will check", fixed: true }, { text: "[information / schedule]", fixed: false }],
                        tip: "Gunakan 'Of course!' dan 'Wait a moment' agar terdengar sigap membantu."
                    },
                    {
                        guest: "Tamu bertanya: \"Is ten minutes enough to pack our bags?\"",
                        staff: "Yes, ten minutes is enough. Take your time, no rush!",
                        id: "Ya, sepuluh menit sudah cukup. Santai saja, tidak perlu buru-buru!",
                        formula: [{ text: "Yes,", fixed: true }, { text: "[Waktu]", fixed: false }, { text: "is enough. Take your time!", fixed: true }],
                        tip: "'Take your time' membuat tamu merasa nyaman dan tidak tertekan."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Arti dari frasa \"Look for\" adalah...", options: ["Melihat ke atas", "Mencari", "Menjaga"], answer: 1 },
                    { type: "mcq", question: "Kata yang memiliki arti \"Sebenarnya\" adalah...", options: ["Actually", "Probably", "Of course"], answer: 0 },
                    { type: "mcq", question: "Ungkapan untuk menyuruh seseorang \"tunggu sebentar\" adalah...", options: ["Wait a moment", "Anything else", "Look for"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat kesiapan layanan berikut:", words: ["Everything", "is", "ready.", "Do", "you", "need", "anything", "else?"], answerText: "Everything is ready. Do you need anything else?" }
                ]
            },
            {
                id: 31, track: "lvl4", code: "Module 31", shortTitle: "Clarifying Talk",
                title: "Clarifying Talk: Cara Sopan Minta Pengulangan Bicara",
                icon: "fa-life-ring",
                goal: "Tetap tenang, sopan, dan profesional ketika lawan bicara berbicara terlalu cepat atau menggunakan kosakata yang tidak dimengerti.",
                wordBank: [
                    { en: "Pardon? / Excuse me? / Sorry?", id: "Meminta mengulang dengan sopan (hindari kata 'What?')" },
                    { en: "Speak slowly", id: "Berbicara lebih pelan" },
                    { en: "Repeat that", id: "Mengulangi kalimat tersebut" },
                    { en: "Mean / Meaning", id: "Maksud / Arti" },
                    { en: "Colleague / Supervisor", id: "Rekan kerja / Penyelia" }
                ],
                sentenceBuilder: [
                    {
                        title: "Meminta Lawan Bicara Mengulang Lebih Pelan",
                        formula: [
                            { text: "I am sorry, could you please", fixed: true },
                            { text: "[speak a little slower / repeat that]", fixed: false },
                            { text: "?", fixed: true }
                        ],
                        tip: "Jangan pernah menjawab 'What?' saat tidak mendengar jelas; selalu gunakan 'Pardon?' atau 'I am sorry, could you repeat that?'.",
                        exampleEn: "I am sorry, could you please speak a little slower?",
                        exampleId: "Maaf, bisakah Anda berbicara sedikit lebih pelan?"
                    }
                ],
                keyPhrases: [
                    { situation: "Minta diulang pelan", en: "I am sorry, could you please speak a little slower?", id: "Maaf, bisakah Anda berbicara sedikit lebih pelan?" },
                    { situation: "Konfirmasi pemahaman", en: "Do you mean you want to check out at 12?", id: "Apakah maksud Anda ingin check-out jam 12?" },
                    { situation: "Minta bantuan rekan", en: "One moment please, let me get my colleague to assist you better.", id: "Tunggu sebentar, biar saya panggilkan rekan saya untuk membantu lebih baik." },
                    { situation: "Minta menuliskan nama", en: "Could you please spell your last name for me?", id: "Bisakah Anda mengeja nama belakang Anda untuk saya?" }
                ],
                quickResponses: [
                    {
                        guest: "Situasi: Lawan bicara berbicara sangat cepat dengan logat kental.",
                        staff: "I am sorry, could you please repeat that a little slower?",
                        id: "Maaf, bisakah Anda mengulanginya sedikit lebih pelan?",
                        formula: [{ text: "Do you mean", fixed: true }, { text: "[Tebakan Maksud Tamu]", fixed: false }, { text: "?", fixed: true }],
                        tip: "Gunakan 'Do you mean...' untuk memastikan maksud mereka tanpa menebak-nebak."
                    },
                    {
                        guest: "Situasi: Nama tamu sulit didengar saat check-in.",
                        staff: "Pardon me, Sir. Could you please spell your name for me?",
                        id: "Maaf, Pak. Bisakah Anda mengeja nama Anda untuk saya?",
                        formula: [{ text: "Pardon me. Could you please spell", fixed: true }, { text: "[your name]", fixed: false }, { text: "?", fixed: true }],
                        tip: "Meminta mengeja ('spell') mencegah kesalahan pencatatan data tamu."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Jika tidak mendengar ucapan tamu dengan jelas, kata yang paling sopan adalah...", options: ["What?!", "I am sorry, could you please repeat that?", "I do not know."], answer: 1 },
                    { type: "mcq", question: "Jika lawan bicara berbicara terlalu cepat, kita dapat meminta...", options: ["Speak slowly", "Stop talking", "Speak louder"], answer: 0 },
                    { type: "mcq", question: "Untuk mengonfirmasi pemahaman, frasa yang digunakan adalah...", options: ["Do you mean...?", "Are you sure...?", "Why do you say...?"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat meminta lawan bicara pelan-pelan:", words: ["I", "am", "sorry,", "could", "you", "please", "speak", "a", "little", "slower?"], answerText: "I am sorry, could you please speak a little slower?" }
                ]
            },
            {
                id: 32, track: "lvl4", code: "Module 32", shortTitle: "Travel Rescue",
                title: "Travel Rescue: Solusi Telat, Ubah Jadwal & Barang Hilang",
                icon: "fa-suitcase-rolling",
                goal: "Menangani situasi darurat perjalanan seperti keterlambatan transportasi, perubahan jadwal (reschedule), dan kehilangan barang saat bepergian.",
                wordBank: [
                    { en: "Delayed / Running late", id: "Tertunda / Terlambat dari jadwal" },
                    { en: "Stuck in traffic", id: "Terjebak macet" },
                    { en: "Reschedule / Cancel", id: "Jadwalkan ulang / Batalkan" },
                    { en: "Missed the flight / Boarding pass", id: "Ketinggalan pesawat / Tiket masuk pesawat" },
                    { en: "Lost luggage / Police station", id: "Bagasi hilang / Kantor polisi" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menginformasikan Keterlambatan & Ubah Jadwal",
                        formula: [
                            { text: "Can we reschedule our", fixed: true },
                            { text: "[pick-up time / tour]", fixed: false },
                            { text: "to", fixed: true },
                            { text: "[Jam Baru]", fixed: false },
                            { text: "?", fixed: true }
                        ],
                        tip: "Gunakan 'running late' atau 'stuck in traffic' untuk menjelaskan alasan keterlambatan secara sopan.",
                        exampleEn: "I am sorry I am running late, I am stuck in traffic.",
                        exampleId: "Maaf saya terlambat, saya terjebak macet."
                    }
                ],
                keyPhrases: [
                    { situation: "Info terlambat macet", en: "I am sorry I am running late, I am stuck in traffic.", id: "Maaf saya terlambat, saya terjebak macet." },
                    { situation: "Mengubah jadwal", en: "Can we reschedule our pick-up time to 3 PM?", id: "Bisakah kita ubah jadwal penjemputan ke jam 3 sore?" },
                    { situation: "Meminta bantuan darurat", en: "I lost my bag. Could you help me contact the police?", id: "Tas saya hilang. Bisakah bantu saya menghubungi polisi?" },
                    { situation: "Info penerbangan tertunda", en: "Our flight is delayed by one hour, so we will arrive later tonight.", id: "Penerbangan kami tertunda satu jam, jadi kami akan tiba lebih malam." }
                ],
                quickResponses: [
                    {
                        guest: "Tamu panik: \"I lost my bag at the market! Could you help me contact the police?\"",
                        staff: "Do not worry, Sir. I will help you call the police station right away.",
                        id: "Jangan khawatir, Pak. Saya akan bantu menelepon kantor polisi sekarang juga.",
                        formula: [{ text: "Do not worry. I will help you", fixed: true }, { text: "[Tindakan Bantuan]", fixed: false }],
                        tip: "Tenangkan tamu dan bantu hubungi pihak berwenang atau maskapai."
                    },
                    {
                        guest: "Tamu menelepon: \"Our flight is delayed by two hours!\"",
                        staff: "No problem at all! We will update your driver's pick-up schedule.",
                        id: "Tidak masalah sama sekali! Kami akan perbarui jadwal penjemputan sopir Anda.",
                        formula: [{ text: "No problem at all! We will update", fixed: true }, { text: "[your schedule / pick-up]", fixed: false }],
                        tip: "Pastikan tamu tenang bahwa penjemputan akan disesuaikan."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Istilah untuk menjadwalkan ulang keberangkatan atau penjemputan adalah...", options: ["Refund", "Reschedule", "Check-in"], answer: 1 },
                    { type: "mcq", question: "\"Stuck in traffic\" berarti...", options: ["Terjebak macet", "Ban bocor", "Kehabisan bensin"], answer: 0 },
                    { type: "mcq", question: "Jika bagasi atau barang bawaan hilang, istilah yang tepat adalah...", options: ["Lost luggage", "Boarding pass", "Delayed"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat permintaan ubah jadwal jemput:", words: ["Can", "we", "reschedule", "our", "pick-up", "time", "to", "3", "PM?"], answerText: "Can we reschedule our pick-up time to 3 PM?" }
                ]
            },
            {
                id: 33, track: "lvl4", code: "Module 33", shortTitle: "Natural English",
                title: "Natural English: Hindari Jebakan Terjemahan Kaku",
                icon: "fa-triangle-exclamation",
                goal: "Menghindari kesalahan terjemahan langsung dari bahasa Indonesia ke bahasa Inggris agar terdengar lebih natural.",
                wordBank: [
                    { en: "I am bored (bukan boring)", id: "Saya bosan (-ed untuk perasaan, -ing untuk sifat)" },
                    { en: "Thank you in advance (bukan thanks before)", id: "Terima kasih sebelumnya" },
                    { en: "I have been to Bali (bukan ever go)", id: "Saya pernah ke Bali" },
                    { en: "May I ask who is calling?", id: "Sopan saat menanyakan nama penelepon" },
                    { en: "Join us (bukan join with us)", id: "Bergabung dengan kami (tanpa 'with')" },
                    { en: "Keep it up! / You can do it! (bukan keep spirit)", id: "Tetap semangat!" },
                    { en: "I will be right back (bukan I want to back)", id: "Saya akan segera kembali" }
                ],
                sentenceBuilder: [
                    {
                        title: "Mengubah Terjemahan Kaku ke Bahasa Inggris Natural",
                        formula: [
                            { text: "Hindari:", fixed: true },
                            { text: "Thanks before / Join with us", fixed: false },
                            { text: "→ Pakai:", fixed: true },
                            { text: "Thank you in advance / Join us", fixed: false }
                        ],
                        tip: "Kata 'join' sudah mengandung arti 'bergabung dengan', jadi jangan tambahkan 'with'.",
                        exampleEn: "Excuse me for a moment, I will be right back.",
                        exampleId: "Permisi sebentar, saya akan segera kembali."
                    }
                ],
                keyPhrases: [
                    { situation: "Segera kembali", en: "Excuse me for a moment, I will be right back.", id: "Permisi sebentar, saya akan segera kembali." },
                    { situation: "Terima kasih di awal", en: "Thank you in advance for your help!", id: "Terima kasih sebelumnya atas bantuan Anda!" },
                    { situation: "Mengajak bergabung", en: "Feel free to join us for afternoon tea!", id: "Silakan bergabung dengan kami untuk minum teh sore!" },
                    { situation: "Memberi semangat", en: "Keep up the great work! You are doing amazing.", id: "Pertahankan kerja bagusmu! Kamu melakukannya dengan luar biasa." }
                ],
                quickResponses: [
                    {
                        guest: "Situasi: Kamu harus meninggalkan meja sebentar untuk mengecek data.",
                        staff: "Excuse me for a moment, I will be right back.",
                        id: "Permisi sebentar, saya akan segera kembali.",
                        formula: [{ text: "Excuse me for a moment, I will be", fixed: true }, { text: "right back", fixed: false }],
                        tip: "Jangan ucapkan 'I want to back' karena 'back' bukan kata kerja."
                    },
                    {
                        guest: "Situasi: Kamu ingin mengajak tamu ikut kelas memasak.",
                        staff: "Would you like to join us for our Balinese cooking class today?",
                        id: "Apakah Anda mau bergabung dengan kami untuk kelas memasak Bali hari ini?",
                        formula: [{ text: "Would you like to join us for", fixed: true }, { text: "[Nama Kegiatan]", fixed: false }, { text: "?", fixed: true }],
                        tip: "Selalu gunakan 'join us', bukan 'join with us'."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Spot the Mistake: Perbaikan yang benar untuk kalimat salah \"I am very boring waiting here\" adalah...", options: ["I am very bored waiting here.", "I am very bore waiting here.", "I very boring waiting here."], answer: 0 },
                    { type: "mcq", question: "Spot the Mistake: Kalimat manakah yang BENAR dan natural?", options: ["Please join us for dinner.", "Please join with us for dinner.", "Thanks before for your help."], answer: 0 },
                    { type: "mcq", question: "Ungkapan natural untuk memberi semangat \"Keep it up!\" sering disalahterjemahkan menjadi...", options: ["Keep spirit!", "Stay strong!", "Good luck!"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat natural saat izin sebentar:", words: ["Excuse", "me", "for", "a", "moment,", "I", "will", "be", "right", "back."], answerText: "Excuse me for a moment, I will be right back." }
                ]
            },
            {
                id: 34, track: "lvl4", code: "Module 34", shortTitle: "Numbers & Currency",
                title: "Numbers & Currency: Membaca Harga Rupiah & Mata Uang Asing",
                icon: "fa-coins",
                goal: "Membaca angka ratusan, ribuan, dan jutaan Rupiah dengan lancar serta membantu tamu soal penukaran mata uang asing.",
                wordBank: [
                    { en: "Hundred / Thousand / Million", id: "Ratus (100) / Ribu (1.000) / Juta (1.000.000)" },
                    { en: "Fifty thousand Rupiah", id: "Lima puluh ribu Rupiah (Rp50.000)" },
                    { en: "Two hundred fifty thousand", id: "Dua ratus lima puluh ribu (Rp250.000)" },
                    { en: "One million five hundred thousand", id: "Satu juta lima ratus ribu (Rp1.500.000)" },
                    { en: "Exchange rate / Money changer", id: "Nilai tukar kurs / Tempat penukaran uang" },
                    { en: "Change / Small bills", id: "Uang kembalian / Uang pecahan kecil" }
                ],
                sentenceBuilder: [
                    {
                        title: "Membaca Nominal Ribuan & Jutaan Rupiah",
                        formula: [
                            { text: "The total is", fixed: true },
                            { text: "[Angka + hundred]", fixed: false },
                            { text: "thousand Rupiah.", fixed: true }
                        ],
                        tip: "Untuk Rp350.000, baca 'three hundred fifty' dulu baru tambahkan 'thousand Rupiah'.",
                        exampleEn: "The total is three hundred fifty thousand Rupiah.",
                        exampleId: "Totalnya tiga ratus lima puluh ribu Rupiah."
                    }
                ],
                keyPhrases: [
                    { situation: "Menyebutkan harga makanan", en: "A fresh young coconut is forty-five thousand Rupiah.", id: "Satu kelapa muda segar harganya empat puluh lima ribu Rupiah." },
                    { situation: "Menyebutkan biaya layanan", en: "The private airport transfer is six hundred fifty thousand Rupiah.", id: "Antar-jemput bandara pribadi biayanya enam ratus lima puluh ribu Rupiah." },
                    { situation: "Menyebutkan nominal jutaan", en: "That package is two million five hundred thousand Rupiah.", id: "Paket tersebut harganya dua juta lima ratus ribu Rupiah." },
                    { situation: "Menanyakan uang kembalian", en: "Here is your change, fifty thousand Rupiah. Thank you!", id: "Ini uang kembalian Anda, lima puluh ribu Rupiah. Terima kasih!" }
                ],
                quickResponses: [
                    {
                        guest: "Pertanyaan: \"How much is the extra bed per night?\"",
                        staff: "It is three hundred fifty thousand Rupiah per night, including breakfast.",
                        id: "Harganya tiga ratus lima puluh ribu Rupiah per malam, sudah termasuk sarapan.",
                        formula: [{ text: "It is", fixed: true }, { text: "[Nominal]", fixed: false }, { text: "thousand Rupiah per night.", fixed: true }],
                        tip: "Ucapkan angka dengan jelas dan sebutkan apa saja yang sudah termasuk."
                    },
                    {
                        guest: "Pertanyaan: \"Where is a safe place to exchange US dollars?\"",
                        staff: "You should use an authorized money changer or a bank in town.",
                        id: "Anda sebaiknya menggunakan money changer resmi atau bank di kota.",
                        formula: [{ text: "You should use an", fixed: true }, { text: "[authorized money changer / bank]", fixed: false }],
                        tip: "Selalu arahkan tamu ke tempat penukaran resmi berizin."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Bagaimana cara membaca Rp250.000 dalam bahasa Inggris?", options: ["Two hundred fifty thousand Rupiah", "Two fifty million Rupiah", "Twenty-five thousand Rupiah"], answer: 0 },
                    { type: "mcq", question: "Nominal \"One million five hundred thousand Rupiah\" sama dengan...", options: ["Rp1.500.000", "Rp150.000", "Rp15.000.000"], answer: 0 },
                    { type: "mcq", audio: true, audioText: "The total bill is seventy-five thousand Rupiah.", question: "Dengarkan audio: Berapa total tagihan yang disebutkan?", options: ["Rp75.000", "Rp57.000", "Rp750.000"], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat menyebutkan harga berikut:", words: ["The", "total", "is", "three", "hundred", "fifty", "thousand", "Rupiah."], answerText: "The total is three hundred fifty thousand Rupiah." }
                ]
            },
            {
                id: 35, track: "lvl4", code: "Module 35", shortTitle: "Phone & Messages",
                title: "Phone & Messages: Etika Telepon & Pesan WhatsApp Sopan",
                icon: "fa-phone-volume",
                goal: "Mengangkat telepon dengan salam profesional, meminta penelepon menunggu, dan menulis pesan singkat yang jelas.",
                wordBank: [
                    { en: "Speaking / How may I help you?", id: "Sedang berbicara / Ada yang bisa saya bantu?" },
                    { en: "Hold the line / One moment please", id: "Mohon tunggu sebentar di telepon" },
                    { en: "Put you through / Transfer", id: "Menyambungkan telepon Anda" },
                    { en: "Take a message / Call back", id: "Mencatat pesan / Menelepon kembali" },
                    { en: "Confirm / Booking details", id: "Mengonfirmasi / Rincian pemesanan" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menjawab Telepon Masuk dengan Profesional",
                        formula: [
                            { text: "Good morning, Kaura Front Office,", fixed: true },
                            { text: "[Nama Anda]", fixed: false },
                            { text: "speaking. How may I help you?", fixed: true }
                        ],
                        tip: "Sebutkan salam, nama tempat/departemen, nama Anda, lalu tawarkan bantuan.",
                        exampleEn: "Good morning, Kaura Front Office, David speaking. How may I help you?",
                        exampleId: "Selamat pagi, Kaura Front Office, dengan David. Ada yang bisa saya bantu?"
                    }
                ],
                keyPhrases: [
                    { situation: "Mengangkat telepon", en: "Good morning, Kaura Front Office, David speaking. How may I help you?", id: "Selamat pagi, Kaura Front Office, dengan David. Ada yang bisa saya bantu?" },
                    { situation: "Meminta menunggu sebentar", en: "Could you please hold the line for a moment while I check?", id: "Bisakah Anda menunggu sebentar di telepon selagi saya periksa?" },
                    { situation: "Mencatat pesan", en: "He is away at the moment. May I take a message for him?", id: "Beliau sedang keluar sebentar. Boleh saya catat pesan untuk beliau?" },
                    { situation: "Konfirmasi lewat WhatsApp", en: "Hello Mr. Wilson, this is Kaura Team confirming your pick-up tomorrow at 9 AM.", id: "Halo Pak Wilson, ini Tim Kaura mengonfirmasi penjemputan Anda besok jam 9 pagi." }
                ],
                quickResponses: [
                    {
                        guest: "Penelepon: \"Hello, can I speak with the manager, please?\"",
                        staff: "Certainly. May I ask who is calling, please? One moment while I put you through.",
                        id: "Tentu. Boleh saya tahu dengan siapa saya berbicara? Tunggu sebentar selagi saya sambungkan.",
                        formula: [{ text: "May I ask who is calling, please? One moment while I", fixed: true }, { text: "[put you through]", fixed: false }],
                        tip: "Gunakan 'May I ask who is calling?' bukan 'Who are you?'."
                    },
                    {
                        guest: "Penelepon: \"The signal is breaking up, I cannot hear you.\"",
                        staff: "I am sorry about the bad connection. Let me send the details via WhatsApp message.",
                        id: "Mohon maaf atas koneksi yang kurang jelas. Biar saya kirimkan rinciannya lewat pesan WhatsApp.",
                        formula: [{ text: "Let me send the details via", fixed: true }, { text: "[WhatsApp message / email]", fixed: false }],
                        tip: "Tawarkan mengirim pesan tertulis jika sinyal telepon terputus-putus."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "Cara paling sopan menanyakan identitas penelepon adalah...", options: ["May I ask who is calling, please?", "Who are you?", "What is your name now?"], answer: 0 },
                    { type: "mcq", question: "Apa arti frasa \"Hold the line\" dalam percakapan telepon?", options: ["Menutup telepon", "Menunggu sebentar di sambungan telepon", "Menekan tombol merah"], answer: 1 },
                    { type: "mcq", question: "Jika rekan yang dicari sedang tidak di tempat, kita dapat menawarkan...", options: ["May I take a message?", "Call again never.", "I do not care."], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat pembuka telepon profesional berikut:", words: ["Good", "morning,", "David", "speaking.", "How", "may", "I", "help", "you?"], answerText: "Good morning, David speaking. How may I help you?" }
                ]
            },
            {
                id: 36, track: "lvl4", code: "Module 36", shortTitle: "Opinions & Reasons",
                title: "Opinions & Reasons: Menyampaikan Pendapat & Alasan Logis",
                icon: "fa-lightbulb",
                goal: "Mengungkapkan pendapat pribadi dengan sopan serta menghubungkan ide menggunakan kata sambung (because, so, however).",
                wordBank: [
                    { en: "I think / In my opinion", id: "Menurut saya / Menurut pendapat saya" },
                    { en: "I agree / That is a great idea", id: "Saya setuju / Itu ide yang bagus" },
                    { en: "Because / Since", id: "Karena (menjelaskan sebab)" },
                    { en: "So / Therefore", id: "Jadi / Oleh karena itu (menjelaskan akibat)" },
                    { en: "However / On the other hand", id: "Namun / Di sisi lain (kontras)" }
                ],
                sentenceBuilder: [
                    {
                        title: "Menyampaikan Saran + Alasan (Because / So)",
                        formula: [
                            { text: "I think you should", fixed: true },
                            { text: "[Saran]", fixed: false },
                            { text: "because", fixed: true },
                            { text: "[Alasan]", fixed: false }
                        ],
                        tip: "Menambahkan alasan dengan 'because' membuat rekomendasi Anda terdengar jauh lebih meyakinkan.",
                        exampleEn: "I think you should leave at 7 AM because traffic gets busy later.",
                        exampleId: "Menurut saya Anda sebaiknya berangkat jam 7 pagi karena lalu lintas mulai ramai setelahnya."
                    }
                ],
                keyPhrases: [
                    { situation: "Memberi rekomendasi beralasan", en: "I think you should leave at 7 AM because the road gets busy later.", id: "Menurut saya Anda sebaiknya berangkat jam 7 pagi karena jalanan mulai ramai setelahnya." },
                    { situation: "Menjelaskan akibat (So)", en: "It rained this morning, so the garden path is a little wet.", id: "Tadi pagi turun hujan, jadi jalan setapak taman agak basah." },
                    { situation: "Menyampaikan kontras (However)", en: "The hike is quite steep; however, the view from the top is worth it.", id: "Pendakiannya cukup curam; namun, pemandangan dari puncaknya sangat sepadan." },
                    { situation: "Menyetujui ide rekan", en: "I agree with you. Preparing warm ginger tea is a great idea.", id: "Saya setuju dengan Anda. Menyiapkan teh jahe hangat adalah ide bagus." }
                ],
                quickResponses: [
                    {
                        guest: "Tamu bertanya: \"Should we visit Nusa Penida today? The waves look big.\"",
                        staff: "In my opinion, it is better to wait until tomorrow because the sea will be calmer.",
                        id: "Menurut pendapat saya, lebih baik menunggu sampai besok karena laut akan lebih tenang.",
                        formula: [{ text: "In my opinion, it is better to", fixed: true }, { text: "[Saran]", fixed: false }, { text: "because", fixed: true }, { text: "[Alasan]", fixed: false }],
                        tip: "Gunakan 'In my opinion' untuk menyampaikan saran keselamatan dengan halus."
                    },
                    {
                        guest: "Rekan kerja bertanya: \"Should we move the welcome drinks indoors?\"",
                        staff: "Yes, I agree, because dark clouds are coming.",
                        id: "Ya, saya setuju, karena awan mendung mulai datang.",
                        formula: [{ text: "Yes, I agree, because", fixed: true }, { text: "[Alasan]", fixed: false }],
                        tip: "Gunakan 'I agree' diikuti 'because' untuk mendukung keputusan tim."
                    }
                ],
                quizzes: [
                    { type: "mcq", question: "We should leave early _____ the airport is about two hours away.", options: ["because", "however", "so"], answer: 0 },
                    { type: "mcq", question: "The weather is very sunny today, _____ we should bring sunglasses.", options: ["so", "because", "however"], answer: 0 },
                    { type: "mcq", question: "Ungkapan sopan untuk mengawali pendapat pribadi adalah...", options: ["In my opinion...", "You must listen to me...", "Because I say so..."], answer: 0 },
                    { type: "wordbank", question: "Susun kalimat pendapat dan alasan berikut:", words: ["I", "think", "you", "should", "leave", "early", "because", "of", "traffic."], answerText: "I think you should leave early because of traffic." }
                ]
            }
        ];

 const roleplayChallenges = [
            {
                id: "rp-hosp-1",
                tag: "Hospitality • Check-Out Emergency",
                title: "Tamu Terburu-buru & Paspor Tertinggal",
                desc: "Menangani tamu yang terburu-buru ke bandara lalu sadar paspornya tertinggal di brankas.",
                dialogue: [
                    { role: "Staff", en: "Good morning, Sir! Are you checking out today? How was your stay at Kaura?", id: "Selamat pagi, Pak! Apakah check-out hari ini? Bagaimana menginapnya di Kaura?" },
                    { role: "Guest", en: "It was wonderful, thank you! Can you help put my bags in the taxi? I am in a hurry for my flight.", id: "Sangat menyenangkan, terima kasih! Bisa bantu masukkan tas saya ke taksi? Saya sedang terburu-buru mengejar pesawat." },
                    { role: "Staff", en: "Certainly, Sir. Let me load your luggage. Before I close the trunk, please double-check that you have your passport and phone with you.", id: "Tentu, Pak. Biar saya masukkan kopernya. Sebelum bagasi ditutup, mohon periksa kembali paspor dan ponsel Anda." },
                    { role: "Guest", en: "Oh no! I left my passport inside the safety box in Room 302!", id: "Oh tidak! Paspor saya tertinggal di dalam brankas di Kamar 302!" },
                    { role: "Staff", en: "Do not worry, Sir. Please wait here by the taxi. I will radio our Housekeeping and Front Office team to bring it down right away.", id: "Jangan khawatir, Pak. Silakan tunggu di dekat taksi. Saya akan menghubungi tim Housekeeping dan Front Office lewat radio untuk membawanya turun sekarang juga." },
                    { role: "Guest", en: "Thank you so much, you saved my flight!", id: "Terima kasih banyak, Anda menyelamatkan penerbangan saya!" }
                ]
            },
            {
                id: "rp-hosp-2",
                tag: "Hospitality • Morning Care & Bali Guide",
                title: "Sapaan Pagi, Keluhan AC & Wisata Terdekat",
                desc: "Menggabungkan obrolan pagi, solusi cepat keluhan AC, dan rekomendasi sunset di sekitar sini.",
                dialogue: [
                    { role: "Staff", en: "Good morning, Madam! Did you sleep well last night?", id: "Selamat pagi, Bu! Apakah tidurnya nyenyak semalam?" },
                    { role: "Guest", en: "Good morning! Actually, the AC was a bit noisy, so it was hard to sleep.", id: "Selamat pagi! Sebenarnya, AC-nya agak berisik, jadi agak sulit tidur." },
                    { role: "Staff", en: "I am very sorry to hear that, Madam. Let me have our Engineering team check and fix it right away while you are out.", id: "Mohon maaf mendengarnya, Bu. Biar tim Engineering kami periksa dan perbaiki sekarang juga selagi Anda keluar." },
                    { role: "Guest", en: "That would be great, thank you. Do you have any recommendations for a nice beach and sunset spot nearby?", id: "Itu bagus sekali, terima kasih. Apakah ada rekomendasi pantai dan tempat melihat sunset di dekat sini?" },
                    { role: "Staff", en: "For white sand, I recommend Virgin Beach, only 15 minutes away. And for sunset, you can visit Bukit Asah!", id: "Untuk pasir putih, saya rekomendasikan Virgin Beach, hanya 15 menit dari sini. Dan untuk sunset, Anda bisa ke Bukit Asah!" }
                ]
            },
            {
                id: "rp-hosp-3",
                tag: "Hospitality • Turndown & Culture",
                title: "Layanan Malam & Etika Pura Bali",
                desc: "Menawarkan anti-nyamuk elektrik dan menjelaskan aturan sarung/selendang sebelum ke Pura.",
                dialogue: [
                    { role: "Staff", speakerGender: "female", en: "Housekeeping! Good evening. My name is Emma. May I come in for the turndown service?", id: "Housekeeping! Selamat malam. Nama saya Emma. Boleh saya masuk untuk layanan turndown?" },
                    { role: "Guest", speakerGender: "male", en: "Yes, please come in. Also, we want to visit a local temple tomorrow. What should we wear?", id: "Ya, silakan masuk. Juga, kami ingin mengunjungi pura lokal besok. Apa yang harus kami pakai?" },
                    { role: "Staff", speakerGender: "female", en: "To enter a temple, you need to wear a sarong and a sash around your waist. You can borrow them for free at our Front Office.", id: "Untuk masuk pura, Anda harus memakai kain sarung dan selendang di pinggang. Anda bisa meminjamnya gratis di Front Office kami." },
                    { role: "Guest", speakerGender: "male", en: "That is great to know! Thank you for the helpful advice.", id: "Bagus sekali mengetahuinya! Terima kasih atas saran yang sangat membantu." }
                ]
            },
            {
                id: "rp-gen-1",
                tag: "General English • Everyday Life",
                title: "Memesan Makanan & Menanyakan Arah",
                desc: "Praktik memesan makanan tanpa pedas dan menanyakan lokasi apotek terdekat.",
                dialogue: [
                    { role: "Guest", speakerGender: "female", en: "Good afternoon! I would like to order fried rice, not spicy please. For dine in.", id: "Selamat siang! Saya mau pesan nasi goreng, tolong tidak pedas. Untuk makan di tempat." },
                    { role: "Staff", speakerGender: "male", en: "Certainly! Would you like anything to drink?", id: "Tentu! Apakah Anda mau minum sesuatu?" },
                    { role: "Guest", speakerGender: "female", en: "Just orange juice with no ice, please. Also, where is the nearest pharmacy?", id: "Jus jeruk tanpa es saja, tolong. Juga, di mana apotek terdekat?" },
                    { role: "Staff", speakerGender: "male", en: "Go straight ahead, then turn left at the traffic light. The pharmacy is across from the bank.", id: "Jalan lurus ke depan, lalu belok kiri di lampu merah. Apoteknya berada di seberang bank." }
                ]
            },
            {
                id: "rp-gen-2",
                tag: "General English • Survival & Fluency",
                title: "Trik Saat Tidak Paham & Masalah Macet",
                desc: "Menangani keterlambatan jadwal dengan bahasa Inggris natural.",
                dialogue: [
                    { role: "Guest", speakerGender: "male", en: "Hello, I am calling because I am running late. I am stuck in traffic right now.", id: "Halo, saya menelepon karena saya terlambat. Saya terjebak macet sekarang." },
                    { role: "Staff", speakerGender: "female", en: "I am sorry, the line is a bit noisy. Could you please speak a little slower?", id: "Maaf, sambungannya agak berisik. Bisakah Anda berbicara sedikit lebih pelan?" },
                    { role: "Guest", speakerGender: "male", en: "No problem. Can we reschedule our pick-up time to 3 PM?", id: "Tidak masalah. Bisakah kita ubah jadwal penjemputan ke jam 3 sore?" },
                    { role: "Staff", speakerGender: "female", en: "Do you mean 3 PM today? Of course! Excuse me for a moment, I will be right back to confirm with our driver.", id: "Apakah maksud Anda jam 3 sore hari ini? Tentu saja! Permisi sebentar, saya akan segera kembali untuk konfirmasi ke sopir kami." },
                    { role: "Guest", speakerGender: "male", en: "Thank you in advance for your help!", id: "Terima kasih sebelumnya atas bantuan Anda!" }
                ]
            },
            {
                id: "rp-hosp-4",
                tag: "Hospitality • Arrival & Security",
                title: "Menyambut Kedatangan & Cek Kendaraan",
                desc: "Perkenalan ramah di gerbang/lobi sambil meminta izin memeriksa bagasi sesuai prosedur standar.",
                dialogue: [
                    { role: "Staff", speakerGender: "male", en: "Good afternoon, Sir. Welcome to Kaura. My name is Leo from Security. Are you checking in today?", id: "Selamat siang, Pak. Selamat datang di Kaura. Nama saya Leo dari Security. Apakah Anda ingin check-in hari ini?" },
                    { role: "Guest", speakerGender: "male", en: "Good afternoon, Leo! Yes, we have a reservation under Mr. Miller.", id: "Selamat siang, Leo! Ya, kami punya reservasi atas nama Bapak Miller." },
                    { role: "Staff", speakerGender: "male", en: "Pleasure to meet you, Mr. Miller. Excuse me, Sir. May I check your trunk, please? It is our standard procedure.", id: "Senang bertemu Anda, Pak Miller. Permisi Pak. Boleh saya periksa bagasi mobil Anda? Ini prosedur standar kami." },
                    { role: "Guest", speakerGender: "male", en: "Sure, go ahead. Here you go.", id: "Tentu, silakan. Ini dia." },
                    { role: "Staff", speakerGender: "male", en: "Thank you very much, Sir. Everything is clear. Please drive straight ahead to the lobby drop-off area.", id: "Terima kasih banyak, Pak. Semuanya aman. Silakan jalan lurus ke depan menuju area drop-off lobi." }
                ]
            },
            {
                id: "rp-hosp-5",
                tag: "Hospitality • Housekeeping & Amenities",
                title: "Permintaan Handuk, Boks Bayi & Extra Bed",
                desc: "Melayani permintaan perlengkapan kamar tambahan serta mengonfirmasi fasilitas gratis dan berbayar.",
                dialogue: [
                    { role: "Guest", speakerGender: "female", en: "Excuse me, could we have two extra towels and a baby cot in our room?", id: "Permisi, bisakah kami minta dua handuk tambahan dan boks bayi di kamar kami?" },
                    { role: "Staff", speakerGender: "female", en: "Certainly, Madam. Both extra towels and the baby cot are complimentary.", id: "Tentu, Bu. Handuk tambahan maupun boks bayi keduanya gratis." },
                    { role: "Guest", speakerGender: "female", en: "That is wonderful! How about an extra bed for our older son?", id: "Wah bagus sekali! Bagaimana dengan kasur tambahan untuk putra sulung kami?" },
                    { role: "Staff", speakerGender: "female", en: "For an extra bed, there is an extra charge of 350,000 Rupiah per night, including breakfast. I will bring everything in 10 minutes.", id: "Untuk kasur tambahan, ada biaya tambahan Rp350.000 per malam, sudah termasuk sarapan. Saya akan bawakan semuanya dalam 10 menit." }
                ]
            },
            {
                id: "rp-hosp-6",
                tag: "Hospitality • Polite Warning & Area Control",
                title: "Menegur Area Bebas Rokok & Parkir Drop-Off",
                desc: "Mengarahkan tamu ke area merokok dan mengatur kendaraan di area khusus menurunkan tamu dengan halus.",
                dialogue: [
                    { role: "Staff", speakerGender: "male", en: "Excuse me, Sir. I am very sorry, this terrace is a non-smoking area. The smoking area is over there near the garden.", id: "Permisi, Pak. Mohon maaf sekali, teras ini area bebas rokok. Area merokok ada di sebelah sana dekat taman." },
                    { role: "Guest", speakerGender: "male", en: "Oh, I am sorry! I did not see the sign. Also, can my driver park the car right here?", id: "Oh, maafkan saya! Saya tidak melihat tandanya. Juga, apakah sopir saya boleh parkir mobil di sini?" },
                    { role: "Staff", speakerGender: "male", en: "Thank you for understanding, Sir. This area is for drop-off only, so your driver can park over there in the main parking area.", id: "Terima kasih atas pengertiannya, Pak. Area ini hanya untuk turun penumpang, jadi sopir Anda bisa parkir di sebelah sana di area parkir utama." },
                    { role: "Guest", speakerGender: "male", en: "Got it, thank you for letting us know!", id: "Baik mengerti, terima kasih sudah memberi tahu kami!" }
                ]
            },
            {
                id: "rp-hosp-7",
                tag: "Hospitality • Lost & Found",
                title: "Barang Tertinggal di Area Kolam Renang",
                desc: "Menenangkan tamu yang kehilangan barang pribadi dan menanyakan ciri-ciri serta lokasi terakhir.",
                dialogue: [
                    { role: "Guest", speakerGender: "female", en: "Excuse me, can you help me? I think I left my sunglasses and small pouch by the swimming pool.", id: "Permisi, bisakah Anda membantu saya? Saya rasa kacamata hitam dan tas kecil saya tertinggal di dekat kolam renang." },
                    { role: "Staff", speakerGender: "male", en: "Do not worry, Madam. What does the pouch look like, and where did you last see it?", id: "Jangan khawatir, Bu. Seperti apa bentuk tas kecilnya, dan di mana terakhir kali Anda melihatnya?" },
                    { role: "Guest", speakerGender: "female", en: "It is a small black leather pouch on the sunbed next to the pool bar.", id: "Tas kulit kecil berwarna hitam di kursi santai sebelah bar kolam." },
                    { role: "Staff", speakerGender: "male", en: "Please have a seat here in the lobby, Madam. We will check the pool area and our CCTV right away.", id: "Silakan duduk di lobi sini, Bu. Kami akan cek area kolam dan CCTV kami sekarang juga." }
                ]
            },
            {
                id: "rp-hosp-8",
                tag: "Hospitality • Safety & Medical Care",
                title: "Peringatan Lantai Licin & Pertolongan Pertama",
                desc: "Memberi peringatan lantai basah dan menawarkan bantuan medis saat tamu terpeleset atau merasa pusing.",
                dialogue: [
                    { role: "Staff", speakerGender: "female", en: "Excuse me, Sir! Please be careful, the floor is wet and slippery because of the rain.", id: "Permisi, Pak! Harap berhati-hati, lantainya basah dan licin karena hujan." },
                    { role: "Guest", speakerGender: "male", en: "Thank you for warning me! Actually, my wife feels a bit dizzy after walking in the sun.", id: "Terima kasih sudah mengingatkan saya! Sebenarnya, istri saya merasa agak pusing setelah berjalan di bawah matahari." },
                    { role: "Staff", speakerGender: "female", en: "I am so sorry to hear that. Please have a seat here. Would you like some cold bottled water or should I call a doctor?", id: "Mohon maaf mendengarnya. Silakan duduk di sini. Apakah Anda mau air mineral dingin atau perlu saya panggilkan dokter?" },
                    { role: "Guest", speakerGender: "male", en: "Cold water would be great first, thank you so much!", id: "Air dingin dulu akan sangat membantu, terima kasih banyak!" }
                ]
            },
            {
                id: "rp-gen-3",
                tag: "General English • Shopping & Sizes",
                title: "Belanja Baju, Cek Ukuran & Pembayaran",
                desc: "Menanyakan harga pakaian, ukuran yang tersedia, lokasi kamar pas, dan cara pembayaran.",
                dialogue: [
                    { role: "Guest", speakerGender: "female", en: "Excuse me, how much is this white linen shirt? Do you have it in size M?", id: "Permisi, berapa harga kemeja linen putih ini? Apakah ada ukuran M?" },
                    { role: "Staff", speakerGender: "female", en: "It is 250,000 Rupiah, and yes, we have size M right here.", id: "Harganya Rp250.000, dan ya, kami punya ukuran M di sini." },
                    { role: "Guest", speakerGender: "female", en: "Can I try this on? Where is the fitting room?", id: "Boleh saya coba pakai ini? Di mana kamar pasnya?" },
                    { role: "Staff", speakerGender: "female", en: "The fitting room is in the back, on your right. You can pay by cash or credit card when you are ready.", id: "Kamar pasnya ada di bagian belakang, di sebelah kanan Anda. Anda bisa bayar tunai atau kartu kredit jika sudah siap." }
                ]
            },
            {
                id: "rp-gen-4",
                tag: "General English • Time & Morning Routine",
                title: "Menanyakan Jam Sarapan & Jadwal Tur Pagi",
                desc: "Praktik menyebutkan jam dengan o'clock, quarter past, dan half past dalam percakapan harian.",
                dialogue: [
                    { role: "Guest", speakerGender: "male", en: "Good morning! What time is it now? I forgot to set my watch.", id: "Selamat pagi! Jam berapa sekarang? Saya lupa mengatur jam tangan saya." },
                    { role: "Staff", speakerGender: "female", en: "Good morning, Sir! It is quarter past seven right now.", id: "Selamat pagi, Pak! Sekarang jam tujuh lewat lima belas menit (07:15)." },
                    { role: "Guest", speakerGender: "male", en: "Great! What time does breakfast end, and when does our tour driver arrive?", id: "Bagus! Jam berapa sarapan selesai, dan kapan sopir tur kami tiba?" },
                    { role: "Staff", speakerGender: "female", en: "Breakfast is served until 10 o'clock, and your driver will arrive at half past eight.", id: "Sarapan disajikan sampai jam 10 tepat, dan sopir Anda akan tiba pada jam setengah sembilan (08:30)." }
                ]
            },
            {
                id: "rp-gen-5",
                tag: "General English • Weather & Hobbies",
                title: "Obrolan Cuaca Cerah & Hobi Akhir Pekan",
                desc: "Membangun keakraban dengan membahas cuaca Bali dan aktivitas favorit di waktu luang.",
                dialogue: [
                    { role: "Guest", speakerGender: "female", en: "It is very sunny and warm today! What do you like doing in your free time?", id: "Hari ini cerah dan hangat sekali! Apa yang suka kamu lakukan di waktu luang?" },
                    { role: "Staff", speakerGender: "male", en: "Yes, perfect weather for the beach! On weekends, I enjoy swimming, snorkeling, and hiking.", id: "Ya, cuaca yang pas untuk ke pantai! Pada akhir pekan, saya suka berenang, snorkeling, dan mendaki." },
                    { role: "Guest", speakerGender: "female", en: "That sounds fun! When is the dry season in Bali?", id: "Kedengarannya seru! Kapan musim kemarau di Bali?" },
                    { role: "Staff", speakerGender: "male", en: "In Bali, the dry season is usually from April to October.", id: "Di Bali, musim kemarau biasanya dari bulan April sampai Oktober." }
                ]
            },
            {
                id: "rp-gen-6",
                tag: "General English • Past Stories & Experiences",
                title: "Bercerita Liburan Kemarin & Pengalaman Kuliner",
                desc: "Menggunakan bentuk lampau (Verb 2) dan pengalaman (Have you ever...) saat mengobrol santai.",
                dialogue: [
                    { role: "Staff", speakerGender: "female", en: "Welcome back! Did you go to Virgin Beach yesterday?", id: "Selamat datang kembali! Apakah Anda pergi ke Virgin Beach kemarin?" },
                    { role: "Guest", speakerGender: "male", en: "Yes, we went there yesterday morning and saw very clear water!", id: "Ya, kami pergi ke sana kemarin pagi dan melihat air yang sangat jernih!" },
                    { role: "Staff", speakerGender: "female", en: "I am glad to hear that! Have you ever tried Balinese Lawar or Satay Lilit?", id: "Senang mendengarnya! Apakah Anda pernah mencoba Lawar Bali atau Sate Lilit?" },
                    { role: "Guest", speakerGender: "male", en: "We tried Satay Lilit last night at dinner, and it was delicious!", id: "Kami mencoba Sate Lilit semalam saat makan malam, dan rasanya lezat sekali!" }
                ]
            },
            {
                id: "rp-gen-7",
                tag: "General English • Bali Culture & Nyepi",
                title: "Menjelaskan Hari Raya Nyepi & Penukaran Uang",
                desc: "Memberikan informasi aturan Hari Raya Nyepi dan saran penukaran uang yang aman.",
                dialogue: [
                    { role: "Guest", speakerGender: "male", en: "Excuse me, where can I change my dollars safely, and what should we know about Nyepi?", id: "Permisi, di mana saya bisa menukar dolar dengan aman, dan apa yang perlu kami ketahui tentang Nyepi?" },
                    { role: "Staff", speakerGender: "male", en: "Please use an authorized money changer or an ATM inside a bank. As for Nyepi, it is our Silent Day.", id: "Silakan gunakan money changer resmi atau ATM di dalam bank. Untuk Nyepi, itu adalah Hari Raya Kesunyian kami." },
                    { role: "Guest", speakerGender: "male", en: "Are we allowed to walk outside to the beach during Nyepi?", id: "Apakah kami boleh berjalan keluar ke pantai selama Nyepi?" },
                    { role: "Staff", speakerGender: "male", en: "During Nyepi, everyone must stay inside the hotel and keep lights low at night. Our restaurant will still serve meals for guests.", id: "Selama Nyepi, semua orang wajib tetap di dalam hotel dan meredupkan lampu di malam hari. Restoran kami tetap menyajikan makanan untuk tamu." }
                ]
            }
        ];
    // Daftar Ucapan Semangat & Apresiasi Berdasarkan Pencapaian (Threshold)
        const milestoneDefinitions = {
            mod_1: {
                badge: "Langkah Pertama!",
                title: "Modul Pertama Tuntas!",
                desc: "Langkah awal yang hebat! Kamu sudah membuktikan kamu bisa. Terus lanjut ke modul berikutnya, satu langkah demi satu langkah!",
                icon: "fa-seedling"
            },
            mod_3: {
                badge: "3 Modul Selesai",
                title: "Konsistensi yang Keren!",
                desc: "Sudah 3 modul kamu selesaikan! Kosakata dan kepercayaan dirimu makin berkembang setiap hari. Pertahankan ritmenya!",
                icon: "fa-fire-flame-curved"
            },
            mod_5: {
                badge: "5 Modul Selesai",
                title: "Setengah Jalan Menuju Mahir!",
                desc: "Luar biasa! 5 modul sudah kamu taklukkan. Sekarang kamu makin siap menghadapi percakapan nyata dengan percaya diri!",
                icon: "fa-medal"
            },
            mod_9: {
                badge: "9 Modul Selesai",
                title: "Dedikasi Tingkat Tinggi!",
                desc: "Hebat sekali! Kamu sudah menyelesaikan 9 modul penuh. Kemampuan bahasa Inggrismu sudah naik ke level berikutnya!",
                icon: "fa-trophy"
            },
            mod_15: {
                badge: "15 Modul Selesai",
                title: "Semangat Belajar Tak Terhentikan!",
                desc: "15 modul tuntas! Konsistensimu benar-benar menginspirasi. Terus gaspol sampai seluruh materi selesai!",
                icon: "fa-crown"
            },
            mod_25: {
                badge: "25 Modul Selesai",
                title: "Hampir Menguasai Semuanya!",
                desc: "Tinggal selangkah lagi menuntaskan seluruh kurikulum! Kamu sudah punya bekal bahasa Inggris yang sangat kuat.",
                icon: "fa-gem"
            },
            jumble_3: {
                badge: "3 Kata Beruntun!",
                title: "Fokus yang Tajam!",
                desc: "3 jawaban benar berturut-turut di Word Jumble! Ingatan kosakatamu makin cepat dan akurat!",
                icon: "fa-bolt"
            },
            jumble_5: {
                badge: "5 Kata Beruntun!",
                title: "On Fire! 5 Combo!",
                desc: "Keren banget! 5 kosakata berhasil kamu susun tanpa salah. Otakmu makin terbiasa berpikir dalam bahasa Inggris!",
                icon: "fa-rocket"
            },
            jumble_10: {
                badge: "10 Kata Beruntun!",
                title: "Master Kosakata!",
                desc: "10 kata beruntun tanpa cela! Kecepatan dan ketepatanmu dalam menyusun kata bahasa Inggris luar biasa!",
                icon: "fa-award"
            },
            speedword_5: {
                badge: "5 Jawaban Kilat!",
                title: "Refleks Bahasa Inggris Tajam!",
                desc: "5 kata berhasil kamu tebak sebelum waktu habis di Speed Word! Kecepatan berpikirmu luar biasa!",
                icon: "fa-stopwatch"
            },
            story_3: {
                badge: "3 Cerita Tuntas!",
                title: "Penerjemah Andal!",
                desc: "3 cerita bahasa Inggris berhasil kamu terjemahkan dengan keutuhan makna di atas 80%! Pemahaman bacaanmu makin mantap!",
                icon: "fa-language"
            },
            wb_wave_3: {
                badge: "Wave 3 Tercapai!",
                title: "Penembak Kosakata Ulung!",
                desc: "Kamu berhasil mencapai Wave 3 di Word Blaster! Refleks menerjemahkan bahasa Inggrismu makin cepat dan akurat!",
                icon: "fa-jet-fighter-up"
            },
            adj_5: {
                badge: "5 Kata Sifat Tepat!",
                title: "Jago Mendeskripsikan!",
                desc: "5 soal kata sifat beruntun berhasil kamu jawab! Kamu makin luwes menggambarkan suasana, kamar, dan makanan dalam bahasa Inggris!",
                icon: "fa-palette"
            }
        };

        // 20 CERITA MINI-GAME STORY TRANSLATE (5 - 15 KALIMAT, MUDAH HINGGA SULIT — FAKTUAL KAURA MANGGIS, BALI)
        const storyTranslateData = [
            {
                id: "st-01", level: 1, tag: "Level 1 • Hospitality",
                title: "A Warm Welcome at Kaura Manggis",
                en: "Good morning, Sir, and welcome to Kaura in Manggis. My name is David from the front office team. Let me help you carry your heavy luggage to your pavilion. Please have a seat on the sofa while we prepare your fresh herbal welcome drink. If you need anything at all, just let me know.",
                idRef: "Selamat pagi, Pak, dan selamat datang di Kaura di Manggis. Nama saya David dari tim kantor depan. Biar saya bantu membawakan koper berat Anda ke paviliun Anda. Silakan duduk di sofa selagi kami menyiapkan minuman herbal selamat datang yang segar untuk Anda. Jika Anda membutuhkan apa pun, beri tahu saya saja."
            },
            {
                id: "st-02", level: 1, tag: "Level 1 • Everyday Life",
                title: "Alex's Morning Routine",
                en: "Alex wakes up at six o'clock every morning. First, he drinks a glass of warm water and takes a quick shower. At half past six, he eats fried rice and fruit for breakfast. Then, he puts on his clean uniform and rides his scooter to work. He always arrives ten minutes early with a big smile.",
                idRef: "Alex bangun tidur pada jam enam setiap pagi. Pertama, dia minum segelas air hangat dan mandi sebentar. Pada jam setengah tujuh, dia makan nasi goreng dan buah untuk sarapan. Kemudian, dia memakai seragam bersihnya dan mengendarai motor matic ke tempat kerja. Dia selalu tiba sepuluh menit lebih awal dengan senyum lebar."
            },
            {
                id: "st-03", level: 1, tag: "Level 1 • Hospitality",
                title: "Fresh Towels for Pavilion 4",
                en: "Emma walks along the garden path and knocks gently on the wooden door of Pavilion 4. A friendly guest opens the door and asks for two extra bath towels. Emma smiles and says that the extra towels are completely free. She goes to the housekeeping pantry and brings back two clean white towels. The guest thanks her warmly and enjoys the peaceful view of the rice fields.",
                idRef: "Emma berjalan menyusuri jalan setapak taman dan mengetuk pintu kayu Paviliun 4 dengan lembut. Seorang tamu yang ramah membuka pintu dan meminta dua handuk mandi tambahan. Emma tersenyum dan mengatakan bahwa handuk tambahan itu sepenuhnya gratis. Dia pergi ke ruang penyimpanan housekeeping dan membawakan dua handuk putih bersih. Tamu itu berterima kasih dengan hangat dan menikmati pemandangan sawah yang tenang."
            },
            {
                id: "st-04", level: 1, tag: "Level 1 • Dining",
                title: "Lunch at the Beach Cafe",
                en: "Sarah and her husband are hungry after swimming at the beach. They walk into a small cafe across from the street. Sarah orders grilled fish and a glass of orange juice with no ice. Her husband chooses chicken satay, not spicy please. The food tastes delicious, so they leave a nice tip for the waiter.",
                idRef: "Sarah dan suaminya merasa lapar setelah berenang di pantai. Mereka masuk ke sebuah kafe kecil di seberang jalan. Sarah memesan ikan bakar dan segelas jus jeruk tanpa es. Suaminya memilih sate ayam, tolong tidak pedas. Makanannya terasa lezat, sehingga mereka memberikan tip yang bagus untuk pelayan."
            },
            {
                id: "st-05", level: 1, tag: "Level 1 • Directions",
                title: "Finding the Infinity Pool",
                en: "A young couple stops near the organic garden and looks around. Leo walks over with a warm smile and asks if they need any help. They are looking for the infinity swimming pool and the restroom. Leo points straight ahead and says the pool is just past Pratiwi Restaurant, overlooking the green valley. He also tells them that the restroom is on the left side of the lounge.",
                idRef: "Sepasang anak muda berhenti di dekat kebun organik dan melihat ke sekeliling. Leo menghampiri dengan senyum hangat dan bertanya apakah mereka butuh bantuan. Mereka sedang mencari kolam renang infinity dan toilet. Leo menunjuk lurus ke depan dan mengatakan kolam renang berada tepat setelah Restoran Pratiwi, menghadap lembah hijau. Dia juga memberi tahu mereka bahwa toilet ada di sisi kiri ruang santai."
            },
            {
                id: "st-06", level: 1, tag: "Level 1 • Shopping",
                title: "Buying a White Linen Shirt",
                en: "David visits a local shop in Ubud to buy a souvenir. He sees a nice white shirt near the window. He asks the shopkeeper if they have it in size large. The shopkeeper hands him the shirt and shows him the fitting room in the back. It fits him very well, so he pays by credit card and takes the receipt.",
                idRef: "David mengunjungi sebuah toko lokal di Ubud untuk membeli oleh-oleh. Dia melihat kemeja putih yang bagus di dekat jendela. Dia bertanya kepada penjaga toko apakah mereka punya ukuran besar (L). Penjaga toko menyerahkan kemeja itu dan menunjukkan kamar pas di bagian belakang. Kemeja itu sangat pas di badannya, jadi dia membayar dengan kartu kredit dan mengambil struknya."
            },
            {
                id: "st-07", level: 1, tag: "Level 1 • Weather & Plans",
                title: "A Sunny Afternoon at Virgin Beach",
                en: "The weather is very sunny and warm this afternoon. Emma and her sister decide to visit Virgin Beach because the water is clear. They bring their sunglasses, sunblock, and two large beach towels. While Emma swims in the blue sea, her sister reads a book under a big umbrella. Later, they watch the sunset together before riding home.",
                idRef: "Cuaca sangat cerah dan hangat sore ini. Emma dan saudara perempuannya memutuskan mengunjungi Virgin Beach karena airnya jernih. Mereka membawa kacamata hitam, tabir surya, dan dua handuk pantai besar. Selagi Emma berenang di laut biru, saudara perempuannya membaca buku di bawah payung besar. Kemudian, mereka menonton matahari terbenam bersama sebelum pulang."
            },
            {
                id: "st-08", level: 2, tag: "Level 2 • Hospitality",
                title: "Fixing a Noisy Air Conditioner",
                en: "At eight in the morning, Mr. Wilson calls the front desk from Pavilion 8. He explains that the air conditioner was quite noisy last night, so he could not sleep well. David apologizes sincerely for the inconvenience and promises to solve the problem immediately. While Mr. Wilson enjoys his farm-to-table breakfast at Pratiwi Restaurant, the engineering team inspects the unit. They clean the filter and tighten a loose part inside the machine. By ten o'clock, the pavilion is cool, quiet, and comfortable again. Mr. Wilson is very happy with the fast service.",
                idRef: "Pada pukul delapan pagi, Pak Wilson menelepon meja depan dari Paviliun 8. Beliau menjelaskan bahwa AC-nya cukup berisik semalam, sehingga beliau tidak bisa tidur nyenyak. David meminta maaf dengan tulus atas ketidaknyamanan tersebut dan berjanji segera menyelesaikan masalahnya. Selagi Pak Wilson menikmati sarapan farm-to-table di Restoran Pratiwi, tim teknisi memeriksa unit AC itu. Mereka membersihkan saringan dan mengencangkan bagian yang longgar di dalam mesin. Menjelang jam sepuluh, paviliun kembali sejuk, tenang, dan nyaman. Pak Wilson sangat senang dengan pelayanan yang cepat itu."
            },
            {
                id: "st-09", level: 2, tag: "Level 2 • Bali Culture",
                title: "Visiting a Traditional Balinese Temple",
                en: "Before visiting the village temple in Manggis, our guests always ask about the local rules. First, we explain that everyone must wear a sarong and tie a sash around their waist. These traditional clothes show respect when entering a sacred place. Second, we remind them to watch their step on the path because of the daily flower offerings called Canang Sari. Stepping on these small baskets is considered impolite in Balinese culture. If guests do not have their own sarong, they can borrow one for free at our lobby. Our guests always appreciate learning these meaningful traditions before their village walk.",
                idRef: "Sebelum mengunjungi pura desa di Manggis, tamu-tamu kami selalu bertanya tentang aturan setempat. Pertama, kami menjelaskan bahwa setiap orang wajib memakai kain sarung dan mengikatkan selendang di pinggang mereka. Pakaian tradisional ini menunjukkan rasa hormat saat memasuki tempat suci. Kedua, kami mengingatkan mereka untuk memperhatikan langkah di jalan setapak karena ada sesajen bunga harian bernama Canang Sari. Menginjak keranjang kecil ini dianggap tidak sopan dalam budaya Bali. Jika tamu tidak punya sarung sendiri, mereka bisa meminjamnya gratis di lobi kami. Tamu-tamu kami selalu menghargai kesempatan mempelajari tradisi bermakna ini sebelum jalan-jalan desa mereka."
            },
            {
                id: "st-10", level: 2, tag: "Level 2 • Health & Care",
                title: "Helping a Guest Who Feels Dizzy",
                en: "Yesterday afternoon, a guest walked back to the lounge looking pale and tired after a hillside hike. She told Emma that she felt dizzy and had a mild stomachache after walking in the hot sun. Emma immediately invited her to sit in a shaded chair and brought a glass of room-temperature water. She asked gently if the guest wanted to see a doctor or visit a nearby clinic in Manggis. After resting for fifteen minutes and drinking the water, the guest felt much better. Emma still gave her the phone number of our on-call doctor just in case. The guest thanked Emma for her kindness and calm care.",
                idRef: "Kemarin siang, seorang tamu berjalan kembali ke ruang santai dengan wajah pucat dan lelah setelah mendaki bukit. Dia memberi tahu Emma bahwa dia merasa pusing dan agak sakit perut setelah berjalan di bawah terik matahari. Emma segera mempersilakannya duduk di kursi yang teduh dan membawakan segelas air bersuhu ruang. Dia bertanya dengan lembut apakah tamu itu ingin menemui dokter atau pergi ke klinik terdekat di Manggis. Setelah beristirahat selama lima belas menit dan meminum airnya, tamu tersebut merasa jauh lebih baik. Emma tetap memberinya nomor telepon dokter panggilan kami untuk berjaga-jaga. Tamu itu berterima kasih kepada Emma atas kebaikan dan perhatiannya yang tenang."
            },
            {
                id: "st-11", level: 2, tag: "Level 2 • Travel Delay",
                title: "Stuck in Traffic Before Check-In",
                en: "Around four in the afternoon, Alex received a phone call from a guest coming from Ngurah Rai Airport. The guest sounded worried because his car was stuck in heavy traffic near Denpasar. He asked if it was okay to arrive two hours later than his scheduled check-in time. Alex reassured him that the front desk is open twenty-four hours and his pavilion would be ready whenever he arrived. He also offered to inform Pratiwi Restaurant so the guest could still order a warm dinner late at night. Hearing this, the guest felt relieved and thanked Alex in advance for the arrangement.",
                idRef: "Sekitar pukul empat sore, Alex menerima telepon dari seorang tamu yang datang dari Bandara Ngurah Rai. Tamu tersebut terdengar khawatir karena mobilnya terjebak macet parah di dekat Denpasar. Dia bertanya apakah tidak masalah jika tiba dua jam lebih lambat dari jadwal check-in yang ditentukan. Alex meyakinkannya bahwa meja depan buka dua puluh empat jam dan paviliunnya akan siap kapan pun dia tiba. Dia juga menawarkan untuk memberi tahu Restoran Pratiwi agar tamu tersebut tetap bisa memesan makan malam hangat larut malam. Mendengar hal ini, tamu itu merasa lega dan berterima kasih sebelumnya atas pengaturan tersebut."
            },
            {
                id: "st-12", level: 2, tag: "Level 2 • Lost & Found",
                title: "The Missing Passport at Check-Out",
                en: "On Sunday morning, Mr. Anderson was in a hurry to catch his afternoon flight to Sydney. Leo helped load all three suitcases into the trunk of the private airport shuttle. Before closing the trunk, Leo politely reminded Mr. Anderson to double-check his passport, wallet, and phone. Suddenly, Mr. Anderson checked his backpack and realized his passport was still inside the safety box in his family pavilion. Instead of letting the guest panic, Leo asked him to wait comfortably by the car. Leo immediately contacted the housekeeping supervisor via radio to unlock the safe and bring the passport out. Within five minutes, the passport was safely back in Mr. Anderson's hands.",
                idRef: "Pada Minggu pagi, Pak Anderson sedang terburu-buru mengejar penerbangan siangnya ke Sydney. Leo membantu memasukkan ketiga koper ke dalam bagasi mobil antar-jemput bandara. Sebelum menutup bagasi, Leo dengan sopan mengingatkan Pak Anderson untuk memeriksa ulang paspor, dompet, dan ponselnya. Tiba-tiba, Pak Anderson memeriksa ranselnya dan menyadari paspornya masih berada di dalam brankas di paviliun keluarganya. Alih-alih membiarkan tamu panik, Leo memintanya menunggu dengan nyaman di dekat mobil. Leo segera menghubungi penyelia housekeeping lewat radio untuk membuka brankas dan membawakan paspor tersebut. Dalam waktu lima menit, paspor itu sudah kembali dengan aman di tangan Pak Anderson."
            },
            {
                id: "st-13", level: 2, tag: "Level 2 • Weather & Seasons",
                title: "Understanding Bali's Two Seasons",
                en: "Many international travelers ask us about the best month to plan a vacation in Bali. Unlike countries with four seasons, Bali has a tropical climate with only a dry season and a rainy season. The dry season usually lasts from April to October, bringing bright sunny skies and a cool ocean breeze. During these months, outdoor activities like snorkeling at Blue Lagoon and watching the sunset at Bukit Asah are very popular. Meanwhile, the rainy season runs from November to March, when short tropical showers often fall in the afternoon. Even during the rainy months, mornings in Manggis are frequently clear and the rice terraces look wonderfully green.",
                idRef: "Banyak wisatawan mancanegara bertanya kepada kami tentang bulan terbaik untuk merencanakan liburan di Bali. Berbeda dengan negara empat musim, Bali memiliki iklim tropis dengan hanya musim kemarau dan musim hujan. Musim kemarau biasanya berlangsung dari April hingga Oktober, membawa langit cerah berawan tipis dan angin laut yang sejuk. Selama bulan-bulan ini, kegiatan luar ruangan seperti snorkeling di Blue Lagoon dan menonton matahari terbenam di Bukit Asah sangat populer. Sementara itu, musim hujan berlangsung dari November hingga Maret, saat hujan tropis singkat sering turun pada sore hari. Bahkan selama bulan-bulan hujan, pagi hari di Manggis sering kali cerah dan sawah berundak tampak sangat hijau."
            },
            {
                id: "st-14", level: 2, tag: "Level 2 • Safety & Rules",
                title: "Polite Area Control at the Entrance",
                en: "One busy evening, a private driver parked his van directly in front of the main entrance. Because other guests needed to drop off their luggage, Leo walked over with a polite smile. He explained that the front driveway is strictly for drop-off and pick-up only. Then, Leo pointed clearly toward the free private parking area just a short walk away. The driver appreciated the clear direction and moved his vehicle right away. Shortly after, Leo noticed a guest lighting a cigarette on the non-smoking terrace and gently guided him to the garden smoking area.",
                idRef: "Suatu malam yang sibuk, seorang sopir pribadi memarkir mobil vannya tepat di depan pintu masuk utama. Karena tamu lain perlu menurunkan barang bawaan mereka, Leo berjalan menghampiri dengan senyum sopan. Dia menjelaskan bahwa jalur depan tersebut khusus hanya untuk menurunkan dan menjemput penumpang. Kemudian, Leo menunjuk dengan jelas ke arah area parkir pribadi gratis yang jaraknya dekat. Sopir itu menghargai arahan yang jelas tersebut dan segera memindahkan kendaraannya. Tak lama kemudian, Leo melihat seorang tamu menyalakan rokok di teras bebas rokok dan dengan halus mengarahkannya ke area merokok di taman."
            },
            {
                id: "st-15", level: 3, tag: "Level 3 • Hospitality Excellence",
                title: "Turning a Rainy Day into a Memorable Stay",
                en: "Last Tuesday, heavy rain poured down all morning and canceled a couple's planned boat trip from Padang Bai to Nusa Penida. When they walked into the lounge looking disappointed, Sarah noticed their mood right away. She greeted them warmly and offered two cups of hot Balinese ginger tea while they decided what to do next. Knowing they loved local food, Sarah suggested joining an indoor Balinese cooking class with our Pratiwi Restaurant chef. Within an hour, the couple was happily learning how to make authentic satay lilit and fresh sambal matah using organic ingredients from our village farm. By the time the rain stopped in the late afternoon, they had completely forgotten about the canceled boat ride. Before checking out the next day, they wrote a glowing review thanking the team for turning a gloomy morning into their favorite memory.",
                idRef: "Selasa lalu, hujan deras turun sepanjang pagi dan membatalkan rencana perjalanan perahu sepasang tamu dari Padang Bai ke Nusa Penida. Ketika mereka berjalan masuk ke ruang santai dengan wajah kecewa, Sarah langsung menyadari suasana hati mereka. Dia menyapa mereka dengan hangat dan menawarkan dua cangkir teh jahe hangat khas Bali selagi mereka memutuskan kegiatan selanjutnya. Mengetahui mereka menyukai makanan lokal, Sarah menyarankan untuk mengikuti kelas memasak khas Bali di dalam ruangan bersama koki Restoran Pratiwi kami. Dalam waktu satu jam, pasangan itu dengan gembira belajar cara membuat sate lilit autentik dan sambal matah segar menggunakan bahan organik dari kebun desa kami. Saat hujan berhenti di sore hari, mereka sudah sepenuhnya melupakan perjalanan perahu yang batal itu. Sebelum check-out keesokan harinya, mereka menulis ulasan yang sangat memuji dan berterima kasih kepada tim karena telah mengubah pagi yang muram menjadi kenangan favorit mereka."
            },
            {
                id: "st-16", level: 3, tag: "Level 3 • Cultural Insight",
                title: "Experiencing Nyepi: Bali's Day of Silence",
                en: "Every year, Bali celebrates Nyepi, the Hindu New Year, which is observed as a full day of silence across the entire island. For twenty-four hours starting at six in the morning, no vehicles are allowed on the streets, and even Ngurah Rai International Airport closes completely. Tourists staying at Kaura are warmly welcomed to experience this peaceful tradition, provided they follow a few important guidelines. Everyone must remain inside the retreat grounds, keep noise to a minimum, and avoid turning on bright outdoor lights after sunset. Although guests cannot leave the village to visit the beach during Nyepi, Pratiwi Restaurant continues to serve delicious meals quietly indoors. Many travelers say that watching millions of stars in the pitch-black night sky over Manggis without any city lights is an unforgettable spiritual experience. Respecting these local customs creates a deeper connection between visitors and the Balinese community.",
                idRef: "Setiap tahun, Bali merayakan Nyepi, Tahun Baru Hindu, yang diperingati sebagai hari kesunyian penuh di seluruh pulau. Selama dua puluh empat jam mulai pukul enam pagi, tidak ada kendaraan yang diizinkan melintas di jalanan, dan bahkan Bandara Internasional Ngurah Rai tutup sepenuhnya. Wisatawan yang menginap di Kaura disambut dengan hangat untuk merasakan tradisi damai ini, asalkan mereka mematuhi beberapa pedoman penting. Semua orang wajib tetap berada di dalam area retreat, menjaga kebisingan seminimal mungkin, dan menghindari menyalakan lampu luar ruangan yang terang setelah matahari terbenam. Meskipun tamu tidak dapat keluar desa untuk mengunjungi pantai selama Nyepi, Restoran Pratiwi tetap menyajikan hidangan lezat dengan tenang di dalam ruangan. Banyak pelancong mengatakan bahwa menyaksikan jutaan bintang di langit malam yang gelap gulita di atas Manggis tanpa lampu kota merupakan pengalaman spiritual yang tak terlupakan. Menghormati adat setempat ini menciptakan hubungan yang lebih mendalam antara pengunjung dan masyarakat Bali."
            },
            {
                id: "st-17", level: 3, tag: "Level 3 • Problem Solving",
                title: "Handling a Double Booking with Grace",
                en: "During peak holiday season, an unexpected system glitch caused two families to be booked into the same ocean-view pavilion. When the second family arrived at three in the afternoon, they were understandably tired and frustrated after a long international flight. Instead of making excuses, David listened patiently without interrupting and acknowledged their disappointment sincerely. He immediately offered them complimentary refreshments in our private lounge while he coordinated with the duty manager. Within ten minutes, David arranged a complimentary upgrade to our spacious family pavilion overlooking the rice fields and sea beyond, along with a free family dinner at Pratiwi Restaurant. He personally escorted them along the garden path and ensured their luggage arrived before they even finished their welcome drinks. What began as a stressful arrival quickly turned into genuine loyalty, and the family promised to return next summer.",
                idRef: "Selama musim puncak liburan, gangguan sistem yang tidak terduga menyebabkan dua keluarga dipesan untuk menempati paviliun pemandangan laut yang sama. Ketika keluarga kedua tiba pada pukul tiga sore, mereka tentu saja merasa lelah dan kesal setelah penerbangan internasional yang panjang. Alih-alih mencari alasan, David mendengarkan dengan sabar tanpa memotong pembicaraan dan mengakui kekecewaan mereka dengan tulus. Dia segera menawarkan minuman penyegar gratis di ruang santai pribadi kami selagi berkoordinasi dengan manajer tugas. Dalam waktu sepuluh menit, David mengatur peningkatan kamar gratis ke paviliun keluarga kami yang luas menghadap sawah dan laut di kejauhan, beserta makan malam keluarga gratis di Restoran Pratiwi. Dia secara pribadi mengantar mereka menyusuri jalan taman dan memastikan bagasi mereka tiba bahkan sebelum mereka menghabiskan minuman selamat datang. Apa yang berawal sebagai kedatangan yang menegangkan dengan cepat berubah menjadi loyalitas sejati, dan keluarga tersebut berjanji untuk kembali musim panas mendatang."
            },
            {
                id: "st-18", level: 3, tag: "Level 3 • Emergency Response",
                title: "Calm Coordination During a Minor Earthquake",
                en: "Living on a volcanic island means that small tremors occasionally occur without warning. One evening, a brief earthquake shook the dining pavilion while twenty guests were having dinner. Although no buildings were damaged, several visitors panicked and tried to rush toward the garden steps. Remembering their emergency training, Alex and Emma spoke clearly and calmly, instructing everyone to move away from glass doors and lanterns. They guided all guests step by step along the well-lit garden path to the designated assembly point on the open lawn. Once everyone was gathered safely, Alex checked the list of twenty-two pavilions to confirm that no guest was left behind. After the engineering team inspected the entire property and declared it completely safe, the staff served warm herbal tea to help everyone relax. The guests praised the team's composure and professionalism during an unexpected situation.",
                idRef: "Tinggal di pulau vulkanik berarti getaran kecil sesekali terjadi tanpa peringatan. Suatu malam, gempa bumi singkat mengguncang paviliun ruang makan saat dua puluh tamu sedang makan malam. Meskipun tidak ada bangunan yang rusak, beberapa pengunjung panik dan mencoba bergegas menuju tangga taman. Mengingat pelatihan darurat mereka, Alex dan Emma berbicara dengan jelas dan tenang, menginstruksikan semua orang untuk menjauh dari pintu kaca dan lentera. Mereka memandu seluruh tamu selangkah demi selangkah menyusuri jalan taman yang terang menuju titik kumpul yang telah ditentukan di lapangan rumput terbuka. Setelah semua orang berkumpul dengan aman, Alex memeriksa daftar dua puluh dua paviliun untuk memastikan tidak ada tamu yang tertinggal di vila. Setelah tim teknisi memeriksa seluruh properti dan menyatakannya sepenuhnya aman, staf menyajikan teh herbal hangat untuk membantu semua orang kembali tenang. Para tamu memuji ketenangan dan profesionalisme tim dalam menghadapi situasi tak terduga."
            },
            {
                id: "st-19", level: 3, tag: "Level 3 • Communication Mastery",
                title: "Bridging Language Barriers with Empathy",
                en: "Working in international hospitality often requires communicating with guests whose native language is neither English nor Indonesian. Last week, an elderly couple from Japan struggled to explain that they needed a vegetarian meal without any peanuts due to a severe allergy. Rather than rushing the conversation, Emma spoke slowly using simple, clear words and gentle hand gestures. She repeated key words like 'no meat' and 'no peanuts' to confirm her understanding, then showed them pictures of fresh organic vegetable dishes on a tablet. When the couple nodded with relief, Emma personally delivered the note to the head chef to guarantee zero cross-contamination in the kitchen. At dinner, the chef came out to their table to present the specially prepared meal. Even without sharing a fluent common language, patience and empathy ensured the guests felt completely safe and valued.",
                idRef: "Bekerja di bidang perhotelan internasional sering kali menuntut komunikasi dengan tamu yang bahasa ibunya bukan bahasa Inggris maupun bahasa Indonesia. Minggu lalu, pasangan lansia dari Jepang kesulitan menjelaskan bahwa mereka membutuhkan makanan vegetarian tanpa kacang tanah sama sekali karena alergi yang parah. Alih-alih terburu-buru dalam percakapan, Emma berbicara perlahan menggunakan kata-kata sederhana yang jelas dan gerakan tangan yang lembut. Dia mengulangi kata kunci seperti 'tanpa daging' dan 'tanpa kacang' untuk memastikan pemahamannya, lalu menunjukkan kepada mereka gambar hidangan sayuran segar di tablet. Ketika pasangan itu mengangguk lega, Emma secara pribadi mengantarkan catatan tersebut kepada kepala koki untuk menjamin tidak ada kontaminasi silang di dapur. Saat makan malam, sang koki mendatangi meja mereka untuk menyajikan hidangan yang disiapkan khusus tersebut. Bahkan tanpa menguasai bahasa yang sama dengan fasih, kesabaran dan empati memastikan para tamu merasa sepenuhnya aman dan dihargai."
            },
            {
                id: "st-20", level: 3, tag: "Level 3 • Farewell & Legacy",
                title: "The True Meaning of Hospitality in Manggis",
                en: "When guests finally pack their bags and prepare to leave Manggis, they rarely remember the exact price of their pavilion or the size of their veranda. Instead, what stays in their hearts is the genuine warmth of the local community who cared for them every single day. A sincere morning greeting, a guided walk through the organic rice fields, or quick assistance during a sudden rainstorm creates lasting memories. At Kaura Learning Centre, practicing English is not about speaking with a perfect accent or memorizing complicated grammar rules. Rather, English is simply a bridge that allows us to share our culture, kindness, and village heritage with travelers from around the world. Whenever we speak with patience, listen attentively, and offer help from the heart, every guest leaves feeling like part of our extended family.",
                idRef: "Ketika para tamu akhirnya mengemasi tas mereka dan bersiap meninggalkan Manggis, mereka jarang mengingat harga pasti paviliun mereka atau ukuran berandanya. Sebaliknya, yang membekas di hati mereka adalah kehangatan tulus dari masyarakat setempat yang merawat mereka setiap hari. Sapaan pagi yang ikhlas, jalan santai berpemandu melewati sawah organik, atau bantuan cepat saat hujan badai mendadak menciptakan kenangan abadi. Di Kaura Learning Centre, berlatih bahasa Inggris bukanlah soal berbicara dengan aksen yang sempurna atau menghafal aturan tata bahasa yang rumit. Sebaliknya, bahasa Inggris hanyalah jembatan yang memungkinkan kita berbagi budaya, kebaikan hati, dan warisan desa kita dengan para pelancong dari seluruh dunia. Setiap kali kita berbicara dengan sabar, mendengarkan dengan penuh perhatian, dan menawarkan bantuan dari hati, setiap tamu pulang dengan perasaan menjadi bagian dari keluarga besar kita."
            }
        ];

window.trackMeta = trackMeta;
window.modulesData = modulesData;
window.roleplayChallenges = roleplayChallenges;
window.milestoneDefinitions = milestoneDefinitions;
window.storyTranslateData = storyTranslateData;
