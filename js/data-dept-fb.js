/**
 * js/data-dept-fb.js
 * Data Materi F&B Service Track (FB0–FB9)
 * -----------------------------------------------------------------
 * window.deptFB = [ ... ]; (track: "fb")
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
                options: [
                    "Harga menu",
                    "Pantangan makanan / diet",
                    "Diskon restoran"
                ],
                answer: 1
            },
            {
                type: "wordbank",
                question: "Susun kalimat berikut:",
                words: ["Here", "is", "the", "menu,", "Sir."],
                answerText: "Here is the menu, Sir."
            }
        ]
    },
    {
        id: "fb1",
        track: "fb",
        code: "F&B Service • 01",
        shortTitle: "Greeting & Table Seating",
        title: "Restaurant Greeting & Table Seating",
        icon: "fa-chair",
        goal: "Menyambut tamu di restoran, menanyakan jumlah rombongan, serta mengantar ke meja pilihan.",

        wordBank: [
            { en: "Table for [number]", id: "Meja untuk [jumlah] orang" },
            { en: "Outdoor / Indoor seating", id: "Area duduk luar / dalam ruangan" },
            { en: "Reservation", id: "Reservasi / pemesanan meja" },
            { en: "Host / Hostess", id: "Penerima tamu restoran" },
            { en: "Follow me", id: "Ikuti saya" },
            { en: "High chair", id: "Kursi khusus balita / anak kecil" }
        ],

        keyPhrases: [
            {
                situation: "Menyapa & Cek Jumlah",
                en: "Good morning! How many guests will be dining today?",
                id: "Selamat pagi! Berapa orang tamu yang akan bersantap hari ini?"
            },
            {
                situation: "Mengantar ke Meja",
                en: "Right this way, please. Here is a lovely table by the garden.",
                id: "Silakan lewat sini. Ini meja yang indah di dekat taman."
            },
            {
                situation: "Fasilitas Anak",
                en: "Would you need a high chair for your toddler?",
                id: "Apakah Anda memerlukan kursi khusus untuk balita Anda?"
            }
        ],

        sentenceBuilder: [
            {
                title: "Menanyakan Preferensi Area Duduk",
                formula: [
                    { text: "Would you prefer to sit", fixed: true },
                    { text: "[indoor / outdoor / by the pool]", fixed: false },
                    { text: "?", fixed: true }
                ],
                tip: "Selalu tawarkan opsi area duduk sesuai ketersediaan dan cuaca.",
                exampleEn: "Would you prefer indoor or outdoor seating?",
                exampleId: "Apakah Anda lebih memilih duduk di dalam atau di luar ruangan?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Can we sit near the pool?\"",
                staff: "Certainly, let me check if a poolside table is available for your group.",
                id: "Tentu saja, biar saya periksa apakah meja di tepi kolam renang tersedia untuk rombongan Anda.",
                tip: "Gunakan kata 'Certainly' agar tamu merasa disambut hangat."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "High chair digunakan untuk:",
                options: [
                    "Kursi khusus balita/anak kecil",
                    "Kursi tinggi di area bar",
                    "Kursi santai di tepi kolam"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat pengantaran tamu ke meja berikut:",
                words: ["Right", "this", "way", "please", "follow", "me", "to", "your", "table."],
                answerText: "Right this way please follow me to your table."
            },
            {
                type: "mcq",
                question: "Frasa yang tepat untuk menanyakan preferensi area duduk adalah:",
                options: [
                    "Would you prefer indoor or outdoor seating?",
                    "Do you want to eat now?",
                    "How much is your budget?"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "fb2",
        track: "fb",
        code: "F&B Service • 02",
        shortTitle: "Taking Orders & Upselling",
        title: "Taking Orders, Upselling & Table Service",
        icon: "fa-bell-concierge",
        goal: "Mengambil pesanan makanan/minuman, menawarkan menu tambahan (upselling), dan menyajikan hidangan.",

        wordBank: [
            { en: "Chef's special", id: "Hidangan spesial koki" },
            { en: "Beverage", id: "Minuman" },
            { en: "Pairing", id: "Pasangan hidangan & minuman" },
            { en: "Rare / Medium / Well-done", id: "Tingkat kematangan daging" },
            { en: "Sparkling / Still water", id: "Air bersoda / air mineral biasa" },
            { en: "Bon appétit", id: "Selamat menikmati hidangan" }
        ],

        keyPhrases: [
            {
                situation: "Mengambil Pesanan",
                en: "Are you ready to order, or would you like a few more minutes?",
                id: "Apakah Anda siap memesan, atau Anda memerlukan beberapa menit lagi?"
            },
            {
                situation: "Tingkat Kematangan",
                en: "How would you like your steak cooked? Rare, medium, or well-done?",
                id: "Bagaimana tingkat kematangan steak yang Anda inginkan? Rare, medium, atau well-done?"
            },
            {
                situation: "Menyajikan Makanan",
                en: "Here is your grilled seafood platter. Enjoy your meal!",
                id: "Ini hidangan seafood bakar Anda. Selamat menikmati!"
            }
        ],

        sentenceBuilder: [
            {
                title: "Melakukan Upselling Menu",
                formula: [
                    { text: "May I recommend our", fixed: true },
                    { text: "[chef's special / fresh juice]", fixed: false },
                    { text: "to pair with your meal?", fixed: true }
                ],
                tip: "Lakukan upselling dengan nada merekomendasikan, bukan memaksa.",
                exampleEn: "May I recommend our fresh juice to pair with your meal?",
                exampleId: "Bolehkah saya merekomendasikan jus segar kami untuk menemani hidangan Anda?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"What drink goes well with this dish?\"",
                staff: "Our fresh lemongrass iced tea complements the spicy flavors perfectly.",
                id: "Es teh serai segar kami sangat cocok untuk melengkapi rasa pedasnya.",
                tip: "Sebutkan alasan kenapa minuman tersebut cocok dengan makanannya."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Air mineral tanpa soda disebut:",
                options: [
                    "Still water",
                    "Sparkling water",
                    "Tap water"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat rekomendasi hidangan berikut:",
                words: ["May", "I", "recommend", "our", "chef", "special", "dish", "today?"],
                answerText: "May I recommend our chef special dish today?"
            },
            {
                type: "mcq",
                question: "Istilah penawaran rekomendasi hidangan/minuman tambahan untuk meningkatkan nilai penjualan disebut:",
                options: [
                    "Upselling",
                    "Discounting",
                    "Refunding"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "fb3",
        track: "fb",
        code: "F&B Service • 03",
        shortTitle: "In-Room Dining",
        title: "In-Room Dining & Order Taking Protocols",
        icon: "fa-tray",
        goal: "Menangani pesanan In-Room Dining via telepon, mengonfirmasi rincian pesanan, dan mengantarkan makanan tepat waktu dengan standar pelayanan prima.",

        wordBank: [
            { en: "In-room dining", id: "Layanan makan di dalam kamar" },
            { en: "Tray / Trolley", id: "Nampan / troli pengantaran" },
            { en: "Estimated time of arrival (ETA)", id: "Estimasi waktu tiba" },
            { en: "Confirmation", id: "Konfirmasi pesanan" },
            { en: "Special instructions", id: "Instruksi khusus" },
            { en: "Clear table", id: "Membersihkan / mengambil alat makan" }
        ],

        keyPhrases: [
            {
                situation: "Menerima Pesanan Telepon",
                en: "Good evening, In-Room Dining, this is Alex. How may I assist with your order tonight?",
                id: "Selamat malam, In-Room Dining, dengan Alex. Ada yang bisa saya bantu dengan pesanan Anda malam ini?"
            },
            {
                situation: "Pengantaran Kamar",
                en: "In-room dining service! May I enter to set up your meal?",
                id: "Layanan In-Room Dining! Bolehkah saya masuk untuk menata makanan Anda?"
            },
            {
                situation: "Penawaran Pembersihan Nampan",
                en: "Please call us whenever you would like the tray cleared from your room.",
                id: "Silakan hubungi kami kapan pun Anda ingin nampan diambil dari kamar Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Mengonfirmasi Estimasi Pengantaran",
                formula: [
                    { text: "Your order of", fixed: true },
                    { text: "[dish name]", fixed: false },
                    { text: "will be delivered to Villa", fixed: true },
                    { text: "[number]", fixed: false },
                    { text: "in approximately", fixed: true },
                    { text: "[time]", fixed: false },
                    { text: "minutes.", fixed: true }
                ],
                tip: "Selalu ulangi pesanan dan berikan estimasi waktu tiba (ETA) yang realistis.",
                exampleEn: "Your order of grilled snapper will be delivered to Villa 204 in approximately 25 minutes.",
                exampleId: "Pesanan kakap bakar Anda akan diantarkan ke Villa 204 dalam waktu sekitar 25 menit."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Where should I leave the used tray?\"",
                staff: "You may leave it inside your villa and dial 0 for prompt clearance.",
                id: "Anda dapat meninggalkannya di dalam vila dan tekan 0 untuk segera dibersihkan.",
                tip: "Ingatkan tamu untuk menelepon operator agar koridor tetap rapi."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pengantaran makanan dan minuman langsung ke kamar tamu disebut:",
                options: [
                    "In-Room Dining",
                    "Destination Dining",
                    "Banquet Service"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat konfirmasi pengantaran berikut:",
                words: ["Your", "order", "will", "be", "delivered", "to", "your", "villa", "shortly."],
                answerText: "Your order will be delivered to your villa shortly."
            },
            {
                type: "mcq",
                question: "Singkatan ETA dalam konteks pengantaran in-room dining memiliki arti:",
                options: [
                    "Estimated time of arrival (Estimasi waktu tiba)",
                    "Extra table arrangement (Pengaturan meja tambahan)",
                    "Early tray assistance (Bantuan nampan awal)"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "fb4",
        track: "fb",
        code: "F&B Service • 04",
        shortTitle: "Beverage & Wine Pairing",
        title: "Beverage Knowledge & Wine Pairing",
        icon: "fa-wine-glass",
        goal: "Memberikan rekomendasi pasangan minuman dan anggur (wine pairing) sesuai hidangan serta menyajikan minuman dengan teknik baku.",

        wordBank: [
            { en: "Vintage", id: "Tahun panen anggur" },
            { en: "Sommelier", id: "Ahli penanganan & rekomendasi wine" },
            { en: "Full-bodied", id: "Bertekstur penuh dan rasa kuat" },
            { en: "Acidic notes", id: "Cita rasa segar / keasaman" },
            { en: "Decant", id: "Menuangkan wine untuk memisahkan endapan" },
            { en: "Wine pairing", id: "Memadukan wine dengan makanan" }
        ],

        keyPhrases: [
            {
                situation: "Rekomendasi Wine",
                en: "For your ribeye steak, I recommend a full-bodied Cabernet Sauvignon.",
                id: "Untuk ribeye steak Anda, saya merekomendasikan Cabernet Sauvignon yang bertekstur penuh."
            },
            {
                situation: "Presentasi Botol Wine",
                en: "Here is your 2018 Sauvignon Blanc. May I pour a tasting sample?",
                id: "Ini Sauvignon Blanc tahun 2018 Anda. Bolehkah saya menuangkan sampel untuk dicicipi?"
            },
            {
                situation: "Opsi Non-Alkohol",
                en: "We also feature artisanal mocktails crafted with fresh local herbs.",
                id: "Kami juga menyajikan mocktail artisanal yang dibuat dengan rempah lokal segar."
            }
        ],

        sentenceBuilder: [
            {
                title: "Merekomendasikan Wine Pairing",
                formula: [
                    { text: "This", fixed: true },
                    { text: "[full-bodied red wine / crisp white wine]", fixed: false },
                    { text: "pairs wonderfully with", fixed: true },
                    { text: "[dish name]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Umumnya red wine cocok untuk daging merah, sedangkan white wine cocok untuk seafood.",
                exampleEn: "This full-bodied red wine pairs wonderfully with ribeye steak.",
                exampleId: "Red wine bertekstur penuh ini sangat cocok dipadukan dengan ribeye steak."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Is this white wine sweet or dry?\"",
                staff: "It is a crisp, dry white wine with refreshing citrus notes, Madam.",
                id: "Ini adalah white wine yang segar dan kering dengan aroma sitrus yang menyegarkan, Bu.",
                tip: "Gunakan kata deskriptif seperti 'crisp', 'dry', atau 'citrus notes'."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Ahli penanganan dan rekomendasi minuman anggur di restoran disebut:",
                options: [
                    "Sommelier",
                    "Barista",
                    "Hostess"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat rekomendasi wine berikut:",
                words: ["I", "recommend", "a", "full-bodied", "red", "wine", "for", "your", "steak."],
                answerText: "I recommend a full-bodied red wine for your steak."
            },
            {
                type: "mcq",
                question: "Proses menuangkan wine ke dalam wadah kaca khusus untuk pemisahan endapan dinamakan:",
                options: [
                    "Decant",
                    "Blend",
                    "Garnish"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "fb5",
        track: "fb",
        code: "F&B Service • 05",
        shortTitle: "Billing & Table Complaints",
        title: "Handling Restaurant Billing & Table Complaints",
        icon: "fa-receipt",
        goal: "Menangani pembayaran restoran (cash/room charge), memproses diskon/voucher, dan menangani komplain hidangan di meja secara profesional.",

        wordBank: [
            { en: "Room charge", id: "Pembebanan tagihan ke kamar tamu" },
            { en: "Itemized bill", id: "Rincian tagihan per item" },
            { en: "Replacement dish", id: "Hidangan pengganti" },
            { en: "Complimentary dessert", id: "Hidangan penutup gratis" },
            { en: "Service charge", id: "Biaya layanan" },
            { en: "Discount code", id: "Kode diskon" }
        ],

        keyPhrases: [
            {
                situation: "Pembebanan ke Kamar",
                en: "Certainly Sir, please sign here with your room number and printed last name.",
                id: "Tentu Pak, silakan tanda tangani di sini beserta nomor kamar dan nama belakang Anda."
            },
            {
                situation: "Penanganan Keluhan Makanan",
                en: "I apologize that your steak is overcooked. I will have the chef prepare a fresh one right away.",
                id: "Saya mohon maaf karena steak Anda terlalu matang. Saya akan meminta koki menyiapkan yang baru segera."
            },
            {
                situation: "Kompensasi",
                en: "Please enjoy this complimentary dessert while you wait for your replacement dish.",
                id: "Silakan nikmati hidangan penutup gratis ini selagi Anda menunggu hidangan pengganti Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menanyakan Metode Pembayaran",
                formula: [
                    { text: "Would you like to charge this meal to your", fixed: true },
                    { text: "[room number]", fixed: false },
                    { text: "or settle by", fixed: true },
                    { text: "[card/cash]", fixed: false },
                    { text: "?", fixed: true }
                ],
                tip: "Pastikan tamu menyebutkan nomor kamar dan mencocokkan nama belakangnya sebelum tanda tangan.",
                exampleEn: "Would you like to charge this meal to your room or settle by card?",
                exampleId: "Apakah Anda ingin membebankan makanan ini ke kamar Anda atau membayar dengan kartu?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"This soup is completely cold!\"",
                staff: "I am so sorry, Madam. I will fetch a piping hot portion from the kitchen immediately.",
                id: "Saya sangat menyesal, Bu. Saya akan segera mengambilkan porsi yang panas dari dapur.",
                tip: "Jangan berdebat dengan tamu; segera ganti hidangan dengan yang baru."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pembebanan tagihan makanan ke folio kamar tamu disebut:",
                options: [
                    "Room charge",
                    "Service charge",
                    "Master account"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penanganan komplain hidangan berikut:",
                words: ["I", "will", "bring", "a", "fresh", "replacement", "dish", "immediately."],
                answerText: "I will bring a fresh replacement dish immediately."
            },
            {
                type: "mcq",
                question: "Hidangan pengganti gratis yang diberikan sebagai bentuk penanganan komplain disebut:",
                options: [
                    "Replacement dish / Complimentary",
                    "Chef's special",
                    "Add-on experience"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "fb6",
        track: "fb",
        code: "F&B Service • 06",
        shortTitle: "Banquet & Private Event",
        title: "Banquet & Private Event Operations",
        icon: "fa-champagne-glasses",
        goal: "Mengoordinasikan penataan ruangan banquet, alur layanan prasmanan (buffet), dan acara pesta pernikahan/perusahaan.",

        wordBank: [
            { en: "Event order (BEO)", id: "Dokumen acuan operasional acara jamuan" },
            { en: "Buffet replenishment", id: "Proses pengisian ulang area prasmanan" },
            { en: "Toasting glass", id: "Gelas khusus untuk bersulang" },
            { en: "Seating layout", id: "Tata letak tempat duduk" },
            { en: "Rundown", id: "Susunan acara" },
            { en: "Function hall", id: "Ruang serbaguna / ballroom" }
        ],

        keyPhrases: [
            {
                situation: "Koordinasi Penyelenggara",
                en: "Welcome Mr. David. Our banquet team is ready to begin beverage service upon your cue.",
                id: "Selamat datang Pak David. Tim banquet kami siap memulai layanan minuman sesuai aba-aba Anda."
            },
            {
                situation: "Pemeliharaan Buffet",
                en: "Kitchen team, please restock the grilled seafood station on the main buffet line.",
                id: "Tim dapur, mohon isi ulang stasiun seafood bakar di meja prasmanan utama."
            },
            {
                situation: "Layanan Champagne Toast",
                en: "Our staff will pour champagne for all guests prior to the wedding speeches.",
                id: "Staf kami akan menuangkan sampanye untuk seluruh tamu sebelum sambutan pernikahan dimulai."
            }
        ],

        sentenceBuilder: [
            {
                title: "Konfirmasi Penataan Ruangan",
                formula: [
                    { text: "We have set up the", fixed: true },
                    { text: "[function hall]", fixed: false },
                    { text: "according to your", fixed: true },
                    { text: "[banquet event order]", fixed: false },
                    { text: "specifications.", fixed: true }
                ],
                tip: "Selalu periksa ulang BEO bersama penyelenggara acara sebelum tamu mulai berdatangan.",
                exampleEn: "We have set up the function hall according to your banquet event order specifications.",
                exampleId: "Kami telah menata ruang serbaguna sesuai spesifikasi Banquet Event Order Anda."
            }
        ],

        quickResponses: [
            {
                guest: "Event Host: \"Can we extend the bar service for one more hour?\"",
                staff: "Yes, Sir. We can update the BEO and extend beverage service as requested.",
                id: "Ya, Pak. Kami dapat memperbarui BEO dan memperpanjang layanan minuman sesuai permintaan.",
                tip: "Pastikan perubahan waktu dicatat dan disetujui oleh penyelenggara."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Dokumen kerja acuan operasional acara jamuan/banquet disingkat sebagai:",
                options: [
                    "BEO (Banquet Event Order)",
                    "ETA (Estimated Time of Arrival)",
                    "POS (Point of Sale)"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat kesiapan tim banquet berikut:",
                words: ["Our", "banquet", "team", "is", "ready", "to", "begin", "service."],
                answerText: "Our banquet team is ready to begin service."
            },
            {
                type: "mcq",
                question: "Proses pengisian ulang area prasmanan secara terus menerus dinamakan:",
                options: [
                    "Buffet replenishment",
                    "Table setting",
                    "Service recovery"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "fb7",
        track: "fb",
        code: "F&B Service • 07",
        shortTitle: "Outdoor & Destination Dining",
        title: "Outdoor & Destination Dining Setup",
        icon: "fa-umbrella-beach",
        goal: "Menyiapkan dan melayani santap malam khusus di luar ruangan (beachfront/garden dining) dengan standar romantis dan eksklusif.",

        wordBank: [
            { en: "Destination dining", id: "Layanan makan malam eksklusif di lokasi pilihan tamu" },
            { en: "Candlelight dinner", id: "Makan malam romantis bertema lilin" },
            { en: "Romantic setup", id: "Penataan meja bernuansa romantis" },
            { en: "Beachfront", id: "Area tepi pantai" },
            { en: "Weather backup", id: "Rencana cadangan lokasi saat cuaca buruk/hujan" },
            { en: "Dedicated butler", id: "Pelayan pribadi khusus" }
        ],

        keyPhrases: [
            {
                situation: "Menyambut Tamu Outdoor",
                en: "Welcome to your private beach setup, Sir. Your dedicated butler will serve you tonight.",
                id: "Selamat datang di penataan pantai pribadi Anda, Pak. Butler khusus Anda akan melayani Anda malam ini."
            },
            {
                situation: "Rencana Cadangan Cuaca",
                en: "In case of rain, we have reserved a beautiful covered pavilion as our backup option.",
                id: "Jika turun hujan, kami telah menyiapkan paviliun beratap yang indah sebagai opsi cadangan kami."
            },
            {
                situation: "Pengaturan Meja Romantis",
                en: "Every detail from fresh rose petals to soft ambient lighting has been customized for your anniversary.",
                id: "Setiap detail mulai dari kelopak mawar segar hingga pencahayaan hangat telah disesuaikan untuk hari jadi Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Penataan Makan Malam Eksklusif",
                formula: [
                    { text: "We have prepared your private", fixed: true },
                    { text: "[candlelight dinner / destination dining]", fixed: false },
                    { text: "setup on the", fixed: true },
                    { text: "[beachfront]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Selalu pantau prakiraan cuaca beberapa jam sebelum setup outdoor dimulai.",
                exampleEn: "We have prepared your private beachfront dinner setup.",
                exampleId: "Kami telah menyiapkan penataan makan malam tepi pantai pribadi Anda."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Is it possible to move our dinner closer to the shore?\"",
                staff: "Certainly, Madam! Let us adjust the table layout immediately while keeping you comfortable.",
                id: "Tentu saja, Bu! Biar kami segera menyesuaikan posisi meja agar Anda tetap nyaman.",
                tip: "Perhatikan batas pasang surut air laut demi keamanan dan kenyamanan tamu."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Layanan makan malam eksklusif di lokasi terbuka pilihan tamu disebut:",
                options: [
                    "Destination dining",
                    "In-room dining",
                    "Buffet service"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat sambutan makan malam tepi pantai berikut:",
                words: ["We", "have", "prepared", "your", "private", "beachfront", "dinner", "setup."],
                answerText: "We have prepared your private beachfront dinner setup."
            },
            {
                type: "mcq",
                question: "Istilah penyiapan ruang alternatif saat terjadi hujan di area makan terbuka adalah:",
                options: [
                    "Weather backup",
                    "Room charge",
                    "Seating layout"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "fb8",
        track: "fb",
        code: "F&B Service • 08",
        shortTitle: "Upselling & Promotions",
        title: "F&B Upselling & Special Dining Promotions",
        icon: "fa-star",
        goal: "Mempromosikan paket makan malam istimewa, hidangan premium, dan pengalaman kuliner tambahan guna meningkatkan pendapatan restoran.",

        wordBank: [
            { en: "Dining package", id: "Paket makan malam" },
            { en: "Special promotion", id: "Promosi spesial" },
            { en: "Premium cut", id: "Potongan daging kualitas premium" },
            { en: "Signature cocktail", id: "Koktail khas restoran" },
            { en: "Add-on experience", id: "Paket pengalaman kuliner tambahan" },
            { en: "Revenue generation", id: "Peningkatan pendapatan" }
        ],

        keyPhrases: [
            {
                situation: "Menawarkan Promo Spesial",
                en: "We are featuring an exclusive 5-course seafood tasting menu with complimentary champagne.",
                id: "Kami menghadirkan menu cicip seafood 5 hidangan eksklusif dengan sampanye gratis."
            },
            {
                situation: "Upselling Minuman Premium",
                en: "May I offer our reserve vintage wine pairing to perfectly complement your steak?",
                id: "Bolehkah saya menawarkan pasangan wine vintage pilihan kami untuk melengkapi steak Anda?"
            },
            {
                situation: "Tawaran Pengalaman Tambahan",
                en: "Would you like to book our sunset cocktail package prior to your dinner table?",
                id: "Apakah Anda ingin memesan paket koktail matahari terbenam sebelum jam makan malam Anda?"
            }
        ],

        sentenceBuilder: [
            {
                title: "Menawarkan Upgrade Paket Makan",
                formula: [
                    { text: "Would you care to upgrade to our", fixed: true },
                    { text: "[signature tasting menu / premium wine package]", fixed: false },
                    { text: "for tonight's dinner?", fixed: true }
                ],
                tip: "Fokus pada nilai dan pengalaman eksklusif yang akan didapatkan tamu.",
                exampleEn: "Would you care to upgrade to our signature tasting menu?",
                exampleId: "Apakah Anda berminat untuk meningkatkan pesanan ke menu cicip andalan kami?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Do you have any special dining recommendations?\"",
                staff: "I highly recommend our Chef's Signature Tasting Menu, which includes five premium courses paired with fine wines.",
                id: "Saya sangat merekomendasikan Chef's Signature Tasting Menu kami, yang mencakup lima hidangan premium dipadukan dengan wine pilihan.",
                tip: "Sebutkan jumlah hidangan dan keistimewaan utamanya."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Strategi penawaran produk hidangan berlayanan premium untuk meningkatkan pendapatan dinamakan:",
                options: [
                    "F&B Upselling",
                    "Service recovery",
                    "In-room dining"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat tawaran upgrade menu berikut:",
                words: ["Would", "you", "care", "to", "upgrade", "to", "our", "signature", "tasting", "menu?"],
                answerText: "Would you care to upgrade to our signature tasting menu?"
            },
            {
                type: "mcq",
                question: "Paket pengalaman kuliner tambahan di luar menu standar restoran dinamakan:",
                options: [
                    "Add-on experience",
                    "Itemized bill",
                    "Weather backup"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "fb9",
        track: "fb",
        code: "F&B Service • 09",
        shortTitle: "Service Recovery",
        title: "Service Recovery & Food Quality Complaints",
        icon: "fa-hand-holding-heart",
        goal: "Menangani keluhan layanan atau kualitas makanan di restoran dengan cepat, memberikan solusi perbaikan, dan memastikan kepuasan tamu kembali pulih.",

        wordBank: [
            { en: "Service recovery", id: "Pemulihan kepuasan tamu akibat keluhan layanan" },
            { en: "Replacement dish", id: "Hidangan pengganti" },
            { en: "Settle bill", id: "Menyelesaikan pembayaran" },
            { en: "Apologize", id: "Meminta maaf" },
            { en: "Guest satisfaction", id: "Kepuasan tamu" },
            { en: "Feedback", id: "Masukan / ulasan tamu" }
        ],

        keyPhrases: [
            {
                situation: "Permintaan Maaf & Empati",
                en: "I apologize that your order was delayed. Thank you for bringing this to our attention.",
                id: "Saya mohon maaf karena pesanan Anda terlambat. Terima kasih telah menyampaikan hal ini kepada kami."
            },
            {
                situation: "Tindakan Pemulihan",
                en: "I will remove this item from your final bill and provide a fresh replacement right away.",
                id: "Saya akan menghapus item ini dari tagihan akhir Anda dan segera menyediakan hidangan pengganti yang baru."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menawarkan Pemulihan Layanan",
                formula: [
                    { text: "We sincerely apologize for the", fixed: true },
                    { text: "[issue]", fixed: false },
                    { text: ". Please allow us to prepare a", fixed: true },
                    { text: "[replacement dish / complimentary dessert]", fixed: false },
                    { text: "for you.", fixed: true }
                ],
                tip: "Dengarkan tamu dengan empati dan bertindak cepat untuk memulihkan kepercayaan.",
                exampleEn: "We sincerely apologize for the delay. Please allow us to prepare a complimentary dessert for you.",
                exampleId: "Kami mohon maaf sebesar-besarnya atas keterlambatannya. Izinkan kami menyiapkan hidangan penutup gratis untuk Anda."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"The meat is undercooked.\"",
                staff: "I am so sorry, Sir. I will take this back to the kitchen and have a fresh steak prepared immediately.",
                id: "Saya sangat menyesal, Pak. Saya akan membawa ini kembali ke dapur dan segera menyiapkan steak yang baru.",
                tip: "Koordinasikan langsung dengan koki agar penggantian berjalan cepat dan akurat."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Proses pemulihan kepuasan tamu akibat keluhan layanan dinamakan:",
                options: [
                    "Service recovery",
                    "Buffet replenishment",
                    "Wine pairing"
                ],
                answer: 0
            }
        ]
    }
];
