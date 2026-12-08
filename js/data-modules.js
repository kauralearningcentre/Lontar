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
            { role: "Guest", en: "It was wonderful, thank you! Can you help put my bags in the taxi? I am in a hurry for my flight.", id: "Sangat menyenangkan, terima kasih! Bisa bantu masukkan tas saya ke taksi? Saya sedang terburu-buru mengejar pesawat." }
        ]
    }
    // Tambahkan sisa skenario roleplay dari file aslimu ke dalam array roleplayChallenges ini!
];
