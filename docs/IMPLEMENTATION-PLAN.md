# Implementation Plan
## Namu Hejo Glamping Riverside — Next.js Frontend (Decoupled REST API Ready)

Dokumen ini menjadi rencana kerja bertahap untuk membangun landing page **Namu Hejo Glamping Riverside** menggunakan **Next.js (App Router) + TypeScript + Tailwind CSS**, yang siap tersambung ke **REST API + Dashboard CMS terpisah** di masa depan.

---

## 1. Keputusan Arsitektur

- **Framework Frontend:** Next.js (App Router), React, TypeScript.
- **Styling & Ikon:** Tailwind CSS + `lucide-react` (SVG konsisten, tanpa emoji ikon).
- **Font Loading:** `next/font/google` (`Playfair_Display` + `Inter`).
- **Strategi Data:** *API-First with Static Fallback* — seluruh section membaca tipe data `LandingDataResponse` dari `src/lib/api-client.ts`. Saat `API_BASE_URL` belum diisi, aplikasi otomatis memakai `src/data/namuhejo-fallback.ts` yang bersumber 100% dari [compro NH.pdf](file/compro%20NH.pdf).
- **Integrasi CMS Masa Depan:** Cukup menyalakan backend REST API sesuai [API-SPEC.md](API-SPEC.md) dan mengisi `.env` (`API_BASE_URL` & `NEXT_PUBLIC_API_BASE_URL`).

---

## 2. Rencana Struktur Direktori Next.js

```text
namuhejo/
├── AGENTS.md
├── docs/
│   ├── PRD.md
│   ├── USER-GUIDELINE.md
│   ├── USER-FLOW.md
│   ├── API-SPEC.md
│   └── IMPLEMENTATION-PLAN.md
├── public/
│   └── images/
│       ├── brand/            # Logo Namu Hejo
│       ├── hero/             # Foto hero riverside tent
│       ├── glamping/         # Foto interior & eksterior tenda
│       ├── outdoor/          # Rafting, ATV, Paintball, Offroad
│       ├── gathering/        # Live Music, Bubble Party, Team Building
│       ├── fnb/              # BBQ, Kambing Guling, Liwet, Coffee Break
│       └── facilities/       # Kedai Enha, Gazebo, Lapangan Hijau, Mushola
└── src/
    ├── app/
    │   ├── layout.tsx        # Root layout, Google Fonts, Metadata/OG, JSON-LD
    │   ├── page.tsx          # Server Component utama (fetch getLandingData)
    │   └── globals.css       # Tailwind + CSS custom properties & reduced-motion
    ├── types/
    │   └── landing.ts        # Interface TypeScript sesuai API-SPEC.md
    ├── data/
    │   └── namuhejo-fallback.ts
    ├── lib/
    │   ├── api-client.ts     # getLandingData() & submitInquiry() dengan fallback
    │   └── whatsapp.ts       # buildWhatsAppUrl() deterministik
    └── components/
        ├── Navbar.tsx        # Sticky Glassmorphism navbar + mobile drawer
        ├── HeroSection.tsx   # Full-bleed hero + Glass badge + CTA
        ├── AboutSection.tsx  # Tentang, Visi/Misi, 3 Kenapa Harus Kami
        ├── GlampingSection.tsx # Showcase unit + 10 fasilitas dalam
        ├── ServicesBento.tsx # Client Component: filter tab + Bento Grid (B–E) + Modal
        ├── BookingBuilder.tsx # Client Component: pilih segmen & layanan -> WA / API
        ├── ContactFooter.tsx # Alamat Pangalengan, Peta/Maps link & kontak resmi
        └── MobileStickyCta.tsx # Sticky bottom bar mobile (< 768px)
```

---

## 3. Tahapan Implementasi & Acceptance Criteria

### Phase 0 — Inisialisasi Proyek Next.js & Ekstraksi Aset
- **Tugas:**
  1. Inisialisasi proyek Next.js (`App Router`, `TypeScript`, `Tailwind CSS`, `ESLint`) di `C:\laragon\www\namuhejo` tanpa menimpa `AGENTS.md`, `docs/` (termasuk `docs/file/compro NH.pdf`).
  2. Instal paket `lucide-react`.
  3. Ekstrak gambar dari [compro NH.pdf](file/compro%20NH.pdf) (atau terima aset foto asli dari pemilik), konversi ke format `.webp` teroptimasi, dan simpan rapi di `public/images/...`.
  4. Konfigurasi `next.config.ts` (`images.remotePatterns` siap untuk domain CMS/CDN nantinya).
- **Acceptance Criteria:** `npm run dev` berjalan normal; seluruh gambar tersedia dengan dimensi jelas; tidak ada placeholder gambar rusak.

### Phase 1 — Design System, Tokens & Metadata SEO
- **Tugas:**
  1. Setup `Playfair Display` dan `Inter` via `next/font/google` di `src/app/layout.tsx`.
  2. Definisikan seluruh warna semantik, radius (`20px`), dan aturan `@media (prefers-reduced-motion: reduce)` di `src/app/globals.css` sesuai [USER-GUIDELINE.md](USER-GUIDELINE.md).
  3. Tambahkan metadata SEO Open Graph dan schema JSON-LD `LodgingBusiness` di `layout.tsx`.
- **Acceptance Criteria:** Font termuat tanpa FOUT parah; token warna memenuhi rasio kontras minimum `4.5:1`.

### Phase 2 — Tipe Data, Kontrak API & Fallback Data Layer
- **Tugas:**
  1. Buat `src/types/landing.ts` sesuai kontrak [API-SPEC.md](API-SPEC.md).
  2. Isi `src/data/namuhejo-fallback.ts` dengan seluruh konten terverifikasi dari [compro NH.pdf](file/compro%20NH.pdf) (termasuk perbaikan ejaan *Live Music*).
  3. Implementasikan `src/lib/api-client.ts` (`getLandingData()` dengan timeout 3 detik + fallback aman, serta `submitInquiry()`) dan `src/lib/whatsapp.ts`.
- **Acceptance Criteria:** Unit test atau verifikasi manual memastikan `buildWhatsAppUrl()` menghasilkan pesan rapi dan `getLandingData()` tetap mengembalikan data lengkap saat `API_BASE_URL` kosong/gagal.

### Phase 3 — Pembangunan Komponen Landing Page (Minimalism + Editorial + Bento + Glass)
- **Tugas:**
  1. Bangun `Navbar.tsx` (sticky glassmorphism, hamburger menu aksesibel keyboard, touch target >= 44px).
  2. Bangun `HeroSection.tsx` (`next/image` dengan `priority`, overlay scrim kontras tinggi, glass badge kapasitas 4 pax, CTA primer & sekunder).
  3. Bangun `AboutSection.tsx` & `GlampingSection.tsx` (narasi, 3 keunggulan, visi/misi ringkas, serta grid 10 fasilitas dalam dengan ikon Lucide).
  4. Bangun `ServicesBento.tsx` (tab filter `Semua`, `Outdoor`, `Gathering`, `F&B`, `Fasilitas Umum`; layout Bento asimetris `2x2` / `2x1` / `1x1`; modal detail layanan aksesibel keyboard `Esc` + focus return).
- **Acceptance Criteria:** Seluruh layanan kategori A–E dari PDF tampil lengkap; tidak ada emoji sebagai ikon; modal & tab bekerja penuh via keyboard.

### Phase 4 — Booking Builder, Kontak & Integrasi REST API Readiness
- **Tugas:**
  1. Bangun `BookingBuilder.tsx` dengan pemilihan segmen (`Keluarga`, `Komunitas`, `Corporate`), sinkronisasi layanan yang dipilih dari Bento Grid, validasi input inline, serta dua mode kirim:
     - **Default (tanpa backend):** langsung buka WhatsApp `6287817342068` dengan pesan terformat.
     - **Saat `NEXT_PUBLIC_API_BASE_URL` aktif:** `POST /api/v1/inquiries` dulu, lalu tampilkan konfirmasi + tombol lanjut WhatsApp (dengan fallback otomatis ke WhatsApp bila API error).
  2. Bangun `ContactFooter.tsx` & `MobileStickyCta.tsx`.
- **Acceptance Criteria:** Seluruh kasus error & fallback dari [USER-FLOW.md](USER-FLOW.md) teruji; nomor WA, email, IG, dan alamat sesuai 100% dengan PDF.

### Phase 5 — Verifikasi Kualitas, Responsivitas & Readiness Produksi
- **Tugas:**
  1. Jalankan `npm run lint` dan `npm run build` tanpa error maupun warning TypeScript.
  2. Audit visual & scroll di breakpoint `375px`, `768px`, `1024px`, dan `1440px` (pastikan nol horizontal overflow).
  3. Audit aksesibilitas (kontras warna, `alt` text, focus ring, `prefers-reduced-motion`) dan Core Web Vitals (LCP, CLS < 0.1).
  4. Dokumentasikan variabel `.env.example` (`API_BASE_URL`, `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_WA_NUMBER`) untuk tim backend CMS nanti.
- **Acceptance Criteria:** Build produksi lolos 100%, semua checklist pra-rilis di [AGENTS.md](../AGENTS.md) dan [USER-GUIDELINE.md](USER-GUIDELINE.md) terpenuhi.

---

### Phase 6 — Frontend Dashboard CMS (Tahap Lanjutan, 4 Layar Inti)
- **Tugas:**
  1. Setup `/login`, guard sesi (`401` -> `/login`), layout sidebar 4 menu, dan metadata `noindex, nofollow`.
  2. Bangun `/inquiries`: list, filter status/segmen, detail drawer, tombol follow-up WhatsApp, dan update status.
  3. Bangun `/content`: form terstruktur untuk `SiteInfo` & `GlampingInfo` dengan validasi inline.
  4. Bangun `/services`: CRUD layanan kategori `B–E` + upload media WebP + konfirmasi hapus, lalu verifikasi `npm run lint` & `npm run build`.
- **Acceptance Criteria:** Seluruh kontrak admin di [API-SPEC.md](API-SPEC.md) §6 berjalan dengan state *loading*, *empty*, dan *error* yang lengkap.
