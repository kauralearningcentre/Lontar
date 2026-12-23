/**
 * js/data-dept-fo.js
 * Data Departemen: Front Office (R0–R11)
 * -----------------------------------------------------------------
 * window.deptFO = [ ... ]; (track: "fo")
 */

window.deptFO = [
    {
        id: "r0",
        track: "fo",
        code: "Front Office • Pembuka",
        shortTitle: "Receptionist Greeting",
        title: "Receptionist Greeting & First Impression",
        icon: "fa-bell-concierge",
        goal: "Menyambut tamu di area meja depan dengan profesional, ramah, dan standar perhotelan tinggi.",

        wordBank: [
            { en: "Welcome", id: "Selamat datang" },
            { en: "Front Desk / Reception", id: "Meja depan / resepsionis" },
            { en: "Assist / Help", id: "Membantu / melayani" },
            { en: "Reservation", id: "Reservasi / pemesanan kamar" },
            { en: "Arrive", id: "Tiba / datang" },
            { en: "Welcome drink", id: "Minuman penyambut tamu" }
        ],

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
            },
            {
                situation: "Menawarkan Minuman Penyambut",
                en: "Please enjoy your welcome drink while we prepare your details.",
                id: "Silakan nikmati minuman penyambut Anda selagi kami menyiapkan data Anda."
            }
        ],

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

        quickResponses: [
            {
                guest: "Guest: \"Hello, I would like to check in.\"",
                staff: "Good afternoon! I would be delighted to assist you with check-in. May I have your name, please?",
                id: "Selamat siang! Dengan senang hati saya bantu proses check-in Anda. Boleh saya tahu nama Anda?",
                tip: "Ungkapan 'I would be delighted' memberi kesan ramah dan antusias."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Bagaimanakah kalimat sapaan awal resepsionis yang paling tepat?",
                options: [
                    "Good morning, welcome to Kaura. How may I assist you today?",
                    "What do you want here?",
                    "Please sit down and wait for me."
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Apa arti dari frasa \"Welcome drink\"?",
                options: [
                    "Minuman penyambut tamu",
                    "Minuman berbayar di mini-bar",
                    "Sarapan pagi di restoran"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat perkenalan resepsionis berikut:",
                words: ["Welcome", "to", "Kaura.", "How", "may", "I", "assist", "you", "today?"],
                answerText: "Welcome to Kaura. How may I assist you today?"
            }
        ]
    },
    {
        id: "r1",
        track: "fo",
        code: "Front Office • 01",
        shortTitle: "Guest Registration",
        title: "Guest Registration & Identity Check",
        icon: "fa-passport",
        goal: "Mengurus proses registrasi, pengecekan identitas fisik/paspor, dan pengisian formulir pendaftaran.",

        wordBank: [
            { en: "Registration form", id: "Formulir pendaftaran tamu" },
            { en: "Passport", id: "Paspor" },
            { en: "Identification / ID", id: "Kartu identitas / KTP" },
            { en: "Verify / Check", id: "Memverifikasi / mengecek" },
            { en: "Signature", id: "Tanda tangan" },
            { en: "Details", id: "Detail / rincian data" }
        ],

        keyPhrases: [
            {
                situation: "Meminta Identitas",
                en: "May I have your passport and credit card for registration, please?",
                id: "Boleh saya minta paspor dan kartu kredit Anda untuk registrasi?"
            },
            {
                situation: "Pengisian Formulir",
                en: "Could you please review these registration details and sign here?",
                id: "Bisakah Anda memeriksa rincian registrasi ini dan menandatangani di sini?"
            },
            {
                situation: "Konfirmasi Kontak",
                en: "Please confirm your phone number and email address on the form.",
                id: "Mohon konfirmasi nomor telepon dan alamat email Anda pada formulir."
            }
        ],

        sentenceBuilder: [
            {
                title: "Meminta Dokumen Identitas",
                formula: [
                    { text: "May I please see your", fixed: true },
                    { text: "[passport / ID card]", fixed: false },
                    { text: "for verification?", fixed: true }
                ],
                tip: "Selalu sebutkan tujuan permintaan dokumen ('for verification') agar tamu merasa nyaman.",
                exampleEn: "May I please see your passport for verification?",
                exampleId: "Boleh saya lihat paspor Anda untuk verifikasi?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Here is my passport.\"",
                staff: "Thank you very much, Sir. I will make a quick copy and return it to you immediately.",
                id: "Terima kasih banyak, Pak. Saya akan membuat salinannya sebentar dan segera mengembalikannya kepada Anda.",
                tip: "Beri kepastian bahwa paspor akan segera dikembalikan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa arti dari istilah \"Registration form\"?",
                options: [
                    "Formulir pendaftaran tamu",
                    "Kartu kunci kamar",
                    "Bukti pembayaran"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Kalimat manakah yang paling sopan untuk meminta paspor tamu?",
                options: [
                    "May I please see your passport for verification?",
                    "Give me your passport now.",
                    "Where is your passport?"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat permintaan tanda tangan berikut:",
                words: ["Could", "you", "please", "review", "and", "sign", "here?"],
                answerText: "Could you please review and sign here?"
            }
        ]
    },
    {
        id: "r2",
        track: "fo",
        code: "Front Office • 02",
        shortTitle: "Room Key Issuance",
        title: "Room Key Issuance & Orientation",
        icon: "fa-key",
        goal: "Menyerahkan kartu kunci kamar, mengarahkan lokasi villa/kamar, serta menjelaskan jam fasilitas dasar.",

        wordBank: [
            { en: "Key card", id: "Kartu akses kunci kamar" },
            { en: "Room number", id: "Nomor kamar" },
            { en: "Elevator / Lift", id: "Lift" },
            { en: "Breakfast hours", id: "Jam sarapan" },
            { en: "Wi-Fi password", id: "Kata sandi Wi-Fi" },
            { en: "Escort", id: "Mengantar tamu" }
        ],

        keyPhrases: [
            {
                situation: "Penyerahan Kunci",
                en: "Here are two key cards for Villa 204.",
                id: "Ini dua kartu kunci untuk Villa 204."
            },
            {
                situation: "Informasi Akses Wi-Fi",
                en: "The Wi-Fi network and password details are inside your key booklet.",
                id: "Detail jaringan dan kata sandi Wi-Fi ada di dalam sampul kartu kunci Anda."
            },
            {
                situation: "Jadwal Sarapan",
                en: "Breakfast is served daily at our main restaurant from 6:30 AM.",
                id: "Sarapan disajikan setiap hari di restoran utama kami mulai pukul 06.30."
            },
            {
                situation: "Bantuan Luggage/Bellboy",
                en: "Our concierge team will escort you to your room and bring your bags.",
                id: "Tim concierge kami akan mengantar Anda ke kamar dan membawakan barang bawaan Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menyerahkan Kunci & Info Fasilitas",
                formula: [
                    { text: "Here is your key card for", fixed: true },
                    { text: "[Room/Villa Number]", fixed: false },
                    { text: ".", fixed: true },
                    { text: "[Facility]", fixed: false },
                    { text: "is served from", fixed: true },
                    { text: "[time]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Pastikan tamu mendapatkan informasi nomor kamar dan jam sarapan secara jelas.",
                exampleEn: "Here is your key card for Villa 204. Breakfast is served from 6:30 AM.",
                exampleId: "Ini kartu kunci untuk Villa 204. Sarapan disajikan mulai pukul 06.30."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Which way to my room?\"",
                staff: "Take the elevator to the second floor, turn left, and your room is at the end of the hall.",
                id: "Naik lift ke lantai dua, belok kiri, dan kamar Anda berada di ujung lorong.",
                tip: "Berikan petunjuk arah yang runtut dan mudah diingat."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa arti dari \"Key card\"?",
                options: [
                    "Kartu akses kunci kamar",
                    "Kartu kredit tamu",
                    "Kartu nama hotel"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Apa maksud dari kalimat \"Breakfast is served daily from 6:30 AM\"?",
                options: [
                    "Sarapan disajikan setiap hari mulai pukul 06.30 pagi",
                    "Sarapan berakhir pada pukul 06.30 pagi",
                    "Restoran tutup pukul 06.30 pagi"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat pengantaran tamu berikut:",
                words: ["Our", "concierge", "team", "will", "escort", "you", "to", "your", "room."],
                answerText: "Our concierge team will escort you to your room."
            }
        ]
    },
    {
        id: "r3",
        track: "fo",
        code: "Front Office • 03",
        shortTitle: "Payments & Deposits",
        title: "Managing Payments & Deposits",
        icon: "fa-credit-card",
        goal: "Mengatur pembayaran kamar, memproses deposit jaminan, dan menjelaskan tagihan tambahan.",

        wordBank: [
            { en: "Security deposit", id: "Uang jaminan sementara selama menginap" },
            { en: "Incidental charges", id: "Biaya tambahan / tak terduga" },
            { en: "Pre-authorization", id: "Penahanan saldo sementara pada kartu kredit" },
            { en: "Receipt", id: "Struk / bukti pembayaran" },
            { en: "Card machine / POS terminal", id: "Mesin gesek kartu (EDC)" },
            { en: "Refund", id: "Pengembalian dana" }
        ],

        keyPhrases: [
            {
                situation: "Permintaan Deposit",
                en: "May I hold a credit card pre-authorization for incidentals?",
                id: "Boleh saya lakukan penahanan saldo sementara pada kartu kredit untuk biaya tambahan?"
            },
            {
                situation: "Opsi Pembayaran",
                en: "Would you prefer to settle this payment in cash or by credit card?",
                id: "Apakah Anda lebih memilih menyelesaikan pembayaran ini secara tunai atau kartu kredit?"
            },
            {
                situation: "Penjelasan Pengembalian Deposit",
                en: "The deposit will be fully released upon check-out if there are no extra charges.",
                id: "Deposit akan dilepaskan sepenuhnya saat check-out jika tidak ada biaya tambahan."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Ketentuan Deposit",
                formula: [
                    { text: "We require a", fixed: true },
                    { text: "[security deposit / pre-authorization]", fixed: false },
                    { text: "of", fixed: true },
                    { text: "[amount]", fixed: false },
                    { text: "for incidental charges.", fixed: true }
                ],
                tip: "Jelaskan dengan jelas nominal dan fungsi deposit agar tamu tidak terkejut.",
                exampleEn: "We require a security deposit of 1 million rupiah for incidental charges.",
                exampleId: "Kami memerlukan uang jaminan sebesar 1 juta rupiah untuk biaya tambahan."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"What is this deposit for?\"",
                staff: "It is a standard temporary hold for any room service or extra charges during your stay, Sir.",
                id: "Ini adalah penahanan dana sementara standar untuk layanan kamar atau biaya tambahan selama Anda menginap, Pak.",
                tip: "Gunakan kata 'temporary hold' agar tamu tahu uangnya tidak langsung terpotong."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa yang dimaksud dengan \"Security deposit\"?",
                options: [
                    "Uang jaminan sementara selama menginap",
                    "Biaya sewa kamar per malam",
                    "Tips untuk staf kebersihan"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Apa arti dari istilah \"Pre-authorization\"?",
                options: [
                    "Penahanan saldo sementara pada kartu kredit",
                    "Pembatalan reservasi otomatis",
                    "Diskon khusus member"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penawaran metode pembayaran berikut:",
                words: ["Would", "you", "prefer", "to", "pay", "by", "cash", "or", "credit", "card?"],
                answerText: "Would you prefer to pay by cash or credit card?"
            }
        ]
    },
    {
        id: "r4",
        track: "fo",
        code: "Front Office • 04",
        shortTitle: "Reservations & Extensions",
        title: "Reservations, Modifications & Extensions",
        icon: "fa-calendar-check",
        goal: "Menangani reservasi langsung, perubahan tanggal, perpanjangan masa inap, dan upgrade kamar.",

        wordBank: [
            { en: "Availability", id: "Ketersediaan kamar" },
            { en: "Extend", id: "Memperpanjang masa inap" },
            { en: "Upgrade", id: "Menaikkan tipe kamar" },
            { en: "Room rate", id: "Tarif kamar" },
            { en: "Modification", id: "Perubahan reservasi" },
            { en: "Fully booked", id: "Seluruh kamar sudah terisi penuh" }
        ],

        keyPhrases: [
            {
                situation: "Cek Ketersediaan",
                en: "Let me check our system availability for an extra two nights.",
                id: "Biarkan saya memeriksa ketersediaan sistem kami untuk tambahan dua malam."
            },
            {
                situation: "Penawaran Upgrade",
                en: "We have an Ocean View Suite available for an upgrade at a special rate.",
                id: "Kami memiliki Ocean View Suite yang tersedia untuk upgrade dengan tarif khusus."
            },
            {
                situation: "Info Penuh",
                en: "I apologize, but we are fully booked for that specific date.",
                id: "Mohon maaf, tetapi kami sudah penuh dipesan untuk tanggal tersebut."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menanggapi Perpanjangan / Upgrade",
                formula: [
                    { text: "We would be happy to", fixed: true },
                    { text: "[extend your stay / upgrade your room]", fixed: false },
                    { text: "subject to", fixed: true },
                    { text: "[availability]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Frasa 'subject to availability' melindungi Anda jika kamar ternyata sudah penuh.",
                exampleEn: "We would be happy to extend your stay subject to availability.",
                exampleId: "Dengan senang hati kami akan memperpanjang masa inap Anda tergantung ketersediaan."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Can I extend my stay for one more night?\"",
                staff: "Certainly, Madam! I have checked our system and your room is available for another night.",
                id: "Tentu saja, Bu! Saya sudah memeriksa sistem kami dan kamar Anda tersedia untuk satu malam lagi.",
                tip: "Awali dengan 'Certainly' saat permintaan tamu dapat dipenuhi."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa arti dari \"Fully booked\"?",
                options: [
                    "Seluruh kamar sudah terisi penuh",
                    "Kamar siap untuk check-in",
                    "Reservasi sudah dibayar lunas"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Apa maksud dari \"Extend stay\"?",
                options: [
                    "Memperpanjang tanggal menginap",
                    "Check-out lebih awal",
                    "Membatalkan pesanan kamar"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat konfirmasi perpanjangan kamar berikut:",
                words: ["We", "would", "be", "happy", "to", "extend", "your", "stay."],
                answerText: "We would be happy to extend your stay."
            }
        ]
    },
    {
        id: "r5",
        track: "fo",
        code: "Front Office • 05",
        shortTitle: "Handling Complaints",
        title: "Handling Guest Complaints & Empathy",
        icon: "fa-hand-holding-heart",
        goal: "Menerima keluhan tamu dengan empati, mendengarkan aktif, dan mengambil tindakan perbaikan cepat.",

        wordBank: [
            { en: "Apologize", id: "Meminta maaf" },
            { en: "Inconvenience", id: "Ketidaknyamanan yang dialami tamu" },
            { en: "Solve / Resolve", id: "Menyelesaikan masalah" },
            { en: "Immediately / Right away", id: "Segera / saat ini juga" },
            { en: "Compensation", id: "Kompensasi / ganti rugi" },
            { en: "Take care of", id: "Menangani / mengurus" }
        ],

        keyPhrases: [
            {
                situation: "Empati & Permintaan Maaf",
                en: "I am truly sorry to hear that, Sir. Thank you for bringing this to our attention.",
                id: "Saya turut menyesal mendengarnya, Pak. Terima kasih telah menyampaikan hal ini kepada kami."
            },
            {
                situation: "Tindakan Perbaikan",
                en: "I will dispatch our Engineering technician to your room right away.",
                id: "Saya akan segera mengirimkan teknisi Engineering kami ke kamar Anda."
            },
            {
                situation: "Tindak Lanjut",
                en: "I will personally follow up with you in twenty minutes to ensure everything is fixed.",
                id: "Saya akan menindaklanjuti secara pribadi dalam dua puluh menit untuk memastikan semuanya sudah beres."
            }
        ],

        sentenceBuilder: [
            {
                title: "Meminta Maaf & Menawarkan Solusi",
                formula: [
                    { text: "I sincerely apologize for the", fixed: true },
                    { text: "[inconvenience]", fixed: false },
                    { text: ". I will send", fixed: true },
                    { text: "[department]", fixed: false },
                    { text: "to resolve it", fixed: true },
                    { text: "[immediately]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Selalu kombinasikan permintaan maaf dengan tindakan nyata yang cepat.",
                exampleEn: "I sincerely apologize for the inconvenience. I will send our team to resolve it immediately.",
                exampleId: "Saya mohon maaf yang sebesar-besarnya atas ketidaknyamanan ini. Saya akan mengirim tim kami untuk segera menyelesaikannya."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"The air conditioning in my room is not working!\"",
                staff: "I am so sorry for the discomfort, Madam. I will send Engineering to fix it immediately, or arrange a room change for you.",
                id: "Saya mohon maaf atas ketidaknyamanannya, Bu. Saya akan mengirim Engineering untuk segera memperbaikinya, atau mengatur perpindahan kamar untuk Anda.",
                tip: "Menawarkan alternatif (pindah kamar) meredakan emosi tamu lebih cepat."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa arti dari kata \"Inconvenience\"?",
                options: [
                    "Ketidaknyamanan yang dialami tamu",
                    "Fasilitas gratis dari hotel",
                    "Jadwal keberangkatan tamu"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Kalimat manakah yang tepat untuk menyampaikan permintaan maaf secara profesional?",
                options: [
                    "I sincerely apologize for the inconvenience.",
                    "That is not my fault.",
                    "You should wait until tomorrow."
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat tindakan perbaikan berikut:",
                words: ["I", "will", "send", "our", "team", "to", "resolve", "it", "right", "away."],
                answerText: "I will send our team to resolve it right away."
            }
        ]
    },
    {
        id: "r6",
        track: "fo",
        code: "Front Office • 06",
        shortTitle: "Concierge & Transport",
        title: "Concierge Services & Transportation",
        icon: "fa-car-side",
        goal: "Memberikan saran aktivitas wisata lokal, rekomendasi restoran, dan memesan transportasi/taksi.",

        wordBank: [
            { en: "Concierge", id: "Layanan bantuan & informasi tamu" },
            { en: "Airport transfer", id: "Layanan antar-jemput ke/dari bandara" },
            { en: "Taxi / Shuttle", id: "Taksi / kendaraan antar-jemput" },
            { en: "Recommendation", id: "Rekomendasi / saran" },
            { en: "Book / Reserve", id: "Memesan" },
            { en: "Attraction", id: "Tempat wisata" }
        ],

        keyPhrases: [
            {
                situation: "Rekomendasi Restoran",
                en: "For authentic local seafood, I highly recommend dining at Jimbaran Bay.",
                id: "Untuk hidangan laut lokal yang autentik, saya sangat merekomendasikan makan malam di Teluk Jimbaran."
            },
            {
                situation: "Pemesanan Taksi",
                en: "Shall I arrange a private hotel car or a local taxi for your trip tomorrow?",
                id: "Perlukah saya siapkan mobil pribadi hotel atau taksi lokal untuk perjalanan Anda besok?"
            },
            {
                situation: "Info Transfer Bandara",
                en: "Our airport transfer shuttle departs every hour on the hour.",
                id: "Shuttle antar-jemput bandara kami berangkat setiap jam tepat."
            }
        ],

        sentenceBuilder: [
            {
                title: "Memberi Rekomendasi & Menawarkan Bantuan",
                formula: [
                    { text: "I would highly recommend", fixed: true },
                    { text: "[place/restaurant]", fixed: false },
                    { text: "for", fixed: true },
                    { text: "[activity]", fixed: false },
                    { text: ". Would you like me to book a", fixed: true },
                    { text: "[shuttle/table]", fixed: false },
                    { text: "?", fixed: true }
                ],
                tip: "Selalu akhiri rekomendasi dengan tawaran untuk membantu memesan.",
                exampleEn: "I would highly recommend Jimbaran Bay for dinner. Would you like me to book a table?",
                exampleId: "Saya sangat merekomendasikan Teluk Jimbaran untuk makan malam. Apakah Anda ingin saya memesankan meja?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Can you help me arrange a tour to Ubud?\"",
                staff: "With pleasure, Sir! We have several private tour packages available. Let me show you the itinerary.",
                id: "Dengan senang hati, Pak! Kami memiliki beberapa paket tur pribadi. Izinkan saya menunjukkan rencana perjalanannya.",
                tip: "Tunjukkan antusiasme dengan frasa 'With pleasure!'."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa arti dari \"Airport transfer\"?",
                options: [
                    "Layanan antar-jemput ke/dari bandara",
                    "Biaya bagasi berlebih di pesawat",
                    "Tiket masuk tempat wisata"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Apa maksud dari pertanyaan \"Shall I arrange a private car for your trip?\"?",
                options: [
                    "Perlukah saya siapkan mobil pribadi untuk perjalanan Anda?",
                    "Apakah Anda membawa mobil sendiri?",
                    "Berapa harga sewa mobil ini?"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat rekomendasi wisata berikut:",
                words: ["I", "would", "highly", "recommend", "visiting", "the", "local", "temple."],
                answerText: "I would highly recommend visiting the local temple."
            }
        ]
    },
    {
        id: "r7",
        track: "fo",
        code: "Front Office • 07",
        shortTitle: "Express Check-Out",
        title: "Express Check-Out & Folio Settlement",
        icon: "fa-file-invoice-dollar",
        goal: "Memproses check-out cepat, peninjauan rincian tagihan (folio), dan memberikan salam perpisahan yang berkesan.",

        wordBank: [
            { en: "Check-out", id: "Proses keluar hotel" },
            { en: "Master folio", id: "Dokumen cetak rincian seluruh biaya menginap tamu" },
            { en: "Mini-bar charges", id: "Biaya konsumsi mini-bar" },
            { en: "Safe journey", id: "Semoga perjalanan Anda aman" },
            { en: "Feedback", id: "Masukan / ulasan tamu" },
            { en: "Return keys", id: "Mengembalikan kunci" }
        ],

        keyPhrases: [
            {
                situation: "Cek Mini-bar",
                en: "Did you have any items from the mini-bar this morning, Sir?",
                id: "Apakah Anda mengonsumsi barang dari mini-bar pagi ini, Pak?"
            },
            {
                situation: "Review Folio",
                en: "Here is your final folio. Kindly verify the charges before we process the payment.",
                id: "Ini adalah tagihan akhir Anda. Mohon periksa biaya-biayanya sebelum kami memproses pembayaran."
            },
            {
                situation: "Salam Perpisahan",
                en: "Thank you for staying with us at Kaura. We wish you a pleasant journey home!",
                id: "Terima kasih telah menginap bersama kami di Kaura. Semoga perjalanan pulang Anda menyenangkan!"
            }
        ],

        sentenceBuilder: [
            {
                title: "Meninjau Tagihan & Mini-bar",
                formula: [
                    { text: "Please review your room", fixed: true },
                    { text: "[folio/bill]", fixed: false },
                    { text: ". Did you consume anything from the", fixed: true },
                    { text: "[mini-bar]", fixed: false },
                    { text: "today?", fixed: true }
                ],
                tip: "Lakukan pengecekan mini-bar dengan nada sopan dan tidak menuduh.",
                exampleEn: "Please review your room folio. Did you consume anything from the mini-bar today?",
                exampleId: "Mohon periksa tagihan kamar Anda. Apakah Anda mengonsumsi sesuatu dari mini-bar hari ini?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Everything looks correct on the bill.\"",
                staff: "Wonderful! I have processed your payment. Here is your printed receipt and tax invoice.",
                id: "Luar biasa! Saya telah memproses pembayaran Anda. Ini struk cetak dan faktur pajak Anda.",
                tip: "Berikan bukti pembayaran beserta senyuman hangat."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa yang dimaksud dengan \"Master folio\"?",
                options: [
                    "Dokumen cetak rincian seluruh biaya menginap tamu",
                    "Kartu akses ke area kolam renang",
                    "Daftar menu restoran"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Kalimat manakah yang tepat untuk salam perpisahan saat check-out?",
                options: [
                    "Thank you for staying with us. Have a safe journey home!",
                    "Please leave the hotel now.",
                    "Goodbye, see you never."
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat permintaan tinjauan tagihan berikut:",
                words: ["Please", "review", "your", "final", "room", "folio."],
                answerText: "Please review your final room folio."
            }
        ]
    },
    {
        id: "r8",
        track: "fo",
        code: "Front Office • 08",
        shortTitle: "VIP & Escalation",
        title: "VIP Handling & Escalation Protocols",
        icon: "fa-crown",
        goal: "Menangani tamu VIP, protokol penanganan pejabat/tamu penting, dan eskalasi ke General Manager.",

        wordBank: [
            { en: "VIP amenities", id: "Fasilitas/hadiah sambutan khusus VIP" },
            { en: "Duty Manager", id: "Manajer yang bertanggung jawab saat shift berlangsung" },
            { en: "Escalation", id: "Eskalasi / pelaporan ke atasan" },
            { en: "Priority check-in", id: "Proses pendaftaran prioritas khusus tamu penting" },
            { en: "Personalized service", id: "Layanan yang disesuaikan secara pribadi" },
            { en: "Protocol", id: "Protokol / tata cara resmi" }
        ],

        keyPhrases: [
            {
                situation: "Penyambutan VIP",
                en: "It is an absolute honor to welcome you to Kaura, Mr. Ambani.",
                id: "Merupakan suatu kehormatan besar menyambut Anda di Kaura, Pak Ambani."
            },
            {
                situation: "Eskalasi ke Manajemen",
                en: "I will escalate this matter to our Duty Manager right away for immediate resolution.",
                id: "Saya akan segera mengeskalasikan masalah ini ke Duty Manager kami untuk penyelesaian secepatnya."
            },
            {
                situation: "Layanan In-Villa Check-in",
                en: "We have arranged private in-villa check-in for your comfort.",
                id: "Kami telah mengatur check-in pribadi di dalam vila untuk kenyamanan Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Memperkenalkan Manajemen",
                formula: [
                    { text: "Allow me to introduce our", fixed: true },
                    { text: "[Duty Manager / General Manager]", fixed: false },
                    { text: ", who would like to personally welcome you.", fixed: true }
                ],
                tip: "Sebutkan nama tamu VIP beserta gelarnya dengan benar untuk menunjukkan rasa hormat.",
                exampleEn: "Allow me to introduce our Duty Manager, who would like to personally welcome you.",
                exampleId: "Izinkan saya memperkenalkan Duty Manager kami, yang ingin menyambut Anda secara langsung."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"I need to speak with the highest authority here.\"",
                staff: "Certainly, Sir. I am calling our Duty Manager immediately to assist you.",
                id: "Tentu saja, Pak. Saya segera memanggil Duty Manager kami untuk membantu Anda.",
                tip: "Tetap tenang dan profesional saat tamu meminta berbicara dengan atasan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa yang dimaksud dengan \"Priority check-in\"?",
                options: [
                    "Proses pendaftaran prioritas khusus tamu penting",
                    "Check-in terlambat di malam hari",
                    "Pembayaran kamar secara mencicil"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Siapakah \"Duty Manager\" di hotel?",
                options: [
                    "Manajer yang bertanggung jawab atas seluruh operasional hotel saat shift berlangsung",
                    "Staf khusus penerima telepon",
                    "Petugas parkir kendaraan tamu"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat eskalasi berikut:",
                words: ["I", "will", "escalate", "this", "matter", "to", "our", "Duty", "Manager."],
                answerText: "I will escalate this matter to our Duty Manager."
            }
        ]
    },
    {
        id: "r9",
        track: "fo",
        code: "Front Office • 09",
        shortTitle: "Night Audit",
        title: "Night Audit Procedures & End-of-Day Balancing",
        icon: "fa-moon",
        goal: "Melakukan audit malam, rekonsiliasi transaksi harian, penutupan sistem kasir, dan penyusunan laporan keuangan harian.",

        wordBank: [
            { en: "Night audit", id: "Proses verifikasi & rekonsiliasi transaksi harian hotel" },
            { en: "Reconciliation", id: "Rekonsiliasi / pencocokan data" },
            { en: "Trial balance", id: "Neraca saldo percobaan" },
            { en: "End-of-day process", id: "Proses penutupan hari" },
            { en: "Discrepancy", id: "Ketidakcocokan data atau selisih perhitungan" },
            { en: "Room revenue", id: "Pendapatan kamar" }
        ],

        keyPhrases: [
            {
                situation: "Audit Malam",
                en: "The system will be temporarily offline for night audit processing at midnight.",
                id: "Sistem akan dinonaktifkan sementara untuk proses audit malam pada tengah malam."
            },
            {
                situation: "Pemeriksaan Laporan",
                en: "Please verify all POS postings and credit card settlements before system rollover.",
                id: "Mohon verifikasi semua pencatatan POS dan penyelesaian kartu kredit sebelum pergantian hari sistem."
            },
            {
                situation: "Penyelesaian Ketidakcocokan",
                en: "We identified a billing discrepancy in room folio 402 and resolved it.",
                id: "Kami menemukan ketidakcocokan tagihan di folio kamar 402 dan telah menyelesaikannya."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menginformasikan Proses Audit Malam",
                formula: [
                    { text: "We are currently running the", fixed: true },
                    { text: "[night audit / end-of-day process]", fixed: false },
                    { text: "to balance the", fixed: true },
                    { text: "[daily revenue]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Beri tahu tamu atau departemen lain jika sistem sedang offline sementara.",
                exampleEn: "We are currently running the night audit to balance the daily revenue.",
                exampleId: "Kami sedang menjalankan audit malam untuk menyeimbangkan pendapatan harian."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Can I get my bill printed at 2 AM?\"",
                staff: "Certainly, Sir. The night audit process is complete, so I can print your updated folio right now.",
                id: "Tentu saja, Pak. Proses audit malam sudah selesai, jadi saya bisa mencetak tagihan terbaru Anda sekarang.",
                tip: "Pastikan status sistem sudah selesai rollover sebelum mencetak folio akhir."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa yang dimaksud dengan \"Night audit\"?",
                options: [
                    "Proses verifikasi dan rekonsiliasi keuangan transaksi harian hotel",
                    "Pembersihan area lobi pada malam hari",
                    "Pengecekan keamanan pintu darurat"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Apa arti dari \"Discrepancy\"?",
                options: [
                    "Ketidakcocokan data atau selisih perhitungan",
                    "Pendapatan bersih bulanan",
                    "Bonus penjualan kamar"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat instruksi verifikasi berikut:",
                words: ["Please", "verify", "all", "credit", "card", "settlements", "before", "midnight."],
                answerText: "Please verify all credit card settlements before midnight."
            }
        ]
    },
    {
        id: "r10",
        track: "fo",
        code: "Front Office • 10",
        shortTitle: "Group & MICE Check-In",
        title: "Group & MICE Check-In Coordination",
        icon: "fa-users",
        goal: "Mengoordinasikan kedatangan rombongan besar (MICE/grup), pembagian kunci pra-registrasi, dan pengelolaan bagasi terpadu.",

        wordBank: [
            { en: "Rooming list", id: "Daftar pembagian kamar rombongan" },
            { en: "Master account", id: "Akun tagihan gabungan utama untuk peserta grup" },
            { en: "Pre-keying", id: "Pembuatan kartu kunci sebelum tamu tiba" },
            { en: "Welcome desk", id: "Meja penyambutan khusus grup" },
            { en: "Luggage tag", id: "Label penanda bagasi" },
            { en: "Group coordinator", id: "Koordinator rombongan" }
        ],

        keyPhrases: [
            {
                situation: "Penyambutan Rombongan",
                en: "Welcome delegates! Please proceed to the MICE registration counter for your key packets.",
                id: "Selamat datang para delegasi! Silakan menuju ke konter registrasi MICE untuk mengambil paket kunci Anda."
            },
            {
                situation: "Konfirmasi Tagihan Pusat",
                en: "All accommodation charges will be billed directly to the master account.",
                id: "Seluruh biaya akomodasi akan ditagihkan langsung ke akun tagihan utama."
            },
            {
                situation: "Pengelolaan Bagasi Group",
                en: "Our concierge team is tagging your luggage and delivering it straight to your assigned rooms.",
                id: "Tim concierge kami sedang memberi label pada bagasi Anda dan mengantarkannya langsung ke kamar Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menyiapkan Penyambutan Grup",
                formula: [
                    { text: "We have prepared a dedicated", fixed: true },
                    { text: "[welcome desk / pre-keyed packet]", fixed: false },
                    { text: "for your", fixed: true },
                    { text: "[group]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Koordinasi awal dengan Group Coordinator memastikan proses check-in rombongan tidak menumpuk.",
                exampleEn: "We have prepared a dedicated welcome desk for your group.",
                exampleId: "Kami telah menyiapkan meja penyambutan khusus untuk rombongan Anda."
            }
        ],

        quickResponses: [
            {
                guest: "Group Leader: \"Can we distribute the key cards at our private lounge?\"",
                staff: "Yes, we can hand over the pre-keyed envelopes to you for private distribution.",
                id: "Ya, kami dapat menyerahkan amplop kunci yang sudah disiapkan kepada Anda untuk dibagikan secara pribadi.",
                tip: "Pastikan data paspor seluruh peserta tetap terverifikasi sesuai regulasi."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa yang dimaksud dengan \"Master account\"?",
                options: [
                    "Akun tagihan gabungan utama untuk seluruh peserta grup",
                    "Akun email pribadi milik resepsionis",
                    "Kode sandi Wi-Fi khusus VIP"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Rooming list digunakan untuk:",
                options: [
                    "Menentukan pembagian kamar peserta rombongan sebelum tiba",
                    "Mencatat jadwal makan siang staf hotel",
                    "Menghitung jumlah handuk di kolam renang"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat informasi tagihan grup berikut:",
                words: ["All", "room", "charges", "are", "billed", "to", "the", "master", "account."],
                answerText: "All room charges are billed to the master account."
            }
        ]
    },
    {
        id: "r11",
        track: "fo",
        code: "Front Office • 11",
        shortTitle: "Overbooking & Relocation",
        title: "Overbooking & Relocation Management",
        icon: "fa-right-left",
        goal: "Menangani situasi overbooking secara profesional, melakukan pemindahan tamu (walking a guest), serta menyediakan kompensasi dan alternatif akomodasi sekelas.",

        wordBank: [
            { en: "Overbooking", id: "Pemesanan melebihi kapasitas kamar" },
            { en: "Walk a guest / Relocate", id: "Memindahkan tamu ke hotel lain" },
            { en: "Sister property", id: "Hotel jaringan mitra yang setara atau lebih tinggi" },
            { en: "Transportation voucher", id: "Voucher transportasi gratis" },
            { en: "Complimentary upgrade", id: "Peningkatan tipe kamar gratis" },
            { en: "Apology letter", id: "Surat permohonan maaf resmi" }
        ],

        keyPhrases: [
            {
                situation: "Penyampaian Relokasi",
                en: "I deeply regret that due to a system error, your room is unavailable tonight.",
                id: "Saya sangat menyesal karena adanya kesalahan sistem, kamar Anda tidak tersedia malam ini."
            },
            {
                situation: "Penawaran Solusi Mitra",
                en: "We have secured a luxury suite for you at our sister resort nearby, fully at our expense.",
                id: "Kami telah mengamankan suite mewah untuk Anda di resor mitra kami di dekat sini, sepenuhnya atas biaya kami."
            },
            {
                situation: "Fasilitas Pemulihan",
                en: "We will provide complimentary transfer and a dining voucher for your inconvenience.",
                id: "Kami akan menyediakan antar-jemput gratis dan voucher makan atas ketidaknyamanan Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Relokasi dengan Kompensasi",
                formula: [
                    { text: "Due to an unexpected situation, we have arranged a complimentary stay at our", fixed: true },
                    { text: "[sister property]", fixed: false },
                    { text: "with", fixed: true },
                    { text: "[free transportation]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Selalu sampaikan solusi dan kompensasi secara langsung agar tamu tetap merasa dihargai.",
                exampleEn: "Due to an unexpected situation, we have arranged a complimentary stay at our sister property with free transportation.",
                exampleId: "Karena situasi yang tidak terduga, kami telah mengatur masa inap gratis di properti mitra kami dengan transportasi gratis."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"I reserved this room two months ago!\"",
                staff: "I completely understand your frustration, Sir. We are taking full responsibility and covering your entire stay and transfers at our luxury partner resort.",
                id: "Saya sangat memahami kekecewaan Anda, Pak. Kami bertanggung jawab penuh dan menanggung seluruh biaya menginap serta transportasi Anda di resor mitra mewah kami.",
                tip: "Validasi perasaan tamu terlebih dahulu sebelum menegaskan tanggung jawab penuh hotel."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Istilah \"Walk a guest\" berarti:",
                options: [
                    "Memindahkan tamu ke hotel lain akibat kamar overbooked",
                    "Mengantar tamu jalan-jalan ke pantai",
                    "Menyambut tamu di pintu masuk utama"
                ],
                answer: 0
            },
            {
                type: "mcq",
                question: "Apa yang dimaksud dengan \"Sister property\"?",
                options: [
                    "Hotel jaringan mitra yang setara atau lebih tinggi",
                    "Kamar khusus untuk keluarga besar",
                    "Gedung parkir kendaraan staf"
                ],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat solusi relokasi berikut:",
                words: ["We", "have", "arranged", "a", "complimentary", "stay", "at", "our", "sister", "property."],
                answerText: "We have arranged a complimentary stay at our sister property."
            }
        ]
    }
];
