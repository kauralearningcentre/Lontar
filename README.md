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

## Akun Google Sheets
Halaman `login.html`, `register.html`, dan proteksi halaman sudah tersedia. Untuk mengaktifkan login dan pendaftaran:

1. Buat Google Sheet dengan kolom `Username`, `PasswordHash`, `Name`, dan `Active`.
2. Buat Google Apps Script yang menerima POST JSON untuk login:
   ```json
   { "action": "login", "username": "siswa", "password": "password-siswa" }
   ```
   Untuk pendaftaran, skrip juga harus menangani:
   ```json
   { "action": "register", "name": "Nama Siswa", "username": "siswa", "password": "password-siswa" }
   ```
3. Apps Script perlu memvalidasi username agar tidak duplikat, menyimpan password sebagai hash, dan mengembalikan `{ "success": true, "message": "Akun berhasil dibuat." }` setelah pendaftaran. Untuk login, Apps Script mencari akun aktif pada Google Sheet, memverifikasi password hash, lalu mengembalikan:
   ```json
   { "success": true, "token": "token-sesi", "name": "Nama Siswa", "username": "siswa" }
   ```
4. Deploy Apps Script sebagai **Web App** dengan akses **Anyone**.
5. Masukkan URL Web App ke `apiUrl` pada `js/auth.js`.

Jangan simpan password mentah atau API rahasia di JavaScript. Pendaftaran harus divalidasi di Apps Script dan password disimpan sebagai hash.

## Leaderboard Mingguan
Leaderboard menampilkan podium tiga besar minggu terpilih terlebih dahulu, tiga pemenang minggu sebelumnya sebagai arsip apresiasi, lalu daftar peringkat peserta lainnya. Poin dihitung sebagai 10 poin per jam belajar, 1 poin per achievement, dan 1 poin per 100 skor Word Jumble. Word Jumble Survival memberi 50/100/175 poin per jawaban benar untuk Level 1/2/3, ditambah 10 poin per combo; skor satu permainan dikirim saat semua nyawa habis. Free Mode tidak mencatat skor.

**Perubahan yang diperlukan di Google Apps Script:** handler yang ada belum menyediakan data agregat lintas pengguna (`get_achievements` hanya untuk satu pengguna, sementara `visitor_log` hanya menulis catatan). Tambahkan cabang `GET` baru bernama `get_weekly_leaderboard` pada `doGet(e)`:

1. Tambahkan cabang `POST` baru bernama `record_game_score` di `doPost(e)`. Word Jumble Survival mengirim `{ action, token, game_name, mode, score, solved, run_id }` sekali saat permainan berakhir; username tidak dikirim browser. Validasi token sesi di server dan ambil identitas akun dari token tervalidasi. Verifikasi `game_name` adalah `Word Jumble` dan `mode` adalah `survival`, lalu simpan skor, waktu server, identitas yang divalidasi, dan `run_id` ke sheet `GameScores`. Buat `run_id` unik agar pengiriman ulang tidak menggandakan skor. Balas `{ "success": true }` setelah berhasil disimpan.
2. Pada cabang `GET get_weekly_leaderboard`, baca `e.parameter.weekStart` dan `e.parameter.weekEnd` dalam format `YYYY-MM-DD`. Halaman memanggil aksi ini dua kali: sekali untuk minggu yang dipilih, dan sekali untuk minggu kalender sebelumnya.
3. Dari `VisitorLogs`, kelompokkan berdasarkan `sessionId` dan gunakan durasi terbaru/tertinggi (`durasiDetik`) per sesi sebelum menjumlahkan durasi. Browser hanya mengirim token sesi, bukan username atau nama akun; Apps Script harus memvalidasi token dan mengambil nama akun dari token tersebut sebelum mengisi kolom `Account Name`. Jangan percaya field identitas mentah dari browser atau menebak akun berdasarkan `visitorId`. Dari `Achievements`, hitung achievement per username untuk `timestamp` pada rentang yang sama. Dari `GameScores`, jumlahkan skor Word Jumble per identitas tervalidasi pada sesi unik dengan waktu server dalam rentang minggu. Untuk leaderboard gabungan lintas data, gunakan hanya identitas yang memang sudah tersedia bersama dan tervalidasi di setiap sheet.
4. Kembalikan JSON agregat berikut. Sertakan semua pengguna yang memiliki waktu belajar, achievement, atau skor game, bukan hanya pengguna yang sedang login:

   ```json
   {
     "success": true,
     "weekStart": "2026-12-07",
     "weekEnd": "2026-12-13",
     "leaderboard": [
       { "name": "Bharata", "learningSeconds": 7200, "achievementCount": 3, "wordJumbleScore": 250 }
     ]
   }
   ```

Log lama yang berstatus `Guest` tidak dapat dipetakan secara aman ke akun; jangan menebak pemiliknya. Jangan kirim baris log mentah, token, atau password ke halaman. Setelah mengubah Apps Script, buat deployment versi baru agar URL Web App yang dipakai di `js/auth.js` menjalankan perubahan tersebut. Skor dikirim dari browser, jadi untuk peringkat resmi/berhadiah, hitung dan validasi skor di server; jangan anggap skor yang dikirim klien sebagai bukti tepercaya.

Untuk privasi, analytics kunjungan tidak mengirim `username` atau `accountName`; ia hanya mengirim token sesi untuk diverifikasi server. Apps Script mengisi nama akun yang sudah diverifikasi ke `VisitorLogs`. Payload skor game juga hanya membawa token sesi untuk diverifikasi server. Perubahan ini tidak menghapus data lama yang sudah ada di Google Sheets; hapus riwayat lama secara manual bila diperlukan. Username tetap disimpan di sesi login browser agar autentikasi berfungsi. Form login meminta browser untuk tidak menawarkan autofill, tetapi rekomendasi kredensial yang sudah tersimpan tetap dapat diatur/dihapus di pengaturan password browser.
