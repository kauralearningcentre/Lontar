// =========================================================================
// js/sentence-quest-data.js
// DATA KURIKULUM, KAMUS DASAR & KOSAKATA (6 WORLDS) — KAURA LEARNING CENTRE
// =========================================================================

const GRAMMAR_BASICS = {
    subjectIntro: {
        id: "subject",
        title: "Apa itu Subjek?",
        badge: "SI PELAKU",
        shortDesc: "Subjek adalah orang atau benda yang ngelakuin aksi di dalam kalimat. Di bahasa Inggris, subjek dibagi jadi dua geng utama:",
        groups: [
            {
                code: "I / You / We / They",
                tag: "Geng Jamak & Aku/Kamu",
                desc: "I (aku), You (kamu), We (kita/kami), They (mereka). Geng ini paling santai karena biasanya pakai kata kerja polos.",
                example: "I drink coffee. / They play guitar."
            },
            {
                code: "He / She / It / Nama",
                tag: "Geng Tunggal (Cuma Satu)",
                desc: "He (dia laki-laki), She (dia perempuan), It (benda/hewan), atau nama 1 orang (Sarah, My brother). Geng ini punya aturan khusus di beberapa tenses.",
                example: "She drinks coffee. / Sarah plays guitar."
            }
        ]
    },
    verbIntro: {
        id: "verb",
        title: "Apa itu Verb (Kata Kerja)?",
        badge: "AKSI / KEGIATAN",
        shortDesc: "Verb adalah kata yang nunjukin aktivitas (contoh: drink, read, cook). Bentuk Verb ganti 'kostum' sesuai waktu, dan terbagi jadi Regular (beraturan +ed) & Irregular (berubah bentuk):",
        groups: [
            {
                code: "Verb 1",
                tag: "Bentuk Polos",
                desc: "Dipakai buat rutinitas harian atau rencana masa depan. (Khusus geng tunggal di rutinitas, tambah ekor -s/-es).",
                example: "drink / drinks"
            },
            {
                code: "Verb-ing",
                tag: "Lagi Kejadian",
                desc: "Tinggal tambah -ing. Dipakai buat hal yang lagi beneran dilakuin persis detik ini.",
                example: "drinking"
            },
            {
                code: "Verb 2",
                tag: "Masa Lalu (Regular vs Irregular)",
                desc: "Dipakai buat kejadian yang udah kelar kemarin. Regular tinggal tambah -ed (cooked), kalau Irregular bentuknya berubah (drink → drank).",
                example: "cooked (Regular) / drank (Irregular)"
            },
            {
                code: "Verb 3",
                tag: "Sudah / Pernah",
                desc: "Selalu gandengan sama 'have/has' buat nunjukin pengalaman atau aksi yang udah beres.",
                example: "cooked / drunk"
            }
        ]
    },
    toBeIntro: {
        id: "tobe",
        title: "Apa itu To Be (am, is, are)?",
        badge: "KATA BANTU PENGHUBUNG",
        shortDesc: "To Be itu kayak 'lem' penghubung antara Subjek dengan kata kerja -ing (kegiatan yang lagi jalan) atau kata sifat/keterangan. Pasangannya nggak boleh ketukar:",
        groups: [
            {
                code: "am",
                tag: "Khusus buat 'I'",
                desc: "Cuma boleh dipakai kalau subjeknya 'I' (Aku). Nggak bisa dipakai subjek lain.",
                example: "I am reading a book."
            },
            {
                code: "is",
                tag: "Buat Geng Tunggal",
                desc: "Pasangan setia untuk He, She, It, atau nama 1 orang.",
                example: "She is cooking dinner."
            },
            {
                code: "are",
                tag: "Buat Geng Jamak & You",
                desc: "Dipakai kalau subjeknya You (kamu), We (kita), atau They (mereka).",
                example: "They are watching a movie."
            }
        ]
    }
};

// Mendukung properti extensible (type, category, level, dll.)
const VERB_BANK = [
    // ==========================================
    // 1. DAILY LIFE (Sehari-hari)
    // ==========================================
    { base: "DRINK", type: "irregular", third: "drinks", ing: "drinking", past: "drank", pp: "drunk", meaning: "minum", sampleObj: "warm coffee" },
    { base: "COOK", type: "regular", third: "cooks", ing: "cooking", past: "cooked", pp: "cooked", meaning: "memasak", sampleObj: "dinner" },
    { base: "WATCH", type: "regular", third: "watches", ing: "watching", past: "watched", pp: "watched", meaning: "menonton", sampleObj: "a movie" },
    { base: "PLAY", type: "regular", third: "plays", ing: "playing", past: "played", pp: "played", meaning: "bermain", sampleObj: "the guitar" },
    { base: "BUY", type: "irregular", third: "buys", ing: "buying", past: "bought", pp: "bought", meaning: "membeli", sampleObj: "fresh fruit" },
    { base: "VISIT", type: "regular", third: "visits", ing: "visiting", past: "visited", pp: "visited", meaning: "mengunjungi", sampleObj: "grandma" },
    { base: "CLEAN", type: "regular", third: "cleans", ing: "cleaning", past: "cleaned", pp: "cleaned", meaning: "membersihkan", sampleObj: "the bedroom" },
    { base: "OPEN", type: "regular", third: "opens", ing: "opening", past: "opened", pp: "opened", meaning: "membuka", sampleObj: "the window" },
    { base: "CLOSE", type: "regular", third: "closes", ing: "closing", past: "closed", pp: "closed", meaning: "menutup", sampleObj: "the door" },
    { base: "WALK", type: "regular", third: "walks", ing: "walking", past: "walked", pp: "walked", meaning: "berjalan", sampleObj: "in the park" },
    { base: "WASH", type: "regular", third: "washes", ing: "washing", past: "washed", pp: "washed", meaning: "mencuci", sampleObj: "the dishes" },
    { base: "FIX", type: "regular", third: "fixes", ing: "fixing", past: "fixed", pp: "fixed", meaning: "memperbaiki", sampleObj: "the bicycle" },
    { base: "CALL", type: "regular", third: "calls", ing: "calling", past: "called", pp: "called", meaning: "menelepon", sampleObj: "my parents" },
    { base: "DANCE", type: "regular", third: "dances", ing: "dancing", past: "danced", pp: "danced", meaning: "menari", sampleObj: "on the stage" },
    { base: "STOP", type: "regular", third: "stops", ing: "stopping", past: "stopped", pp: "stopped", meaning: "menghentikan", sampleObj: "the car" },
    { base: "EAT", type: "irregular", third: "eats", ing: "eating", past: "ate", pp: "eaten", meaning: "makan", sampleObj: "fried rice" },
    { base: "GO", type: "irregular", third: "goes", ing: "going", past: "went", pp: "gone", meaning: "pergi", sampleObj: "to the market" },
    { base: "SEE", type: "irregular", third: "sees", ing: "seeing", past: "saw", pp: "seen", meaning: "melihat", sampleObj: "a rainbow" },
    { base: "TAKE", type: "irregular", third: "takes", ing: "taking", past: "took", pp: "taken", meaning: "mengambil", sampleObj: "a photo" },
    { base: "SWIM", type: "irregular", third: "swims", ing: "swimming", past: "swam", pp: "swum", meaning: "berenang", sampleObj: "in the pool" },
    { base: "RUN", type: "irregular", third: "runs", ing: "running", past: "ran", pp: "run", meaning: "berlari", sampleObj: "every morning" },
    { base: "SLEEP", type: "irregular", third: "sleeps", ing: "sleeping", past: "slept", pp: "slept", meaning: "tidur", sampleObj: "early" },
    { base: "FIND", type: "irregular", third: "finds", ing: "finding", past: "found", pp: "found", meaning: "menemukan", sampleObj: "the lost keys" },
    { base: "DRIVE", type: "irregular", third: "drives", ing: "driving", past: "drove", pp: "driven", meaning: "mengemudi", sampleObj: "a new car" },
    { base: "SING", type: "irregular", third: "sings", ing: "singing", past: "sang", pp: "sung", meaning: "bernyanyi", sampleObj: "a pop song" },
    { base: "BREAK", type: "irregular", third: "breaks", ing: "breaking", past: "broke", pp: "broken", meaning: "memecahkan", sampleObj: "the glass" },
    { base: "CHOOSE", type: "irregular", third: "chooses", ing: "choosing", past: "chose", pp: "chosen", meaning: "memilih", sampleObj: "the blue shirt" },
    { base: "WAKE", type: "irregular", third: "wakes", ing: "waking", past: "woke", pp: "woken", meaning: "bangun", sampleObj: "up at 6 AM" },
    { base: "WEAR", type: "irregular", third: "wears", ing: "wearing", past: "wore", pp: "worn", meaning: "memakai", sampleObj: "a jacket" },
    { base: "SPEND", type: "irregular", third: "spends", ing: "spending", past: "spent", pp: "spent", meaning: "menghabiskan", sampleObj: "time with family" },
    { base: "SAVE", type: "regular", third: "saves", ing: "saving", past: "saved", pp: "saved", meaning: "menabung / menyimpan", sampleObj: "some money" },
    { base: "RELAX", type: "regular", third: "relaxes", ing: "relaxing", past: "relaxed", pp: "relaxed", meaning: "bersantai", sampleObj: "on the weekend" },
    { base: "PACK", type: "regular", third: "packs", ing: "packing", past: "packed", pp: "packed", meaning: "mengemas barang", sampleObj: "a suitcase" },
    { base: "UNPACK", type: "regular", third: "unpacks", ing: "unpacking", past: "unpacked", pp: "unpacked", meaning: "membongkar barang", sampleObj: "the travel bag" },
    { base: "BORROW", type: "regular", third: "borrows", ing: "borrowing", past: "borrowed", pp: "borrowed", meaning: "meminjam", sampleObj: "a pen" },
    { base: "LEND", type: "irregular", third: "lends", ing: "lending", past: "lent", pp: "lent", meaning: "meminjamkan", sampleObj: "an umbrella" },
    { base: "CHARGE", type: "regular", third: "charges", ing: "charging", past: "charged", pp: "charged", meaning: "mengisi daya", sampleObj: "the smartphone" },
    // Phrasal Verbs (Daily Life)
    { base: "TURN ON", type: "regular", third: "turns on", ing: "turning on", past: "turned on", pp: "turned on", meaning: "menyalakan", sampleObj: "the air conditioner" },
    { base: "TURN OFF", type: "regular", third: "turns off", ing: "turning off", past: "turned off", pp: "turned off", meaning: "mematikan", sampleObj: "the lights" },
    { base: "LOOK FOR", type: "regular", third: "looks for", ing: "looking for", past: "looked for", pp: "looked for", meaning: "mencari", sampleObj: "a parking spot" },

    // ==========================================
    // 2. SCHOOL & ACADEMIC (Sekolah & Kampus)
    // ==========================================
    { base: "READ", type: "irregular", third: "reads", ing: "reading", past: "read", pp: "read", meaning: "membaca", sampleObj: "a textbook" },
    { base: "WRITE", type: "irregular", third: "writes", ing: "writing", past: "wrote", pp: "written", meaning: "menulis", sampleObj: "an essay" },
    { base: "STUDY", type: "regular", third: "studies", ing: "studying", past: "studied", pp: "studied", meaning: "belajar", sampleObj: "English" },
    { base: "LISTEN", type: "regular", third: "listens", ing: "listening", past: "listened", pp: "listened", meaning: "mendengarkan", sampleObj: "to the teacher" },
    { base: "PAINT", type: "regular", third: "paints", ing: "painting", past: "painted", pp: "painted", meaning: "melukis", sampleObj: "a landscape" },
    { base: "LEARN", type: "regular", third: "learns", ing: "learning", past: "learned", pp: "learned", meaning: "mempelajari", sampleObj: "new vocabulary" },
    { base: "TEACH", type: "irregular", third: "teaches", ing: "teaching", past: "taught", pp: "taught", meaning: "mengajar", sampleObj: "mathematics" },
    { base: "EXPLAIN", type: "regular", third: "explains", ing: "explaining", past: "explained", pp: "explained", meaning: "menjelaskan", sampleObj: "the grammar rule" },
    { base: "DISCUSS", type: "regular", third: "discusses", ing: "discussing", past: "discussed", pp: "discussed", meaning: "mendiskusikan", sampleObj: "the group project" },
    { base: "SUBMIT", type: "regular", third: "submits", ing: "submitting", past: "submitted", pp: "submitted", meaning: "mengumpulkan (tugas)", sampleObj: "the assignment" },
    { base: "PRESENT", type: "regular", third: "presents", ing: "presenting", past: "presented", pp: "presented", meaning: "mempresentasikan", sampleObj: "the slides" },
    { base: "UNDERSTAND", type: "irregular", third: "understands", ing: "understanding", past: "understood", pp: "understood", meaning: "memahami", sampleObj: "the lesson" },
    { base: "FORGET", type: "irregular", third: "forgets", ing: "forgetting", past: "forgot", pp: "forgotten", meaning: "melupakan", sampleObj: "the formula" },
    { base: "DRAW", type: "irregular", third: "draws", ing: "drawing", past: "drew", pp: "drawn", meaning: "menggambar", sampleObj: "a diagram" },
    { base: "MEMORIZE", type: "regular", third: "memorizes", ing: "memorizing", past: "memorized", pp: "memorized", meaning: "menghafal", sampleObj: "irregular verbs" },
    { base: "ANSWER", type: "regular", third: "answers", ing: "answering", past: "answered", pp: "answered", meaning: "menjawab", sampleObj: "the exam questions" },
    { base: "ASK", type: "regular", third: "asks", ing: "asking", past: "asked", pp: "asked", meaning: "bertanya", sampleObj: "a question" },
    { base: "CALCULATE", type: "regular", third: "calculates", ing: "calculating", past: "calculated", pp: "calculated", meaning: "menghitung", sampleObj: "the total score" },
    { base: "COMPARE", type: "regular", third: "compares", ing: "comparing", past: "compared", pp: "compared", meaning: "membandingkan", sampleObj: "two research articles" },
    { base: "SUMMARIZE", type: "regular", third: "summarizes", ing: "summarizing", past: "summarized", pp: "summarized", meaning: "meringkas", sampleObj: "the chapter" },
    { base: "PRACTICE", type: "regular", third: "practices", ing: "practicing", past: "practiced", pp: "practiced", meaning: "berlatih", sampleObj: "English speaking" },
    { base: "REVIEW", type: "regular", third: "reviews", ing: "reviewing", past: "reviewed", pp: "reviewed", meaning: "mengulas / mengulang", sampleObj: "the notes" },
    { base: "PASS", type: "regular", third: "passes", ing: "passing", past: "passed", pp: "passed", meaning: "lulus", sampleObj: "the final exam" },
    { base: "GRADUATE", type: "regular", third: "graduates", ing: "graduating", past: "graduated", pp: "graduated", meaning: "lulus / wisuda", sampleObj: "from university" },

    // ==========================================
    // 3. HOSPITALITY, FRONT OFFICE, HOUSEKEEPING, KITCHEN, BAR & RESTAURANT
    // ==========================================
    { base: "TRAVEL", type: "regular", third: "travels", ing: "traveling", past: "traveled", pp: "traveled", meaning: "bepergian", sampleObj: "to Bali" },
    { base: "HELP", type: "regular", third: "helps", ing: "helping", past: "helped", pp: "helped", meaning: "membantu", sampleObj: "the guests" },
    { base: "WORK", type: "regular", third: "works", ing: "working", past: "worked", pp: "worked", meaning: "bekerja", sampleObj: "the morning shift" },
    { base: "CARRY", type: "regular", third: "carries", ing: "carrying", past: "carried", pp: "carried", meaning: "membawa", sampleObj: "the luggage" },
    { base: "GIVE", type: "irregular", third: "gives", ing: "giving", past: "gave", pp: "given", meaning: "memberi", sampleObj: "a welcome drink" },
    { base: "MAKE", type: "irregular", third: "makes", ing: "making", past: "made", pp: "made", meaning: "membuat / merapikan", sampleObj: "the bed" },
    { base: "SPEAK", type: "irregular", third: "speaks", ing: "speaking", past: "spoke", pp: "spoken", meaning: "berbicara", sampleObj: "politely to guests" },
    { base: "SEND", type: "irregular", third: "sends", ing: "sending", past: "sent", pp: "sent", meaning: "mengirim", sampleObj: "booking confirmation" },
    { base: "WELCOME", type: "regular", third: "welcomes", ing: "welcoming", past: "welcomed", pp: "welcomed", meaning: "menyambut", sampleObj: "new arrivals" },
    { base: "SERVE", type: "regular", third: "serves", ing: "serving", past: "served", pp: "served", meaning: "melayani / menyajikan", sampleObj: "breakfast" },
    { base: "BOOK", type: "regular", third: "books", ing: "booking", past: "booked", pp: "booked", meaning: "memesan", sampleObj: "a deluxe room" },
    { base: "PREPARE", type: "regular", third: "prepares", ing: "preparing", past: "prepared", pp: "prepared", meaning: "menyiapkan", sampleObj: "the dining table" },
    { base: "CHECK", type: "regular", third: "checks", ing: "checking", past: "checked", pp: "checked", meaning: "memeriksa", sampleObj: "the room availability" },
    { base: "ASSIST", type: "regular", third: "assists", ing: "assisting", past: "assisted", pp: "assisted", meaning: "mendampingi / membantu", sampleObj: "international tourists" },
    { base: "RECOMMEND", type: "regular", third: "recommends", ing: "recommending", past: "recommended", pp: "recommended", meaning: "merekomendasikan", sampleObj: "local dishes" },
    { base: "ARRANGE", type: "regular", third: "arranges", ing: "arranging", past: "arranged", pp: "arranged", meaning: "mengatur", sampleObj: "airport pickup" },
    { base: "CONFIRM", type: "regular", third: "confirms", ing: "confirming", past: "confirmed", pp: "confirmed", meaning: "mengonfirmasi", sampleObj: "the reservation" },
    { base: "HANDLE", type: "regular", third: "handles", ing: "handling", past: "handled", pp: "handled", meaning: "menangani", sampleObj: "a guest complaint" },
    { base: "BRING", type: "irregular", third: "brings", ing: "bringing", past: "brought", pp: "brought", meaning: "membawakan", sampleObj: "extra towels" },
    { base: "KEEP", type: "irregular", third: "keeps", ing: "keeping", past: "kept", pp: "kept", meaning: "menjaga", sampleObj: "the lobby clean" },
    { base: "PAY", type: "irregular", third: "pays", ing: "paying", past: "paid", pp: "paid", meaning: "membayar", sampleObj: "the bill" },
    { base: "MEET", type: "irregular", third: "meets", ing: "meeting", past: "met", pp: "met", meaning: "menemui", sampleObj: "the VIP guest" },
    // Front Office & Housekeeping
    { base: "GREET", type: "regular", third: "greets", ing: "greeting", past: "greeted", pp: "greeted", meaning: "menyapa", sampleObj: "the guests at arrival" },
    { base: "MOP", type: "regular", third: "mops", ing: "mopping", past: "mopped", pp: "mopped", meaning: "mengepel", sampleObj: "the corridor floor" },
    { base: "VACUUM", type: "regular", third: "vacuums", ing: "vacuuming", past: "vacuumed", pp: "vacuumed", meaning: "menyedot debu", sampleObj: "the room carpet" },
    { base: "IRON", type: "regular", third: "irons", ing: "ironing", past: "ironed", pp: "ironed", meaning: "menyetrika", sampleObj: "the uniform shirt" },
    { base: "FOLD", type: "regular", third: "folds", ing: "folding", past: "folded", pp: "folded", meaning: "melipat", sampleObj: "clean towels" },
    { base: "REPLACE", type: "regular", third: "replaces", ing: "replacing", past: "replaced", pp: "replaced", meaning: "mengganti", sampleObj: "the toiletries" },
    { base: "REPORT", type: "regular", third: "reports", ing: "reporting", past: "reported", pp: "reported", meaning: "melaporkan", sampleObj: "a maintenance issue" },
    { base: "DELIVER", type: "regular", third: "delivers", ing: "delivering", past: "delivered", pp: "delivered", meaning: "mengantarkan", sampleObj: "room service" },
    // Kitchen: Food Prep & Cooking
    { base: "CHOP", type: "regular", third: "chops", ing: "chopping", past: "chopped", pp: "chopped", meaning: "mencincang / memotong", sampleObj: "fresh onions" },
    { base: "SLICE", type: "regular", third: "slices", ing: "slicing", past: "sliced", pp: "sliced", meaning: "mengiris tipis", sampleObj: "the tomatoes" },
    { base: "PEEL", type: "regular", third: "peels", ing: "peeling", past: "peeled", pp: "peeled", meaning: "mengupas", sampleObj: "the potatoes" },
    { base: "GRATE", type: "regular", third: "grates", ing: "grating", past: "grated", pp: "grated", meaning: "memarut", sampleObj: "cheddar cheese" },
    { base: "STIR", type: "regular", third: "stirs", ing: "stirring", past: "stirred", pp: "stirred", meaning: "mengaduk", sampleObj: "the soup" },
    { base: "BOIL", type: "regular", third: "boils", ing: "boiling", past: "boiled", pp: "boiled", meaning: "merebus", sampleObj: "the pasta" },
    { base: "FRY", type: "regular", third: "fries", ing: "frying", past: "fried", pp: "fried", meaning: "menggoreng", sampleObj: "the chicken" },
    { base: "BAKE", type: "regular", third: "bakes", ing: "baking", past: "baked", pp: "baked", meaning: "memanggang (oven)", sampleObj: "chocolate cookies" },
    { base: "GRILL", type: "regular", third: "grills", ing: "grilling", past: "grilled", pp: "grilled", meaning: "membakar / memanggang", sampleObj: "the salmon" },
    { base: "MARINATE", type: "regular", third: "marinates", ing: "marinating", past: "marinated", pp: "marinated", meaning: "memarinasi / membumbui", sampleObj: "the beef" },
    { base: "TASTE", type: "regular", third: "tastes", ing: "tasting", past: "tasted", pp: "tasted", meaning: "mencicipi", sampleObj: "the sauce" },
    { base: "PLATE", type: "regular", third: "plates", ing: "plating", past: "plated", pp: "plated", meaning: "menata makanan di piring", sampleObj: "the main course" },
    // Bar & Restaurant: Drinks & Dining Service
    { base: "POUR", type: "regular", third: "pours", ing: "pouring", past: "poured", pp: "poured", meaning: "menuangkan", sampleObj: "sparkling water" },
    { base: "SHAKE", type: "irregular", third: "shakes", ing: "shaking", past: "shook", pp: "shaken", meaning: "mengocok (minuman)", sampleObj: "the cocktail" },
    { base: "BLEND", type: "regular", third: "blends", ing: "blending", past: "blended", pp: "blended", meaning: "memblender / mencampur", sampleObj: "the smoothie" },
    { base: "GARNISH", type: "regular", third: "garnishes", ing: "garnishing", past: "garnished", pp: "garnished", meaning: "menghias hidangan/minuman", sampleObj: "with a lime wedge" },
    { base: "CLEAR", type: "regular", third: "clears", ing: "clearing", past: "cleared", pp: "cleared", meaning: "membersihkan meja makan", sampleObj: "the used plates" },
    { base: "REFILL", type: "regular", third: "refills", ing: "refilling", past: "refilled", pp: "refilled", meaning: "mengisi ulang", sampleObj: "the coffee cup" },
    { base: "ORDER", type: "regular", third: "orders", ing: "ordering", past: "ordered", pp: "ordered", meaning: "memesan / mencatat pesanan", sampleObj: "appetizers" },
    { base: "SETTLE", type: "regular", third: "settles", ing: "settling", past: "settled", pp: "settled", meaning: "menyelesaikan pembayaran", sampleObj: "the restaurant bill" },
    // Phrasal Verbs (Hospitality)
    { base: "PICK UP", type: "regular", third: "picks up", ing: "picking up", past: "picked up", pp: "picked up", meaning: "menjemput / mengambil", sampleObj: "the guest at the airport" },
    { base: "CLEAN UP", type: "regular", third: "cleans up", ing: "cleaning up", past: "cleaned up", pp: "cleaned up", meaning: "membersihkan / membereskan", sampleObj: "the dining area" },
    { base: "SET UP", type: "irregular", third: "sets up", ing: "setting up", past: "set up", pp: "set up", meaning: "menyiapkan / menata", sampleObj: "the banquet tables" },

    // ==========================================
    // 4. TAMBAHAN 23 KATA KERJA BARU (TOTAL = 140)
    // ==========================================
    { base: "BEGIN", type: "irregular", third: "begins", ing: "beginning", past: "began", pp: "begun", meaning: "memulai", sampleObj: "the morning briefing" },
    { base: "FINISH", type: "regular", third: "finishes", ing: "finishing", past: "finished", pp: "finished", meaning: "menyelesaikan", sampleObj: "the task" },
    { base: "WAIT", type: "regular", third: "waits", ing: "waiting", past: "waited", pp: "waited", meaning: "menunggu", sampleObj: "for the shuttle" },
    { base: "ARRIVE", type: "regular", third: "arrives", ing: "arriving", past: "arrived", pp: "arrived", meaning: "tiba / datang", sampleObj: "on time" },
    { base: "LEAVE", type: "irregular", third: "leaves", ing: "leaving", past: "left", pp: "left", meaning: "meninggalkan / berangkat", sampleObj: "the hotel" },
    { base: "STAY", type: "regular", third: "stays", ing: "staying", past: "stayed", pp: "stayed", meaning: "menginap / tinggal", sampleObj: "for three nights" },
    { base: "INVITE", type: "regular", third: "invites", ing: "inviting", past: "invited", pp: "invited", meaning: "mengundang", sampleObj: "the guests" },
    { base: "ACCEPT", type: "regular", third: "accepts", ing: "accepting", past: "accepted", pp: "accepted", meaning: "menerima", sampleObj: "the payment" },
    { base: "CANCEL", type: "regular", third: "cancels", ing: "canceling", past: "canceled", pp: "canceled", meaning: "membatalkan", sampleObj: "the booking" },
    { base: "CHANGE", type: "regular", third: "changes", ing: "changing", past: "changed", pp: "changed", meaning: "mengubah / mengganti", sampleObj: "the bed sheets" },
    { base: "STORE", type: "regular", third: "stores", ing: "storing", past: "stored", pp: "stored", meaning: "menyimpan", sampleObj: "ingredients in the fridge" },
    { base: "WEIGH", type: "regular", third: "weighs", ing: "weighing", past: "weighed", pp: "weighed", meaning: "menimbang", sampleObj: "the flour" },
    { base: "MEASURE", type: "regular", third: "measures", ing: "measuring", past: "measured", pp: "measured", meaning: "mengukur / menakar", sampleObj: "the syrup" },
    { base: "ROAST", type: "regular", third: "roasts", ing: "roasting", past: "roasted", pp: "roasted", meaning: "memanggang (utuh/kering)", sampleObj: "the coffee beans" },
    { base: "STEAM", type: "regular", third: "steams", ing: "steaming", past: "steamed", pp: "steamed", meaning: "mengukus", sampleObj: "the vegetables" },
    { base: "WHISK", type: "regular", third: "whisks", ing: "whisking", past: "whisked", pp: "whisked", meaning: "mengocok (dengan whisk)", sampleObj: "the eggs" },
    { base: "SERVE UP", type: "regular", third: "serves up", ing: "serving up", past: "served up", pp: "served up", meaning: "menghidangkan", sampleObj: "hot meals" },
    { base: "NOTE", type: "regular", third: "notes", ing: "noting", past: "noted", pp: "noted", meaning: "mencatat", sampleObj: "guest preferences" },
    { base: "SOLVE", type: "regular", third: "solves", ing: "solving", past: "solved", pp: "solved", meaning: "memecahkan / menyelesaikan", sampleObj: "the problem" },
    { base: "CHECK IN", type: "regular", third: "checks in", ing: "checking in", past: "checked in", pp: "checked in", meaning: "mendaftar masuk / check-in", sampleObj: "at the front desk" },
    { base: "CHECK OUT", type: "regular", third: "checks out", ing: "checking out", past: "checked out", pp: "checked out", meaning: "mendaftar keluar / check-out", sampleObj: "before noon" },
    { base: "FILL OUT", type: "regular", third: "fills out", ing: "filling out", past: "filled out", pp: "filled out", meaning: "mengisi (formulir)", sampleObj: "the registration form" },
    { base: "PUT AWAY", type: "irregular", third: "puts away", ing: "putting away", past: "put away", pp: "put away", meaning: "merapikan / menyimpan kembali", sampleObj: "the kitchen utensils" }
];

// Helper aman untuk membaca metadata verb (termasuk jika ada properti baru di masa depan)
function getVerbMetadata(verbObj) {
    if (!verbObj || typeof verbObj !== "object") return null;
    const rawType = (verbObj.type || "").toLowerCase();
    if (rawType === "irregular") {
        return {
            type: "irregular",
            label: "Irregular Verb",
            shortTip: "Bentuk V2/V3 berubah",
            badgeClass: "bg-amber-100 border-amber-300 text-amber-900"
        };
    }
    if (rawType === "regular") {
        return {
            type: "regular",
            label: "Regular Verb",
            shortTip: "Bentuk V2/V3 +ed",
            badgeClass: "bg-sky-100 border-sky-300 text-sky-900"
        };
    }
    return null;
}

const SINGULAR_ANCHORS = [
    // --- DATA AWAL ---
    { text: "HE" },
    { text: "SHE" },
    { text: "MY BROTHER" },
    { text: "THE TEACHER" },
    { text: "SARAH" },

    // --- NAMA INDONESIA UMUM & LOKAL ---
    { text: "BUDI" },
    { text: "SITI" },
    { text: "RAMA" },
    { text: "AYU" },
    { text: "DIMAS" },
    { text: "NISA" },
    { text: "BAGAS" },
    { text: "PUTRI" },
    { text: "FARHAN" },
    { text: "MELANI" },

    // --- NAMA INTERNASIONAL / GLOBAL ---
    { text: "LEO" },
    { text: "MAYA" },
    { text: "NOAH" },
    { text: "CLAIRE" },
    { text: "LIAM" },
    { text: "HANNAH" },
    { text: "ETHAN" },
    { text: "CHLOE" },
    { text: "DAVID" },
    { text: "SOPHIA" },

    // --- NAMA DENGAN GELAR / SAPAAN (COCOK UNTUK SEKOLAH & HOSPITALITY) ---
    { text: "MR. ANDI" },
    { text: "MS. PUTRI" },
    { text: "MRS. WIJAYA" },
    { text: "MR. JOHNSON" },
    { text: "MS. CLAIRE" },
    { text: "CHEF REZA" },
    { text: "COACH DANI" },
    { text: "DR. SARI" },

    // --- KELUARGA, TEMAN & PERAN HARIAN ---
    { text: "MY SISTER" },
    { text: "MY MOTHER" },
    { text: "MY FATHER" },
    { text: "MY FRIEND" },
    { text: "THE DRIVER" },
    { text: "A NEIGHBOR" },
    { text: "MY COUSIN" },
    { text: "THE DOCTOR" },

    // --- SEKOLAH & AKADEMIK ---
    { text: "THE STUDENT" },
    { text: "THE PRINCIPAL" },
    { text: "MY CLASSMATE" },
    { text: "THE LECTURER" },

    // --- HOSPITALITY, KITCHEN, BAR & RESTAURANT ---
    { text: "THE CHEF" },
    { text: "THE WAITER" },
    { text: "THE WAITRESS" },
    { text: "THE BARTENDER" },
    { text: "THE BARISTA" },
    { text: "THE RECEPTIONIST" },
    { text: "THE HOUSEKEEPER" },
    { text: "THE GUEST" },
    { text: "THE MANAGER" },
    { text: "THE BELLBOY" }
];

const WORLD_TIME_BRIDGES = {
    // 1. Habit / Routine / General Truth (Simple Present)
    1: [
        "ALWAYS",
        "USUALLY",
        "EVERY MORNING",
        "ON WEEKENDS",
        "OFTEN",
        "SOMETIMES",
        "RARELY",
        "NEVER",
        "EVERY DAY",
        "ON WEEKDAYS",
        "AFTER SCHOOL",
        "DURING THE MORNING SHIFT",
        "EVERY EVENING",
        "AT BREAKFAST TIME",
        "ONCE A WEEK",
        "TWICE A MONTH",
        "EVERY SINGLE DAY",
        "AT NIGHT",
        "IN THE MORNING",
        "AFTER WORK",
        "BEFORE CLASS",
        "DURING THE WEEKEND RUSH",
        "EVERY TUESDAY",
        "ON SUNDAY MORNINGS",
        "AT NOON",
        "AT MIDNIGHT",
        "EVERY OTHER DAY",
        "FROM TIME TO TIME",
        "IN GENERAL",
        "BEFORE BREAKFAST",
        "AFTER DINNER",
        "DURING PEAK HOURS"
    ],

    // 2. Happening Now / Temporary Situation (Present Continuous)
    2: [
        "RIGHT NOW",
        "AT THE MOMENT",
        "CURRENTLY",
        "TODAY",
        "THIS MORNING",
        "THIS AFTERNOON",
        "THIS EVENING",
        "AT THIS VERY SECOND",
        "WHILE THE GUEST IS WAITING",
        "DURING RUSH HOUR",
        "THIS WEEK",
        "RIGHT NOW IN THE KITCHEN",
        "AS WE SPEAK",
        "RIGHT NOW AT THE FRONT DESK",
        "THIS VERY MINUTE",
        "WHILE THE CHEF IS COOKING",
        "WHILE THE STUDENTS ARE WORKING",
        "THESE DAYS",
        "AT THIS HOUR",
        "RIGHT NOW ON DUTY",
        "THIS AFTERNOON AT WORK",
        "WHILE WE ARE TALKING",
        "WHILE THE GUESTS ARE CHECKING IN",
        "FOR THE TIME BEING",
        "RIGHT NOW IN THE DINING ROOM",
        "DURING THIS CLASS"
    ],

    // 3. Completed Past Events (Simple Past)
    3: [
        "YESTERDAY",
        "LAST NIGHT",
        "TWO DAYS AGO",
        "LAST WEEK",
        "YESTERDAY MORNING",
        "YESTERDAY AFTERNOON",
        "LAST MONTH",
        "LAST YEAR",
        "AN HOUR AGO",
        "EARLIER TODAY",
        "DURING THE LAST SHIFT",
        "BEFORE CLASS STARTED",
        "ON MONDAY",
        "THREE WEEKS AGO",
        "LAST SUMMER",
        "YESTERDAY EVENING",
        "FIVE MINUTES AGO",
        "WHEN THE GUEST ARRIVED",
        "AFTER THE MEETING ENDED",
        "LAST SUNDAY",
        "TEN MINUTES AGO",
        "LAST MONTH'S TRAINING",
        "YESTERDAY AFTERNOON AT 3 PM",
        "EARLIER THIS WEEK",
        "THE DAY BEFORE YESTERDAY",
        "WHEN THE SHIFT STARTED",
        "BEFORE THE CLASS ENDED",
        "LAST NEW YEAR"
    ],

    // 4. Future / Plan / Prediction (Future)
    4: [
        "TOMORROW",
        "NEXT WEEK",
        "SOON",
        "TONIGHT",
        "TOMORROW MORNING",
        "TOMORROW AFTERNOON",
        "TOMORROW NIGHT",
        "NEXT MONTH",
        "NEXT YEAR",
        "LATER TODAY",
        "THIS WEEKEND",
        "IN A FEW MINUTES",
        "BEFORE CHECK-OUT TIME",
        "NEXT FRIDAY",
        "THIS AFTERNOON",
        "BY TOMORROW MORNING",
        "ON YOUR NEXT VISIT",
        "BEFORE THE SHIFT ENDS",
        "SOONER OR LATER",
        "LATER THIS EVENING",
        "NEXT MONDAY",
        "THIS COMING WEEKEND",
        "BY THE END OF THE DAY",
        "TOMORROW EVENING",
        "IN TWO WEEKS",
        "WHEN THE GUEST ARRIVES",
        "BEFORE THE RESTAURANT OPENS",
        "NEXT SEMESTER"
    ],

    // 5. Experience / Result / Duration Up to Now (Present Perfect)
    5: [
        "ALREADY",
        "JUST",
        "FOR TWO YEARS",
        "SINCE MONDAY",
        "YET",
        "SO FAR",
        "LATELY",
        "RECENTLY",
        "EVER",
        "NEVER BEFORE",
        "FOR THREE HOURS",
        "SINCE 7 AM",
        "ALL MORNING",
        "THIS SEMESTER",
        "FOR FIVE YEARS",
        "SINCE LAST MONTH",
        "SINCE THIS MORNING",
        "UP UNTIL NOW",
        "AT LEAST THREE TIMES",
        "IN THE LAST FEW DAYS",
        "FOR OVER AN HOUR",
        "FOR TEN YEARS",
        "SINCE LAST WEEK",
        "SINCE THIS AFTERNOON",
        "ALL DAY LONG",
        "SEVERAL TIMES ALREADY",
        "SO FAR THIS MONTH",
        "SINCE GRADUATION",
        "FOR A LONG TIME"
    ],

    // 6. Hypothetical / Unreal Condition (Second Conditional)
    6: [
        "IF I HAD TIME",
        "IF I WERE YOU",
        "IF SHE KNEW",
        "IF WE LIVED THERE",
        "IF HE HAD MORE EXPERIENCE",
        "IF THEY ARRIVED EARLY",
        "IF I SPOKE FLUENT ENGLISH",
        "IF WE HAD EXTRA ROOMS",
        "IF SHE WERE HERE",
        "IF I WERE THE MANAGER",
        "IF IT DIDN'T RAIN",
        "IF WE FINISHED EARLY",
        "IF I HAD MORE TIME TODAY",
        "IF THEY WERE HERE NOW",
        "IF WE BOOKED EARLIER",
        "IF SHE SPOKE JAPANESE",
        "IF THE KITCHEN HAD MORE STAFF",
        "IF I DIDN'T HAVE CLASS",
        "IF HE KNEW THE ANSWER",
        "IF I HAD A CAR",
        "IF SHE WERE AVAILABLE",
        "IF WE ARRIVED ON TIME",
        "IF HE WORKED NIGHT SHIFTS",
        "IF THEY KNEW THE RECIPE",
        "IF I HAD MORE REST",
        "IF WE WERE AT THE BEACH",
        "IF SHE DIDN'T FORGET"
    ]
};

const FORBIDDEN_WORDS = [
    // --- DATA AWAL ---
    "VERY",
    "GOOD",
    "ALWAYS",
    "THING",

    // --- KATA SIFAT & KETERANGAN GENERIK / LEMAH ---
    "BAD",
    "NICE",
    "GREAT",
    "FINE",
    "OKAY",
    "REALLY",
    "SO",
    "QUITE",
    "PRETTY",
    "A LOT",
    "LOTS",
    "MANY",
    "MUCH",
    "SOME",
    "ANY",

    // --- KATA BENDA SAMAR / PLACEHOLDER ---
    "STUFF",
    "THINGS",
    "SOMETHING",
    "ANYTHING",
    "EVERYTHING",
    "NOTHING",
    "PLACE",
    "SOMEWHERE",
    "PEOPLE",
    "PERSON",

    // --- KATA KERJA TERLALU UMUM (BISA DIGANTI LEBIH SPESIFIK) ---
    "DO",
    "DOES",
    "DID",
    "DONE",
    "GET",
    "GOT",
    "GOTTEN",
    "PUT",
    "HAVE",
    "HAS",
    "HAD",

    // --- KATA WAKTU / FREKUENSI MUTLAK ---
    "NEVER",
    "EVERYTIME",
    "EVERY TIME",
    "SOMETIMES",
    "OFTEN",

    // --- KATA KURANG PROFESIONAL / SLANG (UNTUK SEKOLAH & HOSPITALITY) ---
    "KINDA",
    "SORTA",
    "GONNA",
    "WANNA",
    "GOTTA",
    "YEAH",
    "YEA",
    "NOPE",
    "ASAP",
    "IDK"
];

const WORLD_CONFIGS = [
    {
        id: 1,
        shortTitle: "Simple Present",
        badge: "WORLD 1 • KEBIASAAN & FAKTA",
        title: "Simple Present Tense",
        desc: "Tenses paling dasar buat ngobrolin rutinitas sehari-hari atau fakta umum. Kuncinya cuma mainin akhiran -s/-es dan pasangan do/does.",
        bossName: "The Habit Keeper",
        bossDesc: "Penjaga rutinitas waktu! Tumbangkan 240 HP-nya dengan ngerakit kalimat (+), (-), dan (?) yang pas.",
        sampleTime: "every morning",
        forms: {
            posSubj: "I / You / We / They",
            posVerb: "Verb 1 (Asli)",
            posTime: "Every day",
            singSubj: "He / She / Nama Orang",
            singVerb: "Verb (-s / -es)",
            negAux: "don't / doesn't",
            negVerb: "Verb 1 Polos",
            qAux: "Do / Does",
            qVerb: "Verb 1 + ?",
            formulaSummary: "S + V1 (-s/-es) | S + don't/doesn't + V1 | Do/Does + S + V1?",
            whenPos: "Dipakai buat cerita kebiasaan yang diulang-ulang atau fakta yang memang begitu adanya. Kalau subjeknya I/You/We/They, kata kerjanya biarin polos (Verb 1).",
            whenSing: "Kalau subjeknya cuma satu orang (He, She, atau nama), kata kerjanya manja—minta ditambahin akhiran -s atau -es di kalimat positif.",
            whenNeg: "Mau bilang 'nggak'? Tinggal selipin don't atau doesn't. Ingat, begitu ada doesn't, akhiran -s di kata kerja langsung hilang (balik ke Verb 1 polos).",
            whenQ: "Bikin kalimat tanya gampang: lempar aja Do atau Does ke paling depan, baru lanjut subjek dan kata kerja polos (Verb 1)."
        },
        buildExample(verb, mode, anchor, bridge) {
            const b = verb.base.toLowerCase();
            const t = verb.third.toLowerCase();
            if (mode === "negative") return `She doesn't ${b} ${verb.sampleObj} on Sundays.`;
            if (mode === "question") return `Does he ${b} ${verb.sampleObj} every morning?`;
            if (anchor) {
                const s = anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase();
                return `${s} ${t} ${verb.sampleObj} every day.`;
            }
            if (bridge) {
                const br = bridge.toLowerCase();
                return br.includes("every") || br.includes("on")
                    ? `I ${b} ${verb.sampleObj} ${br}.`
                    : `I ${br} ${b} ${verb.sampleObj}.`;
            }
            return `I ${b} ${verb.sampleObj} every morning.`;
        },
        buildBadExample(verb, mode, anchor) {
            const b = verb.base.toLowerCase();
            const t = verb.third.toLowerCase();
            if (mode === "negative") return `She doesn't ${t} ${verb.sampleObj}.`;
            if (mode === "question") return `Does he ${t} ${verb.sampleObj}?`;
            if (anchor) return `${anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase()} ${b} ${verb.sampleObj} every day.`;
            return `I ${b} ${verb.sampleObj} yesterday.`;
        }
    },
    {
        id: 2,
        shortTitle: "Present Continuous",
        badge: "WORLD 2 • SEDANG BERLANGSUNG",
        title: "Present Continuous Tense",
        desc: "Buat nyeritain hal yang lagi kejadian persis detik ini. Rumus wajibnya: pasangin to be (am/is/are) sama kata kerja -ing.",
        bossName: "The Moment Weaver",
        bossDesc: "Pengendali detik saat ini! Jangan sampai lupa pasangin am/is/are + Verb-ing buat ngalahin 240 HP-nya.",
        sampleTime: "right now",
        forms: {
            posSubj: "I / You / We / They",
            posVerb: "am / are + Verb-ing",
            posTime: "Right now",
            singSubj: "He / She / Nama Orang",
            singVerb: "is + Verb-ing",
            negAux: "am not / isn't / aren't",
            negVerb: "Verb-ing",
            qAux: "Am / Is / Are",
            qVerb: "Subjek + Verb-ing?",
            formulaSummary: "S + am/is/are + V-ing | S + am/is/are not + V-ing | Am/Is/Are + S + V-ing?",
            whenPos: "Pakai pola ini kalau aksinya lagi beneran jalan saat kamu ngomong. Jangan lupa gandengkan am (buat I) atau are (buat You/We/They) sebelum Verb-ing.",
            whenSing: "Kalau pelakunya satu orang (He/She/nama), temannya selalu 'is' ditambah Verb-ing. Jangan sampai ketukar sama 'are' ya!",
            whenNeg: "Tinggal selipin 'not' persis setelah am/is/are (bisa disingkat jadi isn't atau aren't), lalu lanjut Verb-ing seperti biasa.",
            whenQ: "Mau nanya 'lagi ngapain?' Cukup tukar posisi: taruh Am, Is, atau Are di paling depan sebelum subjeknya."
        },
        buildExample(verb, mode, anchor, bridge) {
            const ing = verb.ing.toLowerCase();
            if (mode === "negative") return `They aren't ${ing} ${verb.sampleObj} right now.`;
            if (mode === "question") return `Is she ${ing} ${verb.sampleObj} at the moment?`;
            if (anchor) {
                const s = anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase();
                return `${s} is ${ing} ${verb.sampleObj} right now.`;
            }
            if (bridge) return `We are ${ing} ${verb.sampleObj} ${bridge.toLowerCase()}.`;
            return `I am ${ing} ${verb.sampleObj} right now.`;
        },
        buildBadExample(verb, mode, anchor) {
            const b = verb.base.toLowerCase();
            const ing = verb.ing.toLowerCase();
            if (mode === "negative") return `They not ${ing} ${verb.sampleObj} now.`;
            if (mode === "question") return `Do she ${ing} ${verb.sampleObj} now?`;
            if (anchor) return `${anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase()} ${ing} ${verb.sampleObj} now.`;
            return `I am ${b} ${verb.sampleObj} right now.`;
        }
    },
    {
        id: 3,
        shortTitle: "Simple Past",
        badge: "WORLD 3 • MASA LAMPAU",
        title: "Simple Past Tense",
        desc: "Buat flashback nyeritain kejadian yang udah kelar di masa lalu. Pakai Verb 2 di kalimat positif, tapi balik ke Verb 1 pas ada didn't atau Did.",
        bossName: "The Chronos Relic",
        bossDesc: "Relik penjelajah masa lalu! Awas kejebak pakai Verb 2 setelah didn't/Did pas ngadepin 240 HP-nya.",
        sampleTime: "yesterday",
        forms: {
            posSubj: "Semua Subjek",
            posVerb: "Verb 2 (Lampau)",
            posTime: "Yesterday / Last night",
            singSubj: "He / She / Nama Orang",
            singVerb: "Verb 2 (Tetap Sama)",
            negAux: "didn't (did not)",
            negVerb: "Verb 1 (Balik Polos)",
            qAux: "Did",
            qVerb: "Subjek + Verb 1?",
            formulaSummary: "S + Verb 2 | S + didn't + Verb 1 | Did + S + Verb 1?",
            whenPos: "Dipakai buat cerita kejadian yang udah lewat dan selesai (kemarin, tadi malam, minggu lalu). Kata kerjanya langsung berubah jadi bentuk lampau (Verb 2).",
            whenSing: "Enaknya Simple Past, mau subjeknya I, They, atau He/She, bentuk Verb 2-nya sama semua—nggak perlu pusing mikirin akhiran -s.",
            whenNeg: "Ini jebakan paling sering: begitu muncul 'didn't', kata kerjanya otomatis balik ke Verb 1 polos. Jangan pakai Verb 2 lagi ya!",
            whenQ: "Bikin pertanyaan masa lalu cukup taruh 'Did' di depan, lalu subjek, dan kata kerjanya juga balik ke Verb 1 polos."
        },
        buildExample(verb, mode, anchor, bridge) {
            const b = verb.base.toLowerCase();
            const p = verb.past.toLowerCase();
            if (mode === "negative") return `She didn't ${b} ${verb.sampleObj} yesterday.`;
            if (mode === "question") return `Did you ${b} ${verb.sampleObj} last night?`;
            if (anchor) {
                const s = anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase();
                return `${s} ${p} ${verb.sampleObj} yesterday.`;
            }
            if (bridge) return `I ${p} ${verb.sampleObj} ${bridge.toLowerCase()}.`;
            return `I ${p} ${verb.sampleObj} yesterday.`;
        },
        buildBadExample(verb, mode, anchor) {
            const p = verb.past.toLowerCase();
            if (mode === "negative") return `She didn't ${p} ${verb.sampleObj} yesterday.`;
            if (mode === "question") return `Did you ${p} ${verb.sampleObj} last night?`;
            if (anchor) return `${anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase()} ${verb.base.toLowerCase()} ${verb.sampleObj} yesterday.`;
            return `I ${p} ${verb.sampleObj} tomorrow.`;
        }
    },
    {
        id: 4,
        shortTitle: "Simple Future",
        badge: "WORLD 4 • RENCANA MASA DEPAN",
        title: "Simple Future Tense",
        desc: "Buat ngomongin rencana, tebakan, atau hal yang bakal dilakuin nanti. Tinggal tempelin will atau won't sebelum kata kerja polos.",
        bossName: "The Oracle of Tomorrow",
        bossDesc: "Peramal hari esok! Rangkai kalimat prediksi & rencana pakai will/won't + Verb 1 buat ngalahin 240 HP-nya.",
        sampleTime: "tomorrow",
        forms: {
            posSubj: "Semua Subjek",
            posVerb: "will + Verb 1",
            posTime: "Tomorrow / Next week",
            singSubj: "He / She / Nama Orang",
            singVerb: "will + Verb 1 (Polos)",
            negAux: "won't (will not)",
            negVerb: "Verb 1 Polos",
            qAux: "Will",
            qVerb: "Subjek + Verb 1?",
            formulaSummary: "S + will + Verb 1 | S + won't + Verb 1 | Will + S + Verb 1?",
            whenPos: "Pakai pola ini buat rencana atau hal yang bakal kejadian nanti. Rumusnya santai banget: semua subjek tinggal ditambah 'will' + Verb 1.",
            whenSing: "Walaupun subjeknya He atau She, setelah kata 'will' kata kerjanya tetap harus polos (Verb 1) tanpa akhiran -s.",
            whenNeg: "Mau bilang 'nggak akan'? Pakai aja 'won't' (singkatan dari will not) lalu diikuti Verb 1 polos.",
            whenQ: "Tanya rencana masa depan tinggal lempar 'Will' ke awal kalimat, lanjut subjek dan Verb 1 polos."
        },
        buildExample(verb, mode, anchor, bridge) {
            const b = verb.base.toLowerCase();
            if (mode === "negative") return `We won't ${b} ${verb.sampleObj} tomorrow.`;
            if (mode === "question") return `Will she ${b} ${verb.sampleObj} next week?`;
            if (anchor) {
                const s = anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase();
                return `${s} will ${b} ${verb.sampleObj} tomorrow.`;
            }
            if (bridge) return `I will ${b} ${verb.sampleObj} ${bridge.toLowerCase()}.`;
            return `I will ${b} ${verb.sampleObj} tomorrow.`;
        },
        buildBadExample(verb, mode, anchor) {
            const t = verb.third.toLowerCase();
            if (mode === "negative") return `We won't ${verb.past.toLowerCase()} ${verb.sampleObj} tomorrow.`;
            if (mode === "question") return `Will she ${t} ${verb.sampleObj} next week?`;
            if (anchor) return `${anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase()} will ${t} ${verb.sampleObj} tomorrow.`;
            return `I will ${verb.ing.toLowerCase()} ${verb.sampleObj} tomorrow.`;
        }
    },
    {
        id: 5,
        shortTitle: "Present Perfect",
        badge: "WORLD 5 • PENGALAMAN & HASIL",
        title: "Present Perfect Tense",
        desc: "Buat pamer pengalaman atau aksi yang udah beres tapi efeknya masih kerasa sekarang. Kuncinya: have / has + Verb 3.",
        bossName: "The Eternal Echo",
        bossDesc: "Gema pengalaman lintas waktu! Padukan have/has + Verb 3 dengan pas buat ngeruntuhin 240 HP-nya.",
        sampleTime: "already / since",
        forms: {
            posSubj: "I / You / We / They",
            posVerb: "have + Verb 3",
            posTime: "Already / Since / For",
            singSubj: "He / She / Nama Orang",
            singVerb: "has + Verb 3",
            negAux: "haven't / hasn't",
            negVerb: "Verb 3",
            qAux: "Have / Has",
            qVerb: "Subjek + Verb 3?",
            formulaSummary: "S + have/has + Verb 3 | S + haven't/hasn't + Verb 3 | Have/Has + S + Verb 3?",
            whenPos: "Dipakai buat cerita pengalaman ('pernah/sudah') atau hal yang efeknya masih nyambung sampai sekarang. Pakai 'have' + Verb 3.",
            whenSing: "Kalau subjeknya satu orang (He, She, atau nama), ganti 'have' jadi 'has', lalu tetap lanjut pakai Verb 3.",
            whenNeg: "Mau bilang 'belum'? Tinggal pakai 'haven't' atau 'hasn't', dan kata kerjanya tetap setia di Verb 3.",
            whenQ: "Nanya pengalaman ('pernahkah / sudahkah?') tinggal taruh 'Have' atau 'Has' di depan, lanjut subjek + Verb 3."
        },
        buildExample(verb, mode, anchor, bridge) {
            const pp = verb.pp.toLowerCase();
            if (mode === "negative") return `She hasn't ${pp} ${verb.sampleObj} yet.`;
            if (mode === "question") return `Have you ${pp} ${verb.sampleObj} recently?`;
            if (anchor) {
                const s = anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase();
                return `${s} has already ${pp} ${verb.sampleObj}.`;
            }
            if (bridge) {
                const br = bridge.toLowerCase();
                return br === "already" || br === "just"
                    ? `I have ${br} ${pp} ${verb.sampleObj}.`
                    : `I have ${pp} ${verb.sampleObj} ${br}.`;
            }
            return `I have already ${pp} ${verb.sampleObj}.`;
        },
        buildBadExample(verb, mode, anchor) {
            const b = verb.base.toLowerCase();
            if (mode === "negative") return `She hasn't ${b} ${verb.sampleObj} yet.`;
            if (mode === "question") return `Have you ${b} ${verb.sampleObj} yesterday?`;
            if (anchor) return `${anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase()} have ${verb.pp.toLowerCase()} ${verb.sampleObj}.`;
            return `I have ${b} ${verb.sampleObj} yesterday.`;
        }
    },
    {
        id: 6,
        shortTitle: "Second Conditional",
        badge: "WORLD 6 • PENGANDAIAN IMAJINER",
        title: "Second Conditional (If-Clauses)",
        desc: "Buat berandai-andai hal yang nggak kejadian di dunia nyata sekarang ('Seandainya...'). Pasangannya: If + Verb 2, lalu would + Verb 1.",
        bossName: "The Paradox Architect",
        bossDesc: "Arsitek dunia pengandaian! Rangkai klausa If + Verb 2 dan would + Verb 1 buat naklukin 240 HP-nya.",
        sampleTime: "if I had more time",
        forms: {
            posSubj: "If + Subjek + Verb 2",
            posVerb: "Subjek + would + Verb 1",
            posTime: "Khayalan Saat Ini",
            singSubj: "If + He/She + Verb 2",
            singVerb: "would + Verb 1",
            negAux: "wouldn't (would not)",
            negVerb: "Verb 1 Polos",
            qAux: "Would + Subjek + Verb 1",
            qVerb: "if + Verb 2?",
            formulaSummary: "If + S + Verb 2, S + would + Verb 1 | Would + S + Verb 1 if + S + Verb 2?",
            whenPos: "Dipakai buat berkhayal situasi yang bertolak belakang sama kenyataan sekarang. Bagian 'If' pakai Verb 2, bagian hasilnya pakai 'would' + Verb 1.",
            whenSing: "Mau subjeknya tunggal atau jamak, pola pengandaiannya tetap sama: 'If + S + Verb 2' (atau 'were'), disambung 'would + Verb 1'.",
            whenNeg: "Kalau hasil khayalannya negatif ('nggak bakal'), tinggal ganti 'would' jadi 'wouldn't' + Verb 1 polos.",
            whenQ: "Nanya pengandaian ke orang lain gampang: mulai pakai 'Would you [Verb 1] if [Subjek + Verb 2]?'."
        },
        buildExample(verb, mode, anchor, bridge) {
            const b = verb.base.toLowerCase();
            if (mode === "negative") return `I wouldn't ${b} ${verb.sampleObj} if I were tired.`;
            if (mode === "question") return `Would you ${b} ${verb.sampleObj} if you had more time?`;
            if (anchor) {
                const s = anchor.text.charAt(0) + anchor.text.slice(1).toLowerCase();
                return `If ${s.toLowerCase()} had free time, ${s.toLowerCase()} would ${b} ${verb.sampleObj}.`;
            }
            if (bridge) return `${bridge.charAt(0) + bridge.slice(1).toLowerCase()}, I would ${b} ${verb.sampleObj}.`;
            return `If I had more free time, I would ${b} ${verb.sampleObj}.`;
        },
        buildBadExample(verb, mode, anchor) {
            const b = verb.base.toLowerCase();
            if (mode === "negative") return `I wouldn't ${verb.past.toLowerCase()} if I am tired.`;
            if (mode === "question") return `Will you ${b} if you had time?`;
            if (anchor) return `If ${anchor.text.toLowerCase()} has time, would ${b} ${verb.sampleObj}.`;
            return `If I have more time, I will ${b} ${verb.sampleObj}.`;
        }
    }
];

function buildStagesForWorld(wCfg) {
    const f = wCfg.forms;
    return [
        {
            id: `${wCfg.id}-1`,
            title: `Pola Dasar (${wCfg.shortTitle})`,
            subtitle: `Ngebangun fondasi kalimat positif ${wCfg.title}`,
            mechanicType: "classic",
            mechanicLabel: "Classic 1-Word",
            formulaText: f.formulaSummary,
            whenText: f.whenPos,
            formulaBlocks: [
                { label: f.posSubj, color: "bg-indigo-100 border-indigo-300 text-indigo-900" },
                { label: f.posVerb, color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
                { label: f.posTime, color: "bg-stone-200 border-stone-300 text-stone-800" }
            ]
        },
        {
            id: `${wCfg.id}-2`,
            title: `Konteks & Kelancaran`,
            subtitle: `Biar makin luwes ngerangkai kalimat ${wCfg.shortTitle}`,
            mechanicType: "classic",
            mechanicLabel: "Classic 1-Word",
            formulaText: f.formulaSummary,
            whenText: f.whenPos,
            formulaBlocks: [
                { label: "Subjek", color: "bg-indigo-100 border-indigo-300 text-indigo-900" },
                { label: f.posVerb, color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
                { label: "Objek / Konteks", color: "bg-amber-100 border-amber-300 text-amber-900" }
            ]
        },
        {
            id: `${wCfg.id}-3`,
            title: `Subjek Tunggal (He / She / Nama)`,
            subtitle: `Nyesuaiin kata kerja kalau pelakunya cuma satu orang`,
            mechanicType: "anchored",
            mechanicLabel: "Anchored Subject",
            formulaText: `${f.singSubj} + ${f.singVerb}`,
            whenText: f.whenSing,
            formulaBlocks: [
                { label: f.singSubj, color: "bg-amber-100 border-amber-300 text-amber-900" },
                { label: f.singVerb, color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
                { label: "Keterangan", color: "bg-stone-200 border-stone-300 text-stone-800" }
            ]
        },
        {
            id: `${wCfg.id}-4`,
            title: `Tantangan Subjek Jangkar`,
            subtitle: `Ngetes refleks kamu pas ketemu subjek tunggal`,
            mechanicType: "anchored",
            mechanicLabel: "Anchored Subject",
            formulaText: `${f.singSubj} + ${f.singVerb} + Konteks`,
            whenText: f.whenSing,
            formulaBlocks: [
                { label: "Subjek Wajib", color: "bg-amber-100 border-amber-300 text-amber-900" },
                { label: f.singVerb, color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
                { label: "Konteks", color: "bg-stone-200 border-stone-300 text-stone-800" }
            ]
        },
        {
            id: `${wCfg.id}-5`,
            title: `Kalimat Negatif (-)`,
            subtitle: `Cara bilang 'tidak' atau 'bukan' di ${wCfg.shortTitle}`,
            mechanicType: "negative",
            mechanicLabel: "Polarity Flip (-)",
            formulaText: `Subjek + ${f.negAux} + ${f.negVerb}`,
            whenText: f.whenNeg,
            formulaBlocks: [
                { label: "Subjek", color: "bg-indigo-100 border-indigo-300 text-indigo-900" },
                { label: f.negAux, color: "bg-rose-100 border-rose-300 text-rose-900" },
                { label: f.negVerb, color: "bg-emerald-100 border-emerald-300 text-emerald-900" }
            ]
        },
        {
            id: `${wCfg.id}-6`,
            title: `Kalimat Tanya (?)`,
            subtitle: `Cara bikin pertanyaan yang natural pakai ${wCfg.shortTitle}`,
            mechanicType: "question",
            mechanicLabel: "Polarity Flip (?)",
            formulaText: `${f.qAux} + Subjek + ${f.qVerb}`,
            whenText: f.whenQ,
            formulaBlocks: [
                { label: f.qAux, color: "bg-cyan-100 border-cyan-300 text-cyan-900" },
                { label: "Subjek", color: "bg-indigo-100 border-indigo-300 text-indigo-900" },
                { label: f.qVerb, color: "bg-emerald-100 border-emerald-300 text-emerald-900" }
            ]
        },
        {
            id: `${wCfg.id}-7`,
            title: `Jembatan Penanda (The Bridge)`,
            subtitle: `Nyambungin kata kerja sama penanda waktu khas ${wCfg.shortTitle}`,
            mechanicType: "bridge",
            mechanicLabel: "The Bridge (2 Kata)",
            formulaText: `${f.posSubj} + ${f.posVerb} + Penanda Wajib`,
            whenText: `Gabungin kata kerja utama dengan kata penanda khas ${wCfg.title} biar kalimatnya terasa alami.`,
            formulaBlocks: [
                { label: "Subjek", color: "bg-indigo-100 border-indigo-300 text-indigo-900" },
                { label: f.posVerb, color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
                { label: "Penanda Wajib", color: "bg-cyan-100 border-cyan-300 text-cyan-900" }
            ]
        },
        {
            id: `${wCfg.id}-8`,
            title: `Jembatan Konteks Lanjutan`,
            subtitle: `Ngerangkai kalimat lengkap pakai keterangan spesifik`,
            mechanicType: "bridge",
            mechanicLabel: "The Bridge (2 Kata)",
            formulaText: `${f.posSubj} + ${f.posVerb} + Konteks Spesifik`,
            whenText: `Pastikan kedua kata kunci nyambung secara logis di dalam pola ${wCfg.title}.`,
            formulaBlocks: [
                { label: "Subjek + Verb", color: "bg-indigo-100 border-indigo-300 text-indigo-900" },
                { label: "Objek", color: "bg-stone-200 border-stone-300 text-stone-800" },
                { label: "Penanda Wajib", color: "bg-cyan-100 border-cyan-300 text-cyan-900" }
            ]
        },
        {
            id: `${wCfg.id}-9`,
            title: `Kosakata Ekspresif (Forbidden Word)`,
            subtitle: `Bikin kalimat tanpa makai kata yang dikunci`,
            mechanicType: "forbidden",
            mechanicLabel: "Forbidden Word",
            formulaText: `${f.posSubj} + ${f.posVerb} (Tanpa Kata Terlarang)`,
            whenText: `Putar otak dikit! Susun kalimat ${wCfg.title} tanpa nyebut kata yang lagi dilarang.`,
            formulaBlocks: [
                { label: f.posVerb, color: "bg-indigo-100 border-indigo-300 text-indigo-900" },
                { label: "Hindari Kata Terlarang", color: "bg-rose-100 border-rose-300 text-rose-900" }
            ]
        },
        {
            id: `${wCfg.id}-10`,
            title: `Rapid Trio (Ujian Pra-Boss)`,
            subtitle: `3 bentuk beruntun: Positif → Negatif → Tanya`,
            mechanicType: "transformer",
            mechanicLabel: "Rapid Trio (3 Bentuk)",
            isTransformer: true,
            formulaText: f.formulaSummary,
            whenText: `Pemanasan terakhir sebelum ketemu ${wCfg.bossName}! Rakit 3 kalimat berurutan: Positif, Negatif, lalu Tanya.`,
            formulaBlocks: [
                { label: "1. Positif (+)", color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
                { label: "2. Negatif (-)", color: "bg-rose-100 border-rose-300 text-rose-900" },
                { label: "3. Tanya (?)", color: "bg-cyan-100 border-cyan-300 text-cyan-900" }
            ]
        },
        {
            id: `${wCfg.id}-BOSS`,
            title: wCfg.bossName,
            subtitle: `Boss Battle World ${wCfg.id}: ${wCfg.title}`,
            isBoss: true,
            bossName: wCfg.bossName,
            bossDesc: wCfg.bossDesc,
            formulaText: f.formulaSummary
        }
    ];
}

const ALL_WORLDS = WORLD_CONFIGS.map(cfg => ({
    ...cfg,
    stages: buildStagesForWorld(cfg)
}));
