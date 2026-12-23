/**
 * js/data-dept-engineering.js
 * Data Materi Engineering Track (ENG0–ENG9)
 * -----------------------------------------------------------------
 * window.deptEngineering = [ ... ]; (track: "engineering")
 */

window.deptEngineering = [
    {
        id: "eng0",
        track: "engineering",
        code: "Engineering • Pembuka",
        shortTitle: "Room Maintenance",
        title: "Checking AC & Room Facilities",
        icon: "fa-screwdriver-wrench",
        goal: "Meminta izin masuk untuk memeriksa atau memperbaiki fasilitas kamar seperti AC, lampu, atau air.",

        wordBank: [
            { en: "Air conditioner (AC)", id: "Pendingin ruangan" },
            { en: "Leak / Leaking", id: "Bocor" },
            { en: "Power outlet / Socket", id: "Stopkontak listrik" },
            { en: "Fix / Repair", id: "Memperbaiki" }
        ],

        keyPhrases: [
            {
                situation: "Saat mengetuk pintu kamar",
                en: "Good morning, Engineering department. We received a report about the AC. May I come in?",
                id: "Selamat pagi, departemen Engineering. Kami menerima laporan tentang AC. Boleh saya masuk?"
            },
            {
                situation: "Setelah perbaikan selesai",
                en: "Everything is working properly now. Please let us know if you need any further help.",
                id: "Semuanya sudah berfungsi dengan baik sekarang. Beri tahu kami jika butuh bantuan lain."
            }
        ],

        sentenceBuilder: [
            {
                title: "Meminta Izin Memeriksa Fasilitas",
                formula: [
                    { text: "Engineering! May I come in to check", fixed: true },
                    { text: "[the AC / the shower / the light]", fixed: false },
                    { text: ", please?", fixed: true }
                ],
                tip: "Selalu sebutkan departemen dan masalah yang akan dicek agar tamu merasa aman.",
                exampleEn: "Engineering! May I come in to check the AC, please?",
                exampleId: "Engineering! Boleh saya masuk untuk memeriksa AC-nya?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"How long will it take to fix?\"",
                staff: "It will only take about 15 minutes, Sir. Thank you for your patience.",
                id: "Ini hanya butuh sekitar 15 menit, Pak. Terima kasih atas kesabaran Anda.",
                tip: "Berikan estimasi waktu yang jelas agar tamu bisa menunggu dengan nyaman."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa arti kata \"Leaking\" dalam laporan perbaikan kamar?",
                options: ["Mati total", "Bocor", "Berisik"],
                answer: 1
            }
        ]
    },
    {
        id: "eng1",
        track: "engineering",
        code: "Engineering • 01",
        shortTitle: "Maintenance Requests",
        title: "Maintenance Requests & Preventive Care",
        icon: "fa-clipboard-check",
        goal: "Menangani permintaan perbaikan rutin, tiket kerja (work order), dan perawatan pencegahan (preventive maintenance) berkala pada seluruh fasilitas resor.",

        wordBank: [
            { en: "Preventive maintenance", id: "Inspeksi & pemeliharaan berkala untuk mencegah kerusakan" },
            { en: "Work order", id: "Dokumen / tiket permintaan perbaikan fasilitas" },
            { en: "Repair", id: "Perbaikan" },
            { en: "Inspection", id: "Pemeriksaan / inspeksi" },
            { en: "Wear and tear", id: "Keausan akibat pemakaian normal" },
            { en: "Priority level", id: "Tingkat prioritas perbaikan" }
        ],

        keyPhrases: [
            {
                situation: "Menerima Permintaan",
                en: "Engineering department, this is Dave. How may I assist you with maintenance today?",
                id: "Departemen Engineering, dengan Dave. Ada yang bisa saya bantu terkait pemeliharaan hari ini?"
            },
            {
                situation: "Jadwal Pemeliharaan",
                en: "We conduct monthly preventive maintenance on all room HVAC units.",
                id: "Kami melakukan perawatan pencegahan bulanan pada seluruh unit HVAC kamar."
            },
            {
                situation: "Konfirmasi Penyelesaian",
                en: "The repair work in Villa 302 has been completed and tested.",
                id: "Pekerjaan perbaikan di Villa 302 telah selesai dan diuji coba."
            }
        ],

        sentenceBuilder: [
            {
                title: "Mengonfirmasi Tiket Perbaikan",
                formula: [
                    { text: "We have received the", fixed: true },
                    { text: "[work order / repair request]", fixed: false },
                    { text: "for", fixed: true },
                    { text: "[location]", fixed: false },
                    { text: "and will resolve it", fixed: true },
                    { text: "[immediately / within an hour]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Selalu berikan estimasi waktu penyelesaian saat menerima laporan perbaikan.",
                exampleEn: "We have received the work order for Villa 302 and will resolve it within an hour.",
                exampleId: "Kami telah menerima tiket kerja untuk Villa 302 dan akan menyelesaikannya dalam waktu satu jam."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"The lighting in my villa is flickering.\"",
                staff: "We apologize for the inconvenience, Sir. An engineering technician is on their way to inspect and replace the bulb.",
                id: "Kami mohon maaf atas ketidaknyamanannya, Pak. Teknisi engineering sedang dalam perjalanan untuk memeriksa dan mengganti bohlamnya.",
                tip: "Pastikan teknisi membawa bohlam cadangan dengan spesifikasi yang sesuai."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Inspeksi dan pemeliharaan berkala untuk mencegah kerusakan alat disebut:",
                options: ["Preventive maintenance", "Technical breakdown", "Service recovery"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat konfirmasi keberangkatan teknisi berikut:",
                words: ["An", "engineering", "technician", "is", "on", "their", "way."],
                answerText: "An engineering technician is on their way."
            },
            {
                type: "mcq",
                question: "Dokumen atau tiket permintaan perbaikan fasilitas disebut:",
                options: ["Work order", "Wear and tear", "Backwash"],
                answer: 0
            }
        ]
    },
    {
        id: "eng2",
        track: "engineering",
        code: "Engineering • 02",
        shortTitle: "HVAC & Climate Control",
        title: "HVAC, Air Conditioning & Climate Control",
        icon: "fa-fan",
        goal: "Mengelola sistem pendingin ruangan (AC/HVAC), sirkulasi udara, kalibrasi termostat, dan penanganan masalah pendinginan cepat.",

        wordBank: [
            { en: "Thermostat", id: "Komponen pengatur suhu ruangan" },
            { en: "HVAC", id: "Sistem pengatur suhu & sirkulasi udara" },
            { en: "Leakage", id: "Kebocoran" },
            { en: "Air filter", id: "Saringan udara" },
            { en: "Temperature setting", id: "Pengaturan suhu" },
            { en: "Condenser", id: "Kondensor unit AC" }
        ],

        keyPhrases: [
            {
                situation: "Pemeriksaan Suhu",
                en: "Please set the thermostat to 22°C for optimal room cooling.",
                id: "Silakan atur termostat ke 22°C untuk pendinginan ruangan yang optimal."
            },
            {
                situation: "Penanganan Kebocoran",
                en: "We are inspecting the drain pipe to fix the AC water leakage immediately.",
                id: "Kami sedang memeriksa pipa pembuangan untuk segera memperbaiki kebocoran air AC."
            },
            {
                situation: "Perawatan Filter",
                en: "Air filters are cleaned bi-weekly to ensure fresh airflow and efficiency.",
                id: "Filter udara dibersihkan setiap dua minggu sekali untuk memastikan aliran udara segar dan efisiensi."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Tindakan Pemeriksaan AC",
                formula: [
                    { text: "Our technician will inspect the", fixed: true },
                    { text: "[thermostat / AC unit]", fixed: false },
                    { text: "and clean the", fixed: true },
                    { text: "[air filter]", fixed: false },
                    { text: "to restore proper cooling.", fixed: true }
                ],
                tip: "Periksa juga apakah pintu balkon atau jendela kamar tamu tertutup rapat saat AC dinyalakan.",
                exampleEn: "Our technician will inspect the thermostat and clean the air filter to restore proper cooling.",
                exampleId: "Teknisi kami akan memeriksa termostat dan membersihkan filter udara untuk mengembalikan pendinginan yang optimal."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"My room AC is not cooling properly.\"",
                staff: "I am very sorry, Madam. I will send a technician right away to check the refrigerant level and thermostat setting.",
                id: "Saya sangat menyesal, Bu. Saya akan segera mengirimkan teknisi untuk memeriksa level freon dan pengaturan termostat.",
                tip: "Sampaikan langkah teknis secara sederhana agar mudah dipahami tamu."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Sistem pengatur suhu dan sirkulasi udara di gedung/kamar disingkat:",
                options: ["HVAC", "LED", "PASS"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat pemeriksaan termostat berikut:",
                words: ["We", "will", "inspect", "the", "thermostat", "immediately."],
                answerText: "We will inspect the thermostat immediately."
            },
            {
                type: "mcq",
                question: "Komponen pengatur suhu ruangan yang disetel tamu dinamakan:",
                options: ["Thermostat", "Condenser", "Circuit breaker"],
                answer: 0
            }
        ]
    },
    {
        id: "eng3",
        track: "engineering",
        code: "Engineering • 03",
        shortTitle: "Plumbing & Water Systems",
        title: "Plumbing, Water Systems & Sanitation Infrastructure",
        icon: "fa-faucet-drip",
        goal: "Memeriksa tekanan air, kebocoran saluran pipa, sistem pemanas air (water heater), dan pemeliharaan infrastruktur sanitasi.",

        wordBank: [
            { en: "Water heater", id: "Alat pemanas air" },
            { en: "Pressure", id: "Tekanan air" },
            { en: "Drainage", id: "Saluran pembuangan air" },
            { en: "Pipe clog", id: "Penyumbatan pada pipa" },
            { en: "Plumber", id: "Teknisi pipa / ledeng" },
            { en: "Shut-off valve", id: "Katup penutup aliran air darurat" }
        ],

        keyPhrases: [
            {
                situation: "Masalah Air Panas",
                en: "The solar water heater system is being recalibrated to ensure constant hot water.",
                id: "Sistem pemanas air tenaga surya sedang dikalibrasi ulang untuk memastikan air panas yang konstan."
            },
            {
                situation: "Penanganan Pipa Mampet",
                en: "Our plumbing team is clearing the drainage clog in the main bathroom line.",
                id: "Tim ledeng kami sedang membersihkan sumbatan saluran air di jalur utama kamar mandi."
            },
            {
                situation: "Pemeriksaan Tekanan",
                en: "Water pressure has been boosted to standard resort levels.",
                id: "Tekanan air telah ditingkatkan ke level standar resor."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Perbaikan Sistem Air",
                formula: [
                    { text: "We will adjust the", fixed: true },
                    { text: "[water heater / pressure valve]", fixed: false },
                    { text: "to restore", fixed: true },
                    { text: "[hot water / normal flow]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Selalu matikan shut-off valve terlebih dahulu sebelum membuka sambungan pipa yang bocor.",
                exampleEn: "We will adjust the water heater to restore hot water.",
                exampleId: "Kami akan menyesuaikan pemanas air untuk mengembalikan aliran air panas."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"There is no hot water in the shower.\"",
                staff: "I apologize for the discomfort, Sir. Our technician is adjusting the water heating system right now.",
                id: "Saya mohon maaf atas ketidaknyamanannya, Pak. Teknisi kami sedang menyesuaikan sistem pemanas air sekarang juga.",
                tip: "Ingatkan tamu untuk menunggu beberapa menit setelah perbaikan agar air hangat mengalir stabil."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Katup penyumbat/penutup aliran air darurat disebut:",
                options: ["Shut-off valve", "Skimmer box", "Boiler"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penyesuaian pemanas air berikut:",
                words: ["We", "will", "adjust", "the", "water", "heater", "right", "away."],
                answerText: "We will adjust the water heater right away."
            },
            {
                type: "mcq",
                question: "Masalah penyumbatan pada saluran pembuangan air dinamakan:",
                options: ["Pipe clog / Drainage issue", "Power outage", "Short circuit"],
                answer: 0
            }
        ]
    },
    {
        id: "eng4",
        track: "engineering",
        code: "Engineering • 04",
        shortTitle: "Electrical & Generators",
        title: "Electrical Systems, Lighting & Generators",
        icon: "fa-bolt",
        goal: "Mengelola distribusi arus listrik, generator cadangan (genset), sistem pencahayaan, dan keselamatan jaringan kelistrikan.",

        wordBank: [
            { en: "Circuit breaker", id: "Sakelar otomatis pemutus arus listrik (MCB)" },
            { en: "Power outage", id: "Pemadaman listrik" },
            { en: "Backup generator", id: "Generator / genset cadangan" },
            { en: "Short circuit", id: "Korsleting / hubungan arus pendek" },
            { en: "Voltage", id: "Tegangan listrik" },
            { en: "Transformer", id: "Transformator / trafo" }
        ],

        keyPhrases: [
            {
                situation: "Penanganan Listrik Padam",
                en: "Our automatic transfer switch engages the backup generator during main power outages.",
                id: "Sakelar transfer otomatis kami mengaktifkan generator cadangan saat listrik utama padam."
            },
            {
                situation: "Pengecekan Sekering",
                en: "Technicians are resetting the trip circuit breaker in the room distribution board.",
                id: "Teknisi sedang mengatur ulang sakelar pemutus arus yang turun di panel distribusi kamar."
            },
            {
                situation: "Keselamatan Listrik",
                en: "Ensure all outdoor electrical sockets are weatherproofed and grounded.",
                id: "Pastikan semua stopkontak listrik luar ruangan tahan cuaca dan memiliki arde (grounding)."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Sistem Listrik Cadangan",
                formula: [
                    { text: "In case of a", fixed: true },
                    { text: "[power outage]", fixed: false },
                    { text: ", our", fixed: true },
                    { text: "[backup generator]", fixed: false },
                    { text: "will activate automatically within", fixed: true },
                    { text: "[seconds]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Selalu gunakan alat pelindung diri (APD) berisolasi saat menangani panel listrik.",
                exampleEn: "In case of a power outage, our backup generator will activate automatically within seconds.",
                exampleId: "Jika terjadi pemadaman listrik, generator cadangan kami akan aktif otomatis dalam hitungan detik."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"The power in my room just went out.\"",
                staff: "Please stay calm, Madam. Our backup power system will restore lighting within a few seconds.",
                id: "Mohon tetap tenang, Bu. Sistem daya cadangan kami akan memulihkan penerangan dalam beberapa detik.",
                tip: "Segera cek apakah gangguan hanya terjadi di satu kamar (MCB turun) atau satu area."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Sakelar otomatis pemutus arus listrik saat terjadi masalah/korsleting disebut:",
                options: ["Circuit breaker", "Thermostat", "Smart sensor"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat pemulihan listrik cadangan berikut:",
                words: ["The", "backup", "generator", "will", "restore", "power", "automatically."],
                answerText: "The backup generator will restore power automatically."
            },
            {
                type: "mcq",
                question: "Listrik cadangan saat pasokan utama terputus bersumber dari:",
                options: ["Backup generator", "Solar panel", "Water heater"],
                answer: 0
            }
        ]
    },
    {
        id: "eng5",
        track: "engineering",
        code: "Engineering • 05",
        shortTitle: "Energy Saving",
        title: "Energy Saving & Environmental Sustainability",
        icon: "fa-solar-panel",
        goal: "Menerapkan praktik efisiensi energi, penggunaan panel surya, konversi lampu LED, dan konservasi sumber daya resor.",

        wordBank: [
            { en: "Solar panel", id: "Panel surya" },
            { en: "Energy efficiency", id: "Efisiensi energi" },
            { en: "LED lighting", id: "Pencahayaan lampu LED hemat energi" },
            { en: "Resource conservation", id: "Konservasi sumber daya" },
            { en: "Smart sensor", id: "Sensor pintar otomatis" },
            { en: "Carbon footprint", id: "Jejak karbon" }
        ],

        keyPhrases: [
            {
                situation: "Program Efisiensi Energi",
                en: "Smart key-card switches automatically turn off AC and lights when guests leave the room.",
                id: "Sakelar kartu kunci pintar otomatis mematikan AC dan lampu saat tamu meninggalkan kamar."
            },
            {
                situation: "Penggunaan Energi Surya",
                en: "Our resort utilizes solar panel arrays to pre-heat water for guest villas.",
                id: "Resor kami memanfaatkan rangkaian panel surya untuk memanaskan awal air bagi vila tamu."
            },
            {
                situation: "Penghematan Listrik",
                en: "All resort fixtures have been upgraded to high-efficiency LED lighting.",
                id: "Seluruh lampu resor telah ditingkatkan ke pencahayaan LED berefisiensi tinggi."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Inisiatif Energi Hijau",
                formula: [
                    { text: "We utilize", fixed: true },
                    { text: "[solar panels / smart motion sensors]", fixed: false },
                    { text: "to reduce energy consumption and preserve the environment.", fixed: true }
                ],
                tip: "Bagikan fakta efisiensi energi resor dengan bangga saat tamu bertanya.",
                exampleEn: "We utilize solar panels to reduce energy consumption and preserve the environment.",
                exampleId: "Kami memanfaatkan panel surya untuk mengurangi konsumsi energi dan melestarikan lingkungan."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Is the resort using green energy?\"",
                staff: "Yes, Sir. We use solar water heating and smart energy-saving sensors throughout the resort.",
                id: "Ya, Pak. Kami menggunakan pemanas air tenaga surya dan sensor hemat energi pintar di seluruh resor.",
                tip: "Tunjukkan komitmen keberlanjutan resor secara jelas dan ramah."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Sensor pintar pengatur mati-hidup otomatis berdasarkan gerakan/kunci kamar dinamakan:",
                options: ["Smart motion sensor / Key-card switch", "Circuit breaker", "Shut-off valve"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penggunaan panel surya berikut:",
                words: ["We", "use", "solar", "panels", "to", "preheat", "water."],
                answerText: "We use solar panels to preheat water."
            },
            {
                type: "mcq",
                question: "Pengisian daya dan penggunaan energi ramah lingkungan bertujuan menurunkan:",
                options: ["Carbon footprint", "Water pressure", "Chlorine level"],
                answer: 0
            }
        ]
    },
    {
        id: "eng6",
        track: "engineering",
        code: "Engineering • 06",
        shortTitle: "Pool Maintenance",
        title: "Pool Maintenance, Water Quality & Filtration",
        icon: "fa-water-ladder",
        goal: "Memantau keseimbangan kimia air kolam renang (pH & klorin), sistem filtrasi, kebersihan air, dan keamanan area kolam renang.",

        wordBank: [
            { en: "Chlorine level", id: "Kadar klorin dalam air" },
            { en: "pH balance", id: "Ukuran derajat keasaman air kolam" },
            { en: "Pool filtration", id: "Sistem penyaringan air kolam" },
            { en: "Water clarity", id: "Kejernihan air" },
            { en: "Backwash", id: "Proses pembersihan saringan filter kolam" },
            { en: "Skimmer box", id: "Kotak penyaring kotoran permukaan kolam" }
        ],

        keyPhrases: [
            {
                situation: "Pemeriksaan Kualitas Air",
                en: "Pool water pH and chlorine levels are tested three times daily to ensure safety.",
                id: "Kadar pH dan klorin air kolam diuji tiga kali sehari untuk memastikan keamanan."
            },
            {
                situation: "Pembersihan Filter",
                en: "Our engineering team performs routine backwashing of the pool sand filters.",
                id: "Tim engineering kami melakukan backwash rutin pada filter pasir kolam renang."
            },
            {
                situation: "Keamanan Kolam Renang",
                en: "Surfaces around the pool deck are treated with non-slip coating for guest safety.",
                id: "Permukaan di sekitar dek kolam dilapisi bahan anti-selip demi keselamatan tamu."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Pemantauan Air Kolam",
                formula: [
                    { text: "We conduct daily checks on", fixed: true },
                    { text: "[pH balance / chlorine levels]", fixed: false },
                    { text: "to maintain crystal clear", fixed: true },
                    { text: "[pool water]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Catat hasil pengujian pH dan klorin di logbook harian setiap pagi, siang, dan sore.",
                exampleEn: "We conduct daily checks on pH balance to maintain crystal clear pool water.",
                exampleId: "Kami melakukan pemeriksaan harian terhadap keseimbangan pH untuk menjaga air kolam tetap jernih."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Is the villa plunge pool clean and safe for swimming?\"",
                staff: "Yes, Madam. The pool filtration system operates continuously and water quality is tested daily.",
                id: "Ya, Bu. Sistem filtrasi kolam beroperasi terus-menerus dan kualitas air diuji setiap hari.",
                tip: "Pastikan tidak ada daun atau kotoran permukaan sebelum tamu menggunakan kolam."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Ukuran derajat keasaman air kolam renang disebut:",
                options: ["pH balance", "Backwash", "Water clarity"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat frekuensi pengecekan kolam berikut:",
                words: ["We", "check", "pool", "water", "quality", "three", "times", "daily."],
                answerText: "We check pool water quality three times daily."
            },
            {
                type: "mcq",
                question: "Proses pembersihan saringan filter kolam renang dinamakan:",
                options: ["Backwash", "Calibration", "Leakage"],
                answer: 0
            }
        ]
    },
    {
        id: "eng7",
        track: "engineering",
        code: "Engineering • 07",
        shortTitle: "Kitchen & Laundry Equipment",
        title: "Kitchen & Laundry Equipment Maintenance",
        icon: "fa-gears",
        goal: "Merawat mesin dapur komersial, lemari pendingin (chiller/freezer), mesin cuci laundry skala besar, dan sistem ketel uap (boiler).",

        wordBank: [
            { en: "Commercial chiller", id: "Lemari pendingin dapur komersial" },
            { en: "Walk-in freezer", id: "Ruang pendingin beku skala besar" },
            { en: "Boiler", id: "Sistem ketel uap / pemanas" },
            { en: "Calibration", id: "Kalibrasi / penyesuaian akurasi alat" },
            { en: "Equipment downtime", id: "Periode mesin tidak dapat beroperasi" },
            { en: "Technical repair", id: "Perbaikan teknis" }
        ],

        keyPhrases: [
            {
                situation: "Perawatan Chiller Dapur",
                en: "Walk-in freezer temperatures are monitored 24/7 to safeguard food quality.",
                id: "Suhu walk-in freezer dipantau 24/7 untuk menjaga kualitas bahan makanan."
            },
            {
                situation: "Servis Mesin Laundry",
                en: "Laundry boilers and ironers undergo monthly pressure and thermal safety inspections.",
                id: "Boiler dan mesin setrika laundry menjalani inspeksi keselamatan tekanan dan panas setiap bulan."
            },
            {
                situation: "Kalibrasi Peralatan",
                en: "Kitchen cooking equipment is calibrated quarterly for heat accuracy.",
                id: "Peralatan masak dapur dikalibrasi setiap tiga bulan untuk akurasi suhu panas."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Jadwal Servis Mesin",
                formula: [
                    { text: "We schedule regular", fixed: true },
                    { text: "[servicing / calibration]", fixed: false },
                    { text: "for", fixed: true },
                    { text: "[walk-in chillers / laundry boilers]", fixed: false },
                    { text: "to prevent equipment downtime.", fixed: true }
                ],
                tip: "Respon cepat pada kenaikan suhu chiller sangat krusial untuk mencegah kerusakan bahan makanan.",
                exampleEn: "We schedule regular servicing for walk-in chillers to prevent equipment downtime.",
                exampleId: "Kami menjadwalkan servis rutin untuk walk-in chiller guna mencegah berhentinya operasional mesin."
            }
        ],

        quickResponses: [
            {
                guest: "Chef: \"The kitchen chiller temperature is rising.\"",
                staff: "Understood Chef, an engineering technician is responding immediately to inspect the compressor.",
                id: "Dimengerti Chef, teknisi engineering segera meluncur untuk memeriksa kompresornya.",
                tip: "Minta tim dapur untuk meminimalkan membuka pintu chiller sementara perbaikan berlangsung."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Ruang pendingin skala besar untuk penyimpanan bahan makanan di dapur dinamakan:",
                options: ["Walk-in chiller / freezer", "Boiler", "Skimmer box"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat inspeksi boiler berikut:",
                words: ["Technicians", "inspect", "laundry", "boilers", "monthly", "for", "safety."],
                answerText: "Technicians inspect laundry boilers monthly for safety."
            },
            {
                type: "mcq",
                question: "Istilah periode di mana mesin/peralatan tidak dapat beroperasi karena masalah teknis disebut:",
                options: ["Equipment downtime", "Preventive maintenance", "Calibration"],
                answer: 0
            }
        ]
    },
    {
        id: "eng8",
        track: "engineering",
        code: "Engineering • 08",
        shortTitle: "Smart Villa Solutions",
        title: "Engineering Upselling & Smart Villa Solutions",
        icon: "fa-microchip",
        goal: "Mempromosikan teknologi villa pintar, penyiapan suhu Jacuzzi pribadi, dan dukungan teknis fasilitas audio-visual eksklusif.",

        wordBank: [
            { en: "Smart villa controls", id: "Kontrol otomatis vila pintar" },
            { en: "Jacuzzi heating prep", id: "Penyiapan suhu hangat Jacuzzi pribadi" },
            { en: "Mood lighting setup", id: "Pengaturan pencahayaan suasana" },
            { en: "Premium technical support", id: "Dukungan teknis premium" },
            { en: "Audio-visual setup", id: "Penyiapan perangkat audio-visual" }
        ],

        keyPhrases: [
            {
                situation: "Menawarkan Setup Jacuzzi",
                en: "We can pre-heat your private outdoor Jacuzzi to your exact preferred temperature.",
                id: "Kami dapat memanaskan terlebih dahulu Jacuzzi luar ruangan pribadi Anda sesuai suhu yang Anda inginkan."
            },
            {
                situation: "Upselling Smart Home",
                en: "Our smart villa system allows touchless control of lighting, sound, and curtains.",
                id: "Sistem vila pintar kami memungkinkan kontrol tanpa sentuh untuk pencahayaan, suara, dan tirai."
            },
            {
                situation: "Layanan Audio Visual Khusus",
                en: "We offer custom outdoor projector and sound system setup for private villa movie nights.",
                id: "Kami menawarkan penyiapan proyektor luar ruangan dan sistem suara khusus untuk malam nonton film pribadi di vila."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menawarkan Penyiapan Fasilitas Teknis Vila",
                formula: [
                    { text: "Would you care for our engineering team to prepare your", fixed: true },
                    { text: "[private Jacuzzi temperature / smart AV setup]", fixed: false },
                    { text: "for tonight?", fixed: true }
                ],
                tip: "Lakukan pengecekan uji coba audio-visual sebelum tamu tiba di lokasi.",
                exampleEn: "Would you care for our engineering team to prepare your private Jacuzzi temperature for tonight?",
                exampleId: "Apakah Anda ingin tim engineering kami menyiapkan suhu Jacuzzi pribadi Anda untuk malam ini?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Can we have a movie setup by our villa pool?\"",
                staff: "Certainly, Sir! Our Engineering team can install an outdoor projector and premium sound setup for your evening.",
                id: "Tentu saja, Pak! Tim Engineering kami dapat memasang proyektor luar ruangan dan sistem suara premium untuk malam Anda.",
                tip: "Koordinasikan dengan tim F&B jika tamu juga ingin memesan camilan nonton."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Layanan penyiapan suhu hangat kolam Jacuzzi pribadi sesuai preferensi tamu dinamakan:",
                options: ["Jacuzzi heating prep", "Backwash", "Power outage"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penawaran pemanasan Jacuzzi berikut:",
                words: ["We", "can", "preheat", "your", "private", "Jacuzzi", "temperature."],
                answerText: "We can preheat your private Jacuzzi temperature."
            },
            {
                type: "mcq",
                question: "Strategi penawaran penyiapan teknologi dan fasilitas teknis premium bertarif tambahan dinamakan:",
                options: ["Engineering Upselling", "Preventive maintenance", "Pipe clog"],
                answer: 0
            }
        ]
    },
    {
        id: "eng9",
        track: "engineering",
        code: "Engineering • 09",
        shortTitle: "Technical Service Recovery",
        title: "Technical Complaint Resolution & Engineering Service Recovery",
        icon: "fa-toolbox",
        goal: "Menangani keluhan masalah teknis, gangguan AC/plumbing, kebisingan mesin, serta mengeksekusi pemulihan layanan teknis (service recovery).",

        wordBank: [
            { en: "Service recovery", id: "Pemulihan layanan & kepuasan tamu" },
            { en: "Technical breakdown", id: "Kegagalan fungsi peralatan teknis" },
            { en: "Rapid response", id: "Respons cepat" },
            { en: "Temporary room change", id: "Pemindahan kamar sementara" },
            { en: "Compensation", id: "Kompensasi" },
            { en: "Escalation", id: "Eskalasi / pelaporan ke atasan" }
        ],

        keyPhrases: [
            {
                situation: "Empati & Permintaan Maaf",
                en: "I apologize for the noise disturbance caused by the pump room. We have shut down the unit for maintenance.",
                id: "Saya mohon maaf atas gangguan kebisingan yang disebabkan oleh ruang pompa. Kami telah mematikan unit tersebut untuk perawatan."
            },
            {
                situation: "Resolusi Cepat",
                en: "If the AC issue cannot be resolved within 15 minutes, we will gladly move you to an upgraded suite.",
                id: "Jika masalah AC tidak dapat diselesaikan dalam 15 menit, kami dengan senang hati akan memindahkan Anda ke suite yang lebih tinggi."
            },
            {
                situation: "Tindak Lanjut",
                en: "Our Duty Engineer will personally inspect the room to verify that all systems are functioning perfectly.",
                id: "Duty Engineer kami akan memeriksa ruangan secara langsung untuk memastikan seluruh sistem berfungsi dengan sempurna."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menawarkan Solusi Gangguan Teknis",
                formula: [
                    { text: "We sincerely apologize for the", fixed: true },
                    { text: "[technical failure]", fixed: false },
                    { text: ". Our team will", fixed: true },
                    { text: "[repair it immediately / arrange a room relocation]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Selalu tawarkan solusi alternatif jika perbaikan membutuhkan waktu lebih dari 15–20 menit.",
                exampleEn: "We sincerely apologize for the technical failure. Our team will repair it immediately.",
                exampleId: "Kami mohon maaf sebesar-besarnya atas gangguan teknis ini. Tim kami akan segera memperbaikinya."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"The water leak in my bathroom hasn't been fixed yet!\"",
                staff: "I deeply apologize, Sir. I am sending our Chief Engineer and Housekeeping supervisor right now to resolve this and clean the area immediately.",
                id: "Saya sangat memohon maaf, Pak. Saya segera mengirimkan Chief Engineer dan penyelia Housekeeping sekarang juga untuk menyelesaikan masalah ini dan langsung membersihkan area tersebut.",
                tip: "Untuk keluhan berulang, langsung eskalasikan ke Chief Engineer dan pastikan area bersih setelah perbaikan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Penanganan gangguan teknis darurat dengan opsi pemindahan kamar atau perbaikan cepat dinamakan:",
                options: ["Engineering Service Recovery", "Preventive maintenance", "Calibration"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penyelesaian gangguan teknis berikut:",
                words: ["We", "will", "resolve", "the", "technical", "failure", "immediately."],
                answerText: "We will resolve the technical failure immediately."
            },
            {
                type: "mcq",
                question: "Kegagalan fungsi peralatan teknis atau fasilitas dinamakan:",
                options: ["Technical breakdown", "Work order", "Wear and tear"],
                answer: 0
            }
        ]
    }
];
