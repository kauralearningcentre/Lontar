/**
 * js/data-dept-kitchen.js
 * Data Materi Kitchen Track (KIT0–KIT9)
 * -----------------------------------------------------------------
 * window.deptKitchen = [ ... ]; (track: "kitchen")
 */

window.deptKitchen = [
    {
        id: "kit0",
        track: "kitchen",
        code: "Kitchen • Pembuka",
        shortTitle: "Allergies & Preparation",
        title: "Food Allergies & Kitchen Coordination",
        icon: "fa-fire-burner",
        goal: "Memahami istilah alergi makanan, tingkat kematangan, dan koordinasi dasar di area dapur.",

        wordBank: [
            { en: "Gluten-free", id: "Bebas gluten" },
            { en: "Vegetarian / Vegan", id: "Vegetarian / tanpa produk hewani" },
            { en: "Well-done / Medium", id: "Matang sempurna / setengah matang" },
            { en: "On the side", id: "Disajikan terpisah" }
        ],

        keyPhrases: [
            {
                situation: "Konfirmasi pesanan tanpa alergen",
                en: "Please make sure this dish is completely nut-free.",
                id: "Pastikan hidangan ini benar-benar bebas kacang."
            },
            {
                situation: "Saus dipisah",
                en: "The guest asked for the spicy sauce on the side.",
                id: "Tamu meminta saus pedasnya disajikan terpisah."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Cara Penyajian",
                formula: [
                    { text: "We can prepare it", fixed: true },
                    { text: "[without nuts / less spicy]", fixed: false },
                    { text: "for you.", fixed: true }
                ],
                tip: "Selalu konfirmasi ulang permintaan khusus ke bagian dapur sebelum dimasak.",
                exampleEn: "We can prepare it less spicy for you.",
                exampleId: "Kami bisa menyiapkannya dengan rasa tidak terlalu pedas untuk Anda."
            }
        ],

        quickResponses: [
            {
                guest: "Server: \"Table 4 has a severe peanut allergy.\"",
                staff: "Copy that! I will use clean utensils and keep the station nut-free.",
                id: "Siap! Saya akan pakai peralatan bersih dan pastikan area bebas kacang.",
                tip: "Selalu pisahkan talenan dan pisau untuk pesanan alergi berat."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa arti istilah \"On the side\"?",
                options: [
                    "Dicampur rata",
                    "Disajikan terpisah",
                    "Dimasak setengah matang"
                ],
                answer: 1
            }
        ]
    },
    {
        id: "kit1",
        track: "kitchen",
        code: "Kitchen • 01",
        shortTitle: "Allergies & Dietary",
        title: "Food Preparation, Allergies & Dietary Requirements",
        icon: "fa-wheat-awn-circle-exclamation",
        goal: "Memahami pesanan khusus dapur, bahan sensitif alergi, dan penyiapan makanan sesuai permintaan diet.",

        wordBank: [
            { en: "Gluten-free", id: "Bebas gluten / protein gandum" },
            { en: "Vegan / Vegetarian", id: "Vegan / Vegetarian" },
            { en: "Dairy-free", id: "Bebas produk olahan susu" },
            { en: "Cross-contamination", id: "Kontaminasi silang oleh zat alergen" },
            { en: "Ingredients", id: "Bahan-bahan makanan" },
            { en: "Halal certified", id: "Tersertifikasi halal" }
        ],

        keyPhrases: [
            {
                situation: "Konfirmasi Alergi",
                en: "We use separate cookware to ensure there is no nut cross-contamination.",
                id: "Kami menggunakan peralatan masak terpisah untuk memastikan tidak ada kontaminasi silang kacang."
            },
            {
                situation: "Opsi Diet Khusus",
                en: "We can substitute coconut milk for cow's milk in this curry.",
                id: "Kami dapat mengganti susu sapi dengan santan pada hidangan kari ini."
            },
            {
                situation: "Keterangan Bahan",
                en: "All our salad dressings are house-made and 100% vegan.",
                id: "Semua saus salad kami dibuat sendiri dan 100% vegan."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Penanganan Alergi",
                formula: [
                    { text: "This dish is prepared", fixed: true },
                    { text: "[without peanuts / gluten-free]", fixed: false },
                    { text: "to avoid", fixed: true },
                    { text: "[allergies / cross-contamination]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Pastikan seluruh tim dapur mengetahui jika ada tiket pesanan dengan alergi berat.",
                exampleEn: "This dish is prepared without peanuts to avoid cross-contamination.",
                exampleId: "Hidangan ini disiapkan tanpa kacang untuk menghindari kontaminasi silang."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Is this dish severe-allergy safe?\"",
                staff: "Yes, our chef is preparing it in a sanitized, allergen-free station.",
                id: "Ya, koki kami menyiapkannya di area khusus yang telah disanitasi dan bebas alergen.",
                tip: "Sebutkan prosedur pemisahan area agar tamu merasa benar-benar aman."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Terkenanya bahan makanan oleh zat alergen lain disebut:",
                options: [
                    "Cross-contamination",
                    "Portion control",
                    "Batch preparation"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat pencegahan kontaminasi berikut:",
                words: ["We", "use", "separate", "cookware", "to", "prevent", "contamination."],
                answerText: "We use separate cookware to prevent contamination."
            },
            {
                type: "mcq",
                question: "Istilah makanan bebas kandungan protein gandum/terigu dinamakan:",
                options: [
                    "Gluten-free",
                    "Dairy-free",
                    "Zero-waste"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "kit2",
        track: "kitchen",
        code: "Kitchen • 02",
        shortTitle: "Cooking Times & Plating",
        title: "Cooking Times, Plating & Live Station Interaction",
        icon: "fa-clock",
        goal: "Mengomunikasikan estimasi waktu memasak, estetika penyajian (plating), dan interaksi di pondok masak langsung.",

        wordBank: [
            { en: "Preparation time", id: "Waktu persiapan" },
            { en: "Freshly cooked", id: "Dimasak segar saat dipesan" },
            { en: "Live cooking station", id: "Area memasak langsung di depan tamu" },
            { en: "Plating", id: "Seni merangkai & menata makanan di piring" },
            { en: "Garnish", id: "Hiasan makanan" },
            { en: "Side dish", id: "Hidangan pendamping" }
        ],

        keyPhrases: [
            {
                situation: "Estimasi Waktu Memasak",
                en: "Our slow-roasted duck takes about twenty minutes to prepare fresh.",
                id: "Bebek panggang lambat kami membutuhkan waktu sekitar dua puluh menit untuk disiapkan segar."
            },
            {
                situation: "Live Cooking Station",
                en: "Welcome to our omelette station! How would you like your eggs done?",
                id: "Selamat datang di stasiun omelet kami! Bagaimana Anda ingin telur Anda dimasak?"
            },
            {
                situation: "Penyesuaian Rasa",
                en: "We can adjust the chili spice level to your preference.",
                id: "Kami dapat menyesuaikan tingkat kepedasan cabai sesuai selera Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Estimasi Waktu Masak",
                formula: [
                    { text: "This signature dish takes approximately", fixed: true },
                    { text: "[number]", fixed: false },
                    { text: "minutes to", fixed: true },
                    { text: "[cook / plate]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Berikan estimasi waktu yang jujur agar tamu tidak menunggu tanpa kepastian.",
                exampleEn: "This signature dish takes approximately fifteen minutes to cook.",
                exampleId: "Hidangan andalan ini membutuhkan waktu sekitar lima belas menit untuk dimasak."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"How long will my pasta order take?\"",
                staff: "It is currently being plated and will be at your table in five minutes.",
                id: "Saat ini sedang ditata di piring dan akan tiba di meja Anda dalam lima menit.",
                tip: "Gunakan frasa 'currently being plated' saat makanan sudah hampir siap diantar."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Area memasak langsung di depan tamu disebut:",
                options: [
                    "Live cooking station",
                    "Holding cabinet",
                    "Storage walk-in"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat sapaan di live station berikut:",
                words: ["How", "would", "you", "like", "your", "eggs", "cooked", "today?"],
                answerText: "How would you like your eggs cooked today?"
            },
            {
                type: "mcq",
                question: "Istilah untuk seni merangkai dan menata makanan di atas piring saji disebut:",
                options: [
                    "Plating",
                    "Seasoning",
                    "Spoilage"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "kit3",
        track: "kitchen",
        code: "Kitchen • 03",
        shortTitle: "Food Safety & HACCP",
        title: "Food Safety Standards & HACCP Compliance",
        icon: "fa-shield-virus",
        goal: "Menerapkan standar higiene bahan makanan, suhu penyimpanan ideal, dan prosedur HACCP untuk mencegah kontaminasi dan penyakit.",

        wordBank: [
            { en: "HACCP", id: "Sistem manajemen keamanan pangan internasional" },
            { en: "Temperature log", id: "Catatan suhu penyimpanan" },
            { en: "Danger zone", id: "Rentang suhu bakteri berkembang biak cepat" },
            { en: "Sanitation", id: "Sanitasi / kebersihan dapur" },
            { en: "Color-coded boards", id: "Talenan berkode warna" },
            { en: "Internal temperature", id: "Suhu dalam daging / makanan" }
        ],

        keyPhrases: [
            {
                situation: "Pencatatan Suhu",
                en: "Record the chiller and freezer temperatures in the morning logbook without fail.",
                id: "Catat suhu chiller dan freezer di buku log pagi hari tanpa terlewat."
            },
            {
                situation: "Penggunaan Talenan Warna",
                en: "Use the red board exclusively for raw meat and green for fresh vegetables.",
                id: "Gunakan talenan merah khusus untuk daging mentah dan hijau untuk sayuran segar."
            },
            {
                situation: "Pencegahan Zona Bahaya",
                en: "Do not leave cooked food in the temperature danger zone for more than two hours.",
                id: "Jangan biarkan makanan matang berada di zona bahaya suhu lebih dari dua jam."
            }
        ],

        sentenceBuilder: [
            {
                title: "Instruksi Keamanan Pangan",
                formula: [
                    { text: "Store raw meat below", fixed: true },
                    { text: "[temperature]", fixed: false },
                    { text: "using", fixed: true },
                    { text: "[color-coded]", fixed: false },
                    { text: "cutting boards to ensure", fixed: true },
                    { text: "[HACCP compliance]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Selalu gunakan termometer probe untuk memastikan suhu internal unggas mencapai minimal 74°C.",
                exampleEn: "Store raw meat below 5°C using color-coded cutting boards to ensure HACCP compliance.",
                exampleId: "Simpan daging mentah di bawah 5°C menggunakan talenan berkode warna untuk memastikan kepatuhan HACCP."
            }
        ],

        quickResponses: [
            {
                guest: "Chef: \"Did you verify the chicken internal temperature?\"",
                staff: "Yes Chef, it reached 74°C on the probe thermometer.",
                id: "Ya Chef, suhunya sudah mencapai 74°C pada termometer probe.",
                tip: "Sebutkan angka suhu pasti saat melapor ke Chef."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Sistem manajemen keamanan pangan internasional di dapur dikenal sebagai:",
                options: [
                    "HACCP",
                    "FIFO",
                    "BEO"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat instruksi talenan berikut:",
                words: ["Use", "color", "coded", "boards", "to", "prevent", "cross", "contamination."],
                answerText: "Use color coded boards to prevent cross contamination."
            },
            {
                type: "mcq",
                question: "Rentang suhu di mana bakteri berkembang biak dengan cepat pada makanan disebut:",
                options: [
                    "Danger zone",
                    "Holding cabinet",
                    "Walk-in chiller"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "kit4",
        track: "kitchen",
        code: "Kitchen • 04",
        shortTitle: "Stock & Inventory (FIFO)",
        title: "Kitchen Stock & Inventory Management",
        icon: "fa-boxes-stacked",
        goal: "Mengelola rotasi bahan baku makanan (FIFO), meminimalkan pembaziran (food waste), dan melakukan pencatatan inventaris gudang dapur.",

        wordBank: [
            { en: "FIFO (First-In, First-Out)", id: "Metode pertama masuk pertama digunakan" },
            { en: "Expiry date", id: "Tanggal kedaluwarsa" },
            { en: "Requisition form", id: "Formulir permintaan barang gudang" },
            { en: "Spoilage", id: "Kerusakan / pembusukan bahan makanan" },
            { en: "Stock rotation", id: "Rotasi stok" },
            { en: "Storage walk-in", id: "Ruang pendingin besar (walk-in)" }
        ],

        keyPhrases: [
            {
                situation: "Prinsip Rotasi Stok",
                en: "Ensure all incoming dairy products are labeled with reception date and stored using FIFO.",
                id: "Pastikan semua produk susu yang masuk diberi label tanggal penerimaan dan disimpan menggunakan FIFO."
            },
            {
                situation: "Pencatatan Waste",
                en: "Log all spoiled or damaged produce in the daily waste sheet before disposal.",
                id: "Catat semua bahan yang rusak atau busuk di lembar limbah harian sebelum dibuang."
            },
            {
                situation: "Permintaan Barang Gudang",
                en: "Submit the dry store requisition form to the storekeeper before 10 AM.",
                id: "Serahkan formulir permintaan gudang kering kepada petugas gudang sebelum pukul 10 pagi."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Penerapan FIFO",
                formula: [
                    { text: "Always follow", fixed: true },
                    { text: "[FIFO principle]", fixed: false },
                    { text: "by placing new stock behind", fixed: true },
                    { text: "[older items]", fixed: false },
                    { text: "in the walk-in chiller.", fixed: true }
                ],
                tip: "Beri label tanggal penerimaan yang jelas pada setiap wadah bahan makanan.",
                exampleEn: "Always follow FIFO principle by placing new stock behind older items in the walk-in chiller.",
                exampleId: "Selalu ikuti prinsip FIFO dengan meletakkan stok baru di belakang barang lama di walk-in chiller."
            }
        ],

        quickResponses: [
            {
                guest: "Sous Chef: \"Did we receive the fresh salmon delivery?\"",
                staff: "Yes Chef, it is inspected, weighed, and stored in the fish walk-in.",
                id: "Ya Chef, sudah diperiksa, ditimbang, dan disimpan di ruang pendingin ikan.",
                tip: "Pastikan produk segar langsung masuk ke chiller segera setelah diperiksa."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Metode rotasi bahan makanan yang pertama masuk harus pertama digunakan dinamakan:",
                options: [
                    "FIFO",
                    "HACCP",
                    "ETA"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat prinsip rotasi stok berikut:",
                words: ["Always", "store", "new", "stock", "behind", "older", "items."],
                answerText: "Always store new stock behind older items."
            },
            {
                type: "mcq",
                question: "Kerusakan bahan makanan akibat kadaluarsa atau kesalahan penyimpanan disebut:",
                options: [
                    "Spoilage",
                    "Garnish",
                    "Trimmings"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "kit5",
        track: "kitchen",
        code: "Kitchen • 05",
        shortTitle: "Recipe Consistency",
        title: "Recipe Consistency & Special Menu Creation",
        icon: "fa-book-open",
        goal: "Memastikan konsistensi rasa sesuai standar resep (standard recipe card) dan mengkreasikan menu khusus untuk acara resor.",

        wordBank: [
            { en: "Standard recipe", id: "Acuan tertulis takaran & langkah memasak baku" },
            { en: "Portion control", id: "Pengawasan ukuran porsi standar" },
            { en: "Signature dish", id: "Hidangan andalan" },
            { en: "Tasting panel", id: "Tim uji cita rasa" },
            { en: "Seasoning", id: "Pembumbuan" },
            { en: "Presentation card", id: "Kartu panduan penyajian" }
        ],

        keyPhrases: [
            {
                situation: "Standarisasi Resep",
                en: "Follow the exact grammage listed on the recipe card for consistent flavor.",
                id: "Ikuti gramasi tepat yang tercantum pada kartu resep untuk rasa yang konsisten."
            },
            {
                situation: "Uji Cita Rasa",
                en: "Always conduct a spoon test for seasoning before sending dishes to the pass.",
                id: "Selalu lakukan tes rasa dengan sendok sebelum mengirim hidangan ke area pass."
            },
            {
                situation: "Pengembangan Menu Khusus",
                en: "We are introducing a five-course farm-to-table tasting menu for tonight's event.",
                id: "Kami memperkenalkan menu cicip farm-to-table lima hidangan untuk acara malam ini."
            }
        ],

        sentenceBuilder: [
            {
                title: "Mengingatkan Standar Resep",
                formula: [
                    { text: "Refer to the", fixed: true },
                    { text: "[standard recipe card]", fixed: false },
                    { text: "to ensure exact", fixed: true },
                    { text: "[portion size and seasoning]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Gunakan timbangan digital untuk menjaga konsistensi porsi dan biaya bahan (food cost).",
                exampleEn: "Refer to the standard recipe card to ensure exact portion size and seasoning.",
                exampleId: "Rujuk kartu resep standar untuk memastikan ukuran porsi dan bumbu yang tepat."
            }
        ],

        quickResponses: [
            {
                guest: "Executive Chef: \"Is the rendang sauce ready for plating?\"",
                staff: "Yes Chef, taste and viscosity match the standard recipe card.",
                id: "Ya Chef, rasa dan kekentalannya sudah sesuai dengan kartu resep standar.",
                tip: "Selalu gunakan sendok bersih sekali pakai saat melakukan tasting."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Acuan tertulis takaran bahan dan langkah memasak baku dinamakan:",
                options: [
                    "Standard recipe card",
                    "Requisition form",
                    "Temperature log"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat instruksi resep berikut:",
                words: ["Refer", "to", "the", "recipe", "card", "for", "exact", "grammage."],
                answerText: "Refer to the recipe card for exact grammage."
            },
            {
                type: "mcq",
                question: "Pengawasan ukuran porsi standar per hidangan dinamakan:",
                options: [
                    "Portion control",
                    "Bulk cooking",
                    "Recook protocol"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "kit6",
        track: "kitchen",
        code: "Kitchen • 06",
        shortTitle: "Sustainable Cooking",
        title: "Sustainable Cooking & Kitchen Waste Management",
        icon: "fa-seedling",
        goal: "Menerapkan teknik memasak ramah lingkungan, pemanfaatan bahan makanan secara maksimal (zero-waste concept), dan pengurangan limbah dapur.",

        wordBank: [
            { en: "Zero-waste cooking", id: "Konsep memasak meminimalkan sisa bahan hingga nol" },
            { en: "Farm-to-table", id: "Bahan pasokan diambil langsung dari kebun lokal" },
            { en: "Organic waste", id: "Limbah organik" },
            { en: "Trimmings", id: "Potongan sisa sayuran / bahan" },
            { en: "Sustainable sourcing", id: "Pengadaan bahan berkelanjutan" },
            { en: "Composting log", id: "Catatan pengomposan" }
        ],

        keyPhrases: [
            {
                situation: "Pemanfaatan Sisa Bahan",
                en: "Vegetable trimmings are simmered into rich stocks for our soups to eliminate food waste.",
                id: "Potongan sisa sayuran direbus menjadi kaldu yang kaya rasa untuk sup kita guna menghilangkan limbah makanan."
            },
            {
                situation: "Bahan Lokal Organik",
                en: "All herbs and leafy greens are harvested daily from our resort organic garden.",
                id: "Semua rempah dan sayuran hijau dipanen setiap hari dari kebun organik resor kami."
            },
            {
                situation: "Pemisahan Limbah Dapur",
                en: "Separate oil waste into disposal containers for recycling into biofuel.",
                id: "Pisahkan limbah minyak ke dalam wadah pembuangan untuk didaur ulang menjadi biofuel."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Praktik Ramah Lingkungan",
                formula: [
                    { text: "We utilize", fixed: true },
                    { text: "[vegetable trimmings / local produce]", fixed: false },
                    { text: "to support", fixed: true },
                    { text: "[zero-waste cooking / sustainable sourcing]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Simpan potongan sisa sayuran bersih di wadah khusus kaldu agar tetap segar.",
                exampleEn: "We utilize vegetable trimmings to support zero-waste cooking.",
                exampleId: "Kami memanfaatkan potongan sisa sayuran untuk mendukung konsep memasak bebas limbah."
            }
        ],

        quickResponses: [
            {
                guest: "Executive Chef: \"How are we managing kitchen food waste today?\"",
                staff: "All organic scraps have been weighed and sent to the resort garden composting facility.",
                id: "Semua sisa organik telah ditimbang dan dikirim ke fasilitas pengomposan kebun resor.",
                tip: "Pencatatan berat limbah membantu tim memantau efisiensi pemakaian bahan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Konsep memasak dengan meminimalkan sisa bahan hingga nol dinamakan:",
                options: [
                    "Zero-waste cooking",
                    "Bulk cooking",
                    "Cross-contamination"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat pemanfaatan sisa bahan berikut:",
                words: ["We", "use", "vegetable", "trimmings", "to", "make", "rich", "soup", "stocks."],
                answerText: "We use vegetable trimmings to make rich soup stocks."
            },
            {
                type: "mcq",
                question: "Pengadaan bahan pasokan dapur yang diambil langsung dari kebun lokal dinamakan:",
                options: [
                    "Farm-to-table / Sustainable sourcing",
                    "Gourmet upgrade",
                    "Re-plating"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "kit7",
        track: "kitchen",
        code: "Kitchen • 07",
        shortTitle: "Banquet & Bulk Cooking",
        title: "Banquet Kitchen Operations & Bulk Cooking",
        icon: "fa-utensils",
        goal: "Mengelola dapur skala besar untuk acara pesta (banquet), menjaga kualitas hidangan massal, dan mengatur alur pengeluaran makanan tepat waktu.",

        wordBank: [
            { en: "Bulk cooking", id: "Memasak dalam jumlah porsi besar sekaligus" },
            { en: "Banquet line", id: "Jalur produksi dapur banquet" },
            { en: "Holding cabinet", id: "Lemari pemanas penahan suhu hidangan" },
            { en: "Batch preparation", id: "Persiapan bertahap per kelompok" },
            { en: "Plating line", id: "Jalur penataan piring massal" },
            { en: "Food warmer", id: "Alat penghangat makanan" }
        ],

        keyPhrases: [
            {
                situation: "Pemasakan Massal",
                en: "Prepare main courses in three separate batches to ensure freshness during serving.",
                id: "Siapkan hidangan utama dalam tiga tahap terpisah untuk menjaga kesegaran saat disajikan."
            },
            {
                situation: "Pengawasan Suhu Pemanas",
                en: "Monitor banquet holding cabinet temperatures constantly to prevent food drying.",
                id: "Pantau suhu lemari pemanas banquet secara berkala agar makanan tidak mengering."
            },
            {
                situation: "Alur Plating Massal",
                en: "Assign six cooks to the assembly line for rapid dinner service plating.",
                id: "Tugaskan enam koki di jalur perakitan untuk penataan piring makan malam yang cepat."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjaga Suhu Hidangan Banquet",
                formula: [
                    { text: "Keep all plated courses inside the", fixed: true },
                    { text: "[holding cabinet]", fixed: false },
                    { text: "to maintain optimal", fixed: true },
                    { text: "[serving temperature]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Pastikan kelembapan di dalam holding cabinet diatur sesuai jenis makanan.",
                exampleEn: "Keep all plated courses inside the holding cabinet to maintain optimal serving temperature.",
                exampleId: "Simpan semua hidangan yang sudah ditata di dalam lemari pemanas untuk menjaga suhu saji optimal."
            }
        ],

        quickResponses: [
            {
                guest: "Banquet Chef: \"Are the 200 steaks ready for the main course call?\"",
                staff: "Yes Chef, all steaks are seared, rested, and held in warmers.",
                id: "Ya Chef, semua steak sudah dipanggang, diistirahatkan, dan disimpan di penghangat.",
                tip: "Komunikasi yang ringkas dan tegas sangat penting saat layanan banquet berjalan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Lemari pemanas khusus penahan suhu hidangan pesta sebelum disajikan dinamakan:",
                options: [
                    "Holding cabinet",
                    "Walk-in chiller",
                    "Tasting panel"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat instruksi penahan suhu berikut:",
                words: ["Keep", "plated", "courses", "inside", "holding", "cabinets", "for", "temperature", "control."],
                answerText: "Keep plated courses inside holding cabinets for temperature control."
            },
            {
                type: "mcq",
                question: "Teknik memasak dalam jumlah porsi besar sekaligus dinamakan:",
                options: [
                    "Bulk cooking",
                    "Plating",
                    "Recook"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "kit8",
        track: "kitchen",
        code: "Kitchen • 08",
        shortTitle: "Chef's Table & Upselling",
        title: "Kitchen Upselling & Chef's Table Experience",
        icon: "fa-star",
        goal: "Mempromosikan menu kreasi eksklusif (Chef's Table), hidangan bahan premium, dan pertunjukan kuliner pribadi untuk meningkatkan pendapatan kuliner.",

        wordBank: [
            { en: "Chef's Table", id: "Pengalaman makan malam privat bersama koki" },
            { en: "Premium ingredients", id: "Bahan-bahan berkualitas premium" },
            { en: "Wagyu beef", id: "Daging sapi Wagyu" },
            { en: "Truffle menu", id: "Menu berbahan jamur truffle" },
            { en: "Culinary presentation", id: "Presentasi kuliner" },
            { en: "Gourmet upgrade", id: "Peningkatan bahan ke kelas premium" }
        ],

        keyPhrases: [
            {
                situation: "Menawarkan Chef's Table",
                en: "Would you like to reserve our private Chef's Table for an interactive 7-course journey tonight?",
                id: "Apakah Anda ingin memesan Chef's Table pribadi kami untuk perjalanan kuliner interaktif 7 hidangan malam ini?"
            },
            {
                situation: "Upselling Bahan Mewah",
                en: "We can complement your risotto with freshly shaved black winter truffles.",
                id: "Kami dapat melengkapi risotto Anda dengan parutan segar truffle hitam musim dingin."
            },
            {
                situation: "Pengalaman Kuliner Pribadi",
                en: "Our Executive Chef will personally explain each course and culinary technique at your table.",
                id: "Executive Chef kami akan menjelaskan sendiri setiap hidangan dan teknik kulinernya di meja Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menawarkan Pengalaman Kuliner Eksklusif",
                formula: [
                    { text: "We offer an exclusive", fixed: true },
                    { text: "[Chef's Table / Truffle tasting menu]", fixed: false },
                    { text: "featuring", fixed: true },
                    { text: "[premium Wagyu beef]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Tonjolkan keistimewaan bahan dan interaksi langsung dengan Chef.",
                exampleEn: "We offer an exclusive Chef's Table featuring premium Wagyu beef.",
                exampleId: "Kami menawarkan Chef's Table eksklusif yang menyajikan daging sapi Wagyu premium."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"What is unique about the Chef's Table?\"",
                staff: "It is a private dining experience where our Executive Chef prepares an exclusive multi-course menu right in front of you.",
                id: "Ini adalah pengalaman makan malam pribadi di mana Executive Chef kami menyiapkan menu eksklusif berbagai hidangan tepat di depan Anda.",
                tip: "Jelaskan dengan antusias untuk menarik minat tamu."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pengalaman makan malam khusus di mana koki memasak dan menyajikan menu privat di meja tamu dinamakan:",
                options: [
                    "Chef's Table",
                    "Live cooking station",
                    "Banquet line"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penawaran Chef's Table berikut:",
                words: ["We", "offer", "an", "exclusive", "Chef", "Table", "experience", "featuring", "premium", "ingredients."],
                answerText: "We offer an exclusive Chef Table experience featuring premium ingredients."
            },
            {
                type: "mcq",
                question: "Peningkatan kualitas bahan makanan menjadi kelas premium (seperti Wagyu/Truffle) dinamakan:",
                options: [
                    "Gourmet upgrade",
                    "Stock rotation",
                    "Portion control"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "kit9",
        track: "kitchen",
        code: "Kitchen • 09",
        shortTitle: "Recook Protocols",
        title: "Kitchen Complaint Resolution & Recook Protocols",
        icon: "fa-rotate-left",
        goal: "Menanggapi pengembalian hidangan dari ruang makan, mengidentifikasi kesalahan dapur, dan memasak ulang hidangan sesuai standar dengan waktu cepat.",

        wordBank: [
            { en: "Recook", id: "Memasak ulang pesanan yang dikembalikan" },
            { en: "Ticket priority", id: "Prioritas tiket pesanan" },
            { en: "Expedite", id: "Mempercepat / mengoordinasikan pengeluaran makanan" },
            { en: "Quality check", id: "Pemeriksaan kualitas akhir" },
            { en: "Kitchen error", id: "Kesalahan dari pihak dapur" },
            { en: "Re-plating", id: "Menata ulang hidangan di piring" }
        ],

        keyPhrases: [
            {
                situation: "Prioritas Pesanan Ulang",
                en: "Order back for table 5! Put this recook ticket on top priority immediately.",
                id: "Pesanan kembali untuk meja 5! Segera jadikan tiket masak ulang ini prioritas utama."
            },
            {
                situation: "Pemeriksaan Ulang Chef",
                en: "The Executive Chef will personally inspect and taste-check the replacement dish.",
                id: "Executive Chef akan memeriksa dan mencicipi sendiri hidangan pengganti tersebut."
            }
        ],

        sentenceBuilder: [
            {
                title: "Instruksi Prioritas Recook",
                formula: [
                    { text: "Give top priority to this", fixed: true },
                    { text: "[recook order]", fixed: false },
                    { text: "and ensure strict", fixed: true },
                    { text: "[quality check]", fixed: false },
                    { text: "before plating.", fixed: true }
                ],
                tip: "Pastikan tidak ada kesalahan kedua pada pesanan recook dengan pengecekan ketat.",
                exampleEn: "Give top priority to this recook order and ensure strict quality check before plating.",
                exampleId: "Berikan prioritas utama pada pesanan masak ulang ini dan pastikan pemeriksaan kualitas ketat sebelum ditata."
            }
        ],

        quickResponses: [
            {
                guest: "Expediter: \"Guest requested no garlic on the recook.\"",
                staff: "Understood, preparing a fresh dish in a clean pan with zero garlic.",
                id: "Dimengerti, sedang menyiapkan hidangan baru di wajan bersih tanpa bawang putih sama sekali.",
                tip: "Ulangi instruksi khusus dengan jelas agar seluruh staf stasiun mendengar."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Prosedur memasak ulang pesanan yang dikembalikan dinamakan:",
                options: [
                    "Recook protocol",
                    "FIFO",
                    "Plating"
                ],
                answer: 0
            }
        ]
    }
];
