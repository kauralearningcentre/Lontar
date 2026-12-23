/**
 * js/data-dept-hk.js
 * Data Materi Housekeeping Track (HK0–HK10)
 * -----------------------------------------------------------------
 * window.deptHK = [ ... ]; (track: "hk")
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
                options: [
                    "Membersihkan & merapikan kamar",
                    "Mengunci kamar",
                    "Memperbaiki AC"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat izin masuk berikut:",
                words: ["May", "I", "come", "in", "now?"],
                answerText: "May I come in now?"
            }
        ]
    },
    {
        id: "hk1",
        track: "hk",
        code: "Housekeeping • 01",
        shortTitle: "Room Cleaning & Maintenance",
        title: "Room Cleaning & Maintenance Requests",
        icon: "fa-spray-can-sparkles",
        goal: "Mengomunikasikan pembersihan kamar, penggantian sprei, dan perbaikan barang rusak di kamar.",

        wordBank: [
            { en: "Change linens", id: "Mengganti sprei & sarung bantal" },
            { en: "Toiletries", id: "Perlengkapan mandi (sabun, sampo, dll.)" },
            { en: "Refill", id: "Mengisi ulang" },
            { en: "Leaking", id: "Bocor" },
            { en: "Maintenance / Engineering", id: "Bagian pemeliharaan / teknisi" },
            { en: "Do Not Disturb", id: "Tanda jangan ganggu" }
        ],

        keyPhrases: [
            {
                situation: "Konfirmasi Layanan",
                en: "I am here to refresh your room and replace used towels.",
                id: "Saya di sini untuk merapikan kamar Anda dan mengganti handuk yang sudah dipakai."
            },
            {
                situation: "Laporan Kerusakan",
                en: "I will notify Engineering to fix the bathroom faucet immediately.",
                id: "Saya akan segera memberi tahu tim Engineering untuk memperbaiki keran kamar mandi."
            },
            {
                situation: "Tanda DND",
                en: "The guest has a Do Not Disturb sign, so I will return later.",
                id: "Tamu memasang tanda Jangan Ganggu, jadi saya akan kembali nanti."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menawarkan Penggantian & Pengisian Ulang",
                formula: [
                    { text: "Would you like us to", fixed: true },
                    { text: "[change the linens / refill your toiletries]", fixed: false },
                    { text: "now?", fixed: true }
                ],
                tip: "Gunakan kalimat tanya yang sopan untuk memastikan tamu nyaman saat kamar dibersihkan.",
                exampleEn: "Would you like us to change the linens now?",
                exampleId: "Apakah Anda ingin kami mengganti sprei sekarang?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Can I get extra shampoo and soap?\"",
                staff: "Certainly, Madam. Here are extra bottles of shampoo and body wash.",
                id: "Tentu saja, Bu. Ini botol sampo dan sabun mandi tambahan untuk Anda.",
                tip: "Selalu berikan perlengkapan tambahan dengan senyuman dan pastikan jumlahnya cukup."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Toiletries meliputi:",
                options: [
                    "Sabun, sampo, dan perlengkapan mandi",
                    "Sprei, selimut, dan bantal",
                    "Piring, gelas, dan sendok"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat laporan kerusakan berikut:",
                words: ["I", "will", "notify", "Engineering", "to", "fix", "the", "faucet."],
                answerText: "I will notify Engineering to fix the faucet."
            },
            {
                type: "mcq",
                question: "Kalimat mana yang digunakan untuk menawarkan penggantian sprei?",
                options: [
                    "Would you like us to change the linens now?",
                    "I will notify Engineering to fix the faucet.",
                    "Please put your clothes in the laundry bag."
                ],
                answer: 0
            }
        ]
    },
    {
        id: "hk2",
        track: "hk",
        code: "Housekeeping • 02",
        shortTitle: "Laundry & Lost and Found",
        title: "Laundry Services & Lost and Found",
        icon: "fa-shirt",
        goal: "Menangani pencucian baju tamu, penyerahan cucian, dan tindak lanjut barang yang tertinggal.",

        wordBank: [
            { en: "Laundry bag", id: "Tas cucian" },
            { en: "Dry cleaning", id: "Cuci kering (tanpa air)" },
            { en: "Pressing / Ironing", id: "Menyetrika pakaian" },
            { en: "Stained", id: "Bernoda" },
            { en: "Delicate", id: "Bahan halus / sensitif" },
            { en: "Lost and found", id: "Penanganan barang temuan / tertinggal" }
        ],

        keyPhrases: [
            {
                situation: "Pengambilan Laundry",
                en: "Please fill out the laundry form and place your clothes in the bag.",
                id: "Mohon isi formulir laundry dan masukkan pakaian Anda ke dalam tas cucian."
            },
            {
                situation: "Pengembalian Laundry",
                en: "Here is your fresh laundry, washed and neatly pressed.",
                id: "Ini cucian bersih Anda, sudah dicuci dan disetrika dengan rapi."
            },
            {
                situation: "Barang Tertinggal",
                en: "We found a watch in your room and logged it in Lost and Found.",
                id: "Kami menemukan sebuah jam tangan di kamar Anda dan mencatatnya di bagian Lost and Found."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menanyakan Jenis Layanan Laundry",
                formula: [
                    { text: "Would you like your garments", fixed: true },
                    { text: "[washed / dry cleaned / pressed]", fixed: false },
                    { text: "?", fixed: true }
                ],
                tip: "Pastikan tamu memilih jenis perawatan yang tepat agar pakaian berbahan halus tidak rusak.",
                exampleEn: "Would you like your garments dry cleaned?",
                exampleId: "Apakah Anda ingin pakaian Anda dicuci kering?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"When will my suit be ready?\"",
                staff: "Express dry cleaning will be delivered to your room by 6 PM.",
                id: "Layanan cuci kering kilat akan diantarkan ke kamar Anda sebelum pukul 18.00.",
                tip: "Sebutkan estimasi waktu pengantaran yang pasti agar tamu dapat merencanakan jadwalnya."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Layanan menyetrika pakaian disebut:",
                options: [
                    "Pressing / Ironing",
                    "Dry cleaning",
                    "Lost and found"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat pengembalian cucian berikut:",
                words: ["Here", "is", "your", "fresh", "laundry", "washed", "and", "pressed."],
                answerText: "Here is your fresh laundry washed and pressed."
            },
            {
                type: "mcq",
                question: "Istilah penanganan barang tamu yang tertinggal di area resor adalah:",
                options: [
                    "Lost and found",
                    "Laundry service",
                    "Room inspection"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "hk3",
        track: "hk",
        code: "Housekeeping • 03",
        shortTitle: "Deep Cleaning & Inspection",
        title: "Deep Cleaning & Room Inspection Protocols",
        icon: "fa-clipboard-check",
        goal: "Menguasai standar pembersihan menyeluruh (deep cleaning), sanitasi area tinggi, dan prosedur inspeksi kamar sebelum diserahkan kepada tamu.",

        wordBank: [
            { en: "Deep cleaning", id: "Pembersihan menyeluruh hingga ke detail terkecil" },
            { en: "Disinfect / Sanitize", id: "Mendisinfeksi / mensterilkan" },
            { en: "Inspection checklist", id: "Lembar verifikasi standar kebersihan kamar" },
            { en: "High-touch surface", id: "Permukaan yang sering disentuh" },
            { en: "Spotless", id: "Sangat bersih tanpa noda" },
            { en: "Supervisor approval", id: "Persetujuan penyelia" }
        ],

        keyPhrases: [
            {
                situation: "Standar Sanitasi",
                en: "All high-touch surfaces have been sanitized and disinfected according to protocol.",
                id: "Semua permukaan yang sering disentuh telah disanitasi dan didisinfeksi sesuai protokol."
            },
            {
                situation: "Inspeksi Penyelia",
                en: "The room requires supervisor approval before it can be marked as ready in the system.",
                id: "Kamar memerlukan persetujuan penyelia sebelum dapat ditandai siap di dalam sistem."
            },
            {
                situation: "Pembersihan Mendalam",
                en: "We scheduled a deep cleaning for Villa 105 to refresh the upholstery and carpets.",
                id: "Kami menjadwalkan pembersihan menyeluruh untuk Villa 105 guna menyegarkan pelapis furnitur dan karpet."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Proses Pembersihan & Inspeksi",
                formula: [
                    { text: "We are performing a full", fixed: true },
                    { text: "[deep cleaning / inspection]", fixed: false },
                    { text: "to ensure the room is", fixed: true },
                    { text: "[spotless / disinfected]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Gunakan kata 'spotless' atau 'disinfected' untuk meyakinkan tamu tentang standar higienitas.",
                exampleEn: "We are performing a full deep cleaning to ensure the room is spotless.",
                exampleId: "Kami sedang melakukan pembersihan menyeluruh untuk memastikan kamar sangat bersih tanpa noda."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Has this room been disinfected?\"",
                staff: "Yes, Madam. The room underwent a full deep cleaning and final inspection process.",
                id: "Ya, Bu. Kamar ini telah melalui proses pembersihan menyeluruh dan inspeksi akhir.",
                tip: "Berikan jawaban yang tegas dan meyakinkan mengenai protokol kebersihan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pembersihan menyeluruh hingga ke detail terkecil disebut:",
                options: [
                    "Deep cleaning",
                    "Turndown service",
                    "Waste segregation"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat standar sanitasi berikut:",
                words: ["All", "high-touch", "surfaces", "have", "been", "sanitized."],
                answerText: "All high-touch surfaces have been sanitized."
            },
            {
                type: "mcq",
                question: "Apa fungsi dari \"Inspection checklist\"?",
                options: [
                    "Lembar verifikasi standar kebersihan dan kelaikan kamar",
                    "Daftar harga makanan di restoran",
                    "Formulir pendaftaran tamu baru"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "hk4",
        track: "hk",
        code: "Housekeeping • 04",
        shortTitle: "Linen & Inventory",
        title: "Linen & Inventory Management",
        icon: "fa-boxes-stacked",
        goal: "Mengelola stok linen, pencatatan persediaan handuk/sprei, kontrol barang terpakai, dan rekonsiliasi inventaris gudang.",

        wordBank: [
            { en: "Linen par stock", id: "Stok standar linen" },
            { en: "Inventory count", id: "Penghitungan inventaris / stok" },
            { en: "Soiled linen", id: "Linen / sprei kotor" },
            { en: "Requisition", id: "Permintaan pengambilan stok" },
            { en: "Par level", id: "Batas standar jumlah persediaan" },
            { en: "Storage / Linen room", id: "Ruang penyimpanan / gudang linen" }
        ],

        keyPhrases: [
            {
                situation: "Penghitungan Stok",
                en: "We conduct a monthly inventory count to reconcile all linen items across floor pantries.",
                id: "Kami melakukan penghitungan inventaris bulanan untuk mencocokkan semua barang linen di seluruh pantri lantai."
            },
            {
                situation: "Pemisahan Linen Kotor",
                en: "Please sort soiled linens into designated laundry bags before sending them to the wash.",
                id: "Mohon pilah linen kotor ke dalam kantong cucian yang telah ditentukan sebelum dikirim ke bagian pencucian."
            },
            {
                situation: "Permintaan Pasokan",
                en: "I am submitting a requisition form for extra bath towels to restock the linen room.",
                id: "Saya mengajukan formulir permintaan untuk handuk mandi tambahan guna mengisi ulang ruang linen."
            }
        ],

        sentenceBuilder: [
            {
                title: "Mengatur Penambahan Stok Linen",
                formula: [
                    { text: "We need to", fixed: true },
                    { text: "[replenish / requisition]", fixed: false },
                    { text: "the", fixed: true },
                    { text: "[linen stock]", fixed: false },
                    { text: "to maintain our", fixed: true },
                    { text: "[par level]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Menjaga 'par level' memastikan operasional harian tidak terganggu saat okupansi penuh.",
                exampleEn: "We need to replenish the linen stock to maintain our par level.",
                exampleId: "Kita perlu mengisi ulang stok linen untuk menjaga batas standar persediaan kita."
            }
        ],

        quickResponses: [
            {
                guest: "Supervisor: \"Do we have enough pool towels for today?\"",
                staff: "Yes, we restocked the pantry and maintained our full par level.",
                id: "Ya, kami telah mengisi ulang pantri dan menjaga batas standar persediaan penuh kita.",
                tip: "Selalu laporkan status stok dengan jelas kepada penyelia sebelum shift dimulai."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Batas standar jumlah persediaan linen yang harus dijaga disebut:",
                options: [
                    "Par level",
                    "Soiled linen",
                    "Spotless"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat instruksi pemilahan linen berikut:",
                words: ["Please", "sort", "soiled", "linens", "into", "laundry", "bags."],
                answerText: "Please sort soiled linens into laundry bags."
            },
            {
                type: "mcq",
                question: "Dokumen permohonan pengambilan tambahan stok linen disebut:",
                options: [
                    "Requisition form",
                    "Inspection checklist",
                    "Safety Data Sheet"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "hk5",
        track: "hk",
        code: "Housekeeping • 05",
        shortTitle: "Eco-Friendly & Chemical Safety",
        title: "Eco-Friendly Housekeeping & Chemical Safety",
        icon: "fa-leaf",
        goal: "Menerapkan praktik ramah lingkungan, hemat energi/air, serta prosedur penggunaan dan keselamatan bahan kimia pembersih.",

        wordBank: [
            { en: "Biodegradable", id: "Dapat terurai secara alami" },
            { en: "Eco-friendly", id: "Ramah lingkungan" },
            { en: "Dilution ratio", id: "Rasio / takaran pengenceran" },
            { en: "Protective gear (PPE)", id: "Alat pelindung diri (APD)" },
            { en: "Towel reuse program", id: "Program penggunaan ulang handuk" },
            { en: "Safety Data Sheet (SDS)", id: "Lembar panduan keselamatan bahan kimia" }
        ],

        keyPhrases: [
            {
                situation: "Program Hemat Lingkungan",
                en: "We encourage guests to join our towel reuse program to save water and energy.",
                id: "Kami mengajak tamu untuk berpartisipasi dalam program penggunaan ulang handuk guna menghemat air dan energi."
            },
            {
                situation: "Keselamatan Kimia",
                en: "Always check the Safety Data Sheet and correct dilution ratio before mixing chemicals.",
                id: "Selalu periksa Lembar Data Keselamatan dan rasio pengenceran yang benar sebelum mencampur bahan kimia."
            },
            {
                situation: "Alat Pelindung Diri",
                en: "Wear rubber gloves and protective goggles when handling heavy-duty cleaning agents.",
                id: "Gunakan sarung tangan karet dan kacamata pelindung saat menangani bahan pembersih berkekuatan tinggi."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Produk & Keselamatan Kerja",
                formula: [
                    { text: "We use", fixed: true },
                    { text: "[eco-friendly / biodegradable]", fixed: false },
                    { text: "products and always wear", fixed: true },
                    { text: "[protective gear]", fixed: false },
                    { text: "during application.", fixed: true }
                ],
                tip: "Keselamatan diri (PPE) dan kepedulian lingkungan adalah dua prioritas utama Housekeeping modern.",
                exampleEn: "We use eco-friendly products and always wear protective gear during application.",
                exampleId: "Kami menggunakan produk ramah lingkungan dan selalu memakai alat pelindung diri saat mengaplikasikannya."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Are your cleaning products safe for children?\"",
                staff: "Yes, Sir. We exclusively use non-toxic, eco-friendly, and biodegradable cleaning solutions.",
                id: "Ya, Pak. Kami secara eksklusif menggunakan cairan pembersih yang tidak beracun, ramah lingkungan, dan dapat terurai secara alami.",
                tip: "Istilah 'non-toxic' sangat meyakinkan bagi tamu yang membawa anak kecil."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Lembar panduan keselamatan penggunaan bahan kimia disebut:",
                options: [
                    "Safety Data Sheet (SDS)",
                    "Inspection checklist",
                    "Requisition form"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penggunaan produk ramah lingkungan berikut:",
                words: ["We", "use", "eco-friendly", "and", "non-toxic", "cleaning", "products."],
                answerText: "We use eco-friendly and non-toxic cleaning products."
            },
            {
                type: "mcq",
                question: "Penggunaan sarung tangan dan kacamata pelindung saat bekerja tergolong sebagai:",
                options: [
                    "Protective gear (PPE)",
                    "VIP amenities",
                    "Linen par stock"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "hk6",
        track: "hk",
        code: "Housekeeping • 06",
        shortTitle: "Turndown Service",
        title: "Turndown Service & Evening Room Preparation",
        icon: "fa-moon",
        goal: "Menyediakan layanan turndown malam hari, menyiapkan tempat tidur untuk tidur, menutup tirai, serta memberikan suasana kamar yang tenang dan nyaman.",

        wordBank: [
            { en: "Turndown service", id: "Layanan penataan kamar menjelang malam" },
            { en: "Draw curtains", id: "Menutup tirai / gorden" },
            { en: "Ambient lighting", id: "Pencahayaan redup / hangat" },
            { en: "Slippers", id: "Sandal kamar" },
            { en: "Foot mat", id: "Keset kaki" },
            { en: "Refresh towels", id: "Mengganti / merapikan handuk" }
        ],

        keyPhrases: [
            {
                situation: "Menawarkan Layanan",
                en: "Good evening, Sir. Would you like me to prepare your room for the night?",
                id: "Selamat malam, Pak. Apakah Anda ingin saya menyiapkan kamar Anda untuk tidur malam ini?"
            },
            {
                situation: "Persiapan Kamar",
                en: "I have turned down your bed, closed the drapes, and placed your slippers by the bedside.",
                id: "Saya telah menyiapkan tempat tidur Anda, menutup tirai, dan meletakkan sandal di samping tempat tidur."
            },
            {
                situation: "Penyegaran Suasana",
                en: "We replenished your drinking water and refreshed the bathroom towels for your comfort.",
                id: "Kami telah mengisi ulang air minum Anda dan mengganti handuk kamar mandi demi kenyamanan Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menawarkan Layanan Turndown",
                formula: [
                    { text: "May I perform the evening", fixed: true },
                    { text: "[turndown service / room preparation]", fixed: false },
                    { text: "for you now?", fixed: true }
                ],
                tip: "Lakukan turndown service dengan suara lembut agar suasana tenang malam hari tetap terjaga.",
                exampleEn: "May I perform the evening turndown service for you now?",
                exampleId: "Bolehkah saya melakukan layanan turndown malam untuk Anda sekarang?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Not right now, thank you.\"",
                staff: "Certainly, Madam. Please let us know if you need anything later. Have a pleasant evening!",
                id: "Tentu saja, Bu. Silakan beri tahu kami jika Anda memerlukan sesuatu nanti. Selamat menikmati malam Anda!",
                tip: "Akhiri dengan ucapan 'Have a pleasant evening!' dengan nada hangat."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Layanan penataan tempat tidur dan kamar menjelang malam hari disebut:",
                options: [
                    "Turndown service",
                    "Deep cleaning",
                    "Dry cleaning"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat konfirmasi persiapan kamar malam berikut:",
                words: ["I", "have", "prepared", "your", "room", "for", "the", "night."],
                answerText: "I have prepared your room for the night."
            },
            {
                type: "mcq",
                question: "Manakah yang termasuk item persiapan turndown service?",
                options: [
                    "Draw curtains, set slippers, and adjust ambient lighting",
                    "Fix the leaking bathroom faucet",
                    "Collect organic waste for composting"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "hk7",
        track: "hk",
        code: "Housekeeping • 07",
        shortTitle: "Pest Control & Public Area",
        title: "Pest Control & Public Area Maintenance",
        icon: "fa-shield-halved",
        goal: "Mengelola kebersihan area publik hotel, memantau prosedur pengendalian hama, serta merawat fasilitas umum resor secara rutin.",

        wordBank: [
            { en: "Public areas", id: "Area publik / fasilitas umum" },
            { en: "Pest control", id: "Pengendalian & pencegahan hama" },
            { en: "Routine inspection", id: "Inspeksi rutin" },
            { en: "Fumigation", id: "Pengasapan untuk pembasmian serangga" },
            { en: "Common spaces", id: "Ruang bersama" },
            { en: "Sanitation", id: "Sanitasi / kebersihan lingkungan" }
        ],

        keyPhrases: [
            {
                situation: "Area Publik",
                en: "Our team continuously monitors and cleans the lobby, hallways, and rest areas.",
                id: "Tim kami terus memantau dan membersihkan lobi, lorong, dan area istirahat."
            },
            {
                situation: "Pencegahan Hama",
                en: "Pest control treatments are carried out weekly using safe, non-toxic eco-friendly products.",
                id: "Perawatan pengendalian hama dilakukan setiap minggu menggunakan produk ramah lingkungan yang aman dan tidak beracun."
            },
            {
                situation: "Laporan Temuan",
                en: "Please log any insect sightings immediately so the specialist team can respond.",
                id: "Mohon segera catat setiap temuan serangga agar tim spesialis dapat segera menanganinya."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Jadwal Perawatan Area Publik",
                formula: [
                    { text: "We conduct scheduled", fixed: true },
                    { text: "[pest control / public area maintenance]", fixed: false },
                    { text: "to ensure cleanliness in all", fixed: true },
                    { text: "[common spaces]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Selalu jadwalkan tindakan pengendalian hama di jam sepi agar tidak mengganggu kenyamanan tamu.",
                exampleEn: "We conduct scheduled pest control to ensure cleanliness in all common spaces.",
                exampleId: "Kami melakukan pengendalian hama terjadwal untuk memastikan kebersihan di semua ruang bersama."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Is there pest control scheduled today?\"",
                staff: "Yes, Madam. We conduct eco-friendly treatment in public areas during low-traffic afternoon hours.",
                id: "Ya, Bu. Kami melakukan perawatan ramah lingkungan di area publik pada sore hari saat lalu lintas tamu sedang sepi.",
                tip: "Tekankan bahwa bahan yang digunakan aman dan ramah lingkungan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pengendalian dan pencegahan hama di area perhotelan disebut:",
                options: [
                    "Pest control",
                    "Waste segregation",
                    "Inventory count"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat jadwal pengendalian hama berikut:",
                words: ["We", "conduct", "scheduled", "pest", "control", "in", "public", "areas."],
                answerText: "We conduct scheduled pest control in public areas."
            },
            {
                type: "mcq",
                question: "Prosedur pengasapan untuk pembasmian serangga dinamakan:",
                options: [
                    "Fumigation",
                    "Sanitation",
                    "Pressing"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "hk8",
        track: "hk",
        code: "Housekeeping • 08",
        shortTitle: "Trolley & Equipment",
        title: "Room Attendant Trolley & Equipment Management",
        icon: "fa-cart-flatbed",
        goal: "Mengatur penataan kereta kerja (trolley), pemeliharaan peralatan pembersih, dan efisiensi alur kerja staf kamar.",

        wordBank: [
            { en: "Housekeeping trolley", id: "Kereta dorong perlengkapan pembersih kamar" },
            { en: "Stocking", id: "Mengisi / menyiapkan stok" },
            { en: "Vacuum cleaner", id: "Mesin penyedot debu" },
            { en: "Caddy bag", id: "Wadah portabel untuk botol pembersih" },
            { en: "Maintenance", id: "Perawatan / pemeliharaan alat" },
            { en: "Organization", id: "Penataan / kerapian" }
        ],

        keyPhrases: [
            {
                situation: "Penataan Trolley",
                en: "Organize linens, towels, and amenities systematically on your trolley.",
                id: "Tata linen, handuk, dan perlengkapan kamar secara sistematis di kereta kerja Anda."
            },
            {
                situation: "Pemeriksaan Alat",
                en: "Check that the vacuum cleaner filter and cord are in good working condition.",
                id: "Periksa apakah filter dan kabel mesin penyedot debu dalam kondisi berfungsi dengan baik."
            },
            {
                situation: "Penataan Caddy",
                en: "Keep all cleaning chemicals secured in the portable caddy bag.",
                id: "Simpan semua bahan kimia pembersih dengan aman di dalam tas caddy portabel."
            }
        ],

        sentenceBuilder: [
            {
                title: "Memastikan Kesiapan Trolley",
                formula: [
                    { text: "Ensure the", fixed: true },
                    { text: "[housekeeping trolley]", fixed: false },
                    { text: "is fully", fixed: true },
                    { text: "[stocked]", fixed: false },
                    { text: "before starting the", fixed: true },
                    { text: "[shift]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Trolley yang rapi dan lengkap menghemat waktu kerja sehingga tidak perlu bolak-balik ke pantri.",
                exampleEn: "Ensure the housekeeping trolley is fully stocked before starting the shift.",
                exampleId: "Pastikan kereta kerja housekeeping terisi penuh sebelum memulai shift."
            }
        ],

        quickResponses: [
            {
                guest: "Supervisor: \"Is your trolley ready for the morning shift?\"",
                staff: "Yes, fully stocked with fresh linen, supplies, and inspected equipment.",
                id: "Ya, sudah terisi penuh dengan linen bersih, perlengkapan, dan peralatan yang telah diperiksa.",
                tip: "Pastikan roda trolley juga bersih dan tidak berbunyi saat didorong di koridor."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Wadah portabel untuk membawa botol pembersih disebut:",
                options: [
                    "Caddy bag",
                    "Laundry bag",
                    "Foot mat"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat instruksi kesiapan trolley berikut:",
                words: ["Ensure", "the", "housekeeping", "trolley", "is", "fully", "stocked."],
                answerText: "Ensure the housekeeping trolley is fully stocked."
            },
            {
                type: "mcq",
                question: "Kereta dorong perlengkapan pembersih kamar disebut:",
                options: [
                    "Housekeeping trolley",
                    "Vacuum cleaner",
                    "Par level"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "hk9",
        track: "hk",
        code: "Housekeeping • 09",
        shortTitle: "VIP Room Setup",
        title: "VIP Room Setup & Special Amenities",
        icon: "fa-crown",
        goal: "Menyiapkan standar penataan kamar VIP, pemberian fasilitas khusus (amenities), dan karangan bunga penyambut.",

        wordBank: [
            { en: "VIP setup", id: "Penataan kamar khusus tamu VIP" },
            { en: "Fruit platter", id: "Hidangan buah segar penyambutan" },
            { en: "Welcome card", id: "Kartu ucapan selamat datang bertuliskan nama tamu" },
            { en: "Personalized arrangement", id: "Penataan yang disesuaikan secara pribadi" },
            { en: "Flower setup", id: "Penataan rangkaian bunga" },
            { en: "Luxury amenities", id: "Perlengkapan kamar mewah" }
        ],

        keyPhrases: [
            {
                situation: "Fasilitas VIP",
                en: "Arrange the complimentary fruit basket and handwritten welcome card.",
                id: "Tata keranjang buah gratis dan kartu ucapan selamat datang yang ditulis tangan."
            },
            {
                situation: "Penataan Bunga",
                en: "Ensure fresh tropical flower arrangements are placed in the living room.",
                id: "Pastikan rangkaian bunga tropis segar diletakkan di ruang tamu."
            },
            {
                situation: "Inspeksi Akhir",
                en: "Double check all luxury bath amenities and plush robes before VIP arrival.",
                id: "Periksa kembali seluruh perlengkapan mandi mewah dan jubah mandi tebal sebelum tamu VIP tiba."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menyiapkan Fasilitas Penyambutan VIP",
                formula: [
                    { text: "Please place the", fixed: true },
                    { text: "[fruit platter / welcome card]", fixed: false },
                    { text: "on the table for the", fixed: true },
                    { text: "[VIP guest]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Periksa ejaan nama tamu VIP pada kartu ucapan selamat datang sebelum diletakkan di meja.",
                exampleEn: "Please place the fruit platter on the table for the VIP guest.",
                exampleId: "Mohon letakkan hidangan buah segar di atas meja untuk tamu VIP."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Thank you for the lovely flowers in the suite!\"",
                staff: "It is our absolute pleasure, Madam. We hope you have a wonderful stay.",
                id: "Dengan senang hati, Bu. Kami berharap Anda menikmati masa inap yang luar biasa.",
                tip: "Gunakan frasa 'It is our absolute pleasure' untuk memberikan kesan layanan kelas atas."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Hidangan buah segar gratis untuk penyambutan dinamakan:",
                options: [
                    "Fruit platter",
                    "Welcome card",
                    "Toiletries"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penataan VIP berikut:",
                words: ["Place", "the", "fruit", "platter", "and", "welcome", "card", "on", "the", "table."],
                answerText: "Place the fruit platter and welcome card on the table."
            },
            {
                type: "mcq",
                question: "Kartu ucapan selamat datang bertuliskan nama tamu VIP disebut:",
                options: [
                    "Welcome card",
                    "Inspection checklist",
                    "Requisition form"
                ],
                answer: 0
            }
        ]
    },
    {
        id: "hk10",
        track: "hk",
        code: "Housekeeping • 10",
        shortTitle: "Waste Management",
        title: "Waste Management & Environmental Sustainability",
        icon: "fa-recycle",
        goal: "Mengelola pemilahan sampah kamar, daur ulang material, serta mendukung keberlanjutan lingkungan resor.",

        wordBank: [
            { en: "Waste segregation", id: "Pemisahan sampah berdasarkan jenisnya" },
            { en: "Recycling", id: "Daur ulang" },
            { en: "Organic / Non-organic", id: "Sampah organik / non-organik" },
            { en: "Compost", id: "Pengolahan sisa makanan menjadi pupuk kompos" },
            { en: "Plastic-free", id: "Bebas plastik sekali pakai" },
            { en: "Sustainability", id: "Keberlanjutan lingkungan" }
        ],

        keyPhrases: [
            {
                situation: "Pemilahan Sampah",
                en: "Separate plastic bottles and paper from general room waste.",
                id: "Pisahkan botol plastik dan kertas dari sampah umum kamar."
            },
            {
                situation: "Program Bebas Plastik",
                en: "Replace single-use plastic bottles with refillable glass carafes.",
                id: "Ganti botol plastik sekali pakai dengan botol kaca isi ulang."
            },
            {
                situation: "Pengolahan Kompos",
                en: "Collect organic waste for our resort garden composting system.",
                id: "Kumpulkan sampah organik untuk sistem pengomposan taman resor kita."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Pemilahan Sampah",
                formula: [
                    { text: "We sort room waste into", fixed: true },
                    { text: "[organic / recyclable / non-recyclable]", fixed: false },
                    { text: "bins for proper", fixed: true },
                    { text: "[segregation]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Pastikan label tempat sampah mudah dibaca oleh staf maupun tamu.",
                exampleEn: "We sort room waste into recyclable bins for proper segregation.",
                exampleId: "Kami memilah sampah kamar ke dalam tempat sampah daur ulang untuk pemisahan yang tepat."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Where should I dispose of recyclable paper?\"",
                staff: "You may place it in the blue recycling bin in your room, and we will handle segregation.",
                id: "Anda dapat meletakkannya di tempat sampah daur ulang berwarna biru di kamar Anda, dan kami akan menangani pemilahannya.",
                tip: "Tunjukkan lokasi atau warna tempat sampah dengan jelas agar tamu terbantu."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pemisahan sampah berdasarkan jenisnya disebut:",
                options: [
                    "Waste segregation",
                    "Deep cleaning",
                    "Fumigation"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat instruksi pemilahan sampah berikut:",
                words: ["Separate", "recyclable", "paper", "from", "general", "room", "waste."],
                answerText: "Separate recyclable paper from general room waste."
            },
            {
                type: "mcq",
                question: "Pengolahan sampah sisa makanan menjadi pupuk tanaman disebut:",
                options: [
                    "Compost",
                    "Plastic-free",
                    "Requisition"
                ],
                answer: 0
            }
        ]
    }
];
