/**
 * js/data-dept-spa.js
 * Data Materi SPA Track (SPA0–SPA9)
 * -----------------------------------------------------------------
 * window.deptSPA = [ ... ]; (track: "spa")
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
    },
    {
        id: "spa1",
        track: "spa",
        code: "SPA • 01",
        shortTitle: "Consultation & Pressure",
        title: "Consultation, Treatment Selection & Pressure Preference",
        icon: "fa-hand-sparkles",
        goal: "Menyambut tamu spa, konsultasi perawatan, menanyakan preferensi tekanan pijatan, dan kondisi kesehatan.",

        wordBank: [
            { en: "Aromatherapy", id: "Terapi menggunakan aroma alami" },
            { en: "Essential oil", id: "Ekstrak minyak alami dari tumbuhan" },
            { en: "Massage pressure", id: "Tingkat tekanan pijatan" },
            { en: "Light / Medium / Firm", id: "Lembut / Sedang / Kuat" },
            { en: "Medical condition", id: "Kondisi kesehatan / medis" },
            { en: "Therapist", id: "Terapis spa" }
        ],

        keyPhrases: [
            {
                situation: "Pilihan Minyak Aromaterapi",
                en: "Please sample these essential oils: lavender for relaxation or lemongrass for energy.",
                id: "Silakan cium sampel minyak esensial ini: lavender untuk relaksasi atau serai untuk energi."
            },
            {
                situation: "Cek Kondisi Medis",
                en: "Do you have any muscle injuries or medical conditions we should be aware of?",
                id: "Apakah Anda memiliki cedera otot atau kondisi medis yang perlu kami ketahui?"
            },
            {
                situation: "Konfirmasi Tekanan",
                en: "Is the massage pressure comfortable for you, or would you like it firmer?",
                id: "Apakah tekanan pijatannya nyaman untuk Anda, atau Anda ingin lebih kuat?"
            }
        ],

        sentenceBuilder: [
            {
                title: "Menanyakan Preferensi Tekanan Pijat",
                formula: [
                    { text: "Would you prefer", fixed: true },
                    { text: "[light / medium / firm]", fixed: false },
                    { text: "pressure for your", fixed: true },
                    { text: "[massage treatment]", fixed: false },
                    { text: "?", fixed: true }
                ],
                tip: "Selalu konfirmasi ulang tekanan pijatan di awal sesi perawatan.",
                exampleEn: "Would you prefer firm pressure for your massage treatment?",
                exampleId: "Apakah Anda lebih memilih tekanan kuat untuk perawatan pijat Anda?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Can we focus more on my shoulders?\"",
                staff: "Certainly, our therapist will dedicate extra time to your shoulders and neck.",
                id: "Tentu saja, terapis kami akan memberikan waktu ekstra untuk area bahu dan leher Anda.",
                tip: "Catat permintaan fokus area pada lembar konsultasi tamu."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pilihan tekanan pijatan kuat dinamakan:",
                options: ["Firm pressure", "Light pressure", "Medium pressure"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat konfirmasi tekanan pijat berikut:",
                words: ["Is", "the", "massage", "pressure", "comfortable", "for", "you?"],
                answerText: "Is the massage pressure comfortable for you?"
            },
            {
                type: "mcq",
                question: "Ekstrak minyak alami dari tumbuhan untuk perawatan kesehatan dinamakan:",
                options: ["Essential oil", "Herbal tea", "Disinfectant"],
                answer: 0
            }
        ]
    },
    {
        id: "spa2",
        track: "spa",
        code: "SPA • 02",
        shortTitle: "Post-Treatment & Tea",
        title: "Post-Treatment Care & Herbal Tea Service",
        icon: "fa-mug-hot",
        goal: "Mengantar tamu pasca-perawatan, menyajikan teh herbal relaksasi, dan memberikan saran pemulihan tubuh.",

        wordBank: [
            { en: "Post-treatment", id: "Pasca-perawatan" },
            { en: "Herbal tea", id: "Teh herbal relaksasi" },
            { en: "Hydrate", id: "Menjaga hidrasi tubuh" },
            { en: "Relaxation lounge", id: "Ruang santai pasca-terapi spa" },
            { en: "Robe / Kimono", id: "Jubah mandi / kimono spa" },
            { en: "Take your time", id: "Jangan terburu-buru" }
        ],

        keyPhrases: [
            {
                situation: "Menutup Perawatan",
                en: "Take your time changing, and I will meet you outside with warm ginger tea.",
                id: "Silakan berganti pakaian dengan santai, dan saya akan menemui Anda di luar dengan teh jahe hangat."
            },
            {
                situation: "Saran Hidrasi",
                en: "We recommend drinking plenty of water today to flush out toxins.",
                id: "Kami menyarankan untuk minum banyak air hari ini guna membantu mengeluarkan racun."
            },
            {
                situation: "Menanyakan Perasaan Tamu",
                en: "How are you feeling after your massage treatment?",
                id: "Bagaimana perasaan Anda setelah perawatan pijat tadi?"
            }
        ],

        sentenceBuilder: [
            {
                title: "Menyajikan Minuman Pasca-Perawatan",
                formula: [
                    { text: "Please enjoy your", fixed: true },
                    { text: "[herbal tea / ginger drink]", fixed: false },
                    { text: "in the", fixed: true },
                    { text: "[relaxation lounge]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Sajikan teh herbal hangat segera setelah tamu keluar dari ruang perawatan.",
                exampleEn: "Please enjoy your herbal tea in the relaxation lounge.",
                exampleId: "Silakan nikmati teh herbal Anda di ruang santai."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"I feel so relaxed!\"",
                staff: "I am delighted to hear that! Please rest in our lounge as long as you like.",
                id: "Saya sangat senang mendengarnya! Silakan beristirahat di lounge kami selama yang Anda suka.",
                tip: "Biarkan tamu menikmati suasana tenang tanpa tergesa-gesa menawarkan pembayaran."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Anjuran minum air banyak pasca-pijat bertujuan untuk:",
                options: ["Flush out toxins", "Increase muscle tension", "Cool down the room"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat saran hidrasi berikut:",
                words: ["Please", "drink", "plenty", "of", "water", "to", "hydrate", "today."],
                answerText: "Please drink plenty of water to hydrate today."
            },
            {
                type: "mcq",
                question: "Area ruang santai pasca-terapi spa dinamakan:",
                options: ["Relaxation lounge", "Yoga pavilion", "Steam room"],
                answer: 0
            }
        ]
    },
    {
        id: "spa3",
        track: "spa",
        code: "SPA • 03",
        shortTitle: "Hygiene & Sanitization",
        title: "Spa Hygiene, Sanitization & Equipment Maintenance",
        icon: "fa-pump-soap",
        goal: "Menjaga kebersihan area perawatan, sanitasi peralatan pijat/sauna, serta sterilisasi bahan dan linen spa.",

        wordBank: [
            { en: "Sterilization", id: "Pembasmian seluruh mikroorganisme pada alat" },
            { en: "Autoclave", id: "Alat sterilisasi bertekanan tinggi" },
            { en: "Disinfectant", id: "Cairan pembasmi kuman" },
            { en: "Sauna hygiene", id: "Kebersihan ruang sauna" },
            { en: "Hot stone warmer", id: "Alat pemanas batu pijat hangat" },
            { en: "Fresh linen", id: "Linen / handuk bersih" }
        ],

        keyPhrases: [
            {
                situation: "Sterilisasi Alat",
                en: "We sanitize facial bowls and massage tools using hospital-grade disinfectant.",
                id: "Kami mensterilkan mangkuk wajah dan alat pijat menggunakan disinfektan standar rumah sakit."
            },
            {
                situation: "Penyiapan Bed Pijat",
                en: "Replace all sheets and headrest covers immediately following each guest treatment.",
                id: "Ganti semua sprei dan penutup sandaran kepala segera setelah setiap perawatan tamu selesai."
            },
            {
                situation: "Pemeliharaan Steam Room",
                en: "Wipe down and sanitize sauna benches every two hours for hygiene control.",
                id: "Lap dan sanitasi bangku sauna setiap dua jam untuk pengendalian kebersihan."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Standar Sterilisasi",
                formula: [
                    { text: "All", fixed: true },
                    { text: "[massage tools / hot stones]", fixed: false },
                    { text: "are thoroughly", fixed: true },
                    { text: "[sterilized]", fixed: false },
                    { text: "after every", fixed: true },
                    { text: "[treatment session]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Pastikan tamu melihat kerapian dan kebersihan ruang perawatan saat pertama kali masuk.",
                exampleEn: "All hot stones are thoroughly sterilized after every treatment session.",
                exampleId: "Semua batu pijat hangat disterilkan secara menyeluruh setelah setiap sesi perawatan."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Are the massage stones clean?\"",
                staff: "Yes Madam, all stones undergo a thorough thermal sanitization process between sessions.",
                id: "Ya Bu, semua batu melalui proses sanitasi termal menyeluruh di antara sesi perawatan.",
                tip: "Tekankan proses sanitasi untuk meningkatkan kepercayaan tamu."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pembasmian seluruh mikroorganisme pada peralatan spa menggunakan pemanas/zat pembunuh kuman disebut:",
                options: ["Sterilization", "Hydrotherapy", "Aromatherapy"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat instruksi penggantian sprei berikut:",
                words: ["Replace", "sheets", "immediately", "after", "each", "treatment."],
                answerText: "Replace sheets immediately after each treatment."
            },
            {
                type: "mcq",
                question: "Alat pemanas khusus untuk pemeliharaan batu pijat hangat dinamakan:",
                options: ["Hot stone warmer", "Autoclave", "Ice plunge"],
                answer: 0
            }
        ]
    },
    {
        id: "spa4",
        track: "spa",
        code: "SPA • 04",
        shortTitle: "Retail & Homecare",
        title: "Retail Product Upselling & Homecare Recommendations",
        icon: "fa-bag-shopping",
        goal: "Merekomendasikan produk perawatan kulit/aromaterapi resor untuk perawatan di rumah (homecare) dan memproses penjualan retail spa.",

        wordBank: [
            { en: "Retail products", id: "Produk perawatan yang dijual di spa" },
            { en: "Homecare routine", id: "Anjuran perawatan diri di rumah" },
            { en: "Organic serum", id: "Serum wajah organik" },
            { en: "Essential oil blend", id: "Campuran minyak esensial" },
            { en: "Exfoliating scrub", id: "Krim eksfoliasi pengangkat sel kulit mati" },
            { en: "Gift set", id: "Paket hadiah spa" }
        ],

        keyPhrases: [
            {
                situation: "Rekomendasi Produk",
                en: "The botanical face serum we used during your facial is available in our boutique.",
                id: "Serum wajah botani yang kami gunakan selama perawatan wajah Anda tersedia di butik kami."
            },
            {
                situation: "Edukasi Cara Pakai",
                en: "Apply three drops of this lavender oil on your pillow for a restful sleep.",
                id: "Teteskan tiga tetes minyak lavender ini di bantal Anda untuk tidur yang nyenyak."
            },
            {
                situation: "Penawaran Paket Hadiah",
                en: "We offer beautifully wrapped spa gift sets perfect for family and friends.",
                id: "Kami menawarkan paket hadiah spa yang dibungkus cantik, cocok untuk keluarga dan teman."
            }
        ],

        sentenceBuilder: [
            {
                title: "Merekomendasikan Produk Homecare",
                formula: [
                    { text: "To maintain your skin hydration, I recommend using our", fixed: true },
                    { text: "[product name]", fixed: false },
                    { text: "as part of your", fixed: true },
                    { text: "[daily homecare routine]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Fokus pada manfaat produk bagi kondisi kulit tamu yang baru saja dirawat.",
                exampleEn: "To maintain your skin hydration, I recommend using our organic serum as part of your daily homecare routine.",
                exampleId: "Untuk menjaga kelembapan kulit Anda, saya merekomendasikan serum organik kami sebagai bagian dari rutinitas perawatan harian di rumah."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Where can I buy this massage oil?\"",
                staff: "Right here at our spa reception counter! I can wrap a bottle for you right away.",
                id: "Di sini di konter resepsionis spa kami! Saya bisa langsung membungkuskan satu botol untuk Anda.",
                tip: "Berikan panduan singkat cara penyimpanan produk agar kualitasnya terjaga."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Anjuran perawatan diri berlanjut di rumah oleh terapis spa dinamakan:",
                options: ["Homecare routine", "Detox program", "Post-treatment"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat rekomendasi serum berikut:",
                words: ["I", "recommend", "using", "this", "serum", "for", "daily", "homecare."],
                answerText: "I recommend using this serum for daily homecare."
            },
            {
                type: "mcq",
                question: "Krim eksfoliasi pengangkat sel kulit mati dinamakan:",
                options: ["Exfoliating scrub", "Organic serum", "Gift set"],
                answer: 0
            }
        ]
    },
    {
        id: "spa5",
        track: "spa",
        code: "SPA • 05",
        shortTitle: "Wellness Journeys",
        title: "Customized Wellness Journeys & Multi-Day Programs",
        icon: "fa-route",
        goal: "Menyusun program kebugaran bertahap (wellness journey), merancang paket perawatan multisesi, dan mendampingi pencapaian kesehatan tamu.",

        wordBank: [
            { en: "Wellness journey", id: "Program kebugaran bertahap" },
            { en: "Multi-day retreat", id: "Program perawatan beberapa hari berturut-turut" },
            { en: "Holistic consultation", id: "Evaluasi mendalam gaya hidup & kesehatan" },
            { en: "Detox program", id: "Program detoksifikasi tubuh" },
            { en: "Personal goal", id: "Tujuan kesehatan pribadi" },
            { en: "Tailored itinerary", id: "Rencana perawatan yang disesuaikan" }
        ],

        keyPhrases: [
            {
                situation: "Perancangan Paket Multisesi",
                en: "Our 3-day holistic retreat combines daily massages, yoga sessions, and organic herbal baths.",
                id: "Retret holistik 3 hari kami memadukan pijat harian, sesi yoga, dan mandi herbal organik."
            },
            {
                situation: "Konsultasi Holistik",
                en: "Let us evaluate your lifestyle goals to create a customized wellness plan.",
                id: "Mari kita evaluasi tujuan gaya hidup Anda untuk membuat rencana kebugaran khusus."
            },
            {
                situation: "Pemantauan Kemajuan",
                en: "Your therapist will adjust treatment techniques daily based on your body's response.",
                id: "Terapis Anda akan menyesuaikan teknik perawatan setiap hari berdasarkan respons tubuh Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menawarkan Rencana Kebugaran Khusus",
                formula: [
                    { text: "We can design a", fixed: true },
                    { text: "[tailored wellness itinerary]", fixed: false },
                    { text: "to achieve your", fixed: true },
                    { text: "[detox / relaxation goals]", fixed: false },
                    { text: "during your stay.", fixed: true }
                ],
                tip: "Dengarkan target utama tamu (relaksasi, detoks, atau pemulihan otot) sebelum menyusun jadwal.",
                exampleEn: "We can design a tailored wellness itinerary to achieve your relaxation goals during your stay.",
                exampleId: "Kami dapat merancang rencana kebugaran khusus untuk mencapai tujuan relaksasi Anda selama menginap."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Can I customize my 3-day spa package?\"",
                staff: "Absolutely, Madam! We will tailor every treatment to match your personal wellness goals.",
                id: "Tentu saja, Bu! Kami akan menyesuaikan setiap perawatan agar sesuai dengan tujuan kebugaran pribadi Anda.",
                tip: "Gunakan kata 'Absolutely' untuk menunjukkan fleksibilitas layanan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Program rangkaian perawatan kebugaran beberapa hari berturut-turut dinamakan:",
                options: ["Multi-day retreat / Wellness journey", "Add-on treatment", "Homecare routine"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat perancangan jadwal kebugaran berikut:",
                words: ["We", "design", "a", "tailored", "wellness", "itinerary", "for", "your", "stay."],
                answerText: "We design a tailored wellness itinerary for your stay."
            },
            {
                type: "mcq",
                question: "Evaluasi mendalam mengenai gaya hidup dan kesehatan tamu dinamakan:",
                options: ["Holistic consultation", "Treatment adjustment", "Sauna hygiene"],
                answer: 0
            }
        ]
    },
    {
        id: "spa6",
        track: "spa",
        code: "SPA • 06",
        shortTitle: "Yoga & Meditation",
        title: "Mindful Relaxation, Yoga & Meditation Support",
        icon: "fa-om",
        goal: "Mengoordinasikan sesi yoga, meditasi, dan aktivitas relaksasi pikiran untuk melengkapi perawatan fisik spa.",

        wordBank: [
            { en: "Mindfulness", id: "Kesadaran penuh / ketenangan pikiran" },
            { en: "Yoga pavilion", id: "Paviliun khusus yoga" },
            { en: "Guided meditation", id: "Meditasi terpandu" },
            { en: "Sound bath", id: "Terapi getaran suara mangkuk khusus" },
            { en: "Breathwork", id: "Latihan olah napas teratur" },
            { en: "Inner peace", id: "Kedamaian batin" }
        ],

        keyPhrases: [
            {
                situation: "Penawaran Sesi Yoga",
                en: "Join our morning hatha yoga class facing the ocean for a refreshing start.",
                id: "Ikuti kelas hatha yoga pagi kami yang menghadap ke laut untuk awal hari yang menyegarkan."
            },
            {
                situation: "Terapi Mangkuk Suara",
                en: "Experience our Tibetan sound bath session to relieve mental stress and fatigue.",
                id: "Rasakan sesi sound bath Tibet kami untuk meredakan stres mental dan kelelahan."
            },
            {
                situation: "Latihan Pernapasan",
                en: "Our instructor will guide you through deep breathwork exercises before your massage.",
                id: "Instruktur kami akan memandu Anda melalui latihan pernapasan dalam sebelum sesi pijat Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Mengundang Tamu ke Sesi Relaksasi",
                formula: [
                    { text: "We invite you to join our", fixed: true },
                    { text: "[guided meditation / sound bath]", fixed: false },
                    { text: "at the", fixed: true },
                    { text: "[yoga pavilion]", fixed: false },
                    { text: "at sunrise.", fixed: true }
                ],
                tip: "Sebutkan waktu dan lokasi yang jelas agar tamu tidak terlambat.",
                exampleEn: "We invite you to join our sound bath at the yoga pavilion at sunrise.",
                exampleId: "Kami mengundang Anda untuk mengikuti sesi sound bath di paviliun yoga saat matahari terbit."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Do I need prior experience for the meditation class?\"",
                staff: "Not at all, Sir. Our sessions are fully guided and suitable for all experience levels.",
                id: "Sama sekali tidak, Pak. Sesi kami sepenuhnya dipandu dan cocok untuk semua tingkat pengalaman.",
                tip: "Yakinkan tamu pemula agar mereka merasa nyaman bergabung."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Terapi relaksasi menggunakan getaran suara mangkuk khusus dinamakan:",
                options: ["Sound bath", "Breathwork", "Hydrotherapy"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat undangan kelas meditasi berikut:",
                words: ["Join", "our", "guided", "meditation", "class", "at", "sunrise."],
                answerText: "Join our guided meditation class at sunrise."
            },
            {
                type: "mcq",
                question: "Latihan olah napas teratur untuk ketenangan pikiran dinamakan:",
                options: ["Breathwork", "Mindfulness", "Inner peace"],
                answer: 0
            }
        ]
    },
    {
        id: "spa7",
        track: "spa",
        code: "SPA • 07",
        shortTitle: "Hydrotherapy & Thermal",
        title: "Hydrotherapy & Thermal Facilities Guidance",
        icon: "fa-hot-tub-person",
        goal: "Mengorientasikan penggunaan fasilitas hidroterapi, kolam pusaran air (whirlpool), sauna, dan steam room secara aman dan efektif.",

        wordBank: [
            { en: "Hydrotherapy", id: "Terapi kesehatan berbasis air hangat/dingin" },
            { en: "Whirlpool / Jacuzzi", id: "Kolam pusaran air hangat" },
            { en: "Steam room", id: "Ruang uap" },
            { en: "Sauna", id: "Ruang panas kering" },
            { en: "Ice plunge", id: "Kolam air dingin penyegaran pasca-sauna" },
            { en: "Circulation benefit", id: "Manfaat kelancaran sirkulasi darah" }
        ],

        keyPhrases: [
            {
                situation: "Panduan Fasilitas Termal",
                en: "Please shower before entering the herbal steam room or thermal whirlpool.",
                id: "Mohon mandi terlebih dahulu sebelum memasuki ruang uap herbal atau kolam pusaran air hangat."
            },
            {
                situation: "Terapi Panas-Dingin",
                en: "Alternate between the warm sauna and cold ice plunge to invigorate your body.",
                id: "Bergantianlah antara sauna hangat dan kolam air dingin untuk menyegarkan tubuh Anda."
            },
            {
                situation: "Peringatan Keselamatan",
                en: "We recommend limiting sauna sessions to 15 minutes to stay hydrated.",
                id: "Kami menyarankan membatasi sesi sauna hingga 15 menit agar tubuh tetap terhidrasi."
            }
        ],

        sentenceBuilder: [
            {
                title: "Memberi Panduan Durasi Fasilitas Termal",
                formula: [
                    { text: "We recommend spending", fixed: true },
                    { text: "[15 minutes]", fixed: false },
                    { text: "in the", fixed: true },
                    { text: "[sauna / steam room]", fixed: false },
                    { text: "to improve", fixed: true },
                    { text: "[blood circulation]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Selalu ingatkan batas waktu aman dan anjuran minum air setelah sesi sauna.",
                exampleEn: "We recommend spending 15 minutes in the sauna to improve blood circulation.",
                exampleId: "Kami menyarankan menghabiskan 15 menit di sauna untuk meningkatkan sirkulasi darah."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Where are the lockers and steam room located?\"",
                staff: "Right down the corridor on your left, Madam. Locker keys and towels are provided inside.",
                id: "Lurus di sepanjang koridor di sebelah kiri Anda, Bu. Kunci loker dan handuk sudah tersedia di dalam.",
                tip: "Berikan arahan arah yang jelas beserta informasi ketersediaan handuk."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Metode perawatan kesehatan tubuh berbasis penggunaan air hangat/dingin dinamakan:",
                options: ["Hydrotherapy", "Aromatherapy", "Sterilization"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat panduan sebelum masuk whirlpool berikut:",
                words: ["Please", "shower", "before", "entering", "the", "thermal", "whirlpool."],
                answerText: "Please shower before entering the thermal whirlpool."
            },
            {
                type: "mcq",
                question: "Kolam air dingin untuk perendaman penyegaran tubuh pasca-sauna dinamakan:",
                options: ["Ice plunge", "Steam room", "Whirlpool"],
                answer: 0
            }
        ]
    },
    {
        id: "spa8",
        track: "spa",
        code: "SPA • 08",
        shortTitle: "Spa Upselling",
        title: "Spa Upselling & Wellness Packages",
        icon: "fa-star",
        goal: "Mempromosikan perpanjangan durasi perawatan, penambahan layanan (add-on treatment), dan paket kebugaran mewah untuk meningkatkan pendapatan spa.",

        wordBank: [
            { en: "Spa package", id: "Paket perawatan spa" },
            { en: "Add-on treatment", id: "Layanan tambahan berdurasi singkat" },
            { en: "Body scrub upgrade", id: "Penambahan lulur tubuh" },
            { en: "Extended duration", id: "Perpanjangan durasi perawatan" },
            { en: "Couples package", id: "Paket perawatan pasangan" },
            { en: "Spa revenue", id: "Pendapatan spa" }
        ],

        keyPhrases: [
            {
                situation: "Menawarkan Add-On",
                en: "You can complement your body massage with a 30-minute organic foot reflexology.",
                id: "Anda dapat melengkapi pijat tubuh Anda dengan refleksi kaki organik selama 30 menit."
            },
            {
                situation: "Upselling Paket Pasangan",
                en: "Upgrade to our Couples Romance Package including private Jacuzzi and champagne.",
                id: "Tingkatkan ke Paket Romantis Pasangan kami yang sudah termasuk Jacuzzi pribadi dan sampanye."
            },
            {
                situation: "Perpanjangan Waktu Terapi",
                en: "Extending your session from 60 to 90 minutes allows full focus on back tension.",
                id: "Memperpanjang sesi Anda dari 60 menjadi 90 menit memungkinkan fokus penuh pada ketegangan punggung."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menawarkan Perpanjangan atau Add-On",
                formula: [
                    { text: "Would you like to extend your", fixed: true },
                    { text: "[massage]", fixed: false },
                    { text: "to", fixed: true },
                    { text: "[90 minutes]", fixed: false },
                    { text: "or add a", fixed: true },
                    { text: "[rejuvenating facial]", fixed: false },
                    { text: "?", fixed: true }
                ],
                tip: "Lakukan upselling dengan lembut saat sesi konsultasi sebelum tamu masuk ke ruang pijat.",
                exampleEn: "Would you like to extend your massage to 90 minutes or add a rejuvenating facial?",
                exampleId: "Apakah Anda ingin memperpanjang pijat Anda menjadi 90 menit atau menambahkan perawatan wajah?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Is it possible to add a scrub to my treatment now?\"",
                staff: "Certainly, Sir! We can add our signature coconut body scrub to your package seamlessly.",
                id: "Tentu saja, Pak! Kami dapat langsung menambahkan lulur kelapa andalan kami ke dalam paket Anda.",
                tip: "Pastikan jadwal terapis dan ruang perawatan berikutnya masih memungkinkan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Layanan perawatan tambahan berdurasi singkat yang digabungkan ke paket utama dinamakan:",
                options: ["Add-on treatment", "Homecare routine", "Detox program"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penawaran perpanjangan durasi berikut:",
                words: ["Would", "you", "like", "to", "extend", "your", "massage", "duration", "to", "ninety", "minutes?"],
                answerText: "Would you like to extend your massage duration to ninety minutes?"
            },
            {
                type: "mcq",
                question: "Strategi penawaran paket perawatan spa berdaya jual lebih tinggi dinamakan:",
                options: ["Spa Upselling", "Treatment adjustment", "Sauna hygiene"],
                answer: 0
            }
        ]
    },
    {
        id: "spa9",
        track: "spa",
        code: "SPA • 09",
        shortTitle: "Treatment Complaints",
        title: "Handling Treatment Complaints & Service Adjustments",
        icon: "fa-hand-holding-heart",
        goal: "Menangani keluhan terkait kenyamanan perawatan spa, tekanan pijatan, atau suhu ruangan secara profesional untuk menjaga ketenangan tamu.",

        wordBank: [
            { en: "Treatment adjustment", id: "Penyesuaian tekanan, musik, atau suhu saat terapi" },
            { en: "Room temperature", id: "Suhu ruangan" },
            { en: "Therapist change", id: "Pergantian terapis" },
            { en: "Apology", id: "Permintaan maaf" },
            { en: "Complimentary voucher", id: "Voucher gratis kompensasi" },
            { en: "Guest comfort", id: "Kenyamanan tamu" }
        ],

        keyPhrases: [
            {
                situation: "Penyesuaian Langsung",
                en: "Please inform me right away if the massage pressure or music volume is uncomfortable.",
                id: "Mohon beri tahu saya segera jika tekanan pijatan atau volume musik terasa tidak nyaman."
            },
            {
                situation: "Kompensasi Layanan",
                en: "We would like to offer a complimentary 30-minute foot treatment to make up for the inconvenience.",
                id: "Kami ingin menawarkan perawatan kaki gratis selama 30 menit sebagai permohonan maaf atas ketidaknyamanan ini."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menangani Ketidaknyamanan Tamu",
                formula: [
                    { text: "We apologize for the", fixed: true },
                    { text: "[discomfort]", fixed: false },
                    { text: ". We can immediately", fixed: true },
                    { text: "[adjust the room temperature / offer a therapist change]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Tetap tenang dan berbisik lembut saat menyesuaikan ruangan agar tidak merusak suasana relaksasi.",
                exampleEn: "We apologize for the discomfort. We can immediately adjust the room temperature.",
                exampleId: "Kami mohon maaf atas ketidaknyamanannya. Kami dapat segera menyesuaikan suhu ruangan."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"The room is too cold for the treatment.\"",
                staff: "I apologize, Madam. I will adjust the climate control and add an extra warm blanket right away.",
                id: "Saya mohon maaf, Bu. Saya akan segera menyesuaikan suhu ruangan dan menambahkan selimut hangat ekstra.",
                tip: "Sediakan selimut ekstra di dalam ruangan untuk antisipasi cepat."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Perubahan pada tekanan, musik, atau suhu saat terapi spa dinamakan:",
                options: ["Treatment adjustment", "Spa upselling", "Hydrotherapy"],
                answer: 0
            }
        ]
    }
];
