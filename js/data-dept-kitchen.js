/**
 * js/data-dept-kitchen.js
 * Data Materi Kitchen Track
 */
window.deptKitchen = [
    {
        id: "kit0",
        track: "kitchen",
        code: "Kitchen • Pembuka",
        shortTitle: "Allergies & Preparation",
        title: "Food Allergies & Kitchen Coordination",
        icon: "fa-fire-burner",
        goal: "Memahami istilah alergi makanan, tingkat kematangan, dan koordinasi dasar di area dapur.",
        wordBank: [
            { en: "Gluten-free", id: "Bebas gluten" },
            { en: "Vegetarian / Vegan", id: "Vegetarian / tanpa produk hewani" },
            { en: "Well-done / Medium", id: "Matang sempurna / setengah matang" },
            { en: "On the side", id: "Disajikan terpisah" }
        ],
        keyPhrases: [
            {
                situation: "Konfirmasi pesanan tanpa alergen",
                en: "Please make sure this dish is completely nut-free.",
                id: "Pastikan hidangan ini benar-benar bebas kacang."
            },
            {
                situation: "Saus dipisah",
                en: "The guest asked for the spicy sauce on the side.",
                id: "Tamu meminta saus pedasnya disajikan terpisah."
            }
        ],
        sentenceBuilder: [
            {
                title: "Menjelaskan Cara Penyajian",
                formula: [
                    { text: "We can prepare it", fixed: true },
                    { text: "[without nuts / less spicy]", fixed: false },
                    { text: "for you.", fixed: true }
                ],
                tip: "Selalu konfirmasi ulang permintaan khusus ke bagian dapur sebelum dimasak.",
                exampleEn: "We can prepare it less spicy for you.",
                exampleId: "Kami bisa menyiapkannya dengan rasa tidak terlalu pedas untuk Anda."
            }
        ],
        quickResponses: [
            {
                guest: "Server: \"Table 4 has a severe peanut allergy.\"",
                staff: "Copy that! I will use clean utensils and keep the station nut-free.",
                id: "Siap! Saya akan pakai peralatan bersih dan pastikan area bebas kacang.",
                tip: "Selalu pisahkan talenan dan pisau untuk pesanan alergi berat."
            }
        ],
        quizzes: [
            {
                type: "mcq",
                question: "Apa arti istilah \"On the side\"?",
                options: ["Dicampur rata", "Disajikan terpisah", "Dimasak setengah matang"],
                answer: 1
            }
        ]
    }
];
