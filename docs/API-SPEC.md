# API & Data Contract Specification
## Namu Hejo Glamping Riverside — Decoupled Next.js Frontend & Future CMS REST API

Dokumen ini mendefinisikan kontrak REST API antara **Frontend Next.js** dan **Backend CMS terpisah** yang akan dibangun di tahap berikutnya, termasuk skema data fallback lokal agar frontend sudah bisa dibangun dan berjalan penuh sejak hari pertama (*API-first decoupled architecture*).

---

## 1. Arsitektur Integrasi

```text
[Next.js Frontend (SSG / ISR / Client)]
       │
       ├── Mode v1 (Saat Backend CMS belum tersedia):
       │     └── Membaca data fallback terstruktur (src/data/namuhejo.ts)
       │     └── Konversi booking via WhatsApp Deep Link + Mailto Fallback
       │
       └── Mode v2 (Saat Backend REST API CMS sudah aktif):
             └── NEXT_PUBLIC_API_BASE_URL (mis. https://api.namuhejo.id/api/v1)
             └── Server-side fetch dengan revalidate (ISR) + POST inquiry form
```

### Prinsip Kontrak
- **Base URL (Production target):** `https://<api-domain>/api/v1` (dikonfigurasi lewat environment variable `API_BASE_URL` untuk server fetch dan `NEXT_PUBLIC_API_BASE_URL` untuk client submission).
- **Format:** `application/json; charset=utf-8`.
- **Versioning:** Prefix `/api/v1`.
- **Resilience:** Jika endpoint `GET` gagal saat runtime/revalidasi, Next.js **wajib** memakai data fallback lokal agar landing page tidak pernah kosong atau error 500.

---

## 2. Format Envelope Standar

### Sukses (Single / Collection)
```json
{
  "success": true,
  "data": {},
  "meta": {
    "version": "1.0",
    "updated_at": "2026-12-09T10:00:00Z"
  }
}
```

### Error
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Data yang dikirim tidak valid.",
    "details": {
      "guest_count": ["Jumlah peserta minimal 1 orang."]
    }
  }
}
```

---

## 3. Endpoints Publik (Untuk Landing Page)

### 3.1 `GET /api/v1/landing`
Mengambil seluruh konten landing page teragregasi dalam satu panggilan (optimal untuk ISR/SSG Next.js).

- **Auth:** Public (Opsional `X-Site-Key` header bila CMS multi-tenant).
- **Cache Header yang Disarankan:** `Cache-Control: public, s-maxage=300, stale-while-revalidate=600`

#### Response `200 OK`
```json
{
  "success": true,
  "data": {
    "site": {
      "brand_name": "Namu Hejo Glamping Riverside",
      "tagline": "Unleashed New Memorable Adventure With Your Beloved One at Namu Hejo.",
      "about_paragraphs": [
        "Namuhejo Glamping Riverside adalah destinasi glamping premium di Pangalengan, Bandung, yang menggabungkan keindahan alam dengan kenyamanan modern...",
        "Lokasi strategis kami di Pangalengan, dengan udara segar dan panorama pegunungan, cocok untuk keluarga, komunitas, maupun perusahaan..."
      ],
      "vision": "Menjadi destinasi glamping terkemuka di Indonesia yang menginspirasi keseimbangan antara kemewahan, keindahan alam, dan pengalaman yang mendalam bagi keluarga, komunitas, serta perusahaan.",
      "missions": [
        {
          "id": "akomodasi-nyaman",
          "title": "Akomodasi Nyaman",
          "description": "Kami menyediakan fasilitas glamping yang nyaman di tengah suasana Adventure dekat dengan Alam."
        }
      ],
      "highlights": [
        {
          "id": "lokasi-strategis",
          "title": "Lokasi Strategis",
          "description": "Berada di kawasan Pangalengan yang sejuk, dengan pemandangan sungai, hutan, dan pegunungan yang menenangkan.",
          "icon": "map-pin"
        }
      ],
      "contact": {
        "address": "Pulosari, Kec. Pangalengan, Kabupaten Bandung, Jawa Barat 40378",
        "email": "namuhejo.marketing@gmail.com",
        "whatsapp": "6287817342068",
        "instagram_handle": "namuhejo",
        "instagram_url": "https://instagram.com/namuhejo",
        "website_url": "https://page.namuhejo.id/",
        "maps_url": null,
        "latitude": null,
        "longitude": null
      }
    },
    "glamping": {
      "title": "Glamping & Fasilitas Dalam",
      "capacity_per_unit": 4,
      "bed_configuration": "2 Queen Bed",
      "price_display": null,
      "facilities": [
        { "id": "kamar-mandi", "label": "Kamar Mandi", "icon": "bath" },
        { "id": "water-heater", "label": "Water Heater", "icon": "flame" },
        { "id": "mineral-water", "label": "Mineral Water", "icon": "droplets" },
        { "id": "queen-bed", "label": "2 Queen Bed", "icon": "bed-double" },
        { "id": "meja-kursi", "label": "Meja & Kursi Lesehan", "icon": "armchair" },
        { "id": "selimut", "label": "Selimut", "icon": "layers" },
        { "id": "listrik", "label": "Listrik (Stop Kontak)", "icon": "plug" },
        { "id": "sarapan", "label": "Sarapan untuk 4 pax", "icon": "utensils" },
        { "id": "api-unggun", "label": "Private Api Unggun", "icon": "campfire" },
        { "id": "wifi", "label": "Wifi", "icon": "wifi" }
      ],
      "media": [
        {
          "id": "glamping-hero",
          "url": "/images/glamping/riverside-tent-hero.webp",
          "alt": "Tenda glamping tepi sungai Namu Hejo di Pangalengan",
          "width": 1600,
          "height": 1067
        }
      ]
    },
    "service_categories": [
      {
        "id": "outdoor-activity",
        "code": "B",
        "title": "Outdoor Activity",
        "items": [
          {
            "id": "rafting",
            "slug": "rafting",
            "title": "Rafting",
            "category_code": "B",
            "bento_span": "2x2",
            "summary": "Arung jeram sungai Pangalengan yang memacu adrenalin bersama pemandu berpengalaman.",
            "price_display": null,
            "is_featured": true,
            "media": [
              {
                "url": "/images/outdoor/rafting-1.webp",
                "alt": "Aktivitas rafting bersama rombongan di sungai Pangalengan",
                "width": 1200,
                "height": 900
              }
            ]
          }
        ]
      }
    ]
  },
  "meta": {
    "version": "1.0",
    "updated_at": "2026-12-09T10:00:00Z"
  }
}
```

---

### 3.2 `GET /api/v1/services`
Endpoint terpisah (opsional saat CMS sudah berkembang) untuk mengambil daftar layanan dengan filter kategori.

- **Query Parameters:**
  - `category` *(optional)*: `outdoor` | `gathering` | `fnb` | `facilities`
  - `featured` *(optional)*: `true` | `false`
- **Response `200 OK`:** Mengembalikan array objek `ServiceItem` sesuai struktur di atas.

---

### 3.3 `POST /api/v1/inquiries`
Menyimpan permintaan reservasi / penawaran dari Booking Builder di landing page ke dashboard CMS backend.

- **Auth:** Public + wajib proteksi anti-spam (honeypot field `website_trap` + rate limit `5 req / menit / IP` atau Cloudflare Turnstile jika diaktifkan di produksi).
- **Content-Type:** `application/json`

#### Request Body
```json
{
  "segment": "corporate",
  "customer_name": "Budi Santoso",
  "company_or_community": "PT Maju Bersama",
  "whatsapp_number": "6281234567890",
  "email": "budi@example.com",
  "check_in_date": "2027-01-15",
  "nights": 2,
  "guest_count": 24,
  "unit_count": 6,
  "selected_service_ids": ["rafting", "team-building", "bbq-package", "lapangan-hijau"],
  "notes": "Mohon penawaran resmi untuk outing divisi IT.",
  "source": "landing-page",
  "website_trap": ""
}
```

#### Aturan Validasi
| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| `segment` | string | Ya | Salah satu dari: `"family"`, `"community"`, `"corporate"` |
| `customer_name` | string | Ya | 2–100 karakter |
| `company_or_community` | string \| null | Kondisional | Disarankan jika `segment` = `"corporate"` atau `"community"`, maks 120 karakter |
| `whatsapp_number` | string | Ya | Format numerik Indonesia (`08...` atau `628...`), 9–16 digit |
| `email` | string \| null | Opsional | Email valid jika diisi |
| `check_in_date` | string (ISO Date) | Ya | Format `YYYY-MM-DD`, >= tanggal hari ini |
| `nights` | integer | Opsional | `1`–`14`, default `1` |
| `guest_count` | integer | Ya | `1`–`500` |
| `unit_count` | integer \| null | Opsional | `1`–`50` |
| `selected_service_ids` | string[] | Opsional | Array ID layanan valid |
| `notes` | string \| null | Opsional | Maks 1000 karakter |
| `website_trap` | string | Opsional | Harus kosong (jika terisi -> tolak diam-diam atau `422`) |

#### Response `201 Created`
```json
{
  "success": true,
  "data": {
    "inquiry_id": "INQ-20261209-001",
    "status": "received",
    "whatsapp_redirect_url": "https://wa.me/6287817342068?text=Halo%20Namu%20Hejo...",
    "created_at": "2026-12-09T16:50:00Z"
  }
}
```

#### Error Responses
- `400 Bad Request`: Payload JSON malformed.
- `422 Unprocessable Entity`: Field tidak lolos validasi (kembalikan `error.details` per field).
- `429 Too Many Requests`: Melebihi batas *rate limit*.
- `500 Internal Server Error`: Gangguan server (frontend Next.js harus menawarkan tombol fallback langsung ke WhatsApp).

---

## 4. Kontrak WhatsApp Deep-Link Builder (Client-Side Deterministic)

Berfungsi di **v1 (tanpa backend)** maupun sebagai lanjutan **v2**:

- **Target Nomor:** `6287817342068`
- **Format URL:** `https://wa.me/6287817342068?text=<URL_ENCODED_MESSAGE>`
- **Template Pesan:**
```text
Halo Admin Namu Hejo Glamping Riverside,
Saya ingin menanyakan ketersediaan & penawaran paket:

- Tipe Tamu: {segment_label}
- Nama / Instansi: {customer_name} {company_or_community}
- Rencana Tanggal: {check_in_date} ({nights} malam)
- Jumlah Peserta: {guest_count} orang
- Layanan Diminati: {selected_services_csv}
- Catatan: {notes}

Terima kasih!
```

---

## 5. Kontrak Integrasi Next.js (`src/lib/api-client.ts`)

1. **Data Fetching (Server Component):**
   - Panggil `getLandingData()` yang mengecek `process.env.API_BASE_URL`.
   - Jika env kosong atau fetch gagal/timeout (`> 3000ms`), kembalikan `FALLBACK_LANDING_DATA` dengan tipe TypeScript yang identik (`LandingDataResponse`).
2. **CORS Policy (Saat Backend CMS Aktif):**
   - Backend REST API wajib mengizinkan origin domain produksi Next.js (mis. `https://namuhejo.id`, `https://page.namuhejo.id`) untuk `GET` dan `POST /api/v1/inquiries`.
3. **Security Notes:**
   - Endpoint admin CMS (`/api/v1/admin/*`) wajib dilindungi autentikasi sesi/token pada proyek backend CMS serta validasi upload media (`image/webp`, `image/jpeg`, `image/png`, maks `2 MB`).

---

## 6. Kontrak Admin REST API (Untuk Frontend Dashboard CMS)

Seluruh endpoint berikut membutuhkan sesi aktif (`credentials: "include"` untuk HTTP-only cookie atau header `Authorization: Bearer <token>`) dan memakai ulang tipe `SiteInfo`, `GlampingInfo`, `ServiceItem`, dan `InquiryRequest` di [src/types/landing.ts](../src/types/landing.ts):

| Method & Endpoint | Tujuan | Payload / Catatan |
|---|---|---|
| `POST /api/v1/auth/login` | Login admin | `{ email, password }` -> `200 { user }` (+ set HTTP-only cookie) |
| `POST /api/v1/auth/logout` | Logout | `200 { success: true }` |
| `GET /api/v1/auth/me` | Cek sesi aktif | `200 { user }` atau `401` |
| `GET /api/v1/admin/inquiries` | List inquiries | Query: `?status=&segment=&page=` -> `{ items, pagination }` |
| `PATCH /api/v1/admin/inquiries/:id` | Update status/catatan internal | `{ status, admin_notes? }` |
| `PUT /api/v1/admin/site` | Simpan `SiteInfo` | Body = `SiteInfo` |
| `PUT /api/v1/admin/glamping` | Simpan `GlampingInfo` | Body = `GlampingInfo` |
| `POST /api/v1/admin/services` | Tambah `ServiceItem` | Body = `ServiceItem` |
| `PATCH /api/v1/admin/services/:id` | Edit `ServiceItem` | Partial `ServiceItem` |
| `DELETE /api/v1/admin/services/:id` | Hapus `ServiceItem` | `200 { success: true }` |
| `POST /api/v1/admin/media` | Upload foto baru | `multipart/form-data` (`file`) -> `{ url, width, height }` |
| `POST /api/v1/admin/revalidate` | *(Opsional)* Refresh cache ISR landing | Dipanggil setelah publish perubahan konten |
