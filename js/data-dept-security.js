/**
 * js/data-dept-security.js
 * Data Materi Security Track (SEC0–SEC9)
 * -----------------------------------------------------------------
 * window.deptSecurity = [ ... ]; (track: "security")
 */

window.deptSecurity = [
    {
        id: "sec0",
        track: "security",
        code: "Security • Pembuka",
        shortTitle: "Gate & Inspection",
        title: "Welcoming & Standard Security Check",
        icon: "fa-shield-halved",
        goal: "Menyambut tamu di gerbang, meminta izin pemeriksaan bagasi, dan mengarahkan area parkir dengan sopan.",

        wordBank: [
            { en: "Trunk", id: "Bagasi mobil" },
            { en: "Standard procedure", id: "Prosedur standar" },
            { en: "Drop-off area", id: "Area menurunkan tamu" },
            { en: "Main parking", id: "Area parkir utama" }
        ],

        keyPhrases: [
            {
                situation: "Meminta izin cek bagasi",
                en: "Excuse me, Sir. May I check your trunk, please? It is our standard procedure.",
                id: "Permisi, Pak. Boleh saya periksa bagasi Anda? Ini prosedur standar kami."
            },
            {
                situation: "Mengarahkan parkir",
                en: "This area is for drop-off only. You can park in the main parking area over there.",
                id: "Area ini khusus turun penumpang. Anda bisa parkir di area parkir utama di sana."
            }
        ],

        sentenceBuilder: [
            {
                title: "Meminta Izin Pemeriksaan",
                formula: [
                    { text: "Excuse me, Sir. May I check", fixed: true },
                    { text: "[your trunk / your bag]", fixed: false },
                    { text: ", please?", fixed: true }
                ],
                tip: "Selalu tersenyum dan jelaskan bahwa itu prosedur keamanan standar.",
                exampleEn: "Excuse me, Sir. May I check your trunk, please?",
                exampleId: "Permisi, Pak. Boleh saya periksa bagasi Anda?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Sure, go ahead.\"",
                staff: "Thank you very much, Sir. Everything is clear. Have a pleasant stay!",
                id: "Terima kasih banyak, Pak. Semuanya aman. Selamat menikmati masa menginap Anda!",
                tip: "Ucapkan terima kasih segera setelah pemeriksaan selesai."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Apa arti frasa \"Drop-off area\"?",
                options: ["Area parkir menginap", "Area menurunkan tamu", "Area merokok"],
                answer: 1
            }
        ]
    },
    {
        id: "sec1",
        track: "security",
        code: "Security • 01",
        shortTitle: "Access Control & Parking",
        title: "Access Control, Parking & Visitor Screening",
        icon: "fa-car-side",
        goal: "Menjaga keamanan area masuk hotel, memeriksa pengunjung luar, dan mengarahkan lalu lintas kendaraan.",

        wordBank: [
            { en: "Access pass", id: "Kartu / izin akses masuk" },
            { en: "Visitor badge", id: "Kartu identitas pengunjung luar" },
            { en: "Authorized personnel", id: "Personel / petugas berwenang" },
            { en: "Main gate", id: "Gerbang utama" },
            { en: "Valet parking", id: "Layanan pemarkiran kendaraan oleh petugas" },
            { en: "Vehicle mirror inspection", id: "Pemeriksaan kolong mobil dengan cermin" }
        ],

        keyPhrases: [
            {
                situation: "Pemeriksaan Kendaraan",
                en: "Good day, Sir. May I conduct a quick safety check of your vehicle?",
                id: "Selamat siang, Pak. Boleh saya melakukan pemeriksaan keamanan singkat pada kendaraan Anda?"
            },
            {
                situation: "Pengunjung Non-Tamu",
                en: "Are you visiting a resort guest or attending an event at the restaurant?",
                id: "Apakah Anda sedang mengunjungi tamu resor atau menghadiri acara di restoran?"
            },
            {
                situation: "Petunjuk Parkir",
                en: "Guest parking is located to the right past the main lobby loop.",
                id: "Parkir tamu terletak di sebelah kanan setelah putaran lobi utama."
            }
        ],

        sentenceBuilder: [
            {
                title: "Meminta Izin Masuk Pengunjung",
                formula: [
                    { text: "May I see your", fixed: true },
                    { text: "[visitor pass / driver's license]", fixed: false },
                    { text: "before entering the", fixed: true },
                    { text: "[main gate]", fixed: false },
                    { text: "?", fixed: true }
                ],
                tip: "Pastikan setiap pengunjung non-tamu menukarkan identitas dengan visitor badge.",
                exampleEn: "May I see your visitor pass before entering the main gate?",
                exampleId: "Boleh saya lihat kartu pengunjung Anda sebelum memasuki gerbang utama?"
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Is there valet parking available?\"",
                staff: "Yes, Sir. Please leave your car here and our valet driver will park it safely.",
                id: "Ya, Pak. Silakan tinggalkan mobil Anda di sini dan petugas valet kami akan memarkirkannya dengan aman.",
                tip: "Bantu bukakan pintu tamu dan serahkan tiket klaim valet dengan sopan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Kartu identitas untuk pengunjung luar dinamakan:",
                options: ["Visitor badge", "Access pass", "Receipt"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat permintaan izin masuk berikut:",
                words: ["May", "I", "see", "your", "visitor", "pass", "before", "entering?"],
                answerText: "May I see your visitor pass before entering?"
            },
            {
                type: "mcq",
                question: "Layanan pemanduan dan pemarkiran kendaraan oleh petugas dinamakan:",
                options: ["Valet parking", "Drop-off area", "Routine patrol"],
                answer: 0
            }
        ]
    },
    {
        id: "sec2",
        track: "security",
        code: "Security • 02",
        shortTitle: "Evacuation & Incident",
        title: "Emergency Evacuation & Incident Management",
        icon: "fa-triangle-exclamation",
        goal: "Mengarahkan evakuasi darurat, menangani pertengkaran/gangguan, dan menjaga ketertiban resor.",

        wordBank: [
            { en: "Evacuation route", id: "Jalur aman menuju titik kumpul evakuasi" },
            { en: "Assembly point", id: "Lokasi kumpul aman saat bencana / evakuasi" },
            { en: "Alarm", id: "Alarm tanda bahaya" },
            { en: "Calm", id: "Tenang" },
            { en: "Incident report", id: "Laporan insiden resmi" },
            { en: "Disturbance", id: "Gangguan ketertiban" }
        ],

        keyPhrases: [
            {
                situation: "Instruksi Evakuasi",
                en: "Attention please, please proceed calmly to the assembly point near the beach.",
                id: "Mohon perhatian, silakan berjalan dengan tenang menuju titik kumpul di dekat pantai."
            },
            {
                situation: "Penanganan Kebisingan",
                en: "Sir, we have received noise complaints. Please keep music volume low after 10 PM.",
                id: "Pak, kami menerima keluhan kebisingan. Mohon kecilkan volume musik setelah pukul 10 malam."
            },
            {
                situation: "Bantuan Medis Darurat",
                en: "Stand back please, our certified first responder is administering first aid.",
                id: "Mohon mundur, petugas tanggap darurat bersertifikat kami sedang memberikan pertolongan pertama."
            }
        ],

        sentenceBuilder: [
            {
                title: "Mengarahkan Evakuasi Darurat",
                formula: [
                    { text: "Please stay calm and follow the marked", fixed: true },
                    { text: "[evacuation route]", fixed: false },
                    { text: "to the", fixed: true },
                    { text: "[assembly point]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Gunakan suara yang jelas, lantang, dan tetap tenang agar tamu tidak panik.",
                exampleEn: "Please stay calm and follow the marked evacuation route to the assembly point.",
                exampleId: "Mohon tetap tenang dan ikuti jalur evakuasi yang ditandai menuju titik kumpul."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Why is the fire alarm sounding?\"",
                staff: "Please stay calm in your room while our team verifies the system immediately.",
                id: "Mohon tetap tenang di kamar Anda selagi tim kami segera memverifikasi sistem.",
                tip: "Jangan menyebarkan informasi yang belum terverifikasi sebelum konfirmasi dari ruang kontrol."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Lokasi kumpul aman saat bencana/evakuasi dinamakan:",
                options: ["Assembly point", "Evacuation route", "Main gate"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat instruksi evakuasi berikut:",
                words: ["Please", "proceed", "calmly", "to", "the", "designated", "assembly", "point."],
                answerText: "Please proceed calmly to the designated assembly point."
            },
            {
                type: "mcq",
                question: "Jalur aman menuju titik kumpul evakuasi dinamakan:",
                options: ["Evacuation route", "Perimeter check", "Stanchion post"],
                answer: 0
            }
        ]
    },
    {
        id: "sec3",
        track: "security",
        code: "Security • 03",
        shortTitle: "Incident Investigation",
        title: "Incident Investigation, Lost Items & Report Writing",
        icon: "fa-file-shield",
        goal: "Memproses investigasi kehilangan barang, penyusunan laporan insiden (incident report), dan penanganan klaim kecelakaan.",

        wordBank: [
            { en: "Incident report", id: "Dokumen resmi laporan kejadian / kehilangan" },
            { en: "CCTV footage", id: "Rekaman kamera pengawas keamanan" },
            { en: "Statements", id: "Keterangan saksi / pelapor" },
            { en: "Evidence", id: "Bukti kejadian" },
            { en: "Safe deposit box", id: "Kotak brankas penyimpanan berharga" },
            { en: "Property loss", id: "Kehilangan barang" }
        ],

        keyPhrases: [
            {
                situation: "Wawancara Investigasi",
                en: "Could you please describe the missing item and the time you last saw it?",
                id: "Bisakah Anda menjelaskan ciri-ciri barang yang hilang dan kapan terakhir kali Anda melihatnya?"
            },
            {
                situation: "Pemeriksaan Rekaman CCTV",
                en: "Our security team is cross-checking CCTV recordings in the lobby hallway.",
                id: "Tim keamanan kami sedang memeriksa silang rekaman CCTV di lorong lobi."
            },
            {
                situation: "Penyusunan Berita Acara",
                en: "We have filed official incident report #402 for your travel insurance claim.",
                id: "Kami telah membuat laporan insiden resmi #402 untuk klaim asuransi perjalanan Anda."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Proses Investigasi",
                formula: [
                    { text: "I will take your statement and review", fixed: true },
                    { text: "[CCTV footage]", fixed: false },
                    { text: "to complete the", fixed: true },
                    { text: "[incident report]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Catat kronologi kejadian secara objektif, lengkap dengan tanggal, jam, dan lokasi.",
                exampleEn: "I will take your statement and review CCTV footage to complete the incident report.",
                exampleId: "Saya akan mencatat keterangan Anda dan memeriksa rekaman CCTV untuk melengkapi laporan insiden."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"I lost my wallet near the pool!\"",
                staff: "Please rest assured, Sir. We will review pool CCTV footage and check with Lost and Found right away.",
                id: "Mohon tenang, Pak. Kami akan segera memeriksa rekaman CCTV kolam renang dan mengecek ke bagian Lost and Found.",
                tip: "Berikan empati dan langkah nyata yang langsung dilakukan agar tamu merasa dibantu."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Dokumen resmi laporan kejadian atau kehilangan barang di lokasi perhotelan dinamakan:",
                options: ["Incident report", "Safe deposit box", "Visitor badge"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat tindak lanjut investigasi berikut:",
                words: ["We", "will", "review", "CCTV", "footage", "to", "assist", "investigation."],
                answerText: "We will review CCTV footage to assist investigation."
            },
            {
                type: "mcq",
                question: "Rekaman kamera pengawas keamanan dinamakan:",
                options: ["CCTV footage", "Evidence", "Radio communication"],
                answer: 0
            }
        ]
    },
    {
        id: "sec4",
        track: "security",
        code: "Security • 04",
        shortTitle: "VIP Escort Protocols",
        title: "VIP Escort Protocols & High-Profile Guest Security",
        icon: "fa-user-shield",
        goal: "Mengoordinasikan pengawalan keamanan tamu VIP/pejabat penting, pemantauan jalur steril, dan proteksi privasi lokasi.",

        wordBank: [
            { en: "Close protection", id: "Pengawalan melekat / jarak dekat tamu penting" },
            { en: "Secure route", id: "Jalur aman / steril" },
            { en: "VIP arrival", id: "Kedatangan tamu VIP" },
            { en: "Confidentiality", id: "Kerahasiaan & privasi" },
            { en: "Perimeter check", id: "Pemeriksaan keamanan sekeliling area" },
            { en: "Radio communication", id: "Komunikasi radio (HT)" }
        ],

        keyPhrases: [
            {
                situation: "Sterilisasi Area",
                en: "Clear the side entrance elevator corridor for the VIP delegation arrival.",
                id: "Sterilkan koridor lift pintu samping untuk kedatangan delegasi VIP."
            },
            {
                situation: "Komunikasi Radio",
                en: "Control unit, VIP vehicle convoy has passed main gate checkpoint.",
                id: "Unit kontrol, konvoi kendaraan VIP telah melewati pos pemeriksaan gerbang utama."
            },
            {
                situation: "Kerahasiaan & Privasi",
                en: "Ensure strict media privacy and restrict unauthorized photography around the villa.",
                id: "Pastikan privasi media yang ketat dan batasi pengambilan foto tanpa izin di sekitar vila."
            }
        ],

        sentenceBuilder: [
            {
                title: "Laporan Kesiapan Pengamanan VIP",
                formula: [
                    { text: "We have secured the", fixed: true },
                    { text: "[VIP entry route]", fixed: false },
                    { text: "and conducted a full", fixed: true },
                    { text: "[perimeter check]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Jaga kerahasiaan informasi kedatangan dan nomor kamar tamu VIP di setiap komunikasi.",
                exampleEn: "We have secured the VIP entry route and conducted a full perimeter check.",
                exampleId: "Kami telah mengamankan jalur masuk VIP dan melakukan pemeriksaan perimeter menyeluruh."
            }
        ],

        quickResponses: [
            {
                guest: "VIP Security Detail: \"Is the private elevator clear?\"",
                staff: "Yes Sir, private elevator is locked and waiting on ground floor.",
                id: "Ya Pak, lift pribadi sudah dikunci dan menunggu di lantai dasar.",
                tip: "Berikan jawaban singkat, tegas, dan akurat saat berkoordinasi dengan tim pengawal."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pemeriksaan perimeter keamanan di sekeliling villa tempat menginap VIP disebut:",
                options: ["Perimeter check", "Crowd control", "Noise complaint"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat pengamanan jalur VIP berikut:",
                words: ["We", "have", "secured", "the", "VIP", "arrival", "entry", "route."],
                answerText: "We have secured the VIP arrival entry route."
            },
            {
                type: "mcq",
                question: "Istilah pengawalan melekat/jarak dekat untuk proteksi tamu penting disebut:",
                options: ["Close protection", "Valet parking", "De-escalation"],
                answer: 0
            }
        ]
    },
    {
        id: "sec5",
        track: "security",
        code: "Security • 05",
        shortTitle: "Crowd Management",
        title: "Crowd Management & Public Event Control",
        icon: "fa-users-viewfinder",
        goal: "Mengelola kerumunan saat acara besar resor, memastikan alur arus pengunjung aman, dan mencegah situasi tidak kondusif.",

        wordBank: [
            { en: "Crowd control", id: "Pengawasan & pengaturan kerumunan massa" },
            { en: "Stanchion post", id: "Tiang pembatas bertali pengatur antrean" },
            { en: "Barricade", id: "Barikade / penghalang pengaman" },
            { en: "Flow management", id: "Pengaturan alur pergerakan tamu" },
            { en: "Event perimeter", id: "Batas area acara" },
            { en: "Safety officer", id: "Petugas keselamatan" }
        ],

        keyPhrases: [
            {
                situation: "Mengarahkan Alur Kerumunan",
                en: "Please keep the main exit walkway clear for incoming guests.",
                id: "Mohon jaga jalur keluar utama tetap kosong untuk tamu yang baru datang."
            },
            {
                situation: "Pemasangan Pembatas Area",
                en: "Set up stanchion ropes along the concert entrance to guide the queue.",
                id: "Pasang tali tiang pembatas di sepanjang pintu masuk konser untuk mengarahkan antrean."
            },
            {
                situation: "Pemantauan Kapasitas Area",
                en: "Grand ballroom capacity has reached its limit; hold further entry at the foyer.",
                id: "Kapasitas grand ballroom telah mencapai batas maksimal; tahan masuk sementara di area foyer."
            }
        ],

        sentenceBuilder: [
            {
                title: "Mengarahkan Antrean Acara",
                formula: [
                    { text: "Please follow the marked", fixed: true },
                    { text: "[queue line / stanchions]", fixed: false },
                    { text: "to enter the", fixed: true },
                    { text: "[event area]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Pastikan jalur evakuasi darurat tidak pernah terhalang oleh kerumunan atau barikade.",
                exampleEn: "Please follow the marked stanchions to enter the event area.",
                exampleId: "Mohon ikuti pembatas antrean yang ditandai untuk memasuki area acara."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Which door leads to the concert lawn?\"",
                staff: "Please follow the stanchion barrier line to your right, Sir.",
                id: "Silakan ikuti garis pembatas tiang antrean di sebelah kanan Anda, Pak.",
                tip: "Arahkan tamu dengan gestur tangan terbuka yang sopan."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Tiang pembatas berpotongan tali untuk mengatur antrean/kerumunan dinamakan:",
                options: ["Stanchion post", "Fire hydrant", "Checkpoint"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat pengaturan jalur keluar berikut:",
                words: ["Please", "keep", "the", "exit", "walkway", "clear", "for", "incoming", "guests."],
                answerText: "Please keep the exit walkway clear for incoming guests."
            },
            {
                type: "mcq",
                question: "Pengawasan jumlah kerumunan massa dalam area tertentu dinamakan:",
                options: ["Crowd control", "Quiet hours", "Routine patrol"],
                answer: 0
            }
        ]
    },
    {
        id: "sec6",
        track: "security",
        code: "Security • 06",
        shortTitle: "Resort Patrol & Perimeter",
        title: "Resort Patrol & Perimeter Monitoring",
        icon: "fa-route",
        goal: "Melaksanakan patroli rutin di seluruh batas kawasan resor (perimeter checks), memantau titik rawan, dan memastikan keamanan area pantai/hutan.",

        wordBank: [
            { en: "Routine patrol", id: "Patroli rutin" },
            { en: "Checkpoint", id: "Titik singgah pemeriksaan elektronik patroli" },
            { en: "Boundary wall", id: "Tembok pembatas properti" },
            { en: "Flashlight check", id: "Pemeriksaan dengan senter" },
            { en: "Night surveillance", id: "Pengawasan malam hari" },
            { en: "Secure perimeter", id: "Area batas luar yang aman" }
        ],

        keyPhrases: [
            {
                situation: "Pelaksanaan Patroli",
                en: "Security Mobile Unit is performing a perimeter scan along the south beach area.",
                id: "Unit Patroli Keamanan sedang melakukan pemindaian batas luar di sepanjang area pantai selatan."
            },
            {
                situation: "Pemeriksaan Kunci & Akses",
                en: "Verify that all villa service gates and emergency doors are locked after 11 PM.",
                id: "Pastikan semua gerbang servis vila dan pintu darurat terkunci setelah pukul 11 malam."
            },
            {
                situation: "Laporan Kerawanan",
                en: "Report any broken fence line or unlit pathway to Maintenance immediately.",
                id: "Segera laporkan pagar yang rusak atau jalur gelap tanpa penerangan ke bagian Maintenance."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Rutinitas Patroli Keamanan",
                formula: [
                    { text: "Our team conducts regular", fixed: true },
                    { text: "[night patrols / perimeter checks]", fixed: false },
                    { text: "across all", fixed: true },
                    { text: "[resort boundaries]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Lakukan pencatatan di setiap checkpoint sesuai jadwal yang ditetapkan.",
                exampleEn: "Our team conducts regular night patrols across all resort boundaries.",
                exampleId: "Tim kami melakukan patroli malam rutin di seluruh batas kawasan resor."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Is it safe to walk near the beach area at night?\"",
                staff: "Yes Madam, our security officers conduct continuous patrols along the beach pathway round the clock.",
                id: "Ya Bu, petugas keamanan kami melakukan patroli berkelanjutan di sepanjang jalur pantai selama 24 jam.",
                tip: "Sampaikan dengan ramah untuk memberikan rasa aman kepada tamu."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Inspeksi keliling rutin di area batas luar properti dinamakan:",
                options: ["Perimeter patrol", "Close protection", "Crowd control"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat patroli malam berikut:",
                words: ["Our", "team", "conducts", "regular", "night", "patrols", "across", "the", "resort."],
                answerText: "Our team conducts regular night patrols across the resort."
            },
            {
                type: "mcq",
                question: "Titik singgah pemeriksaan elektronik saat patroli keamanan disebut:",
                options: ["Checkpoint", "Assembly point", "Barricade"],
                answer: 0
            }
        ]
    },
    {
        id: "sec7",
        track: "security",
        code: "Security • 07",
        shortTitle: "Fire Safety & Hazmat",
        title: "Fire Safety & Hazardous Material Handling",
        icon: "fa-fire-extinguisher",
        goal: "Menguasai penanganan pemadam kebakaran (fire extinguisher), inspeksi detektor asap, dan penanganan bahan berbahaya/mudah terbakar.",

        wordBank: [
            { en: "Fire extinguisher", id: "Alat pemadam api ringan (APAR)" },
            { en: "Smoke detector", id: "Detektor pendeteksi asap" },
            { en: "Flammable materials", id: "Bahan mudah terbakar" },
            { en: "Fire hydrant", id: "Hidran pemadam kebakaran" },
            { en: "PASS protocol", id: "Teknik dasar pengoperasian APAR" },
            { en: "Safety inspection", id: "Inspeksi keselamatan" }
        ],

        keyPhrases: [
            {
                situation: "Pemeriksaan Alat Pemadam",
                en: "Inspect fire extinguisher pressure gauges monthly and log the inspection date.",
                id: "Periksa pengukur tekanan alat pemadam api setiap bulan dan catat tanggal inspeksinya."
            },
            {
                situation: "Prosedur Penggunaan APAR",
                en: "Remember the PASS rule: Pull the pin, Aim at the base, Squeeze the lever, Sweep side to side.",
                id: "Ingat aturan PASS: Tarik pin, Arahkan ke dasar api, Tekan tuas, Sapukan dari sisi ke sisi."
            },
            {
                situation: "Penyimpanan Bahan Mudah Terbakar",
                en: "Store gas cylinders and flammable solvents in ventilated outdoor storage units.",
                id: "Simpan tabung gas dan pelarut mudah terbakar di ruang penyimpanan luar ruangan yang berventilasi."
            }
        ],

        sentenceBuilder: [
            {
                title: "Mengingatkan Standar Keselamatan Kebakaran",
                formula: [
                    { text: "Always check that", fixed: true },
                    { text: "[fire extinguishers / hydrants]", fixed: false },
                    { text: "are accessible and follow the", fixed: true },
                    { text: "[PASS protocol]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Pastikan jarum indikator tekanan APAR selalu berada di zona hijau.",
                exampleEn: "Always check that fire extinguishers are accessible and follow the PASS protocol.",
                exampleId: "Selalu periksa apakah alat pemadam api mudah diakses dan ikuti protokol PASS."
            }
        ],

        quickResponses: [
            {
                guest: "Supervisor: \"Where is the nearest fire extinguisher in this hallway?\"",
                staff: "Located right next to emergency exit door B, pressure gauge is in the green zone.",
                id: "Terletak tepat di sebelah pintu keluar darurat B, pengukur tekanan berada di zona hijau.",
                tip: "Kenali lokasi seluruh APAR dan hidran di area tugas Anda."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Singkatan teknik dasar pengoperasian alat pemadam api ringan (APAR) dinamakan:",
                options: ["PASS protocol", "FIFO protocol", "BEO protocol"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penyimpanan bahan mudah terbakar berikut:",
                words: ["Store", "flammable", "solvents", "in", "ventilated", "outdoor", "storage", "units."],
                answerText: "Store flammable solvents in ventilated outdoor storage units."
            },
            {
                type: "mcq",
                question: "Alat pelindung pemadam api tabung portabel disingkat sebagai:",
                options: ["Fire extinguisher / APAR", "Smoke detector", "Fire hydrant"],
                answer: 0
            }
        ]
    },
    {
        id: "sec8",
        track: "security",
        code: "Security • 08",
        shortTitle: "Premium VIP Protection",
        title: "Security Upselling & Premium VIP Protection Services",
        icon: "fa-star",
        goal: "Mempromosikan pengawalan pribadi tambahan (close protection detail), kendaraan pengawal khusus, dan proteksi privasi eksklusif untuk tamu VIP.",

        wordBank: [
            { en: "Premium protection", id: "Layanan perlindungan premium" },
            { en: "Private escort", id: "Pengawalan pribadi" },
            { en: "Convoy escort", id: "Pengawalan konvoi kendaraan" },
            { en: "Bodyguard detail", id: "Tim pengawal pribadi tamu penting" },
            { en: "Exclusive security", id: "Keamanan eksklusif" },
            { en: "Security revenue", id: "Pendapatan layanan keamanan" }
        ],

        keyPhrases: [
            {
                situation: "Menawarkan Pengawalan Khusus",
                en: "Would you like to arrange dedicated close-protection security officers for your island tour?",
                id: "Apakah Anda ingin mengatur petugas keamanan pengawalan pribadi khusus untuk tur pulau Anda?"
            },
            {
                situation: "Layanan Pengawalan Konvoi",
                en: "We provide armored executive vehicles with trained security drivers for airport transfers.",
                id: "Kami menyediakan kendaraan eksekutif lapis baja dengan pengemudi keamanan terlatih untuk antar-jemput bandara."
            },
            {
                situation: "Proteksi Privasi Eksklusif",
                en: "Our VIP protection package includes 24/7 dedicated villa perimeter guarding.",
                id: "Paket perlindungan VIP kami mencakup penjagaan perimeter vila khusus 24/7."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menawarkan Layanan Pengawalan VIP",
                formula: [
                    { text: "We offer dedicated", fixed: true },
                    { text: "[private bodyguards / convoy escort services]", fixed: false },
                    { text: "for your", fixed: true },
                    { text: "[out-of-resort excursions]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Tonjolkan profesionalisme, kerahasiaan, dan sertifikasi petugas pengawal.",
                exampleEn: "We offer dedicated private bodyguards for your out-of-resort excursions.",
                exampleId: "Kami menawarkan pengawal pribadi khusus untuk perjalanan Anda di luar resor."
            }
        ],

        quickResponses: [
            {
                guest: "Guest Representative: \"Can we hire private security bodyguards for our trip tomorrow?\"",
                staff: "Certainly, Sir. We offer personal close-protection officers trained to international standards.",
                id: "Tentu saja, Pak. Kami menawarkan petugas pengawal pribadi yang terlatih sesuai standar internasional.",
                tip: "Segera koordinasikan rincian jadwal dan rute perjalanan bersama Chief Security."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Layanan pengawalan pribadi tambahan khusus tamu penting dinamakan:",
                options: ["Close-protection bodyguard detail", "Crowd control", "Safety inspection"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penawaran pengawalan pribadi berikut:",
                words: ["We", "offer", "dedicated", "private", "bodyguard", "services", "for", "your", "excursion."],
                answerText: "We offer dedicated private bodyguard services for your excursion."
            },
            {
                type: "mcq",
                question: "Strategi penawaran jasa layanan keamanan premium bertarif khusus dinamakan:",
                options: ["Security Upselling", "Incident investigation", "Routine patrol"],
                answer: 0
            }
        ]
    },
    {
        id: "sec9",
        track: "security",
        code: "Security • 09",
        shortTitle: "Conflict De-escalation",
        title: "Conflict De-escalation & Noise Complaint Handling",
        icon: "fa-handshake-angle",
        goal: "Menangani keluhan gangguan ketertiban, perselisihan di area umum, serta keluhan kebisingan dengan teknik de-eskalasi yang ramah dan tegas.",

        wordBank: [
            { en: "De-escalation", id: "Teknik meredakan emosi & konflik secara damai" },
            { en: "Noise complaint", id: "Keluhan kebisingan" },
            { en: "Quiet hours", id: "Jam tenang malam hari" },
            { en: "Mediator", id: "Penengah / mediator" },
            { en: "Restoring peace", id: "Memulihkan ketenangan" },
            { en: "Diplomacy", id: "Pendekatan diplomatis" }
        ],

        keyPhrases: [
            {
                situation: "Pendekatan Diplomatis",
                en: "Good evening, Sir. We have received a noise request from neighboring villas. Kindly lower the volume.",
                id: "Selamat malam, Pak. Kami menerima permintaan terkait kebisingan dari vila sebelah. Mohon kecilkan volumenya."
            },
            {
                situation: "De-eskalasi Konflik",
                en: "Let us step aside to discuss this matter calmly and find a peaceful solution for everyone.",
                id: "Mari kita menepi sejenak untuk membahas masalah ini dengan tenang dan mencari solusi damai bagi semua pihak."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menyampaikan Imbauan Jam Tenang",
                formula: [
                    { text: "We request your cooperation to keep", fixed: true },
                    { text: "[noise levels down]", fixed: false },
                    { text: "during", fixed: true },
                    { text: "[quiet hours]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Gunakan nada suara rendah, sikap tubuh tenang, dan kata-kata yang tidak memicu emosi.",
                exampleEn: "We request your cooperation to keep noise levels down during quiet hours.",
                exampleId: "Kami mohon kerja sama Anda untuk menjaga kebisingan tetap rendah selama jam tenang."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"There is loud music next door at 1 AM!\"",
                staff: "I will dispatch a security officer immediately to address the neighbor politely and resolve the noise.",
                id: "Saya akan segera mengirimkan petugas keamanan untuk menegur tetangga dengan sopan dan menyelesaikan kebisingan tersebut.",
                tip: "Tindak lanjuti kembali kepada tamu pelapor setelah situasi kembali tenang."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Teknik meredakan emosi dan konflik secara damai tanpa kekerasan disebut:",
                options: ["De-escalation", "PASS protocol", "Perimeter check"],
                answer: 0
            }
        ]
    }
];
