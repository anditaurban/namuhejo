# Landing Page Design System Override (`pages/landing.md`)

> Override resmi untuk [MASTER.md](../MASTER.md) berdasarkan SOT [docs/USER-GUIDELINE.md](../../../docs/USER-GUIDELINE.md) dan keputusan palet **Moss Sage & River Stone (Opsi 2)**.

---

## 1. Visual Architecture (4-Style Hybrid)
- **Minimalism:** Canvas bersih (`#FAF9F6`, `#EFECE4`), whitespace lega (`64px–96px` antar-section), tanpa dekorasi berlebih.
- **Swiss Editorial:** Disiplin grid 12 kolom (`max-width: 1280px`), label kategori editorial (`01 / TENTANG`, `A / GLAMPING`, `B–E / LAYANAN`), tipografi `Playfair Display` + `Inter`.
- **Bento Grid:** Kartu layanan & galeri modular asimetris (`2x2`, `2x1`, `1x1`) dengan radius seragam (`--radius-card: 20px`).
- **Glassmorphism:** Diterapkan **hanya** pada elemen overlay terukur (sticky navbar dan kartu ringkasan hero) dengan kontras teks minimum `4.5:1`.

## 2. Color Overrides (Moss Sage & River Stone)
| Role | Hex | CSS Variable |
|---|---|---|
| Primary (Moss Sage) | `#2D4A3E` | `--color-primary` |
| Primary Hover | `#223A30` | `--color-primary-hover` |
| Primary Soft | `#E5ECE8` | `--color-primary-soft` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary (Moss Leaf) | `#3F6A58` | `--color-secondary` |
| Accent / CTA (Harvest Gold) | `#A16207` | `--color-accent` |
| Accent Hover | `#854D0E` | `--color-accent-hover` |
| Background (Soft Alabaster) | `#FAF9F6` | `--color-background` |
| Surface Nature (River Pebble) | `#EFECE4` | `--color-surface-nature` |
| Foreground (Forest Charcoal) | `#1F2421` | `--color-foreground` |
| Muted | `#E7E3D9` | `--color-muted` |
| Muted Foreground (Slate Moss) | `#5C645E` | `--color-muted-foreground` |
| Border (River Stone) | `#DCD7CC` | `--color-border` |

## 3. Typography Overrides
- **Display / Heading:** `Playfair Display` (`600`, `700`) via `next/font/google`.
- **Body / UI:** `Inter` (`400`, `500`, `600`, `700`) via `next/font/google`.

## 4. Motion Override
- Gunakan CSS transitions halus (`150ms–250ms cubic-bezier(0.22, 1, 0.36, 1)`) tanpa dependensi GSAP berat di v1; hormati `@media (prefers-reduced-motion: reduce)`.
