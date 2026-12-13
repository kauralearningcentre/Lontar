// Data kosakata Adjective Match.
// Tambahkan soal baru di dalam array adjectiveMatchData.
// id       : pengenal unik kata sifat (huruf kecil)
// en       : kata sifat utama dalam bahasa Inggris
// synEn    : sinonim (arti serupa) dalam bahasa Inggris
// oppEn    : antonim (lawan kata) dalam bahasa Inggris
// track    : "villa" (Villa & Housekeeping), "dining" (Pratiwi Dining), atau "concierge" (Guest Concierge)
// clueEn   : definisi singkat dalam bahasa Inggris
// clueId   : petunjuk arti dalam bahasa Indonesia
// sentence : kalimat rumpang (gunakan ___ untuk bagian kosong)
// ex       : contoh kalimat interaksi tamu dalam bahasa Inggris
// exId     : terjemahan contoh kalimat dalam bahasa Indonesia
(function () {
    const adjectiveMatchTracks = {
        all: 'All Tracks',
        villa: 'Villa & Housekeeping',
        dining: 'Pratiwi Dining',
        concierge: 'Guest Concierge'
    };

    const adjectiveMatchData = [
        // Track 1: Villa & Housekeeping (10 items)
        {
            id: 'clean',
            en: 'Clean',
            synEn: 'Spotless',
            oppEn: 'Dirty',
            track: 'villa',
            clueEn: 'Free from dirt, marks, or stains',
            clueId: 'Bersih — bebas dari kotoran, debu, atau noda',
            sentence: 'Housekeeping made sure the villa pavilion is ___ and ready for check-in.',
            ex: 'Your pavilion is clean and ready.',
            exId: 'Paviliun Anda sudah bersih dan siap digunakan.'
        },
        {
            id: 'slippery',
            en: 'Slippery',
            synEn: 'Slick',
            oppEn: 'Dry',
            track: 'villa',
            clueEn: 'Wet and smooth so guests might slide',
            clueId: 'Licin — basah dan halus sehingga mudah terpeleset',
            sentence: 'Please watch your step because the garden stone path is wet and ___.',
            ex: 'Please be careful, the pool deck is slippery after the rain.',
            exId: 'Harap berhati-hati, area kolam licin setelah hujan.'
        },
        {
            id: 'quiet',
            en: 'Quiet',
            synEn: 'Peaceful',
            oppEn: 'Noisy',
            track: 'villa',
            clueEn: 'Making very little or no sound',
            clueId: 'Tenang / Sepi — tidak berisik dan damai',
            sentence: 'Our village retreat in Manggis is much more ___ than the busy city.',
            ex: 'The garden bale is very quiet and peaceful.',
            exId: 'Bale taman ini sangat tenang dan damai.'
        },
        {
            id: 'comfortable',
            en: 'Comfortable',
            synEn: 'Cozy',
            oppEn: 'Uncomfortable',
            track: 'villa',
            clueEn: 'Providing physical ease and relaxation',
            clueId: 'Nyaman — memberikan rasa santai dan betah',
            sentence: 'We hope you have a relaxing and ___ stay at Kaura Bali.',
            ex: 'Please make yourself comfortable on the veranda.',
            exId: 'Silakan buat diri Anda nyaman di beranda.'
        },
        {
            id: 'spacious',
            en: 'Spacious',
            synEn: 'Roomy',
            oppEn: 'Cramped',
            track: 'villa',
            clueEn: 'Having plenty of room and wide open space',
            clueId: 'Luas / Lega — memiliki banyak ruang terbuka',
            sentence: 'The family suite features a ___ terrace overlooking the rice terraces.',
            ex: 'The outdoor bathroom is bright and spacious.',
            exId: 'Kamar mandi terbukanya terang dan luas.'
        },
        {
            id: 'damp',
            en: 'Damp',
            synEn: 'Moist',
            oppEn: 'Dry',
            track: 'villa',
            clueEn: 'Slightly wet in an unwanted way',
            clueId: 'Lembap / Agak basah — sedikit basah terkena air atau embun',
            sentence: 'Let me replace those ___ bath towels with fresh, dry ones.',
            ex: 'We brought extra dry towels in case yours are damp.',
            exId: 'Kami membawakan handuk kering ekstra jika handuk Anda lembap.'
        },
        {
            id: 'heavy',
            en: 'Heavy',
            synEn: 'Weighty',
            oppEn: 'Light',
            track: 'villa',
            clueEn: 'Of great weight; hard to lift or carry',
            clueId: 'Berat — sulit diangkat atau dibawa sendiri',
            sentence: 'Allow me to carry your ___ suitcases down the stone steps.',
            ex: 'That luggage looks quite heavy—let me help you.',
            exId: 'Koper itu terlihat cukup berat—mari saya bantu.'
        },
        {
            id: 'polite',
            en: 'Polite',
            synEn: 'Courteous',
            oppEn: 'Rude',
            track: 'villa',
            clueEn: 'Having good manners and showing respect',
            clueId: 'Sopan — bertutur kata halus dan menghormati tamu',
            sentence: 'Always greet guests with a warm smile and ___ language.',
            ex: 'The villa attendants are always polite and attentive.',
            exId: 'Staf vila selalu sopan dan penuh perhatian.'
        },
        {
            id: 'friendly',
            en: 'Friendly',
            synEn: 'Welcoming',
            oppEn: 'Unfriendly',
            track: 'villa',
            clueEn: 'Kind, warm, and pleasant to others',
            clueId: 'Ramah — hangat dan menyenangkan kepada orang lain',
            sentence: 'Guests love how ___ and genuine our local village team is.',
            ex: 'Everyone at Kaura is warm and friendly.',
            exId: 'Semua orang di Kaura sangat hangat dan ramah.'
        },
        {
            id: 'complimentary',
            en: 'Complimentary',
            synEn: 'Free',
            oppEn: 'Paid',
            track: 'villa',
            clueEn: 'Given free of charge as a hospitality courtesy',
            clueId: 'Gratis (Fasilitas Tamu) — diberikan cuma-cuma sebagai pelayanan',
            sentence: 'Afternoon herbal tea and fresh tropical fruit are ___ for all guests.',
            ex: 'Daily yoga and Wi-Fi are complimentary during your stay.',
            exId: 'Yoga harian dan Wi-Fi gratis selama Anda menginap.'
        },

        // Track 2: Pratiwi Dining (9 items)
        {
            id: 'fresh',
            en: 'Fresh',
            synEn: 'Crisp',
            oppEn: 'Stale',
            track: 'dining',
            clueEn: 'Recently harvested, picked, or prepared',
            clueId: 'Segar — baru dipetik atau baru saja dibuat',
            sentence: 'Our chef harvests ___ organic greens from the garden every morning.',
            ex: 'Would you like a glass of fresh young coconut water?',
            exId: 'Apakah Anda ingin segelas air kelapa muda segar?'
        },
        {
            id: 'delicious',
            en: 'Delicious',
            synEn: 'Tasty',
            oppEn: 'Tasteless',
            track: 'dining',
            clueEn: 'Having a very pleasant taste or flavor',
            clueId: 'Lezat / Enak — memiliki cita rasa yang sangat nikmat',
            sentence: 'The grilled mahi-mahi with sambal matah at Pratiwi tastes ___.',
            ex: 'I am glad you found breakfast delicious this morning!',
            exId: 'Saya senang Anda menyukai sarapan yang lezat pagi ini!'
        },
        {
            id: 'savory',
            en: 'Savory',
            synEn: 'Flavorful',
            oppEn: 'Bland',
            track: 'dining',
            clueEn: 'Richly seasoned and salty rather than sweet',
            clueId: 'Gurih — kaya bumbu rempah dan tidak manis',
            sentence: 'Balinese satay lilit has a rich, ___ aroma from lemongrass and spices.',
            ex: 'Are you in the mood for a sweet or savory breakfast?',
            exId: 'Apakah Anda ingin sarapan yang manis atau yang gurih?'
        },
        {
            id: 'spicy',
            en: 'Spicy',
            synEn: 'Fiery',
            oppEn: 'Mild',
            track: 'dining',
            clueEn: 'Flavored with hot chili or strong spices',
            clueId: 'Pedas — mengandung cabai atau bumbu yang kuat',
            sentence: 'Would you prefer your nasi goreng ___ or mild without chili?',
            ex: 'Our homemade sambal can be quite spicy—shall I serve it on the side?',
            exId: 'Sambal buatan kami cukup pedas—boleh saya sajikan terpisah?'
        },
        {
            id: 'sweet',
            en: 'Sweet',
            synEn: 'Sugary',
            oppEn: 'Sour',
            track: 'dining',
            clueEn: 'Having the pleasant taste of honey, fruit, or sugar',
            clueId: 'Manis — rasa seperti madu, buah matang, atau gula aren',
            sentence: 'Local Karangasem mangoes are naturally ___ and juicy.',
            ex: 'This ginger lemongrass tea is lightly sweet with palm honey.',
            exId: 'Teh jahe serai ini manis lembut dengan madu aren.'
        },
        {
            id: 'hot',
            en: 'Hot',
            synEn: 'Boiling',
            oppEn: 'Cold',
            track: 'dining',
            clueEn: 'Having a high temperature',
            clueId: 'Panas — bersuhu tinggi, baru diangkat dari kompor',
            sentence: 'Please be careful, the ceramic soup bowl is still very ___.',
            ex: 'Would you like hot Balinese coffee or iced tea?',
            exId: 'Apakah Anda ingin kopi Bali panas atau es teh?'
        },
        {
            id: 'cold',
            en: 'Cold',
            synEn: 'Chilled',
            oppEn: 'Hot',
            track: 'dining',
            clueEn: 'Having a refreshingly low temperature',
            clueId: 'Dingin / Sejuk — bersuhu rendah dan menyegarkan',
            sentence: 'After a morning trek, a ___ lemongrass towel feels wonderful.',
            ex: 'Here is a glass of chilled watermelon juice.',
            exId: 'Ini segelas jus semangka dingin untuk Anda.'
        },
        {
            id: 'crispy',
            en: 'Crispy',
            synEn: 'Crunchy',
            oppEn: 'Soggy',
            track: 'dining',
            clueEn: 'Firm and golden, breaking with a light crunch',
            clueId: 'Renyah / Garing — tekstur garing saat digigit',
            sentence: 'We serve the vegetable spring rolls right away while they are still ___.',
            ex: 'The tempeh chips are light and crispy.',
            exId: 'Keripik tempenya ringan dan renyah.'
        },
        {
            id: 'ripe',
            en: 'Ripe',
            synEn: 'Mature',
            oppEn: 'Unripe',
            track: 'dining',
            clueEn: 'Fully grown and ready to eat',
            clueId: 'Matang (Buah) — sudah siap dimakan dan manis',
            sentence: 'We only slice perfectly ___ papaya and pineapple for the fruit platter.',
            ex: 'The avocados from the village are ripe today.',
            exId: 'Alpukat dari desa sudah matang sempurna hari ini.'
        },

        // Track 3: Guest Concierge & Local Area (9 items)
        {
            id: 'scenic',
            en: 'Scenic',
            synEn: 'Picturesque',
            oppEn: 'Plain',
            track: 'concierge',
            clueEn: 'Offering beautiful natural views',
            clueId: 'Indah Pemandangannya — menyajikan panorama alam yang memukau',
            sentence: 'Our driver can take the ___ backroad past the green rice valleys.',
            ex: 'The morning walk through the village is very scenic.',
            exId: 'Jalan pagi melewati desa pemandangannya sangat indah.'
        },
        {
            id: 'steep',
            en: 'Steep',
            synEn: 'Sloping',
            oppEn: 'Flat',
            track: 'concierge',
            clueEn: 'Rising or falling sharply at a high angle',
            clueId: 'Curam / Terjal — tanjakan atau turunan yang cukup tinggi',
            sentence: 'Please hold the bamboo handrail as the river trail is a bit ___.',
            ex: 'Take your time walking down the steep stone steps.',
            exId: 'Pelan-pelan saja saat menuruni tangga batu yang curam.'
        },
        {
            id: 'safe',
            en: 'Safe',
            synEn: 'Secure',
            oppEn: 'Dangerous',
            track: 'concierge',
            clueEn: 'Protected from harm, risk, or danger',
            clueId: 'Aman — terlindung dari bahaya atau risiko',
            sentence: 'Please store your passport and valuables inside the ___ deposit box.',
            ex: 'The bay is calm and safe for snorkeling this morning.',
            exId: 'Teluknya tenang dan aman untuk snorkeling pagi ini.'
        },
        {
            id: 'calm',
            en: 'Calm',
            synEn: 'Tranquil',
            oppEn: 'Rough',
            track: 'concierge',
            clueEn: 'Still, gentle, and free from strong waves or wind',
            clueId: 'Tenang (Laut/Angin) — tidak berombak besar',
            sentence: 'Early morning is best for boat trips because the sea is ___ and clear.',
            ex: 'The ocean at Blue Lagoon is very calm today.',
            exId: 'Laut di Blue Lagoon sangat tenang hari ini.'
        },
        {
            id: 'sunny',
            en: 'Sunny',
            synEn: 'Bright',
            oppEn: 'Rainy',
            track: 'concierge',
            clueEn: 'Filled with bright sunshine and clear skies',
            clueId: 'Cerah — penuh sinar matahari dan langit bersih',
            sentence: 'Today is bright and ___, ideal for cycling through the rice fields.',
            ex: 'It is a gorgeous sunny morning in East Bali.',
            exId: 'Pagi yang cerah dan indah di Bali Timur.'
        },
        {
            id: 'humid',
            en: 'Humid',
            synEn: 'Muggy',
            oppEn: 'Breezy',
            track: 'concierge',
            clueEn: 'Warm and damp with tropical moisture in the air',
            clueId: 'Lembap (Cuaca) — udara terasa hangat dan berembun',
            sentence: 'Tropical afternoons can feel warm and ___ before a rain shower.',
            ex: 'Remember to stay hydrated when the weather is humid.',
            exId: 'Ingat untuk banyak minum air saat cuaca lembap.'
        },
        {
            id: 'crowded',
            en: 'Crowded',
            synEn: 'Packed',
            oppEn: 'Empty',
            track: 'concierge',
            clueEn: 'Full of many people with very little space',
            clueId: 'Ramai / Padat — penuh dengan banyak pengunjung',
            sentence: 'We recommend visiting Lempuyang Temple early before it gets ___.',
            ex: 'Virgin Beach is peaceful and not crowded right now.',
            exId: 'Virgin Beach tenang dan tidak ramai saat ini.'
        },
        {
            id: 'expensive',
            en: 'Expensive',
            synEn: 'Costly',
            oppEn: 'Cheap',
            track: 'concierge',
            clueEn: 'Costing a high amount of money',
            clueId: 'Mahal — membutuhkan biaya yang cukup tinggi',
            sentence: 'Private helicopter transfers are more ___ than a private car.',
            ex: 'Handwoven songket textiles can be quite expensive.',
            exId: 'Kain tenun songket asli harganya bisa cukup mahal.'
        },
        {
            id: 'cheap',
            en: 'Cheap',
            synEn: 'Affordable',
            oppEn: 'Expensive',
            track: 'concierge',
            clueEn: 'Low in price and budget-friendly',
            clueId: 'Murah / Terjangkau — harganya ramah di kantong',
            sentence: 'Fresh tropical fruits at the local morning market are very ___.',
            ex: 'Local village snacks are delicious and very affordable.',
            exId: 'Jajanan desa lokal enak dan sangat terjangkau.'
        }
    ];

    window.adjectiveMatchTracks = adjectiveMatchTracks;
    window.adjectiveMatchData = adjectiveMatchData;
})();
