// =========================================================================
// js/sentence-quest-data.js
// DATA KURIKULUM & KOSAKATA (6 WORLDS) — KAURA LEARNING CENTRE
// =========================================================================

const VERB_BANK = [
    { base: "DRINK", third: "drinks", ing: "drinking", past: "drank", pp: "drunk", meaning: "minum", sampleObj: "warm coffee" },
    { base: "READ", third: "reads", ing: "reading", past: "read", pp: "read", meaning: "membaca", sampleObj: "a book" },
    { base: "COOK", third: "cooks", ing: "cooking", past: "cooked", pp: "cooked", meaning: "memasak", sampleObj: "dinner" },
    { base: "WRITE", third: "writes", ing: "writing", past: "wrote", pp: "written", meaning: "menulis", sampleObj: "a report" },
    { base: "STUDY", third: "studies", ing: "studying", past: "studied", pp: "studied", meaning: "belajar", sampleObj: "English" },
    { base: "WATCH", third: "watches", ing: "watching", past: "watched", pp: "watched", meaning: "menonton", sampleObj: "a movie" },
    { base: "PLAY", third: "plays", ing: "playing", past: "played", pp: "played", meaning: "bermain", sampleObj: "the guitar" },
    { base: "BUY", third: "buys", ing: "buying", past: "bought", pp: "bought", meaning: "membeli", sampleObj: "fresh fruit" },
    { base: "VISIT", third: "visits", ing: "visiting", past: "visited", pp: "visited", meaning: "mengunjungi", sampleObj: "grandma" },
    { base: "TRAVEL", third: "travels", ing: "traveling", past: "traveled", pp: "traveled", meaning: "bepergian", sampleObj: "to Bali" }
];

const SINGULAR_ANCHORS = [
    { text: "HE" },
    { text: "SHE" },
    { text: "MY BROTHER" },
    { text: "THE TEACHER" },
    { text: "SARAH" }
];

const WORLD_TIME_BRIDGES = {
    1: ["ALWAYS", "USUALLY", "EVERY MORNING", "ON WEEKENDS"],
    2: ["RIGHT NOW", "AT THE MOMENT", "CURRENTLY", "TODAY"],
    3: ["YESTERDAY", "LAST NIGHT", "TWO DAYS AGO", "LAST WEEK"],
    4: ["TOMORROW", "NEXT WEEK", "SOON", "TONIGHT"],
    5: ["ALREADY", "JUST", "FOR TWO YEARS", "SINCE MONDAY"],
    6: ["IF I HAD TIME", "IF I WERE YOU", "IF SHE KNEW", "IF WE LIVED THERE"]
};

const FORBIDDEN_WORDS = ["VERY", "GOOD", "ALWAYS", "THING"];

const WORLD_CONFIGS = [
    {
        id: 1,
        shortTitle: "Simple Present",
        badge: "WORLD 1 • KEBIASAAN & FAKTA",
        title: "Simple Present Tense",
        desc: "Kuasai kalimat kebiasaan harian, fakta umum, subjek tunggal (-s/-es), kalimat negatif (don't/doesn't), dan tanya (Do/Does).",
        bossName: "The Habit Keeper",
        bossDesc: "Penjaga rutinitas waktu! Kalahkan 240 HP-nya dengan menguasai pola (+), (-), dan (?) Simple Present Tense.",
        sampleTime: "every morning",
        forms: {
            posSubj: "I / You / We / They",
            posVerb: "Verb 1 (Asli)",
            posTime: "Every day",
            singSubj: "He / She / Tunggal",
            singVerb: "Verb (-s / -es)",
            negAux: "don't / doesn't",
            negVerb: "Verb 1 Murni",
            qAux: "Do / Does",
            qVerb: "Verb 1 + ?",
            formulaSummary: "S + V1 (-s/-es) | S + don't/doesn't + V1 | Do/Does + S + V1?",
            whenPos: "Gunakan Simple Present untuk rutinitas berulang atau fakta umum.",
            whenSing: "Subjek tunggal (He/She/It) mewajibkan akhiran -s/-es pada kata kerja positif.",
            whenNeg: "Saat memakai don't/doesn't, kata kerja kembali ke bentuk dasar (Verb 1).",
            whenQ: "Awali pertanyaan dengan Do atau Does, diikuti Subjek dan Verb 1."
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
        desc: "Nyatakan aktivitas yang sedang terjadi saat ini menggunakan to be (am / is / are) + Verb-ing.",
        bossName: "The Moment Weaver",
        bossDesc: "Pengendali detik saat ini! Tunjukkan ketepatan penggunaan am/is/are + Verb-ing untuk menumbangkan 240 HP-nya.",
        sampleTime: "right now",
        forms: {
            posSubj: "I / You / We / They",
            posVerb: "am / are + Verb-ing",
            posTime: "Right now",
            singSubj: "He / She / Tunggal",
            singVerb: "is + Verb-ing",
            negAux: "am not / isn't / aren't",
            negVerb: "Verb-ing",
            qAux: "Am / Is / Are",
            qVerb: "Subjek + Verb-ing?",
            formulaSummary: "S + am/is/are + V-ing | S + am/is/are not + V-ing | Am/Is/Are + S + V-ing?",
            whenPos: "Gunakan Present Continuous untuk aksi yang sedang berlangsung tepat saat berbicara.",
            whenSing: "Untuk subjek tunggal (He/She/It), gunakan 'is' + Verb-ing.",
            whenNeg: "Tambahkan 'not' setelah am/is/are (isn't / aren't) sebelum Verb-ing.",
            whenQ: "Pindahkan Am, Is, atau Are ke awal kalimat sebelum subjek."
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
        desc: "Ceritakan peristiwa yang sudah selesai di masa lalu dengan Verb 2, lalu kembalikan ke Verb 1 saat memakai didn't atau Did.",
        bossName: "The Chronos Relic",
        bossDesc: "Relik penjelajah masa lalu! Jangan terjebak memakai Verb 2 setelah didn't/Did saat menghadapi 240 HP-nya.",
        sampleTime: "yesterday",
        forms: {
            posSubj: "Semua Subjek",
            posVerb: "Verb 2 (Lampau)",
            posTime: "Yesterday / Last night",
            singSubj: "He / She / Tunggal",
            singVerb: "Verb 2 (Tetap Sama)",
            negAux: "didn't (did not)",
            negVerb: "Verb 1 (Kembali Dasar)",
            qAux: "Did",
            qVerb: "Subjek + Verb 1?",
            formulaSummary: "S + Verb 2 | S + didn't + Verb 1 | Did + S + Verb 1?",
            whenPos: "Gunakan Simple Past untuk kejadian yang sudah terjadi dan selesai di waktu lampau.",
            whenSing: "Pada Simple Past, semua subjek memakai bentuk Verb 2 yang sama.",
            whenNeg: "Begitu 'didn't' muncul, kata kerja wajib kembali ke bentuk dasar (Verb 1)!",
            whenQ: "Awali kalimat tanya lampau dengan 'Did' + Subjek + Verb 1."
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
        desc: "Nyatakan rencana, prediksi, atau keputusan spontan di masa depan dengan will / won't + Verb 1 murni.",
        bossName: "The Oracle of Tomorrow",
        bossDesc: "Peramal hari esok! Susun kalimat prediksi & rencana dengan will/won't + Verb 1 untuk mengalahkan 240 HP-nya.",
        sampleTime: "tomorrow",
        forms: {
            posSubj: "Semua Subjek",
            posVerb: "will + Verb 1",
            posTime: "Tomorrow / Next week",
            singSubj: "He / She / Tunggal",
            singVerb: "will + Verb 1 (Tanpa -s)",
            negAux: "won't (will not)",
            negVerb: "Verb 1 Murni",
            qAux: "Will",
            qVerb: "Subjek + Verb 1?",
            formulaSummary: "S + will + Verb 1 | S + won't + Verb 1 | Will + S + Verb 1?",
            whenPos: "Gunakan Simple Future (will + Verb 1) untuk rencana atau prediksi masa depan.",
            whenSing: "Setelah 'will', kata kerja selalu Verb 1 murni tanpa tambahan -s meskipun subjeknya He/She.",
            whenNeg: "Gunakan 'won't' (will not) + Verb 1 untuk menyatakan hal yang tidak akan dilakukan.",
            whenQ: "Awali pertanyaan masa depan dengan 'Will' + Subjek + Verb 1 + ?."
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
        desc: "Hubungkan pengalaman masa lalu dengan kondisi sekarang menggunakan have / has + Verb 3 (Past Participle).",
        bossName: "The Eternal Echo",
        bossDesc: "Gema pengalaman lintas waktu! Padukan have/has + Verb 3 dengan akurat untuk meruntuhkan 240 HP-nya.",
        sampleTime: "already / since",
        forms: {
            posSubj: "I / You / We / They",
            posVerb: "have + Verb 3",
            posTime: "Already / Since / For",
            singSubj: "He / She / Tunggal",
            singVerb: "has + Verb 3",
            negAux: "haven't / hasn't",
            negVerb: "Verb 3",
            qAux: "Have / Has",
            qVerb: "Subjek + Verb 3?",
            formulaSummary: "S + have/has + Verb 3 | S + haven't/hasn't + Verb 3 | Have/Has + S + Verb 3?",
            whenPos: "Gunakan Present Perfect untuk pengalaman hidup atau aksi yang hasilnya terasa hingga kini.",
            whenSing: "Subjek tunggal (He/She/It) menggunakan 'has' + Verb 3, bukan 'have'.",
            whenNeg: "Gunakan 'haven't' atau 'hasn't' diikuti Verb 3.",
            whenQ: "Awali pertanyaan pengalaman dengan 'Have' atau 'Has' + Subjek + Verb 3."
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
        desc: "Ungkapkan situasi pengandaian yang tidak nyata saat ini: If + Simple Past (Verb 2 / were), Subjek + would + Verb 1.",
        bossName: "The Paradox Architect",
        bossDesc: "Arsitek dunia pengandaian! Rangkai klausa If + Verb 2 dan would + Verb 1 untuk menaklukkan 240 HP-nya.",
        sampleTime: "if I had more time",
        forms: {
            posSubj: "If + Subjek + Verb 2",
            posVerb: "Subjek + would + Verb 1",
            posTime: "Pengandaian Kini",
            singSubj: "If + He/She + Verb 2",
            singVerb: "would + Verb 1",
            negAux: "wouldn't (would not)",
            negVerb: "Verb 1 Murni",
            qAux: "Would + Subjek + Verb 1",
            qVerb: "if + Verb 2?",
            formulaSummary: "If + S + Verb 2, S + would + Verb 1 | Would + S + Verb 1 if + S + Verb 2?",
            whenPos: "Gunakan Second Conditional untuk berandai-andai tentang hal yang tidak terjadi sekarang.",
            whenSing: "Pada klausa If gunakan Verb 2 (atau 'were'), lalu klausa utama memakai 'would' + Verb 1.",
            whenNeg: "Gunakan 'wouldn't' + Verb 1 pada hasil pengandaian (atau 'didn't' pada klausa If).",
            whenQ: "Tanyakan pengandaian dengan pola: 'What would you [Verb 1] if...?' atau 'Would you [Verb 1] if...?'."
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
            subtitle: `Struktur kalimat positif utama ${wCfg.title}`,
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
            subtitle: `Memperkuat refleks penyusunan kalimat ${wCfg.shortTitle}`,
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
            subtitle: `Penyesuaian kata kerja untuk orang ketiga tunggal`,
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
            subtitle: `Latihan lanjutan konsistensi subjek tunggal`,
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
            subtitle: `Menyatakan penyangkalan pada ${wCfg.shortTitle}`,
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
            subtitle: `Menyusun pertanyaan dengan pola ${wCfg.shortTitle}`,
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
            subtitle: `Menggabungkan kata kerja dengan penanda khas ${wCfg.shortTitle}`,
            mechanicType: "bridge",
            mechanicLabel: "The Bridge (2 Kata)",
            formulaText: `${f.posSubj} + ${f.posVerb} + Penanda Wajib`,
            whenText: `Gabungkan kata kerja kunci dengan kata penanda khas ${wCfg.title} secara alami.`,
            formulaBlocks: [
                { label: "Subjek", color: "bg-indigo-100 border-indigo-300 text-indigo-900" },
                { label: f.posVerb, color: "bg-emerald-100 border-emerald-300 text-emerald-900" },
                { label: "Penanda Wajib", color: "bg-cyan-100 border-cyan-300 text-cyan-900" }
            ]
        },
        {
            id: `${wCfg.id}-8`,
            title: `Jembatan Konteks Lanjutan`,
            subtitle: `Merangkai kalimat utuh dengan keterangan spesifik`,
            mechanicType: "bridge",
            mechanicLabel: "The Bridge (2 Kata)",
            formulaText: `${f.posSubj} + ${f.posVerb} + Konteks Spesifik`,
            whenText: `Pastikan kedua kata kunci terhubung logis dalam struktur ${wCfg.title}.`,
            formulaBlocks: [
                { label: "Subjek + Verb", color: "bg-indigo-100 border-indigo-300 text-indigo-900" },
                { label: "Objek", color: "bg-stone-200 border-stone-300 text-stone-800" },
                { label: "Penanda Wajib", color: "bg-cyan-100 border-cyan-300 text-cyan-900" }
            ]
        },
        {
            id: `${wCfg.id}-9`,
            title: `Kosakata Ekspresif (Forbidden Word)`,
            subtitle: `Menyusun kalimat tanpa memakai kata terlarang`,
            mechanicType: "forbidden",
            mechanicLabel: "Forbidden Word",
            formulaText: `${f.posSubj} + ${f.posVerb} (Tanpa Kata Terlarang)`,
            whenText: `Uji fleksibilitas kosakatamu dengan menyusun kalimat ${wCfg.title} tanpa kata yang dikunci.`,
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
            whenText: `Ujian akhir sebelum melawan ${wCfg.bossName}! Susun 3 kalimat beruntun: Positif, Negatif, lalu Tanya.`,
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
