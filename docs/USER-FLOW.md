# User Flow Specification
## Namu Hejo Glamping Riverside — Landing Page & Conversion Flows

Dokumen ini memetakan alur perjalanan pengguna (*user journey*), interaksi antarmuka, dan state penanganan error/fallback pada frontend **Next.js** untuk seluruh segmen pengunjung.

---

## 1. Peta Navigasi & Struktur Halaman

Landing page menggunakan arsitektur single-page editorial yang terstruktur dengan *anchor links* pada sticky navbar serta dukungan filter kategori layanan dan panel builder reservasi:

```text
[Sticky Glass Navbar]
 ├── Logo (kembali ke #hero)
 ├── #tentang (Tentang & Kenapa Harus Kami)
 ├── #glamping (Unit Glamping & 10 Fasilitas)
 ├── #layanan (Bento Grid: Outdoor, Gathering, F&B, Fasilitas Umum)
 ├── #kontak (Alamat Pangalengan, Peta & Kontak Resmi)
 └── CTA Button ("Reservasi" -> scroll ke #reservasi atau buka Drawer/Modal Builder)
```

---

## 2. Alur Utama End-to-End (Overview)

```mermaid
flowchart TD
    A["Pengunjung masuk ke Landing Page (IG / Google / Link Bio)"] --> B["Hero Section: Foto Sungai & Tenda + Tagline + Glass Badge"]
    B --> C{"Pilih Jalur Cepat?"}
    C -->|"Klik 'Pesan via WhatsApp'"| D["Lompat ke #reservasi / Buka Booking Builder"]
    C -->|"Klik 'Jelajahi Paket'"| E["Scroll ke #tentang & #glamping"]

    E --> F["Lihat Keunggulan (Lokasi, Alam, Fasilitas) & 10 Fasilitas Unit"]
    F --> G["Eksplorasi Bento Grid Layanan (#layanan)"]
    G --> H{"Filter Kategori"}
    H -->|"Semua / Outdoor / Gathering / F&B / Fasilitas Umum"| I["Tampilkan Kartu Bento Sesuai Kategori + Detail Modal/Drawer"]

    I --> J["Pilih item minat (opsional: Rafting, BBQ, Team Building, dll.)"]
    J --> D

    D --> K["Isi Builder: Segmen Tamu, Tanggal Rencana, Jumlah Pax, Tambahan Layanan"]
    K --> L{"Metode Pengiriman"}
    L -->|"Direct WhatsApp (Selalu Tersedia)"| M["Generate URL wa.me/6287817342068?text=... & Buka WhatsApp"]
    L -->|"Submit Form Inquiry (Saat CMS/REST API Aktif)"| N["POST /api/v1/inquiries"]
    N -->|"201 Created"| O["Tampilkan Konfirmasi Sukses + Tombol Lanjut ke WhatsApp"]
    N -->|"422 / 5xx / Network Error"| P["Tampilkan Error Dekat Field / Fallback Otomatis ke Link WhatsApp"]
```

---

## 3. Detail Alur per Persona

### Flow 1 — Persona Keluarga (*Family Staycation*, 2–4 Pax)
1. **Masuk ke Hero:** Melihat visual tenda putih di tepi sungai dan badge kapasitas *"4 Pax / Unit · Pangalengan"*.
2. **Validasi Kenyamanan (`#glamping`):** Membaca daftar 10 fasilitas dalam unit (2 Queen Bed, Kamar Mandi Pribadi, Water Heater, Sarapan 4 pax, Private Api Unggun, WiFi, Listrik, Selimut, Mineral Water, Meja & Kursi Lesehan).
3. **Cek Kuliner & Fasilitas Pendukung (`#layanan`):** Memilih tab/filter **Food & Beverage** (mis. `BBQ Package`) dan **Fasilitas Umum** (memastikan adanya `Mushola`, `Kedai Enha`, `Gazebo`).
4. **Konversi (`#reservasi`):**
   - Memilih segmen **Keluarga**.
   - Memasukkan tanggal menginap & jumlah orang (default `4` pax / 1 unit).
   - Klik **"Tanya Ketersediaan via WhatsApp"** -> membuka WhatsApp dengan pesan terisi otomatis ke `6287817342068`.

### Flow 2 — Persona Komunitas (*Adventure & Gathering Group*)
1. **Masuk ke Hero / Anchor `#layanan`:** Langsung mencari aktivitas seru.
2. **Eksplorasi Bento Grid:**
   - Tab **Outdoor Activity:** mengeklik kartu `Rafting`, `ATV`, `Paintball`, atau `Offroad` untuk melihat foto galeri/detail aktivitas.
   - Tab **Gathering Activity:** melihat `Live Music` dan `Bubble Party`.
   - Tab **Food & Beverage:** memilih `BBQ Package` atau `Liwet Prasmanan`.
3. **Menambahkan ke Daftar Minat:** Mengklik *"Tambahkan ke Rencana Paket"* pada kartu layanan yang diminati sehingga otomatis tercentang di Booking Builder.
4. **Konversi:** Mengisi estimasi jumlah peserta & tanggal -> kirim lewat WhatsApp atau Form Inquiry.

### Flow 3 — Persona Corporate / HRD (*Team Building & Outing*)
1. **Validasi Kredibilitas (`#tentang`):** Membaca profil perusahaan, visi keberlanjutan, dan 3 alasan utama (*Lokasi Strategis*, *Konsep Menyatu dengan Alam*, *Fasilitas Lengkap*).
2. **Cek Kapasitas Ruang & Konsumsi:**
   - Memastikan adanya `Team Building` (Gathering), `Lapangan Hijau` & `Gazebo` (Fasilitas Umum), serta `Coffee Break & Snack Box`, `Liwet Prasmanan`, dan `Kambing Guling` (F&B).
3. **Konversi Formal:**
   - Memilih segmen **Perusahaan / Corporate** di `#reservasi` (memunculkan field opsional *Nama Perusahaan / Instansi* dan *Email Kantor*).
   - Mengirim inquiry penawaran resmi (tersimpan ke CMS backend jika aktif, atau membuka `mailto:namuhejo.marketing@gmail.com` / WhatsApp tim marketing).

---

## 4. Alur Interaksi Komponen Penting

### 4.1 Filter Kategori Bento Grid (`#layanan`)
- **State Default:** Menampilkan *ringkasan kurasi* seluruh kategori (`Outdoor`, `Gathering`, `F&B`, `Fasilitas Umum`) atau tab pertama aktif dengan opsi `"Semua"`.
- **Interaksi Tab:** Menggunakan `role="tablist"`, `role="tab"` (`aria-selected`), dan `role="tabpanel"` agar aksesibel via keyboard (`ArrowLeft` / `ArrowRight` / `Enter`).
- **Mobile Behavior:** Daftar tab menggunakan horizontal scroll yang halus dengan indikator visual atau wrap rapi tanpa memicu horizontal scroll pada keseluruhan body halaman.

### 4.2 Modal / Drawer Detail Layanan & Galeri
- Saat pengguna mengklik kartu Bento (mis. `Rafting` atau `Lapangan Hijau`):
  1. Fokus berpindah ke modal/drawer (`role="dialog"`, `aria-modal="true"`).
  2. Pengguna dapat melihat foto lebih besar, deskripsi layanan, dan tombol **"Pilih untuk Tanya Paket"**.
  3. Menekan tombol `Esc`, tombol tutup (`X` dengan `aria-label="Tutup detail"`), atau klik *backdrop* akan menutup modal dan **mengembalikan fokus ke kartu pemicu**.

### 4.3 Sticky Mobile CTA Bar (Khusus Layar `< 768px`)
- Setelah pengguna scroll melewati Hero (`> 400px`), tampil bar ringkas di bagian bawah layar (*safe-area-inset-bottom* respected) berisi tombol **Cek Paket / WhatsApp**.
- Tidak menutupi footer atau konten input aktif saat pengguna mengetik di formulir.

---

## 5. Edge Cases & Fallback States

| Kondisi | Perilaku yang Diharapkan |
|---|---|
| **Backend REST API CMS belum aktif / offline / timeout** | Frontend Next.js otomatis menggunakan data statis fallback (`src/data/fallback-content.ts`) yang bersumber dari [compro NH.pdf](file/compro%20NH.pdf) tanpa menampilkan error teknis ke pengunjung. |
| **Submit `POST /api/v1/inquiries` gagal (5xx / network error)** | Tampilkan pesan ramah beserta tombol **"Lanjutkan Langsung via WhatsApp"** yang membawa seluruh isian form pengguna ke URL `wa.me/6287817342068` agar tidak ada prospek yang hilang. |
| **Input form tidak valid (422 / client validation)** | Tampilkan pesan error tepat di bawah field terkait dengan `aria-describedby` dan pindahkan fokus ke field error pertama. |
| **Pengguna mengaktifkan `prefers-reduced-motion`** | Nonaktifkan animasi scroll-reveal, transisi zoom, dan auto-rotate galeri. |
| **Pengguna tidak memiliki aplikasi WhatsApp terpasang** | Link `https://wa.me/6287817342068?text=...` tetap menyediakan fallback WhatsApp Web, dan nomor telepon `6287817342068` serta email `namuhejo.marketing@gmail.com` tetap dapat disalin secara manual. |

---

## 6. Alur Pengguna Dashboard CMS (Admin)

1. **Auth & Session Guard:** Admin membuka CMS -> jika sesi belum valid (`401` dari `/api/v1/auth/me`), otomatis diarahkan ke `/login`; setelah login sukses masuk ke `/inquiries`.
2. **Inquiries Inbox (`/inquiries`):** Admin memfilter prospek berdasarkan `status`/`segment`, membuka detail permintaan (tamu, tanggal, peserta, layanan dipilih), mengklik **"Follow Up via WhatsApp"** (`wa.me/<guest_whatsapp>`), lalu memperbarui status ke `contacted` / `quoted` / `closed`.
3. **Editor Konten (`/content`):** Admin memperbarui field `SiteInfo` (profil, kontak, keunggulan) atau `GlampingInfo` -> validasi inline -> simpan via `PUT` -> tampilkan notifikasi tersimpan.
4. **CRUD Layanan & Media (`/services`):** Admin menambah/mengedit item kategori `B–E` (termasuk `bento_span` & upload foto ke `/admin/media`); penghapusan item wajib melewati konfirmasi eksplisit.
