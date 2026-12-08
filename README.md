# Kaura Learning Centre — General & Hospitality English Academy

Aplikasi web pembelajaran bahasa Inggris interaktif berbasis web statis (HTML5, Tailwind CSS, Vanilla JavaScript) yang dirancang khusus untuk pelatihan staf hospitality dan percakapan bahasa Inggris sehari-hari.

## Struktur Folder
```text
kaura-learning-centre/
├── index.html              # Halaman Utama (Hospitality Module)
├── general-module.html     # Halaman General English Module (Tahap 1 - 4)
├── buku-saku.html          # Referensi Cepat Kalimat Praktis
├── word-bank.html          # Kamus & Kartu Balik (Flashcard)
├── roleplay.html           # 15 Skenario Percakapan Lapangan
├── live-class.html         # Live Presentation Sync (Teacher & Student Mode)
├── word-jumble.html        # Mini-Game Susun Huruf Acak
├── speed-word.html         # Mini-Game Tebak Kata Cepat
├── story-translate.html    # Mini-Game Terjemah Cerita
├── word-blaster.html       # Mini-Game Space Translate Arcade
├── adjective-match.html    # Mini-Game Kata Sifat
├── help.html               # Halaman Panduan Pengguna
│
├── css/
│   └── style.css           # Stylesheet Global (Terpusat)
│
└── js/
    ├── layout.js           # Pengelola Header, Burger Menu & Modal Global (1 Pintu)
    ├── data-modules.js     # Pusat Data Kurikulum, Kosakata & Soal Kuis
    ├── analytics.js        # Pelacakan Sesi & Google Sheets Webhook
    └── app.js              # Logika Utama Aplikasi & Text-to-Speech
```

## Cara Edit Konten & Menu (Tanpa Duplikasi)
1. **Menambah / Mengedit Materi, Kosakata, atau Soal Kuis:**
   Buka file `js/data-modules.js` dan edit array `modulesData` atau `roleplayChallenges`. Semua halaman (`index.html`, `buku-saku.html`, `word-bank.html`, dan mini-game) akan otomatis diperbarui.
2. **Menambah / Mengubah Menu Navigasi:**
   Buka file `js/layout.js` dan edit array `KAURA_MENU`. Perubahan otomatis diterapkan ke seluruh halaman HTML.

## Cara Publish ke GitHub Pages
1. Buat repository baru di GitHub (misalnya `kaura-learning-centre`).
2. Upload seluruh isi folder ini ke branch `main`.
3. Buka **Settings → Pages** di repository GitHub Anda.
4. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–2 menit hingga link `https://<username>.github.io/kaura-learning-centre/` aktif.
