// Data kosakata Adjective Match (Diekstrak & disesuaikan dari kosakata kata sifat Word Jumble).
// Setiap kata sifat dilengkapi:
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
        // =========================================================================
        // TRACK 1: VILLA & HOUSEKEEPING
        // =========================================================================
        {
            id: 'clean',
            en: 'Clean',
            synEn: 'Spotless',
            oppEn: 'Dirty',
            track: 'villa',
            clueEn: 'Free from dirt, marks, or stains',
            clueId: 'Bersih dan bebas dari kotoran',
            sentence: 'Housekeeping made sure the villa pavilion is ___ and fresh.',
            ex: 'Your room is clean and ready for check-in.',
            exId: 'Kamar Anda sudah bersih dan siap untuk check-in.'
        },
        {
            id: 'dirty',
            en: 'Dirty',
            synEn: 'Messy',
            oppEn: 'Clean',
            track: 'villa',
            clueEn: 'Covered with dust, mud, or stains',
            clueId: 'Kotor dan perlu dibersihkan',
            sentence: 'Please collect the ___ towels from the bathroom floor.',
            ex: 'The garden path got dirty after the heavy rain.',
            exId: 'Jalan setapak taman menjadi kotor setelah hujan deras.'
        },
        {
            id: 'slippery',
            en: 'Slippery',
            synEn: 'Slick',
            oppEn: 'Dry',
            track: 'villa',
            clueEn: 'Wet and smooth so people might slide',
            clueId: 'Permukaan lantai yang licin dan berisiko terpeleset',
            sentence: 'Please be careful because the stone steps are wet and ___.',
            ex: 'Watch your step, the pool deck is slippery.',
            exId: 'Hati-hati melangkah, area kolam renang licin.'
        },
        {
            id: 'dry',
            en: 'Dry',
            synEn: 'Arid',
            oppEn: 'Wet',
            track: 'villa',
            clueEn: 'Free from moisture or liquid',
            clueId: 'Kering dan tidak basah',
            sentence: 'Here are some fresh, ___ bath towels for your afternoon swim.',
            ex: 'We brought extra dry towels for your villa.',
            exId: 'Kami membawakan handuk kering tambahan untuk vila Anda.'
        },
        {
            id: 'quiet',
            en: 'Quiet',
            synEn: 'Peaceful',
            oppEn: 'Noisy',
            track: 'villa',
            clueEn: 'Making very little or no sound',
            clueId: 'Tenang dan tidak berisik',
            sentence: 'Our village retreat in Manggis is very ___ at night.',
            ex: 'The garden pavilion is quiet and relaxing.',
            exId: 'Paviliun taman ini tenang dan menenangkan.'
        },
        {
            id: 'peaceful',
            en: 'Peaceful',
            synEn: 'Calm',
            oppEn: 'Loud',
            track: 'villa',
            clueEn: 'Calm, tranquil, and free from disturbance',
            clueId: 'Suasana tenang, damai, dan jauh dari keramaian',
            sentence: 'Guests love waking up to the ___ sound of birds in the rice fields.',
            ex: 'Kaura Bali offers a peaceful village atmosphere.',
            exId: 'Kaura Bali menawarkan suasana desa yang damai.'
        },
        {
            id: 'noisy',
            en: 'Noisy',
            synEn: 'Loud',
            oppEn: 'Quiet',
            track: 'villa',
            clueEn: 'Full of loud and unpleasant sounds',
            clueId: 'Berisik dan mengganggu ketenangan',
            sentence: 'Engineering repaired the ___ air conditioner right away.',
            ex: 'We apologize for the noisy maintenance work earlier.',
            exId: 'Kami mohon maaf atas suara bising perbaikan tadi.'
        },
        {
            id: 'comfortable',
            en: 'Comfortable',
            synEn: 'Cozy',
            oppEn: 'Uncomfortable',
            track: 'villa',
            clueEn: 'Providing physical ease and relaxation',
            clueId: 'Terasa nyaman saat ditempati atau dipakai',
            sentence: 'We hope you have a relaxing and ___ stay with us.',
            ex: 'Please make yourself comfortable in the lounge.',
            exId: 'Silakan buat diri Anda nyaman di ruang santai.'
        },
        {
            id: 'complimentary',
            en: 'Complimentary',
            synEn: 'Free',
            oppEn: 'Paid',
            track: 'villa',
            clueEn: 'Given free of charge as a hospitality courtesy',
            clueId: 'Fasilitas gratis dari hotel untuk tamu',
            sentence: 'Afternoon herbal tea and fresh fruit are ___ for all guests.',
            ex: 'Daily morning yoga and Wi-Fi are complimentary.',
            exId: 'Yoga pagi harian dan Wi-Fi gratis untuk tamu.'
        },
        {
            id: 'spacious',
            en: 'Spacious',
            synEn: 'Roomy',
            oppEn: 'Cramped',
            track: 'villa',
            clueEn: 'Having plenty of room and wide open space',
            clueId: 'Kamar atau ruangan yang terasa sangat luas dan lega',
            sentence: 'Each pavilion features a ___ veranda overlooking the valley.',
            ex: 'The bedroom and outdoor bath are bright and spacious.',
            exId: 'Kamar tidur dan kamar mandi terbukanya terang dan luas.'
        },
        {
            id: 'polite',
            en: 'Polite',
            synEn: 'Courteous',
            oppEn: 'Rude',
            track: 'villa',
            clueEn: 'Having good manners and showing respect',
            clueId: 'Sopan santun dalam bertutur kata',
            sentence: 'Always greet every guest with a warm smile and ___ words.',
            ex: 'The housekeeping team is very polite and helpful.',
            exId: 'Tim housekeeping sangat sopan dan suka membantu.'
        },
        {
            id: 'friendly',
            en: 'Friendly',
            synEn: 'Welcoming',
            oppEn: 'Unfriendly',
            track: 'villa',
            clueEn: 'Kind, warm, and pleasant to others',
            clueId: 'Ramah dan bersahabat kepada tamu',
            sentence: 'International guests appreciate how ___ the local villagers are.',
            ex: 'Everyone at the front desk is warm and friendly.',
            exId: 'Semua staf di resepsionis hangat dan ramah.'
        },
        {
            id: 'ready',
            en: 'Ready',
            synEn: 'Prepared',
            oppEn: 'Unprepared',
            track: 'villa',
            clueEn: 'Completely prepared and available for use',
            clueId: 'Sudah siap digunakan atau ditempati',
            sentence: 'Your welcome drink and cold towel are ___ at the lobby.',
            ex: 'Your pavilion is clean and ready now.',
            exId: 'Paviliun Anda sudah bersih dan siap sekarang.'
        },
        {
            id: 'fixed',
            en: 'Fixed',
            synEn: 'Repaired',
            oppEn: 'Broken',
            track: 'villa',
            clueEn: 'Successfully repaired and working properly again',
            clueId: 'Sudah diperbaiki atau harga pas tidak bisa ditawar',
            sentence: 'The bathroom shower leak has been ___ by our technician.',
            ex: 'The safe deposit box is fixed and working properly.',
            exId: 'Brankas kamar sudah diperbaiki dan berfungsi normal.'
        },
        {
            id: 'non-smoking',
            en: 'Non-Smoking',
            synEn: 'Smoke-Free',
            oppEn: 'Smoking',
            track: 'villa',
            clueEn: 'Designated as an area where smoking is not allowed',
            clueId: 'Area atau kamar yang bebas dari asap rokok',
            sentence: 'All indoor sleeping pavilions at Kaura are strictly ___.',
            ex: 'This is a non-smoking room; ashtrays are provided outside.',
            exId: 'Ini adalah kamar bebas rokok; asbak tersedia di luar.'
        },
        {
            id: 'personal',
            en: 'Personal',
            synEn: 'Private',
            oppEn: 'Public',
            track: 'villa',
            clueEn: 'Belonging to or affecting a particular person',
            clueId: 'Bersifat pribadi milik perorangan',
            sentence: 'Please check the wardrobe for any ___ belongings before check-out.',
            ex: 'Keep your personal valuables inside the room safe.',
            exId: 'Simpan barang berharga pribadi Anda di dalam brankas kamar.'
        },
        {
            id: 'light',
            en: 'Light',
            synEn: 'Lightweight',
            oppEn: 'Heavy',
            track: 'villa',
            clueEn: 'Not heavy; easy to lift or carry',
            clueId: 'Ringan bebannya atau terang cahayanya',
            sentence: 'I can carry the ___ backpack while you walk up the steps.',
            ex: 'This small bag is quite light.',
            exId: 'Tas kecil ini cukup ringan.'
        },
        {
            id: 'white',
            en: 'White',
            synEn: 'Snowy',
            oppEn: 'Black',
            track: 'villa',
            clueEn: 'Having the pure color of fresh cotton or snow',
            clueId: 'Warna putih bersih',
            sentence: 'We changed the bed with crisp, ___ cotton sheets.',
            ex: 'Fresh white towels are folded on the bed.',
            exId: 'Handuk putih bersih sudah dilipat di atas tempat tidur.'
        },

        // =========================================================================
        // TRACK 2: PRATIWI DINING (FOOD & DRINKS)
        // =========================================================================
        {
            id: 'delicious',
            en: 'Delicious',
            synEn: 'Tasty',
            oppEn: 'Tasteless',
            track: 'dining',
            clueEn: 'Having a very pleasant taste or flavor',
            clueId: 'Sangat lezat rasa makanannya',
            sentence: 'The grilled fish with sambal matah at Pratiwi tastes ___.',
            ex: 'I am glad you found breakfast delicious today!',
            exId: 'Saya senang Anda merasa sarapan hari ini lezat!'
        },
        {
            id: 'spicy',
            en: 'Spicy',
            synEn: 'Fiery',
            oppEn: 'Mild',
            track: 'dining',
            clueEn: 'Flavored with hot chili or strong spices',
            clueId: 'Rasa pedas berbumbu cabai',
            sentence: 'Would you like your fried rice ___ or without chili?',
            ex: 'Balinese sambal can be quite spicy.',
            exId: 'Sambal Bali bisa terasa cukup pedas.'
        },
        {
            id: 'sweet',
            en: 'Sweet',
            synEn: 'Sugary',
            oppEn: 'Sour',
            track: 'dining',
            clueEn: 'Having the pleasant taste of sugar or honey',
            clueId: 'Rasa manis seperti gula',
            sentence: 'Fresh Bali mangoes are naturally ___ and juicy.',
            ex: 'This ginger tea is warm and lightly sweet.',
            exId: 'Teh jahe ini hangat dan manis lembut.'
        },
        {
            id: 'salty',
            en: 'Salty',
            synEn: 'Briny',
            oppEn: 'Sweet',
            track: 'dining',
            clueEn: 'Tasting of or containing salt',
            clueId: 'Rasa asin karena garam',
            sentence: 'Traditional sea salt from Kusamba gives the dish a ___ crunch.',
            ex: 'Let me know if the soup is too salty for you.',
            exId: 'Beri tahu saya jika supnya terlalu asin untuk Anda.'
        },
        {
            id: 'hot',
            en: 'Hot',
            synEn: 'Boiling',
            oppEn: 'Cold',
            track: 'dining',
            clueEn: 'Having a high temperature',
            clueId: 'Suhu panas atau baru matang',
            sentence: 'Please be careful, the soup bowl is still very ___.',
            ex: 'Would you like hot tea or cold juice?',
            exId: 'Apakah Anda ingin teh panas atau jus dingin?'
        },
        {
            id: 'cold',
            en: 'Cold',
            synEn: 'Chilled',
            oppEn: 'Hot',
            track: 'dining',
            clueEn: 'Having a low or cool temperature',
            clueId: 'Suhu dingin dan menyegarkan',
            sentence: 'After hiking in the sun, a ___ welcome towel feels wonderful.',
            ex: 'Here is a glass of cold coconut water.',
            exId: 'Ini segelas air kelapa dingin untuk Anda.'
        },
        {
            id: 'bottled',
            en: 'Bottled',
            synEn: 'Packaged',
            oppEn: 'Unpackaged',
            track: 'dining',
            clueEn: 'Sealed inside a clean bottle for drinking',
            clueId: 'Dikemas di dalam botol seperti air mineral',
            sentence: 'We place two ___ drinking waters beside the bed every evening.',
            ex: 'Complimentary bottled water is available in your room.',
            exId: 'Air minum kemasan botol gratis tersedia di kamar Anda.'
        },
        {
            id: 'organic',
            en: 'Organic',
            synEn: 'Natural',
            oppEn: 'Chemical',
            track: 'dining',
            clueEn: 'Grown naturally without artificial chemicals',
            clueId: 'Bahan makanan alami tanpa pestisida kimia',
            sentence: 'Our chef picks ___ vegetables directly from the village garden.',
            ex: 'All salads are made with fresh organic greens.',
            exId: 'Semua salad dibuat dengan sayuran organik segar.'
        },
        {
            id: 'vegetarian',
            en: 'Vegetarian',
            synEn: 'Plant-Based',
            oppEn: 'Meaty',
            track: 'dining',
            clueEn: 'Containing no meat or fish',
            clueId: 'Pola makan tanpa daging hewan',
            sentence: 'Pratiwi Restaurant offers a full ___ menu upon request.',
            ex: 'We have many delicious vegetarian dishes available.',
            exId: 'Kami memiliki banyak hidangan vegetarian yang lezat.'
        },
        {
            id: 'gluten-free',
            en: 'Gluten-Free',
            synEn: 'Wheat-Free',
            oppEn: 'Wheaten',
            track: 'dining',
            clueEn: 'Prepared without wheat or gluten protein',
            clueId: 'Makanan khusus tanpa kandungan protein gluten',
            sentence: 'Our rice flour pancakes are completely ___ for sensitive guests.',
            ex: 'Please inform us if you need gluten-free meals.',
            exId: 'Harap beri tahu kami jika Anda memerlukan makanan bebas gluten.'
        },
        {
            id: 'allergic',
            en: 'Allergic',
            synEn: 'Sensitive',
            oppEn: 'Immune',
            track: 'dining',
            clueEn: 'Having a physical sensitivity to certain foods or items',
            clueId: 'Reaksi sensitif tubuh terhadap makanan atau benda tertentu',
            sentence: 'Please let your server know if you are ___ to peanuts or seafood.',
            ex: 'Are you allergic to any ingredients?',
            exId: 'Apakah Anda alergi terhadap bahan makanan tertentu?'
        },
        {
            id: 'strong',
            en: 'Strong',
            synEn: 'Rich',
            oppEn: 'Weak',
            track: 'dining',
            clueEn: 'Having an intense flavor or high concentration',
            clueId: 'Pekat rasa kopinya atau kuat tenaganya',
            sentence: 'Balinese tubruk coffee is known for its dark, ___ aroma.',
            ex: 'Would you like your morning coffee strong or mild?',
            exId: 'Apakah Anda ingin kopi pagi Anda pekat atau ringan?'
        },
        {
            id: 'enough',
            en: 'Enough',
            synEn: 'Sufficient',
            oppEn: 'Insufficient',
            track: 'dining',
            clueEn: 'As much or as many as required',
            clueId: 'Cukup atau memadai jumlahnya',
            sentence: 'Do you have ___ drinking water and ice for the afternoon?',
            ex: 'Please tell me if you need more; I want to be sure you have enough.',
            exId: 'Beri tahu saya jika butuh tambahan; saya ingin memastikan sudah cukup.'
        },
        {
            id: 'extra',
            en: 'Extra',
            synEn: 'Additional',
            oppEn: 'Less',
            track: 'dining',
            clueEn: 'Added to an existing or usual amount',
            clueId: 'Tambahan di luar fasilitas standar',
            sentence: 'Would you like ___ lime and sambal on the side?',
            ex: 'We brought extra napkins and spoons to your table.',
            exId: 'Kami membawakan serbet dan sendok tambahan ke meja Anda.'
        },

        // =========================================================================
        // TRACK 3: GUEST CONCIERGE, WEATHER & GENERAL
        // =========================================================================
        {
            id: 'safe',
            en: 'Safe',
            synEn: 'Secure',
            oppEn: 'Dangerous',
            track: 'concierge',
            clueEn: 'Protected from harm, risk, or danger',
            clueId: 'Aman dan terlindung dari bahaya',
            sentence: 'The morning sea is calm and ___ for snorkeling at Blue Lagoon.',
            ex: 'Have a safe and pleasant journey to the airport.',
            exId: 'Semoga perjalanan Anda ke bandara aman dan menyenangkan.'
        },
        {
            id: 'calm',
            en: 'Calm',
            synEn: 'Tranquil',
            oppEn: 'Rough',
            track: 'concierge',
            clueEn: 'Still, gentle, and free from strong waves or wind',
            clueId: 'Tenang dan damai',
            sentence: 'Early morning is best for boat trips because the ocean is ___.',
            ex: 'The water is very calm for swimming today.',
            exId: 'Air lautnya sangat tenang untuk berenang hari ini.'
        },
        {
            id: 'sunny',
            en: 'Sunny',
            synEn: 'Bright',
            oppEn: 'Rainy',
            track: 'concierge',
            clueEn: 'Filled with bright sunshine and clear skies',
            clueId: 'Cuaca cerah bersinar matahari',
            sentence: 'Today is bright and ___, perfect for cycling through the village.',
            ex: 'It is a beautiful sunny morning in East Bali.',
            exId: 'Ini pagi yang cerah dan indah di Bali Timur.'
        },
        {
            id: 'rainy',
            en: 'Rainy',
            synEn: 'Wet',
            oppEn: 'Sunny',
            track: 'concierge',
            clueEn: 'Having a lot of rain',
            clueId: 'Cuaca sedang turun hujan',
            sentence: 'We provide large umbrellas at every villa door on ___ days.',
            ex: 'It might be rainy this afternoon, so please take an umbrella.',
            exId: 'Sore ini mungkin turun hujan, jadi silakan bawa payung.'
        },
        {
            id: 'cloudy',
            en: 'Cloudy',
            synEn: 'Overcast',
            oppEn: 'Clear',
            track: 'concierge',
            clueEn: 'Covered with clouds in the sky',
            clueId: 'Cuaca berawan atau mendung',
            sentence: 'The afternoon is slightly ___, which keeps the walk cool.',
            ex: 'It is cloudy near the mountain peak today.',
            exId: 'Hari ini berawan di dekat puncak gunung.'
        },
        {
            id: 'windy',
            en: 'Windy',
            synEn: 'Breezy',
            oppEn: 'Still',
            track: 'concierge',
            clueEn: 'Having strong or steady wind',
            clueId: 'Cuaca berangin kencang',
            sentence: 'Hold onto your sun hat because the cliff viewpoint is quite ___.',
            ex: 'It gets breezy and windy near the beach in the afternoon.',
            ex: 'Di dekat pantai terasa sepoi-sepoi dan berangin pada sore hari.'
        },
        {
            id: 'humid',
            en: 'Humid',
            synEn: 'Muggy',
            oppEn: 'Dry',
            track: 'concierge',
            clueEn: 'Warm and damp with tropical moisture in the air',
            clueId: 'Udara terasa lembap dan gerah',
            sentence: 'Tropical afternoons can feel warm and ___ before the rain.',
            ex: 'Remember to drink plenty of water when the weather is humid.',
            exId: 'Ingat untuk banyak minum air saat cuaca lembap.'
        },
        {
            id: 'tropical',
            en: 'Tropical',
            synEn: 'Equatorial',
            oppEn: 'Arctic',
            track: 'concierge',
            clueEn: 'Warm and lush like regions near the equator',
            clueId: 'Iklim panas dan lembap khas daerah khatulistiwa',
            sentence: 'Our resort garden is filled with ___ palms and frangipani trees.',
            ex: 'Bali enjoys a warm tropical climate all year round.',
            exId: 'Bali memiliki iklim tropis yang hangat sepanjang tahun.'
        },
        {
            id: 'warm',
            en: 'Warm',
            synEn: 'Balmy',
            oppEn: 'Chilly',
            track: 'concierge',
            clueEn: 'Pleasantly high in temperature; not too hot',
            clueId: 'Suhu hangat yang nyaman',
            sentence: 'Our team greets every guest with a ___ Balinese welcome.',
            ex: 'The morning sunshine feels gentle and warm.',
            exId: 'Sinar matahari pagi terasa lembut dan hangat.'
        },
        {
            id: 'chilly',
            en: 'Chilly',
            synEn: 'Cool',
            oppEn: 'Warm',
            track: 'concierge',
            clueEn: 'Noticeably cool or slightly cold',
            clueId: 'Terasa agak dingin dan sejuk',
            sentence: 'Bring a light jacket if you visit Kintamani, as it gets ___.',
            ex: 'The mountain breeze feels a bit chilly early in the morning.',
            exId: 'Angin pegunungan terasa agak dingin di pagi hari.'
        },
        {
            id: 'freezing',
            en: 'Freezing',
            synEn: 'Icy',
            oppEn: 'Boiling',
            track: 'concierge',
            clueEn: 'Extremely cold',
            clueId: 'Sangat dingin membeku',
            sentence: 'The mountain spring water feels ___ at dawn!',
            ex: 'Please adjust the AC if the room feels freezing.',
            exId: 'Silakan atur suhu AC jika kamar terasa sangat dingin.'
        },
        {
            id: 'cheap',
            en: 'Cheap',
            synEn: 'Affordable',
            oppEn: 'Expensive',
            track: 'concierge',
            clueEn: 'Low in price; not costly',
            clueId: 'Murah harganya',
            sentence: 'Fresh tropical fruits at the morning market are very ___.',
            ex: 'Local village snacks are tasty and cheap.',
            exId: 'Jajanan desa lokal enak dan murah.'
        },
        {
            id: 'expensive',
            en: 'Expensive',
            synEn: 'Costly',
            oppEn: 'Cheap',
            track: 'concierge',
            clueEn: 'Costing a lot of money',
            clueId: 'Mahal harganya',
            sentence: 'Private helicopter transfers are much more ___ than a car.',
            ex: 'Handwoven songket silk can be quite expensive.',
            exId: 'Kain sutra tenun songket asli harganya cukup mahal.'
        },
        {
            id: 'convenient',
            en: 'Convenient',
            synEn: 'Handy',
            oppEn: 'Inconvenient',
            track: 'concierge',
            clueEn: 'Easy to reach, practical, and well-suited to your needs',
            clueId: 'Praktis, mudah dijangkau, dan nyaman',
            sentence: 'What time is most ___ for our driver to pick you up?',
            ex: 'Our shuttle schedule is very convenient for beach visits.',
            exId: 'Jadwal antar-jemput kami sangat praktis untuk berkunjung ke pantai.'
        },
        {
            id: 'busy',
            en: 'Busy',
            synEn: 'Crowded',
            oppEn: 'Quiet',
            track: 'concierge',
            clueEn: 'Full of activity or many visitors',
            clueId: 'Sibuk atau sedang ramai pengunjung',
            sentence: 'The main road near the harbor gets ___ in the late afternoon.',
            ex: 'Morning is the best time to visit before the temple gets busy.',
            exId: 'Pagi hari adalah waktu terbaik berkunjung sebelum pura ramai.'
        },
        {
            id: 'delayed',
            en: 'Delayed',
            synEn: 'Postponed',
            oppEn: 'Punctual',
            track: 'concierge',
            clueEn: 'Happening later than the scheduled time',
            clueId: 'Mengalami penundaan jadwal keberangkatan',
            sentence: 'If your flight is ___, our driver will wait at the arrival gate.',
            ex: 'The fast boat departure was delayed due to high waves.',
            exId: 'Keberangkatan kapal cepat ditunda karena ombak tinggi.'
        },
        {
            id: 'late',
            en: 'Late',
            synEn: 'Tardy',
            oppEn: 'Early',
            track: 'concierge',
            clueEn: 'Arriving or happening after the expected time',
            clueId: 'Terlambat dari jadwal yang ditentukan',
            sentence: 'Please let reception know if you would like a ___ check-out.',
            ex: 'We can arrange a late check-out until 2:00 PM.',
            exId: 'Kami dapat mengatur late check-out hingga pukul 14.00.'
        },
        {
            id: 'far',
            en: 'Far',
            synEn: 'Distant',
            oppEn: 'Near',
            track: 'concierge',
            clueEn: 'At a great distance away',
            clueId: 'Jauh jaraknya',
            sentence: 'Virgin Beach is not ___—it is only a 15-minute drive from here.',
            ex: 'How far is the temple from the resort?',
            exId: 'Seberapa jauh jarak pura dari resor?'
        },
        {
            id: 'lost',
            en: 'Lost',
            synEn: 'Misplaced',
            oppEn: 'Found',
            track: 'concierge',
            clueEn: 'Unable to find the way or missing',
            clueId: 'Hilang atau tersesat jalan',
            sentence: 'Call reception anytime if you feel ___ while walking in the village.',
            ex: 'Our staff helped the guest find their lost sunglasses.',
            exId: 'Staf kami membantu tamu menemukan kacamata hitamnya yang hilang.'
        },
        {
            id: 'big',
            en: 'Big',
            synEn: 'Large',
            oppEn: 'Small',
            track: 'concierge',
            clueEn: 'Of considerable size or extent',
            clueId: 'Besar ukurannya',
            sentence: 'We offer a ___ wooden umbrella to keep you dry in the rain.',
            ex: 'The main pool has a big sundeck overlooking the valley.',
            exId: 'Kolam utama memiliki area berjemur besar menghadap lembah.'
        },
        {
            id: 'small',
            en: 'Small',
            synEn: 'Tiny',
            oppEn: 'Big',
            track: 'concierge',
            clueEn: 'Of limited size; not large',
            clueId: 'Kecil ukurannya',
            sentence: 'Each morning, locals place a ___ canang offering by the gate.',
            ex: 'There is a small traditional market just down the road.',
            exId: 'Ada pasar tradisional kecil di ujung jalan ini.'
        },
        {
            id: 'good',
            en: 'Good',
            synEn: 'Great',
            oppEn: 'Bad',
            track: 'concierge',
            clueEn: 'Of high quality or positive standard',
            clueId: 'Baik atau bagus kualitasnya',
            sentence: 'Morning is a ___ time to see Mount Agung clearly.',
            ex: 'Have a good day exploring East Bali!',
            exId: 'Semoga hari Anda menyenangkan menjelajahi Bali Timur!'
        },
        {
            id: 'bad',
            en: 'Bad',
            synEn: 'Poor',
            oppEn: 'Good',
            track: 'concierge',
            clueEn: 'Of poor quality or unpleasant condition',
            clueId: 'Buruk atau tidak baik',
            sentence: 'Boat crossings are canceled if the sea weather turns ___.',
            ex: 'Sorry about the bad internet connection during the storm.',
            exId: 'Maaf atas koneksi internet yang buruk saat badai tadi.'
        },
        {
            id: 'glad',
            en: 'Glad',
            synEn: 'Happy',
            oppEn: 'Sad',
            track: 'concierge',
            clueEn: 'Feeling pleased, happy, and willing to help',
            clueId: 'Merasa senang dan gembira membantu',
            sentence: 'We are always ___ to assist with your tour reservations.',
            ex: 'I am glad you enjoyed the cooking class today.',
            exId: 'Saya senang Anda menikmati kelas memasak hari ini.'
        },
        {
            id: 'pleased',
            en: 'Pleased',
            synEn: 'Delighted',
            oppEn: 'Disappointed',
            track: 'concierge',
            clueEn: 'Feeling happy and satisfied with a service or experience',
            clueId: 'Merasa senang dan puas melayani',
            sentence: 'Our team is ___ to welcome you back to Kaura Bali.',
            ex: 'We are pleased to hear your stay was wonderful.',
            exId: 'Kami senang mendengar masa inap Anda sangat berkesan.'
        },
        {
            id: 'allowed',
            en: 'Allowed',
            synEn: 'Permitted',
            oppEn: 'Prohibited',
            track: 'concierge',
            clueEn: 'Given official permission to do something',
            clueId: 'Diizinkan atau diperbolehkan',
            sentence: 'Visitors are ___ inside the temple courtyard when wearing a sarong.',
            ex: 'Photography is allowed in the outer garden area.',
            exId: 'Fotografi diperbolehkan di area taman luar.'
        },
        {
            id: 'prohibited',
            en: 'Prohibited',
            synEn: 'Forbidden',
            oppEn: 'Allowed',
            track: 'concierge',
            clueEn: 'Strictly not permitted by rules or safety policy',
            clueId: 'Dilarang keras berdasarkan peraturan',
            sentence: 'Flying drones near the sacred temple ceremony is ___.',
            ex: 'Smoking inside the villa bedrooms is strictly prohibited.',
            exId: 'Merokok di dalam kamar tidur vila dilarang keras.'
        },
        {
            id: 'injured',
            en: 'Injured',
            synEn: 'Hurt',
            oppEn: 'Healthy',
            track: 'concierge',
            clueEn: 'Physically harmed or wounded',
            clueId: 'Mengalami cedera fisik atau luka',
            sentence: 'Please call reception immediately if a guest is ___ on a hike.',
            ex: 'Our first-aid kit is ready in case anyone gets injured.',
            exId: 'Kotak P3K kami siap jika ada yang terluka.'
        },
        {
            id: 'dizzy',
            en: 'Dizzy',
            synEn: 'Lightheaded',
            oppEn: 'Steady',
            track: 'concierge',
            clueEn: 'Having a spinning sensation and loss of balance',
            clueId: 'Merasa pusing atau kepala berputar',
            sentence: 'Please sit in the shade and sip water if you feel ___.',
            ex: 'Let me call the clinic if you still feel dizzy.',
            exId: 'Izinkan saya menghubungi klinik jika Anda masih merasa pusing.'
        },
        {
            id: 'nauseous',
            en: 'Nauseous',
            synEn: 'Seasick',
            oppEn: 'Well',
            track: 'concierge',
            clueEn: 'Feeling sick to the stomach',
            clueId: 'Merasa mual ingin muntah',
            sentence: 'Warm ginger tea helps guests who feel ___ after a bumpy boat ride.',
            ex: 'Would you like some ginger tea if you feel nauseous?',
            exId: 'Apakah Anda ingin teh jahe jika merasa mual?'
        }
    ];

    window.adjectiveMatchTracks = adjectiveMatchTracks;
    window.adjectiveMatchData = adjectiveMatchData;
})();
