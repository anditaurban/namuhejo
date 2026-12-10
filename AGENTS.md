<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# Namu Hejo Glamping Riverside — Source of Truth (SOT)

Bagian ini adalah panduan operasional utama (*entry point*) bagi AI coding agent dan developer yang mengerjakan proyek landing page **Namu Hejo Glamping Riverside**.

## 1. Ringkasan Proyek

- **Nama Brand:** Namu Hejo Glamping Riverside (녹색 나무)
- **Tagline:** *"Unleashed New Memorable Adventure With Your Beloved One at Namu Hejo."*
- **Lokasi:** Pulosari, Kec. Pangalengan, Kabupaten Bandung, Jawa Barat 40378
- **Target Audiens:** Keluarga (*family staycation*), komunitas (*adventure/gathering*), dan perusahaan (*corporate outing / team building*).
- **Materi Sumber Utama:** [compro NH.pdf](docs/file/compro%20NH.pdf)

---

## 2. Hirarki Source of Truth (SOT)

Sebelum mengubah kode, desain, atau konten, baca dan patuhi urutan SOT berikut:

1. [AGENTS.md](AGENTS.md) — Aturan kerja agent, batasan konten, aturan Next.js 16, dan standar kualitas.
2. [docs/PRD.md](docs/PRD.md) — Tujuan bisnis, target persona, ruang lingkup fitur, dan kriteria sukses.
3. [docs/USER-GUIDELINE.md](docs/USER-GUIDELINE.md) — Sistem desain visual (*Bento Grid + Minimalism + Swiss Editorial + Glassmorphism*), token warna, tipografi, ikonografi, aksesibilitas, dan panduan copywriting.
4. [docs/USER-FLOW.md](docs/USER-FLOW.md) — Alur pengguna end-to-end, state halaman, dan alur konversi WhatsApp/form inquiry.
5. [docs/API-SPEC.md](docs/API-SPEC.md) — Skema data katalog layanan, kontrak deep-link WhatsApp, dan spesifikasi endpoint inquiry/ketersediaan.
6. [docs/IMPLEMENTATION-PLAN.md](docs/IMPLEMENTATION-PLAN.md) — Tahapan eksekusi, daftar tugas, dan checklist verifikasi.

Jika ada konflik antara asumsi umum dan isi SOT atau [compro NH.pdf](docs/file/compro%20NH.pdf), **SOT dan data terverifikasi di PDF selalu menang**.

---

## 3. Aturan Konten & Integritas Data (Wajib)

1. **Jangan Mengarang Harga, Promo, atau Testimoni Palsu:**
   - [compro NH.pdf](docs/file/compro%20NH.pdf) tidak mencantumkan harga paket maupun teks testimoni tertulis.
   - Jangan menulis nominal rupiah, diskon, jumlah ulasan fiktif, atau kutipan tamu rekayasa. Gunakan CTA *"Tanya Ketersediaan & Penawaran"* / *"Konsultasi Paket via WhatsApp"* sampai data harga resmi diberikan oleh pemilik bisnis.
2. **Kontak Resmi Terverifikasi:**
   - **WhatsApp:** `6287817342068` (`https://wa.me/6287817342068`)
   - **Email:** `namuhejo.marketing@gmail.com`
   - **Instagram:** `@namuhejo` (`https://instagram.com/namuhejo`)
   - **Website Eksisting:** `https://page.namuhejo.id/`
   - **Alamat:** Pulosari, Kec. Pangalengan, Kabupaten Bandung, Jawa Barat 40378
3. **Koreksi Penulisan yang Disepakati:**
   - Gunakan penulisan konsisten **Namu Hejo** (kecuali jika mengutip domain `namuhejo.id` / handle `@namuhejo`).
   - Ubah typo `"Life Music"` pada materi PDF menjadi **Live Music**.

---

## 4. Aturan Desain & UI (4-Style Hybrid Contract)

Proyek ini menggunakan kombinasi terukur dari 4 gaya UI. **Jangan mencampur peran keempatnya secara acak:**

| Gaya | Peran Eksklusif | Batasan Ketat |
|---|---|---|
| **Minimalism** | Canvas, whitespace, latar bersih (`#FAF9F6`, `#EFECE4`) | Hindari dekorasi berlebih; biarkan foto alam dominan. |
| **Swiss Editorial** | Tipografi (`Playfair Display` + `Inter`), grid 12 kolom, penomoran kategori (`01`, `A–E`) | Jaga hierarki jelas; jangan pakai sudut tajam `0px` yang bertabrakan dengan kartu Bento. |
| **Bento Grid** | Kartu layanan & galeri modular (`2x2`, `2x1`, `1x1`), radius `16px–24px` | Jaga padding internal & aspect ratio gambar konsisten; responsif `4 → 2 → 1` kolom. |
| **Glassmorphism** | *Hanya* elemen overlay di atas foto (sticky navbar, floating badge kapasitas) | Jangan dipakai untuk kartu teks panjang; pastikan kontras teks minimal **4.5:1**. |

### Larangan UI & Aksesibilitas
- **Dilarang menggunakan emoji sebagai ikon UI.** Gunakan ikon SVG konsisten (`lucide-react`) dengan ukuran seragam (`20px`/`24px`) dan `aria-hidden="true"` untuk ikon dekoratif.
- **Kontras teks minimum 4.5:1** untuk teks normal dan **3:1** untuk teks besar/komponen UI (WCAG AA).
- **Target sentuh minimum 44x44px** untuk seluruh tombol/tautan interaktif di mobile.
- **Dilarang horizontal scroll** pada breakpoint `375px`, `768px`, `1024px`, dan `1440px`.
- **Dukungan `prefers-reduced-motion`:** matikan animasi parallax/reveal/carousel otomatis saat pengguna mengaktifkan *reduced motion*.
- **Semantic tokens:** hindari hardcode hex berulang di komponen; gunakan CSS variables / Tailwind theme tokens sesuai [docs/USER-GUIDELINE.md](docs/USER-GUIDELINE.md).

---

## 5. Tech Stack & Lingkungan

- **Workspace:** `C:\laragon\www\namuhejo` (lingkungan Windows / Laragon).
- **Frontend (Ditetapkan):** **Next.js 16 (App Router) + TypeScript + Tailwind CSS + Lucide React**.
- **Backend (Tahap Lanjutan):** **REST API terpisah + Dashboard CMS** (untuk v1, frontend berjalan penuh menggunakan adapter API dengan *local fallback data* sesuai [docs/API-SPEC.md](docs/API-SPEC.md)).
- **Standar Wajib Next.js 16:**
  - Gunakan **App Router** (`src/app/page.tsx`, `src/app/layout.tsx`) dan lakukan *data fetching* awal di **Server Components** (gunakan `export const revalidate = 300` + `fetch(..., { next: { revalidate: 300 } })`; hindari `cacheComponents` / `"use cache"` selama target deploy memakai OpenNext Cloudflare Workers).
  - Gunakan `next/image` (`<Image>`) untuk semua foto dan logo dengan `width`/`height` eksplisit; pasang `priority` **hanya** pada gambar hero (LCP).
  - Gunakan `next/font/google` untuk memuat `Playfair Display` dan `Inter` tanpa layout shift.

---

## 6. Alur Kerja Agent Saat Membangun atau Mengubah Kode

1. Baca [docs/IMPLEMENTATION-PLAN.md](docs/IMPLEMENTATION-PLAN.md) untuk melihat fase aktif dan *acceptance criteria*.
2. Gunakan skema data terpusat sesuai [docs/API-SPEC.md](docs/API-SPEC.md) — jangan menebar teks layanan yang sama secara duplikat di beberapa komponen.
3. Optimalkan aset gambar (WebP/AVIF + `width`/`height` eksplisit untuk mencegah CLS < 0.1) sebelum dipakai di produksi.
4. Setelah setiap perubahan UI atau kode:
   - Jalankan `npm run lint` dan `npm run build`.
   - Verifikasi tampilan di viewport mobile (`375px`), tablet (`768px`), dan desktop (`1440px`).
   - Pastikan seluruh link WhatsApp, email, Instagram, dan navigasi anchor/keyboard berfungsi tanpa error.
5. Jika dokumen SOT berubah karena keputusan baru dari user, perbarui dokumen SOT terkait terlebih dahulu sebelum mengubah implementasi.
