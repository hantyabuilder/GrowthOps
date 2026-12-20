# GrowthOps Multi-Agent Full Marketing Team

Aplikasi web interaktif berbasis **Multi-Agent AI** yang mensimulasikan dan menjalankan alur kerja satu departemen pemasaran lengkap (*Full-Stack Marketing Department*). Pengguna cukup mengisi satu brief bisnis, lalu 6 agen AI spesialis berkoordinasi secara berurutan menggunakan **Gemini API** untuk menghasilkan rencana pemasaran menyeluruh—mulai dari strategi merek hingga audit KPI dan eksperimen A/B testing—lengkap dengan **Chatbox AI Konsultan Pemasaran** di halaman utama.

---

## Daftar 6 Agen AI Spesialis

| No | Peran | Tanggung Jawab Utama | Output |
| --- | --- | --- | --- |
| 01 | **Chief Marketing Officer / Brand Strategist** | Membedah produk, menentukan ICP, UVP, positioning kompetitor, dan alokasi anggaran per tahap funnel (*Awareness, Consideration, Conversion, Retention*). | Master Marketing Strategy & Peta Persona Pembeli |
| 02 | **Performance Ads & Media Buyer** | Merancang struktur kampanye Google Search Ads dan Meta/TikTok Ads berdasarkan strategi Agen 1. | Daftar kata kunci intent tinggi, kata kunci negatif, 3 variasi copy Google Ads, serta 3 konsep hook & skrip video sosial |
| 03 | **SEO & Organic Content Lead** | Menyusun peta jalan konten organik jangka menengah lintas kanal. | Kalender konten 14 hari, 5 ide artikel pilar/programmatic SEO, dan 1 kerangka artikel edukasi mendalam |
| 04 | **Conversion & Funnel Copywriter** | Merancang halaman penawaran berkonversi tinggi dan pesan tindak lanjut prospek. | Wireframe teks Landing Page lengkap, 3 urutan pesan WhatsApp, dan 3 urutan Email Marketing |
| 05 | **Creative & Visual Director** | Menerjemahkan konsep kampanye menjadi arahan visual yang konsisten. | Panduan identitas visual (warna, tipografi, fotografi), 3 konsep desain (Banner, Carousel, Thumbnail), dan prompt siap pakai untuk **Imagen / Nano Banana** |
| 06 | **Growth Analyst & KPI Auditor** | Mengaudit keselarasan pesan Agen 1–5 dan merumuskan target performa terukur. | Ringkasan eksekutif, audit lintas kanal, tabel target KPI (CTR, CPC, Conversion Rate, CPA, ROAS), rencana A/B testing 2 minggu, dan checklist aksi |

---

## Fitur Utama

- **Panel Brief Bisnis Interaktif:** Input nama produk/layanan, deskripsi & keunggulan, target audiens & lokasi pasar, estimasi anggaran bulanan (Rp) dengan preset cepat, pilihan tujuan utama, serta tombol **Muat Contoh Brief Bisnis** (SaaS HRIS, Klinik Gigi Estetika, Kopi Specialty D2C).
- **Visualisasi Rapat Tim Real-Time:** Stepper 6 peran departemen pemasaran lengkap dengan indikator progres dan status masing-masing agen (*Siap*, *Bekerja...*, *Selesai*, *Perlu ulang*).
- **Dashboard Hasil 6 Tab:** Navigasi khusus per peran dengan filter interaktif (tipe kata kunci Google Ads, kanal kalender konten 14 hari), pratinjau SERP iklan, wireframe landing page, mockup chat WhatsApp, swatch palet warna, dan tabel KPI dengan angka tabular.
- **Jalankan Ulang per Agen:** Perbarui atau ulangi satu peran tertentu tanpa harus menjalankan ulang keseluruhan alur kerja.
- **Chatbox AI Konsultan Pemasaran:** Tersedia langsung di halaman utama dan otomatis terhubung dengan brief bisnis serta hasil agen yang sudah dibuat untuk diskusi lanjutan, revisi copy, atau evaluasi anggaran.
- **Salin & Ekspor Dokumen:** Tombol **Salin** pada setiap bagian maupun tab, serta fitur **Unduh Master Marketing Plan** dalam format `.md` (Markdown) atau `.txt` (teks polos).
- **Penyimpanan Lokal Otomatis:** Brief terakhir, hasil agen, dan riwayat obrolan disimpan di `localStorage` browser sehingga tidak hilang saat halaman dimuat ulang.

---

## Teknologi yang Digunakan

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React
- **Backend:** Node.js, Express 4, `tsx`, `dotenv`
- **AI SDK:** `@google/genai` (Gemini Interactions API dengan model `gemini-helium` di sisi server)
- **Tipografi:** Plus Jakarta Sans, DM Sans, dan IBM Plex Mono

---

## Prasyarat

Sebelum melakukan instalasi secara lokal, pastikan lingkungan Anda sudah memenuhi kebutuhan berikut:

- **Node.js** versi `22.x` atau lebih baru (direkomendasikan `v22.14+`)
- **npm** (terinstal otomatis bersama Node.js)
- **Gemini API Key** aktif dari Google AI Studio

---

## Cara Instalasi Lokal

1. **Unduh atau clone repositori**
   ```bash
   git clone <url-repositori-anda>
   cd <nama-folder-proyek>
   ```

2. **Pasang seluruh dependensi**
   ```bash
   npm install
   ```

3. **Siapkan file environment (`.env`)**
   Salin file `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
   Lalu buka file `.env` dan isi nilai `GEMINI_API_KEY`:
   ```env
   GEMINI_API_KEY="MASUKKAN_GEMINI_API_KEY_ANDA"
   APP_URL="http://localhost:3000"
   ```

   > **Catatan Keamanan:** Jangan pernah meng-commit file `.env` ke repositori publik. Semua pemanggilan Gemini API dilakukan sepenuhnya di sisi server (`server.ts`) sehingga API key tidak dikirim ke browser.

4. **Jalankan aplikasi (Mode Development)**
   ```bash
   npm run dev
   ```
   Server Express beserta middleware Vite akan berjalan pada:
   ```text
   http://localhost:3000
   ```

---

## Menjalankan untuk Produksi (Production)

1. **Build frontend statis**
   ```bash
   npm run build
   ```
   Perintah ini akan menghasilkan bundle produksi di folder `dist/`.

2. **Jalankan server produksi**
   ```bash
   NODE_ENV=production npm run start
   ```
   Aplikasi akan menyajikan file hasil build dari `dist/` sekaligus endpoint API `/api/*` di port `3000` (atau port yang ditentukan melalui environment variable `PORT`).

---

## Skrip NPM yang Tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server development Express + Vite (`tsx server.ts`) di port `3000`. |
| `npm run build` | Membangun bundle produksi frontend ke folder `dist/`. |
| `npm run start` | Menjalankan server (`node server.ts`). |
| `npm run lint` | Menjalankan pengecekan tipe TypeScript (`tsc --noEmit`). |
| `npm run clean` | Menghapus folder hasil build `dist/`. |

---

## Struktur Direktori Utama

```text
├── server.ts                         # Server Express, integrasi Gemini API (/api/agents/run & /api/chat), & Vite middleware
├── index.html                        # Entry HTML, metadata SEO, dan pemuatan Google Fonts
├── metadata.json                     # Metadata aplikasi & deklarasi kapabilitas server-side Gemini API
├── package.json                      # Dependensi dan skrip NPM
├── .env.example                      # Contoh konfigurasi environment variable
└── src/
    ├── main.tsx                      # Entry point React
    ├── index.css                     # Konfigurasi Tailwind CSS v4 & token tema (white, deep navy, emerald)
    ├── App.tsx                       # Shell utama, orkestrasi 6 agen berurutan, persistensi localStorage, & ekspor
    ├── types/
    │   └── marketing.ts              # Tipe TypeScript & metadata seluruh 6 agen
    ├── data/
    │   └── presets.ts                # Contoh brief bisnis Indonesia, preset anggaran, & formatter Rupiah
    ├── utils/
    │   └── exportMarkdown.ts         # Pembentuk dokumen Master Marketing Plan (.md / .txt)
    ├── assets/images/                # Aset gambar studio editorial
    └── components/
        ├── BriefPanel.tsx            # Form input Brief Bisnis (sisi kiri)
        ├── TeamStepper.tsx           # Stepper visualisasi rapat tim 6 peran (bagian atas)
        ├── DepartmentDashboard.tsx   # Kontainer tab 6 peran, toolbar aksi, loading/empty/error state
        ├── MarketingChatbox.tsx      # Chatbox AI Konsultan Pemasaran di halaman utama
        ├── CopyButton.tsx            # Tombol salin ke clipboard dengan umpan balik instan
        └── tabs/
            ├── CmoTab.tsx            # Tab 1: Strategi & Persona (CMO)
            ├── AdsTab.tsx            # Tab 2: Iklan Berbayar (Performance Ads)
            ├── SeoTab.tsx            # Tab 3: Konten & SEO (Organic Lead)
            ├── FunnelTab.tsx         # Tab 4: Landing Page & WA/Email (Funnel Copywriter)
            ├── CreativeTab.tsx       # Tab 5: Arahan Visual & Prompt Gambar (Creative Director)
            └── AnalystTab.tsx        # Tab 6: Target KPI & A/B Testing (Growth Analyst)
```

---

## Endpoint API Server

| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| `POST` | `/api/agents/run` | Menjalankan satu agen spesialis (`cmo`, `ads`, `seo`, `funnel`, `creative`, atau `analyst`) dengan konteks brief dan output agen sebelumnya. Mengembalikan JSON terstruktur. |
| `POST` | `/api/chat` | Melayani percakapan pada Chatbox AI Konsultan Pemasaran dengan konteks brief bisnis dan ringkasan hasil agen yang tersedia. |
| `GET` | `/api/health` | Endpoint pengecekan kesehatan server (`{ "status": "ok" }`). |

---

## Troubleshooting Singkat

- **Error `GEMINI_API_KEY belum terkonfigurasi` atau `403 / API_KEY_INVALID`:** Pastikan `GEMINI_API_KEY` sudah terisi dengan benar di file `.env` (lokal) atau pada panel **Settings > Secrets** (di lingkungan AI Studio), lalu muat ulang server.
- **Error `429 / Kuota terlampaui`:** Batas laju (*rate limit*) API sedang tercapai. Tunggu beberapa saat lalu gunakan tombol **Coba Lagi** pada agen yang gagal atau jalankan ulang pesan di Chatbox AI.
- **Port `3000` sudah digunakan:** Hentikan proses lain di port `3000` atau jalankan dengan port berbeda, misalnya `PORT=3001 npm run dev`.
- **Gagal menjalankan `node server.ts` di Node versi lama:** Gunakan **Node.js `22.14+`** atau jalankan menggunakan `npx tsx server.ts`.
