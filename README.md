# Portofolio Pribadi – Khoirul Anam

Website portofolio pribadi modern, minimalis, profesional, dan sepenuhnya responsif yang dibangun untuk merepresentasikan keahlian teknis, rekam jejak akademik, proyek perangkat lunak, dan pengalaman kerja **Khoirul Anam** sebagai seorang Pengembang Web (Web Developer).

---

## 🌟 Identitas Profesional

- **Nama Lengkap:** Khoirul Anam
- **Profesi:** Web Developer / Pengembang Web
- **Pendidikan:** Diploma IV (D4) Rekayasa Perangkat Lunak, Politeknik Balekambang Jepara (Lulusan Baru)
- **Domisili:** Pemalang, Jawa Tengah, Indonesia
- **Deskripsi:**
  > "Saya merupakan lulusan Rekayasa Perangkat Lunak yang memiliki ketertarikan pada pengembangan web dan teknologi informasi. Saya memiliki pengalaman mengembangkan aplikasi berbasis web serta terus berusaha meningkatkan kemampuan dalam bidang pemrograman dan pengembangan sistem."

---

## 🛠️ Teknologi yang Digunakan

Website ini dibangun murni menggunakan teknologi web standar tanpa ketergantungan pada pustaka atau framework pihak ketiga yang berat:

1. **HTML5 Semantik:** Struktur halaman yang bersih, rapi, aksesibel, dan ramah optimasi mesin pencari (SEO).
2. **CSS3 Murni (Vanilla CSS):** Sistem variabel desain modern (*CSS Custom Properties*), sistem grid & flexbox, transisi halus, serta dukungan penuh **Mode Terang (Light Mode)** dan **Mode Gelap (Dark Mode)**.
3. **Vanilla JavaScript (ES6+):** Logika interaktif modular untuk navigasi *sticky*, *scroll spy*, *hamburger menu*, *Intersection Observer reveal animation*, validasi formulir kontak Bahasa Indonesia, dan modal dialog rincian proyek.
4. **Tipografi:** Google Fonts *Plus Jakarta Sans*.
5. **Ikon:** *Lucide Icons*.

---

## 📂 Struktur Direktori Proyek

```text
portfolio/
│
├── index.html                  # File utama struktur dokumen web (One Page Website)
├── css/
│   └── style.css              # File styling utama, variabel warna tema, responsivitas
├── js/
│   └── script.js              # File skrip JavaScript interaktif murni
├── assets/
│   ├── images/
│   │   ├── profile.png        # Foto profil profesional Khoirul Anam
│   │   ├── about.jpg          # Foto ruang kerja / setup laptop modern
│   │   ├── project-inventory.png # Cuplikan layar proyek Sistem Inventory Warung Kaos
│   │   ├── project-2.png      # Cuplikan layar proyek Dasbor Pemantauan Web
│   │   └── project-3.png      # Cuplikan layar proyek Portal Edukasi & Dokumentasi
│   └── cv/
│       └── CV_Khoirul_Anam.pdf # Dokumen Curriculum Vitae resmi yang dapat diunduh
└── README.md                  # Dokumentasi teknis proyek portofolio
```

---

## 🚀 Fitur Utama Website

1. **Desain Sesuai Referensi Visual:** Mengadaptasi hierarki visual, proporsi dua kolom desktop, aksen biru profesional, kartu beradius halus, dan tata letak minimalis modern.
2. **One Page Navigation & Smooth Scroll:** Perpindahan antar-bagian (*Beranda*, *Tentang Saya*, *Keahlian*, *Proyek*, *Pengalaman*, *Kontak*) berlangsung mulus dengan kompensasi posisi *sticky navbar*.
3. **Scroll Spy / Indikator Menu Aktif:** Menu navigasi secara otomatis menyoroti tautan yang sedang aktif sesuai posisi scroll pengguna.
4. **Navigasi Seluler (Hamburger Menu):** Transisi animasi tiga garis (*hamburger*) menjadi silang (*X*) yang ramah sentuhan untuk perangkat mobile.
5. **Mode Terang & Gelap (Light / Dark Mode):**
   - Transisi warna yang nyaman di mata.
   - Preferensi tema disimpan secara persisten di `localStorage`.
   - Mendeteksi preferensi default sistem operasi (*prefers-color-scheme*).
6. **Animasi Reveal Halus:** Menggunakan `IntersectionObserver` bawaan browser untuk efek transisi kemunculan saat elemen digulir masuk ke area pandang layar.
7. **Kartu Keahlian Teknis (6 Kategori):**
   - Pemrograman (PHP, JavaScript, HTML, CSS)
   - Framework (Laravel, Bootstrap)
   - Database (MySQL, Dasar-dasar SQL)
   - Alat Pengembangan (Git, GitHub, Visual Studio Code)
   - Jaringan & Infrastruktur (Konfigurasi Router, DNS, Dasar Firewall, Jaringan LAN)
   - Aplikasi Perkantoran (Microsoft Excel, Word, PowerPoint)
8. **Kartu Proyek Interaktif & Modal Rincian:**
   - Proyek 1: *Sistem Manajemen Inventory Warung Kaos* (Laravel, PHP, MySQL, JavaScript).
   - Proyek 2: *Website Rental PlayStation Fahmy Netgame* (Laravel, PHP, MySQL, Bootstrap).
   - Proyek 3: *Aplikasi Pencatatan Keuangan Pribadi* (Java, Android Studio, SQLite, XML).
   - Efek *zoom* dan bingkai mockup ponsel Android interaktif untuk proyek aplikasi.
   - Tombol *Lihat Proyek* membuka jendela modal interaktif dengan ringkasan fitur lengkap.
9. **Timeline Pengalaman Kerja & Sertifikasi:** Garis waktu vertikal rapi untuk pengalaman magang di Studio Web dan 4 kartu sertifikasi keahlian (*Pelatihan Advance Microsoft Office*, *Sertifikat Magang Web Developer*, *Sertifikasi English Conversation*, dan *Sertifikasi Digital Marketing*).
10. **Formulir Kontak dengan Validasi Komprehensif:**
    - Validasi format email RFC, nama lengkap, subjek, dan pesan.
    - Umpan balik pesan kesalahan dan status dalam Bahasa Indonesia profesional.
    - Menyediakan informasi transparan bahwa formulir berjalan dalam mode statis serta menyediakan tautan langsung ke WhatsApp dan email.
11. **Tombol Kembali ke Atas (Back to Top):** Tombol melayang dinamis yang muncul setelah pengguna menggulir ke bawah lebih dari 350 piksel.
12. **Unduh CV Otomatis:** Tautan tombol unduh terhubung langsung ke berkas PDF CV Khoirul Anam.

---

## 📱 Responsivitas Layar

Telah diuji dan dioptimalkan pada berbagai ukuran layar standar:
- **Desktop Lebar:** 1440px ke atas
- **Laptop:** 1024px
- **Tablet:** 768px
- **Smartphone Modern:** 390px (iPhone / Android)
- **Smartphone Kecil:** 320px

---

## 💻 Cara Menjalankan Website Secara Lokal

Anda dapat menjalankan website ini dengan beberapa cara mudah:

### Cara 1: Menjalankan Langsung via Tombol Run / F5 di Visual Studio Code (Paling Praktis)
1. Buka folder proyek di Visual Studio Code.
2. Tekan tombol **F5** pada keyboard atau buka menu **Run > Start Debugging**.
3. Pilih **"Buka Portofolio di Chrome"** atau **"Buka Portofolio di Microsoft Edge"**. Browser akan langsung terbuka menampilkan website portofolio.

### Cara 2: Menjalankan Server Lokal melalui Terminal
Buka terminal di VS Code (`Ctrl + ~`) dan ketik salah satu perintah berikut:
```bash
npm start
```
*atau*
```bash
node server.js
```
Server lokal akan aktif di `http://localhost:8080` dan jendela browser Anda akan terbuka secara otomatis!

### Cara 3: Menggunakan Ekstensi Live Server
1. Pasang ekstensi **Live Server** di VS Code.
2. Klik kanan pada berkas `index.html`, lalu pilih **"Open with Live Server"**.

### Cara 4: Buka Langsung Berkas HTML
Buka File Explorer Windows, arahkan ke folder `porto/`, lalu klik dua kali berkas `index.html`.

---

© 2026 **Khoirul Anam**. Seluruh hak cipta dilindungi undang-undang.
