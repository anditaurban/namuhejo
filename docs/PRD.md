# Product Requirements Document (PRD)
## Namu Hejo Glamping Riverside — Landing Page

- **Versi:** 1.0
- **Status:** Draft SOT (Baseline dari [compro NH.pdf](file/compro%20NH.pdf))
- **Terakhir Diperbarui:** 2026-12-09
- **Sumber Konten Primer:** [compro NH.pdf](file/compro%20NH.pdf)

---

## 1. Latar Belakang & Ringkasan Produk

**Namu Hejo Glamping Riverside** adalah destinasi glamping premium tepi sungai di kawasan Pangalengan, Kabupaten Bandung, Jawa Barat. Saat ini informasi profil perusahaan dan layanan masih tersaji dalam dokumen PDF ([compro NH.pdf](file/compro%20NH.pdf)) dan halaman web eksisting (`https://page.namuhejo.id/`).

Landing page ini dibangun untuk mengubah materi company profile menjadi pengalaman web modern yang cepat, visual-first, mudah dipindai di perangkat mobile maupun desktop, dan mampu mengonversi pengunjung menjadi prospek reservasi (*booking inquiry*) melalui WhatsApp maupun formulir permintaan penawaran.

### Visi & Nilai Inti (dari Company Profile)
- **Visi:** Menjadi destinasi glamping terkemuka di Indonesia yang menginspirasi keseimbangan antara kemewahan, keindahan alam, dan pengalaman yang mendalam bagi keluarga, komunitas, serta perusahaan.
- **4 Pilar Nilai:**
  1. Akomodasi Nyaman (*glamping nyaman dekat dengan alam*).
  2. Pelayanan Ramah dan Profesional.
  3. Mendukung Aktivitas Rekreasi dan Edukasi (*kebersamaan, pengembangan diri, kesadaran lingkungan*).
  4. Mengelola Operasi yang Berkelanjutan (*konservasi dan tanggung jawab lingkungan*).

---

## 2. Tujuan Bisnis & Metrik Keberhasilan

| Tujuan | Indikator Keberhasilan (KPI) |
|---|---|
| Meningkatkan konversi reservasi & permintaan penawaran paket | Rasio klik CTA WhatsApp / submit formulir inquiry dari total pengunjung |
| Mempermudah eksplorasi paket tanpa membaca PDF 10 halaman | Pengunjung dapat melihat unit glamping, aktivitas, F&B, dan fasilitas umum dalam <= 3 scroll/klik |
| Mendukung kebutuhan B2C (keluarga) dan B2B (corporate/komunitas) | Tersedia jalur inquiry berbeda (Staycation Keluarga vs Paket Group/Team Building) |
| Kinerja web cepat di koneksi mobile wisatawan | Lighthouse Performance >= 90, Accessibility >= 95, CLS < 0.1 |

---

## 3. Target Pengguna (Personas)

1. **Persona A — Keluarga / Liburan Akhir Pekan (B2C)**
   - **Kebutuhan:** Ingin memastikan kenyamanan tidur (kapasitas 4 orang / 2 Queen Bed), kamar mandi pribadi dengan *water heater*, sarapan, keamanan anak, mushola, dan suasana sungai yang tenang.
   - **Perilaku:** Dominan mengakses via smartphone, membandingkan foto kamar & fasilitas, lalu cepat menghubungi WhatsApp untuk cek tanggal kosong.

2. **Persona B — Panitia Komunitas / Gathering Teman (Group Leisure)**
   - **Kebutuhan:** Mencari paket seru dan *instagrammable*—kombinasi menginap + Rafting, ATV, Paintball, Offroad, Live Music, atau Bubble Party + paket makan BBQ/Liwet.
   - **Perilaku:** Memeriksa variasi aktivitas dan foto keseruan grup sebelum berdiskusi di grup WhatsApp mereka.

3. **Persona C — HRD / Panitia Outing Perusahaan (B2B / Corporate)**
   - **Kebutuhan:** Membutuhkan lokasi strategis dengan fasilitas lengkap untuk *team building*: Lapangan Hijau, Gazebo/ruang serbaguna, Coffee Break & Snack Box, Kambing Guling/Liwet Prasmanan, serta profil resmi yang meyakinkan.
   - **Perilaku:** Mengakses dari desktop saat jam kerja, mengecek kredibilitas, alamat lengkap, daftar fasilitas umum, dan meminta penawaran (*quotation*) resmi.

---

## 4. Ruang Lingkup Fitur (Functional Requirements)

### FR-01: Navigasi Sticky & Hero Section
- Sticky header dengan aksen Glassmorphism ringan: logo **Namu Hejo Riverside**, tautan anchor (`Tentang`, `Glamping`, `Aktivitas`, `Kuliner & Fasilitas`, `Kontak`), dan tombol CTA utama **Reservasi**.
- Hero section full-bleed menampilkan foto tenda glamping tepi sungai dengan overlay gelap terkontrol untuk keterbacaan teks.
- Headline mengadopsi tagline resmi: *"Unleashed New Memorable Adventure With Your Beloved One at Namu Hejo."*
- Floating badge ringkas (mis. `Pangalengan, Bandung` · `4 Pax / Unit` · `Riverside Camp`) + CTA primer (**Pesan via WhatsApp**) & CTA sekunder (**Jelajahi Paket**).

### FR-02: Tentang Kami, Visi/Misi & "Kenapa Harus Kami?"
- Ringkasan narasi tentang Namu Hejo Glamping Riverside dan lokasi strategis Pangalengan.
- 3 Keunggulan utama sesuai PDF:
  1. **Lokasi Strategis** (sungai, hutan, pegunungan Pangalengan yang sejuk).
  2. **Konsep Menyatu dengan Alam** (harmoni kenyamanan modern dan alam sekitar).
  3. **Fasilitas Lengkap** (akomodasi glamping, aktivitas outdoor, hingga ruang serbaguna).
- Ringkasan 4 pilar pelayanan & keberlanjutan (dapat disajikan ringkas/accordion agar halaman tetap padat dan rapi).

### FR-03: Showcase Unit Glamping & 10 Fasilitas Dalam (Kategori A)
- Kartu/section khusus **A. Glamping & Fasilitas Dalam** dengan galeri foto eksterior tepi sungai & interior unit.
- Menampilkan daftar lengkap 10 fasilitas unit secara visual dengan ikon SVG:
  1. Kamar Mandi Pribadi
  2. Water Heater
  3. Mineral Water
  4. 2 Queen Bed (kapasitas 4 orang)
  5. Meja & Kursi Lesehan
  6. Selimut
  7. Listrik (Stop Kontak)
  8. Sarapan untuk 4 pax
  9. Private Api Unggun
  10. WiFi

### FR-04: Bento Grid Layanan & Aktivitas (Kategori B, C, D, E)
Penyajian dalam struktur **Bento Grid** interaktif dengan filter kategori atau tab/anchor jelas:
- **B. Outdoor Activity:**
  1. Rafting
  2. ATV
  3. Paintball
  4. Offroad
- **C. Gathering Activity:**
  1. Live Music
  2. Bubble Party
  3. Team Building
- **D. Food & Beverage:**
  1. BBQ Package
  2. Kambing Guling
  3. Liwet Prasmanan
  4. Coffee Break & Snack Box
- **E. Fasilitas Umum:**
  1. Kedai Enha
  2. Gazebo
  3. Lapangan Hijau
  4. Mushola

### FR-05: Paket / Builder Permintaan Reservasi (WhatsApp & Inquiry)
- Pengunjung dapat memilih tipe kebutuhan (**Staycation Keluarga**, **Komunitas / Adventure**, atau **Corporate Gathering**), memilih aktivitas/F&B tambahan yang diminati, menentukan estimasi jumlah peserta & tanggal rencana, lalu:
  - Langsung membuka WhatsApp (`6287817342068`) dengan pesan terstruktur otomatis, **atau**
  - Mengirim form inquiry (jika backend API diaktifkan sesuai [API-SPEC.md](API-SPEC.md)).

### FR-06: Lokasi, Peta & Kontak Resmi
- Menampilkan alamat lengkap: *Pulosari, Kec. Pangalengan, Kabupaten Bandung, Jawa Barat 40378*.
- Embed peta / tombol arah Google Maps Pangalengan (tautan akurat setelah koordinat pin dikonfirmasi pemilik).
- Informasi kontak resmi:
  - WhatsApp/Telp: `6287817342068`
  - Email: `namuhejo.marketing@gmail.com`
  - Instagram: `@namuhejo`
  - Website: `https://page.namuhejo.id/`

### FR-07: Frontend Dashboard CMS (Tahap Lanjutan — 4 Layar Inti)
- **Persona D — Admin / Tim Marketing Namu Hejo:** Mengelola prospek reservasi masuk dan memperbarui konten landing page tanpa menyentuh kode.
- **Ruang Lingkup v1 CMS (Minimal & YAGNI):**
  1. `/login` — Autentikasi admin tunggal.
  2. `/inquiries` *(default setelah login)* — Inbox permintaan dari `BookingBuilder`, filter status (`new`, `contacted`, `quoted`, `closed`), update status, dan tombol follow-up WhatsApp.
  3. `/content` — Edit profil situs, kontak, 3 keunggulan, visi/misi, serta info unit glamping & 10 fasilitasnya (`SiteInfo` & `GlampingInfo`).
  4. `/services` — CRUD layanan kategori `B–E` (`ServiceItem`, `bento_span`, dan upload foto WebP/JPEG).
- *Catatan:* Multi-role RBAC, grafik analitik, dan log audit perubahan dilewati di v1 sampai jumlah admin > 2 orang.

---

## 5. Non-Functional Requirements (NFR)

- **Aksesibilitas:** Memenuhi WCAG 2.1 Level AA — kontras minimum `4.5:1`, navigasi keyboard penuh (`Tab`, `Enter`, `Esc`), *focus ring* terlihat, `alt` deskriptif pada semua foto.
- **Responsivitas:** Layout adaptif sempurna tanpa *horizontal overflow* di `375px` (mobile), `768px` (tablet), `1024px` (laptop), dan `1440px` (desktop).
- **Performa:** Gambar dikompresi (WebP/AVIF), `loading="lazy"` untuk gambar di bawah *fold*, `fetchpriority="high"` untuk hero image, ukuran bundle JS minimal.
- **SEO & Shareability:** Tag meta Open Graph, Twitter Card, judul/deskripsi lokal (*"Glamping Pangalengan Tepi Sungai — Namu Hejo"*), struktur heading tunggal `<h1>` yang semantik, dan JSON-LD `LodgingBusiness` / `LocalBusiness`.

---

## 6. Di Luar Ruang Lingkup v1 (Out of Scope)

- Payment gateway / pembayaran kartu kredit & virtual account otomatis secara real-time.
- Sistem manajemen kalender kamar multi-unit / PMS (*Property Management System*) penuh di v1 (dapat ditambahkan di v2 setelah koordinasi operasional).
- Pembuatan ulasan/testimoni fiktif atau harga promo tanpa persetujuan tertulis pemilik Namu Hejo.

---

## 7. Arsitektur Stack & Ketergantungan Terbuka

1. **Arsitektur Sistem (Ditetapkan):**
   - **Frontend:** **Next.js (App Router) + TypeScript + Tailwind CSS** yang *decoupled* (menggunakan data adapter sesuai [API-SPEC.md](API-SPEC.md)).
   - **Backend CMS (Tahap Berikutnya):** **REST API terpisah + Dashboard CMS** yang dapat disambungkan lewat `API_BASE_URL` / `NEXT_PUBLIC_API_BASE_URL` tanpa merombak komponen UI frontend.
2. **Aset Foto Resolusi Tinggi:** Foto-foto dari [compro NH.pdf](file/compro%20NH.pdf) dapat diekstrak sebagai baseline, namun foto asli beresolusi tinggi dari tim marketing sangat disarankan untuk hasil terbaik di layar Retina.
3. **Koordinat Google Maps & Harga Paket:** Perlu konfirmasi dari pihak Namu Hejo apakah ingin menampilkan rentang harga indikatif atau tetap *by inquiry* (nantinya dapat dikelola dinamis dari CMS).
