/**
 * js/data-dept-landscape.js
 * Data Materi Landscape Track (LAN1–LAN9)
 * -----------------------------------------------------------------
 * window.deptLandscape = [ ... ]; (track: "landscape")
 */

window.deptLandscape = [
    {
        id: "lan1",
        track: "landscape",
        code: "Landscape • 01",
        shortTitle: "Garden Maintenance & Pruning",
        title: "Garden Maintenance, Plant Care & Pruning",
        icon: "fa-leaf",
        goal: "Menguasai teknik pemeliharaan tanaman, pemangkasan (pruning) berkala, serta peremajaan kebun dan flora di kawasan hotel.",

        wordBank: [
            { en: "Pruning", id: "Pemangkasan cabang / ranting mati" },
            { en: "Trimming", id: "Perapian bentuk tanaman / semak" },
            { en: "Flora / Vegetation", id: "Flora / tumbuh-tumbuhan" },
            { en: "Mangosteen", id: "Manggis" },
            { en: "Durian", id: "Durian" },
            { en: "White Mango (Wani)", id: "Mangga putih / Wani" },
            { en: "Butterfly Pea Flowers", id: "Bunga teleng" },
            { en: "Pruning shears", id: "Gunting pangkas tanaman" }
        ],

        keyPhrases: [
            {
                situation: "Pemangkasan Berkala",
                en: "Regular pruning of dead branches prevents disease spread and improves aesthetic appeal.",
                id: "Pemangkasan ranting mati secara rutin mencegah penyebaran penyakit dan meningkatkan nilai estetika."
            },
            {
                situation: "Pemberian Mulsa",
                en: "Apply organic mulch around tree bases to retain soil moisture and prevent weed growth.",
                id: "Berikan mulsa organik di sekitar pangkal pohon untuk menjaga kelembapan tanah dan mencegah pertumbuhan gulma."
            },
            {
                situation: "Perawatan Tanaman Hias",
                en: "Inspect delicate flowering plants daily to remove wilted leaves and blooms.",
                id: "Periksa tanaman berbunga setiap hari untuk membersihkan daun dan bunga yang layu."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Pemeliharaan Taman",
                formula: [
                    { text: "We perform routine", fixed: true },
                    { text: "[pruning / trimming]", fixed: false },
                    { text: "to encourage healthy", fixed: true },
                    { text: "[foliage / growth]", fixed: false },
                    { text: "across the hotel gardens.", fixed: true }
                ],
                tip: "Gunakan gunting pangkas yang tajam dan bersih agar tidak merusak batang tanaman.",
                exampleEn: "We perform routine pruning to promote healthy growth.",
                exampleId: "Kami melakukan pemangkasan rutin untuk mendorong pertumbuhan yang sehat."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"What species of flowers and plants are grown along this walkway?\"",
                staff: "These include local Butterfly Pea Flowers (Bunga Teleng), Mangosteen, Durian, White Mango (Wani), and various organic vegetables cared for daily by our team.",
                id: "Tanaman ini mencakup Bunga Teleng lokal, Manggis, Durian, Mangga Putih (Wani), dan berbagai sayuran organik yang dirawat setiap hari oleh tim kami.",
                tip: "Sebutkan nama lokal dan manfaat tanaman dengan ramah untuk menambah pengalaman tamu."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pemangkasan cabang/ranting mati pada tanaman dinamakan:",
                options: ["Pruning", "Mulching", "Aeration"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat pemeliharaan tanaman berikut:",
                words: ["We", "perform", "routine", "pruning", "to", "promote", "healthy", "growth."],
                answerText: "We perform routine pruning to promote healthy growth."
            },
            {
                type: "mcq",
                question: "Lapisan pelindung tanah dari bahan organik untuk menjaga kelembapan disebut:",
                options: ["Mulching", "Edging", "Transplanting"],
                answer: 0
            }
        ]
    },
    {
        id: "lan2",
        track: "landscape",
        code: "Landscape • 02",
        shortTitle: "Irrigation & Water",
        title: "Irrigation Systems & Water Management",
        icon: "fa-droplet",
        goal: "Mengelola sistem penyiraman otomatis (irrigation), penghematan air, serta pemeliharaan kelembapan tanah di seluruh area hijau hotel.",

        wordBank: [
            { en: "Drip irrigation", id: "Sistem penyiraman tetes hemat air langsung ke akar" },
            { en: "Sprinkler system", id: "Sistem penyiraman semprot otomatis" },
            { en: "Water conservation", id: "Konservasi / penghematan air" },
            { en: "Moisture level", id: "Tingkat kelembapan tanah" },
            { en: "Rain sensor", id: "Sensor pencegah penyiraman otomatis saat hujan" },
            { en: "Drainage channel", id: "Saluran drainase air" }
        ],

        keyPhrases: [
            {
                situation: "Jadwal Penyiraman",
                en: "Irrigation systems run at dawn and dusk to minimize water evaporation loss.",
                id: "Sistem irigasi berjalan saat fajar dan senja untuk meminimalkan kehilangan air akibat penguapan."
            },
            {
                situation: "Pengawasan Sistem Drip",
                en: "Inspect drip lines weekly to ensure unclogged emitters and even water distribution.",
                id: "Periksa jalur irigasi tetes setiap minggu untuk memastikan lubang tidak tersumbat dan air terdistribusi merata."
            },
            {
                situation: "Drainase Area Luar",
                en: "Clean garden drainage channels regularly to prevent waterlogging during heavy rainfall.",
                id: "Bersihkan saluran drainase taman secara rutin untuk mencegah genangan air saat hujan lebat."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Jadwal Irigasi Hemat Air",
                formula: [
                    { text: "Our automated", fixed: true },
                    { text: "[drip irrigation / sprinkler system]", fixed: false },
                    { text: "operates during", fixed: true },
                    { text: "[early morning]", fixed: false },
                    { text: "for optimal", fixed: true },
                    { text: "[water conservation]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Penyiraman pagi hari sebelum pukul 07.00 membantu air terserap maksimal oleh akar.",
                exampleEn: "Irrigation systems operate during early morning for water conservation.",
                exampleId: "Sistem irigasi beroperasi pada pagi hari untuk penghematan air."
            }
        ],

        quickResponses: [
            {
                guest: "Supervisor: \"Is the lawn sprinkler system working properly?\"",
                staff: "Yes, all sprinkler heads have been inspected and timer schedules are set for 5:30 AM.",
                id: "Ya, seluruh kepala sprinkler telah diperiksa dan jadwal timer diatur pada pukul 05.30 pagi.",
                tip: "Selalu pastikan tidak ada kepala sprinkler yang mengarah ke jalur pejalan kaki tamu."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Sistem penyiraman hemat air langsung ke akar tanaman disebut:",
                options: ["Drip irrigation", "Sprinkler system", "Drainage channel"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat jadwal sistem irigasi berikut:",
                words: ["Irrigation", "systems", "operate", "during", "early", "morning", "for", "water", "conservation."],
                answerText: "Irrigation systems operate during early morning for water conservation."
            },
            {
                type: "mcq",
                question: "Sensor pencegah penyiraman otomatis saat terjadi hujan dinamakan:",
                options: ["Rain sensor", "Moisture level", "Smart lighting"],
                answer: 0
            }
        ]
    },
    {
        id: "lan3",
        track: "landscape",
        code: "Landscape • 03",
        shortTitle: "Organic Fertilization",
        title: "Organic Fertilization & Soil Health",
        icon: "fa-seedling",
        goal: "Menerapkan pemupukan organik, pengelolaan kompos, serta pengayaan nutrisi tanah untuk mendukung kelestarian lanskap hotel.",

        wordBank: [
            { en: "Organic fertilizer", id: "Pupuk organik alami" },
            { en: "Compost", id: "Kompos dari sisa tanaman & organik" },
            { en: "Soil aeration", id: "Pelubangan tanah untuk sirkulasi udara & air" },
            { en: "Nutrient balance", id: "Keseimbangan nutrisi tanah" },
            { en: "Humus", id: "Humus / bahan organik tanah yang subur" },
            { en: "Topsoil", id: "Lapisan tanah atas yang subur" }
        ],

        keyPhrases: [
            {
                situation: "Aplikasi Kompos",
                en: "Distribute hotel-made organic compost around garden beds once every month.",
                id: "Sebarkan kompos organik buatan hotel di sekitar bedengan taman sebulan sekali."
            },
            {
                situation: "Aerasi Tanah",
                en: "Aerate lawn soil quarterly to allow air, water, and nutrients to penetrate deep roots.",
                id: "Lakukan aerasi tanah rumput setiap tiga bulan agar udara, air, dan nutrisi dapat menembus akar dalam."
            },
            {
                situation: "Pemeriksaan Kualitas Tanah",
                en: "Test soil pH and organic matter content to select suitable plant species.",
                id: "Uji pH tanah dan kandungan bahan organik untuk memilih jenis tanaman yang sesuai."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Penggunaan Pupuk Organik",
                formula: [
                    { text: "We apply", fixed: true },
                    { text: "[organic compost / natural fertilizer]", fixed: false },
                    { text: "to enrich the", fixed: true },
                    { text: "[soil nutrients]", fixed: false },
                    { text: "safely.", fixed: true }
                ],
                tip: "Pupuk organik aman bagi tamu, hewan peliharaan, serta mikroorganisme baik di dalam tanah.",
                exampleEn: "We use organic compost to enrich soil nutrients.",
                exampleId: "Kami menggunakan kompos organik untuk memperkaya nutrisi tanah."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Are you using chemical fertilizers on these plants?\"",
                staff: "No, Sir. We exclusively use 100% organic compost made from our hotel green waste.",
                id: "Tidak, Pak. Kami secara eksklusif menggunakan 100% kompos organik yang dibuat dari limbah hijau hotel kami.",
                tip: "Tekankan komitmen ramah lingkungan hotel dengan bangga dan ramah."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pupuk alami hasil pengolahan sisa sampah tanaman dan organik dinamakan:",
                options: ["Organic compost", "Organic pesticide", "Topsoil"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penggunaan kompos organik berikut:",
                words: ["We", "use", "organic", "compost", "to", "enrich", "soil", "nutrients."],
                answerText: "We use organic compost to enrich soil nutrients."
            },
            {
                type: "mcq",
                question: "Proses pelubangan tanah untuk melancarkan sirkulasi udara dan air ke akar disebut:",
                options: ["Soil aeration", "Manual weeding", "Mulching"],
                answer: 0
            }
        ]
    },
    {
        id: "lan4",
        track: "landscape",
        code: "Landscape • 04",
        shortTitle: "Pest & Weed Control",
        title: "Pest & Weed Control in Resort Gardens",
        icon: "fa-bug-slash",
        goal: "Pengendalian hama tanaman dan gulma secara aman, ramah lingkungan, serta bebas bahan kimia berbahaya bagi tamu dan ekosistem.",

        wordBank: [
            { en: "Organic pesticide", id: "Pestisida alami ramah lingkungan" },
            { en: "Weed control", id: "Pengendalian gulma / rumput liar" },
            { en: "Manual weeding", id: "Penyiangan gulma secara fisik / manual" },
            { en: "Beneficial insects", id: "Serangga baik / menguntungkan" },
            { en: "Plant disease", id: "Penyakit tanaman" },
            { en: "Eco-safety", id: "Keamanan ekosistem lingkungan" }
        ],

        keyPhrases: [
            {
                situation: "Penyiangan Manual",
                en: "Perform manual weeding around flower beds to avoid chemical herbicide usage.",
                id: "Lakukan penyiangan manual di sekitar bedengan bunga untuk menghindari penggunaan herbisida kimia."
            },
            {
                situation: "Semprotan Organik",
                en: "Spray neem oil solution to control aphids and caterpillars on ornamental plants.",
                id: "Semprotkan larutan minyak nimba untuk mengendalikan kutu daun dan ulat pada tanaman hias."
            },
            {
                situation: "Monitoring Hama",
                en: "Conduct daily garden inspections to catch plant pests before infestations spread.",
                id: "Lakukan inspeksi taman setiap hari untuk mendeteksi hama tanaman sebelum menyebar luas."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Pengendalian Hama Ramah Lingkungan",
                formula: [
                    { text: "We utilize", fixed: true },
                    { text: "[organic pesticides / manual weeding]", fixed: false },
                    { text: "to protect flora without harming", fixed: true },
                    { text: "[local fauna / environment]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Lakukan penyemprotan minyak nimba atau pestisida organik pada sore hari saat angin tenang.",
                exampleEn: "We use organic pesticides to protect flora and local fauna.",
                exampleId: "Kami menggunakan pestisida organik untuk melindungi flora dan fauna lokal."
            }
        ],

        quickResponses: [
            {
                guest: "Supervisor: \"How are we treating the leaf spot issue on the palms?\"",
                staff: "We applied an eco-friendly bio-fungicide treatment and pruned affected fronds.",
                id: "Kami mengaplikasikan perawatan bio-fungisida ramah lingkungan dan memangkas pelepah yang terdampak.",
                tip: "Buang ranting atau daun yang berpenyakit jauh dari tumpukan kompos sehat."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pengambilan dan pembersihan tumbuhan pengganggu secara fisik dinamakan:",
                options: ["Manual weeding", "Soil aeration", "Propagation"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penggunaan pestisida organik berikut:",
                words: ["We", "use", "organic", "pesticides", "to", "protect", "flora", "and", "local", "fauna."],
                answerText: "We use organic pesticides to protect flora and local fauna."
            },
            {
                type: "mcq",
                question: "Pestisida berbahan dasar bahan alami yang aman bagi lingkungan disebut:",
                options: ["Organic pesticide", "Hazard mitigation", "Humus"],
                answer: 0
            }
        ]
    },
    {
        id: "lan5",
        track: "landscape",
        code: "Landscape • 05",
        shortTitle: "Nursery & Propagation",
        title: "Nursery Management & Plant Propagation",
        icon: "fa-pagelines",
        goal: "Mengelola pembibitan (nursery), pembiakan tanaman (propagation), serta penyiapan stok bibit untuk penggantian lanskap.",

        wordBank: [
            { en: "Plant nursery", id: "Area khusus pembibitan & perawatan tanaman muda" },
            { en: "Propagation", id: "Pembiakan / perbanyakan tanaman" },
            { en: "Cuttings", id: "Stek batang / daun" },
            { en: "Potting mix", id: "Campuran media tanam pot" },
            { en: "Seedlings", id: "Bibit tanaman muda" },
            { en: "Transplanting", id: "Pemindahan bibit ke lahan tanam" }
        ],

        keyPhrases: [
            {
                situation: "Teknik Stek Tanaman",
                en: "Prepare stem cuttings with rooting powder and place them in shade propagation beds.",
                id: "Siapkan stek batang dengan hormon perangsang akar dan letakkan di bedengan pembibitan yang teduh."
            },
            {
                situation: "Pemindahan Bibit",
                en: "Transplant healthy seedlings from nursery pots into main garden displays.",
                id: "Pindahkan bibit yang sehat dari pot pembibitan ke area taman utama."
            },
            {
                situation: "Media Tanam Pot",
                en: "Mix coconut coir, compost, and topsoil to create lightweight potting soil.",
                id: "Campurkan sabut kelapa, kompos, dan tanah lapisan atas untuk membuat media tanam pot yang ringan."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Perbanyakan Bibit di Nursery",
                formula: [
                    { text: "We propagate new", fixed: true },
                    { text: "[seedlings / cuttings]", fixed: false },
                    { text: "in our", fixed: true },
                    { text: "[nursery]", fixed: false },
                    { text: "for ongoing hotel", fixed: true },
                    { text: "[landscape replenishment]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Beri label nama spesies dan tanggal tanam pada setiap baki bibit di nursery.",
                exampleEn: "We propagate new seedlings in our hotel nursery.",
                exampleId: "Kami memperbanyak bibit baru di pembibitan hotel kami."
            }
        ],

        quickResponses: [
            {
                guest: "Supervisor: \"Do we have replacement hedges ready for Villa 102?\"",
                staff: "Yes, we have 20 mature shrub pots ready in the nursery for immediate transplanting.",
                id: "Ya, kami memiliki 20 pot semak dewasa yang siap di nursery untuk segera dipindahkan.",
                tip: "Siram bibit dengan cukup sebelum dan sesudah proses transplanting agar tidak stres."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Area khusus pembiakan dan perawatan bibit tanaman muda dinamakan:",
                options: ["Plant nursery", "Planter boxes", "Microclimate"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat perbanyakan bibit berikut:",
                words: ["We", "propagate", "new", "seedlings", "in", "our", "hotel", "nursery."],
                answerText: "We propagate new seedlings in our hotel nursery."
            },
            {
                type: "mcq",
                question: "Metode pembiakan tanaman menggunakan potongan batang atau daun disebut:",
                options: ["Cuttings / Propagation", "Pruning / Trimming", "Xeriscaping"],
                answer: 0
            }
        ]
    },
    {
        id: "lan6",
        track: "landscape",
        code: "Landscape • 06",
        shortTitle: "Sustainable Landscaping",
        title: "Sustainable Landscaping & Eco-Friendly Design",
        icon: "fa-earth-asia",
        goal: "Merancang dan merawat lanskap ramah lingkungan, konservasi keanekaragaman hayati lokal, dan pengurangan sampah hijau.",

        wordBank: [
            { en: "Biodiversity", id: "Keanekaragaman hayati" },
            { en: "Native species", id: "Tanaman asli daerah setempat" },
            { en: "Xeriscaping", id: "Penataan taman hemat air sesuai iklim alami" },
            { en: "Eco-friendly design", id: "Desain ramah lingkungan" },
            { en: "Microclimate", id: "Iklim mikro lokal" },
            { en: "Green waste recycling", id: "Daur ulang sampah hijau / tanaman" }
        ],

        keyPhrases: [
            {
                situation: "Tanaman Lokal Endemik",
                en: "Prioritize native flora such as Mangosteen (Manggis), Durian (Duren), White Mango (Wani), Butterfly Pea Flowers (Bunga Teleng), and organic vegetables that thrive naturally in Kaura soil.",
                id: "Prioritaskan flora lokal seperti Manggis, Durian, Mangga Putih (Wani), Bunga Teleng, dan sayuran organik yang tumbuh alami di tanah Kaura."
            },
            {
                situation: "Pengolahan Sampah Hijau",
                en: "Collect all grass clippings and leaves for onsite composting and bio-mulch.",
                id: "Kumpulkan semua potongan rumput dan daun untuk pengomposan di lokasi dan bio-mulsa."
            },
            {
                situation: "Dukungan Satwa Lokal",
                en: "Plant nectar-rich shrubs to attract native butterflies and bird species.",
                id: "Tanam semak kaya nektar untuk menarik kupu-kupu dan spesies burung lokal."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Desain Lanskap Berkelanjutan",
                formula: [
                    { text: "Our landscape incorporates", fixed: true },
                    { text: "[native plant species]", fixed: false },
                    { text: "to foster local", fixed: true },
                    { text: "[biodiversity]", fixed: false },
                    { text: "and reduce water demand.", fixed: true }
                ],
                tip: "Tanaman lokal umumnya lebih tahan hama dan membutuhkan lebih sedikit air.",
                exampleEn: "Our landscape incorporates native species to foster local biodiversity.",
                exampleId: "Lanskap kami memadukan spesies asli untuk menumbuhkan keanekaragaman hayati lokal."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"Does the resort landscape support local wildlife?\"",
                staff: "Yes, Madam. We plant indigenous trees and shrubs that provide natural habitat for local birds and butterflies.",
                id: "Ya, Bu. Kami menanam pohon dan semak asli yang menyediakan habitat alami bagi burung dan kupu-kupu lokal.",
                tip: "Bagikan cerita kecil tentang burung atau kupu-kupu yang sering singgah di area taman."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Tanaman asli daerah setempat yang adaptif terhadap lingkungan lokal disebut:",
                options: ["Native species", "Focal point", "Turf grass"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat keanekaragaman hayati berikut:",
                words: ["Our", "landscape", "incorporates", "native", "species", "to", "foster", "local", "biodiversity."],
                answerText: "Our landscape incorporates native species to foster local biodiversity."
            },
            {
                type: "mcq",
                question: "Konsep penataan taman hemat air dengan memanfaatkan kondisi iklim alami dinamakan:",
                options: ["Xeriscaping", "Mulching", "Edging"],
                answer: 0
            }
        ]
    },
    {
        id: "lan7",
        track: "landscape",
        code: "Landscape • 07",
        shortTitle: "Lawn Care & Turf",
        title: "Lawn Care & Turf Management",
        icon: "fa-spa",
        goal: "Pemeliharaan rumput (turf), pemotongan rumput berkala, perataan tanah, serta penanganan area rumput rusak.",

        wordBank: [
            { en: "Lawnmower", id: "Alat mesin pemotong rumput taman" },
            { en: "Turf grass", id: "Rumput hamparan / taman" },
            { en: "Edging", id: "Pemotongan rapi tepian rumput" },
            { en: "Mowing height", id: "Ketinggian ideal pemotongan rumput" },
            { en: "Patch repair", id: "Perbaikan area rumput yang botak / rusak" },
            { en: "Green aesthetic", id: "Estetika hijau" }
        ],

        keyPhrases: [
            {
                situation: "Pemotongan Rumput Rutin",
                en: "Mow main lawn areas twice weekly during the growing season at 4 cm height.",
                id: "Potong area rumput utama dua kali seminggu selama musim tumbuh dengan ketinggian 4 cm."
            },
            {
                situation: "Pemotongan Pinggir (Edging)",
                en: "Trim lawn edges neatly along pathways and garden borders.",
                id: "Rapikan tepian rumput sepanjang jalan setapak dan batas taman."
            },
            {
                situation: "Perbaikan Rumput Rusak",
                en: "Reseed and top-dress bare turf patches to ensure a seamless carpet effect.",
                id: "Tanam ulang dan beri lapisan tanah subur pada area rumput yang botak agar tampak seperti karpet hijau rata."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjaga Kualitas Hamparan Rumput",
                formula: [
                    { text: "Maintain optimal", fixed: true },
                    { text: "[mowing height]", fixed: false },
                    { text: "to keep the hotel lawns", fixed: true },
                    { text: "[lush, healthy, and green]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Jadwalkan pemotongan rumput bermesin saat tamu tidak sedang beristirahat pagi.",
                exampleEn: "Maintain optimal mowing height to keep lawns lush and green.",
                exampleId: "Jaga ketinggian pemotongan optimal agar rumput tetap rimbun dan hijau."
            }
        ],

        quickResponses: [
            {
                guest: "Supervisor: \"When is lawn mowing scheduled today?\"",
                staff: "Mowing is scheduled between 8:00 AM and 10:00 AM while guest foot traffic is low.",
                id: "Pemotongan rumput dijadwalkan antara pukul 08.00 hingga 10.00 pagi saat lalu lintas tamu sedang sepi.",
                tip: "Pastikan tidak ada kerikil di rumput sebelum menyalakan lawnmower."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pemotongan rapi pada tepian rumput yang berbatasan dengan jalan setapak disebut:",
                options: ["Edging", "Pruning", "Composting"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat perawatan ketinggian rumput berikut:",
                words: ["Maintain", "optimal", "mowing", "height", "to", "keep", "lawns", "lush", "and", "green."],
                answerText: "Maintain optimal mowing height to keep lawns lush and green."
            },
            {
                type: "mcq",
                question: "Alat mesin pemotong rumput taman dinamakan:",
                options: ["Lawnmower", "Chainsaw", "Rain sensor"],
                answer: 0
            }
        ]
    },
    {
        id: "lan8",
        track: "landscape",
        code: "Landscape • 08",
        shortTitle: "Outdoor Aesthetic Setup",
        title: "Outdoor Aesthetic Setup & Floral Decoration",
        icon: "fa-sun",
        goal: "Penataan estetika lanskap luar ruangan, pengaturan pot bunga hias, serta penataan area hijau untuk acara khusus hotel.",

        wordBank: [
            { en: "Aesthetic setup", id: "Penataan estetika visual" },
            { en: "Planter boxes", id: "Wadah kotak tanaman hias" },
            { en: "Decorative pots", id: "Pot dekoratif tanaman" },
            { en: "Event landscaping", id: "Penataan lanskap khusus acara" },
            { en: "Focal point", id: "Elemen pusat perhatian visual" },
            { en: "Botanical arrangement", id: "Rangkaian tanaman botani" }
        ],

        keyPhrases: [
            {
                situation: "Penataan Event Outdoor",
                en: "Set up temporary potted palms and flowering shrubs around the wedding venue backdrop.",
                id: "Tata pot palem sementara dan semak berbunga di sekitar latar lokasi pernikahan."
            },
            {
                situation: "Pembersihan Pot Dekoratif",
                en: "Wipe down planter boxes and inspect decorative pots daily for cracks and cleanliness.",
                id: "Lap kotak tanaman dan periksa pot dekoratif setiap hari dari keretakan dan kotoran."
            },
            {
                situation: "Visual Lighting & Landscape",
                en: "Highlight key sculptural trees using warm LED spotlighting for evening ambiance.",
                id: "Sorot pohon-pohon artistik utama menggunakan lampu sorot LED hangat untuk suasana malam hari."
            }
        ],

        sentenceBuilder: [
            {
                title: "Menjelaskan Penataan Focal Point Acara",
                formula: [
                    { text: "We arrange", fixed: true },
                    { text: "[decorative planters / floral displays]", fixed: false },
                    { text: "to create attractive", fixed: true },
                    { text: "[focal points]", fixed: false },
                    { text: "for events.", fixed: true }
                ],
                tip: "Koordinasikan warna pot dan bunga dengan tema acara bersama tim Banquet.",
                exampleEn: "We arrange floral displays to create attractive focal points.",
                exampleId: "Kami menata pajangan bunga untuk menciptakan pusat perhatian yang menarik."
            }
        ],

        quickResponses: [
            {
                guest: "Guest: \"The tropical garden arrangement by the pool looks stunning!\"",
                staff: "Thank you very much, Sir! Our landscape team refreshes the botanical arrangements every week.",
                id: "Terima kasih banyak, Pak! Tim lanskap kami menyegarkan rangkaian tanaman botani tersebut setiap minggu.",
                tip: "Ucapkan terima kasih dengan hangat dan tawarkan bantuan jika tamu ingin berfoto."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Elemen penataan lanskap yang menjadi pusat perhatian visual dinamakan:",
                options: ["Focal point", "Drainage channel", "Topsoil"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat penataan bunga berikut:",
                words: ["We", "arrange", "floral", "displays", "to", "create", "attractive", "focal", "points."],
                answerText: "We arrange floral displays to create attractive focal points."
            },
            {
                type: "mcq",
                question: "Wadah tanaman hias khusus untuk penataan lanskap dinamakan:",
                options: ["Planter boxes / Decorative pots", "Pruning shears", "Sprinkler system"],
                answer: 0
            }
        ]
    },
    {
        id: "lan9",
        track: "landscape",
        code: "Landscape • 09",
        shortTitle: "Landscape Safety & PPE",
        title: "Landscape Safety, Equipment & Hazard Prevention",
        icon: "fa-helmet-safety",
        goal: "Penerapan keselamatan kerja lanskap, pemeliharaan peralatan (chainsaw, trimmer, mower), serta mitigasi bahaya pohon tua/tumbang.",

        wordBank: [
            { en: "Safety gear (PPE)", id: "Alat pelindung diri (APD)" },
            { en: "Tree inspection", id: "Inspeksi kesehatan & keamanan pohon" },
            { en: "Chainsaw safety", id: "Keselamatan penggunaan gergaji mesin" },
            { en: "Hazard mitigation", id: "Mitigasi / pencegahan bahaya" },
            { en: "Equipment maintenance", id: "Pemeliharaan peralatan kerja" },
            { en: "Falling branches", id: "Dahan / ranting jatuh" }
        ],

        keyPhrases: [
            {
                situation: "Inspeksi Pohon Tinggi",
                en: "Inspect large coconut palms and trees monthly for loose coconuts and weak branches.",
                id: "Periksa pohon kelapa dan pohon besar setiap bulan dari buah kelapa yang mudah jatuh dan dahan rapuh."
            },
            {
                situation: "APD Keselamatan Kerja",
                en: "Wear ear protection, safety goggles, and steel-toe boots during powered equipment operation.",
                id: "Gunakan pelindung telinga, kacamata keselamatan, dan sepatu boot berujung baja saat mengoperasikan mesin."
            },
            {
                situation: "Mitigasi Cuaca Buruk",
                en: "Secure loose garden items and prune unstable limbs prior to heavy storm season.",
                id: "Amankan barang taman yang mudah terbang dan pangkas dahan yang tidak stabil sebelum musim badai lebat."
            }
        ],

        sentenceBuilder: [
            {
                title: "Mengingatkan Standar Keselamatan Kerja",
                formula: [
                    { text: "Always wear full", fixed: true },
                    { text: "[safety gear / PPE]", fixed: false },
                    { text: "when operating heavy equipment like", fixed: true },
                    { text: "[chainsaws / hedge trimmers]", fixed: false },
                    { text: ".", fixed: true }
                ],
                tip: "Pastikan area kerja diberi tanda peringatan agar tamu tidak melintas dekat mesin aktif.",
                exampleEn: "Always wear safety gear when operating heavy equipment.",
                exampleId: "Selalu gunakan alat pelindung diri saat mengoperasikan peralatan berat."
            }
        ],

        quickResponses: [
            {
                guest: "Supervisor: \"Did you clear the fallen palm fronds after the windstorm?\"",
                staff: "Yes, all pathways have been cleared and checked for safety hazards.",
                id: "Ya, seluruh jalur jalan setapak telah dibersihkan dan diperiksa dari potensi bahaya keselamatan.",
                tip: "Prioritaskan pembersihan jalur utama tamu terlebih dahulu setelah hujan atau angin kencang."
            }
        ],

        quizzes: [
            {
                type: "mcq",
                question: "Pemangkasan pencegahan bahaya dahan tua/tumbang sebelum badai disebut:",
                options: ["Hazard mitigation / Tree inspection", "Manual weeding", "Water conservation"],
                answer: 0
            },
            {
                type: "wordbank",
                question: "Susun kalimat keselamatan kerja berikut:",
                words: ["Always", "wear", "safety", "gear", "when", "operating", "heavy", "equipment."],
                answerText: "Always wear safety gear when operating heavy equipment."
            },
            {
                type: "mcq",
                question: "Alat pemotong kayu/batang pohon bermotor dinamakan:",
                options: ["Chainsaw", "Lawnmower", "Pruning shears"],
                answer: 0
            }
        ]
    }
];
