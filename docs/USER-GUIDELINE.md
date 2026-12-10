# User & Design Guideline
## Namu Hejo Glamping Riverside — Visual System & Copywriting SOT

Dokumen ini menjadi acuan tunggal untuk seluruh keputusan desain visual, token CSS, komponen UI, aksesibilitas, serta standar penulisan konten landing page Namu Hejo.

---

## 1. Filosofi Visual: 4-Style Hybrid System

Desain landing page memadukan **Bento Grid + Minimalism + Swiss Editorial + Glassmorphism** dengan pembagian peran yang disiplin agar tidak saling bertabrakan:

1. **Minimalism (Canvas & Whitespace):**
   - Latar belakang bersih dan lega (`48px–96px` jarak antar-section di desktop) agar foto alam Pangalengan dan tenda tepi sungai menjadi elemen visual paling kuat.
   - Tidak ada ilustrasi kartun, gradasi neon, atau pola latar yang ramai.
2. **Swiss Editorial (Tipografi & Grid):**
   - Struktur grid 12 kolom yang presisi di desktop (`max-width: 1280px`).
   - Penomoran dan label kategori editorial yang rapi (contoh: `01 / TENTANG`, `A / GLAMPING`, `B / OUTDOOR ACTIVITY`).
   - Kontras ukuran tipografi yang tegas antara *headline*, *subhead*, dan *body text*.
3. **Bento Grid (Kartu Modular & Galeri):**
   - Menyajikan kategori layanan, paket F&B, aktivitas outdoor, dan fasilitas umum dalam grid kartu asimetris (`2x2`, `2x1`, `1x1`) dengan sudut membulat konsisten (`16px`–`24px`).
   - Setiap kartu membawa maksimal **1 pesan/judul utama + foto fokus + ringkasan singkat** agar mudah dipindai.
4. **Glassmorphism (Aksen Overlay Terukur):**
   - Diterapkan **hanya** pada komponen mengambang di atas fotografi:
     - *Sticky Top Navbar* saat digulir.
     - *Floating Hero Info Badge* (mis. kapasitas 4 pax, lokasi Pangalengan).
     - *Quick Filter / Caption Overlay* di bagian bawah foto kartu tertentu dengan lapisan gelap/blur yang menjamin keterbacaan.

> **Aturan Konsistensi Sudut & Border:** Jangan mencampur kartu sudut tajam `0px` dengan kartu bulat `24px`. Gunakan sistem radius terpadu (`--radius-card: 20px`, `--radius-pill: 9999px`, `--radius-control: 12px`).

---

## 2. Design Tokens (Warna, Tipografi, Spasi, Efek)

### 2.1 Palet Warna Brand & Semantik (*Moss Sage & River Stone*)
Diadaptasi dari suasana pagi berkabus Pangalengan (hijau lumut *muted*, batu sungai hangat, dan *harvest gold*) dengan jaminan kontras WCAG AA:

| Token | Nilai Hex | Peran Penggunaan |
|---|---|---|
| `--color-primary` | `#2D4A3E` | Warna brand utama Moss Sage (tombol primer, aksen aktif; kontras `9.72:1`) |
| `--color-primary-hover` | `#223A30` | State hover tombol primer |
| `--color-primary-soft` | `#E5ECE8` | Latar lembut ikon dan highlight aktif |
| `--color-on-primary` | `#FFFFFF` | Teks di atas `--color-primary` |
| `--color-secondary` | `#3F6A58` | Aksen sekunder, border aktif |
| `--color-accent` | `#A16207` | Aksen Harvest Gold hangat (CTA hero; kontras `4.92:1`) |
| `--color-accent-hover` | `#854D0E` | State hover CTA aksen |
| `--color-background` | `#FAF9F6` | Latar utama Soft Alabaster |
| `--color-surface-nature` | `#EFECE4` | Latar section selang-seling River Pebble |
| `--color-card` | `#FFFFFF` | Latar kartu konten |
| `--color-muted` | `#E7E3D9` | Latar chip dan container sekunder |
| `--color-foreground` | `#1F2421` | Teks utama & footer gelap Forest Charcoal |
| `--color-muted-foreground` | `#5C645E` | Teks deskripsi & metadata Slate Moss (`5.41:1` di atas surface) |
| `--color-border` | `#DCD7CC` | Garis pemisah tipis River Stone |
| `--color-glass-bg` | `rgba(250, 249, 246, 0.86)` | Latar navbar Glassmorphism light mode |
| `--color-glass-dark` | `rgba(31, 36, 33, 0.70)` | Overlay gelap di atas foto agar teks putih tetap terbaca |

> **Catatan Aksesibilitas Warna:** Hindari teks hijau muda di atas putih atau teks putih di atas kuning/oranye terang. Semua teks di atas foto wajib dilapisi gradient scrim atau backdrop blur gelap sehingga rasio kontras minimum **4.5:1**.

### 2.2 Tipografi (*Classic Elegant Hospitality*)
- **Heading / Display Font:** `Playfair Display` (weight `600`, `700`) — menghadirkan nuansa premium, hangat, dan editorial.
- **Body / UI Font:** `Inter` (weight `400`, `500`, `600`, `700`) — keterbacaan optimal untuk daftar fasilitas, tabel paket, dan tombol.
- **Skala Tipografi (Fluid / Clamp):**
  - Hero `<h1>`: `clamp(2.25rem, 4.5vw, 3.75rem)`, `line-height: 1.1`, `letter-spacing: -0.02em`
  - Section `<h2>`: `clamp(1.75rem, 3vw, 2.5rem)`, `line-height: 1.2`
  - Card Title `<h3>`: `1.25rem` (`20px`), `line-height: 1.3`
  - Body Text: `1rem` (`16px`), `line-height: 1.6`
  - Label / Eyebrow Swiss Editorial: `0.75rem` (`12px`), `uppercase`, `letter-spacing: 0.08em`, `font-weight: 600`

### 2.3 Spasi, Grid & Efek
- **Container Max Width:** `1280px` (`padding-inline: 16px` mobile, `24px` tablet, `32px` desktop).
- **Section Vertical Spacing:** `64px` (mobile) hingga `96px` (desktop).
- **Bento Grid Gap:** `16px` (mobile), `20px`–`24px` (desktop).
- **Shadow Kartu:** `0 4px 20px rgba(15, 23, 42, 0.05)` (sangat halus).
- **Glassmorphism:** `backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid rgba(255, 255, 255, 0.25);`
- **Transisi:** `150ms–250ms cubic-bezier(0.22, 1, 0.36, 1)` untuk hover kartu (`scale(1.015)` pada gambar internal, bukan menggeser layout).

---

## 3. Ikonografi & Standar Fotografi

### 3.1 Ikonografi
- Gunakan library SVG vektor konsisten: **Lucide Icons** (stroke `1.75px`).
- **Dilarang keras** menggunakan emoji (`🏕️`, `🔥`, `🍽️`, `✅`) sebagai ikon UI.
- Ikon yang menyertai teks wajib memiliki `aria-hidden="true"`; tombol ikon saja (mis. menu hamburger atau tombol tutup modal) wajib memiliki `aria-label` yang jelas.

### 3.2 Fotografi & Aset Visual
- Gunakan foto nyata Namu Hejo dari [compro NH.pdf](file/compro%20NH.pdf) atau aset resmi beresolusi tinggi.
- Format produksi: **WebP** (atau **AVIF** dengan fallback WebP), wajib menyertakan atribut `width` dan `height` atau rasio aspek CSS (`aspect-[16/10]`, `aspect-[4/3]`, `aspect-square`) untuk mencegah *Cumulative Layout Shift (CLS)*.
- **Larangan:** jangan memotong wajah tamu/peserta pada foto aktivitas (gunakan `object-cover object-center` atau `object-top` untuk foto grup seperti Rafting, ATV, Paintball, Bubble Party, Team Building).

---

## 4. Aksesibilitas & Interaksi Pengguna

1. **Keyboard Navigation:** Semua menu, tab kategori Bento, carousel galeri, form, dan tombol CTA dapat dijangkau dengan `Tab` dan diaktifkan dengan `Enter`/`Space`.
2. **Visible Focus State:** Jangan pernah menulis `outline: none` tanpa pengganti; gunakan `focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2`.
3. **Touch Targets (Mobile):** Semua tombol, filter pill, dan ikon aksi berukuran minimal `44x44px` dengan jarak antar-target minimal `8px`.
4. **Reduced Motion:** Bungkus animasi scroll-reveal atau hover-zoom dengan media query `@media (prefers-reduced-motion: reduce)` agar transisi non-esensial berhenti seketika bagi pengguna yang sensitif terhadap gerak.
5. **No Hover-Only Information:** Jangan menyembunyikan judul layanan atau deskripsi penting yang baru muncul saat kursor hover; informasi inti harus terlihat langsung di layar sentuh (*touchscreen*).

---

## 5. Panduan Copywriting & Tone of Voice

- **Bahasa Utama:** Bahasa Indonesia yang hangat, mengundang, sopan, dan meyakinkan (pertahankan tagline bahasa Inggris resmi pada Hero: *"Unleashed New Memorable Adventure With Your Beloved One at Namu Hejo."*).
- **Karakter Bahasa per Segmen:**
  - *Untuk Keluarga:* tekankan ketenangan suara sungai, kenyamanan 2 Queen Bed, air hangat (*water heater*), sarapan 4 pax, dan private api unggun.
  - *Untuk Komunitas/Corporate:* tekankan serunya aktivitas terpadu (Rafting, ATV, Paintball, Offroad, Team Building), kapasitas Lapangan Hijau, serta kepraktisan paket F&B (BBQ, Kambing Guling, Liwet Prasmanan).
- **Standar Penulisan Istilah:**
  - Gunakan **Namu Hejo Glamping Riverside** pada penyebutan resmi pertama, lalu **Namu Hejo** untuk penyebutan selanjutnya.
  - Pastikan penulisan **Live Music** (bukan *Life Music*).
  - Jangan membuat klaim yang tidak ada di sumber (misal *"diskon 50%"*, *"rated 4.9/5 dari 1.200 tamu"*, *"tersedia 50 unit"*).

---

## 6. Panduan UI & Keamanan Frontend Dashboard CMS

- **Reuse Token Visual:** Gunakan palet **Moss Sage & River Stone** (`#FAF9F6`, `#EFECE4`, `#2D4A3E`, `#1F2421`, `#DCD7CC`) tanpa tema terpisah.
- **Tipografi & Kontrol Native:** Gunakan `Inter` untuk kepadatan tabel/form admin (`Playfair Display` cukup untuk judul halaman bila perlu), serta kontrol HTML native (`<input type="date">`, `<select>`, checkbox) dengan Tailwind—hindari library tabel/datepicker/chart berat di v1.
- **State Wajib:** Setiap halaman wajib memiliki state *loading* (skeleton / tombol disabled), *empty* (pesan jelas saat filter kosong), *error* (`aria-describedby` + banner), dan dialog konfirmasi sebelum `DELETE`.
- **Keamanan & SEO:** Pasang `noindex, nofollow` pada seluruh halaman CMS, validasi MIME (`webp/jpeg/png`) & ukuran upload (maks `2 MB`), serta gunakan HTTP-only cookie daripada `localStorage` bila backend mendukung.
