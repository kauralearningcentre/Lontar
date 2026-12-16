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
        shortDesc: "Verb adalah kata yang nunjukin aktivitas (contoh: drink, read, cook). Di bahasa Inggris, Verb ganti 'kostum' sesuai waktu kejadiannya:",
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
                tag: "Masa Lalu",
                desc: "Bentuk lampau. Dipakai khusus buat cerita kejadian yang udah kelar kemarin atau sebelumnya.",
                example: "drank"
            },
            {
                code: "Verb 3",
                tag: "Sudah / Pernah",
                desc: "Selalu gandengan sama 'have/has' buat nunjukin pengalaman atau aksi yang udah beres.",
                example: "drunk"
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
