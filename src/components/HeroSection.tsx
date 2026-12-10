import Image from "next/image";
import { Flame, MessageCircle, Users } from "lucide-react";
import type { SiteInfo } from "@/types/landing";

interface HeroSectionProps {
  site: SiteInfo;
}

export function HeroSection({ site }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-foreground pb-12 pt-24 sm:min-h-[94svh] sm:pb-16 sm:pt-28 lg:min-h-[94svh] lg:pb-24 lg:pt-32"
    >
      <Image
        src="/images/hero/riverside-hero.webp"
        alt="Deretan tenda glamping putih Namu Hejo dengan deck kayu tepat di tepi sungai Pangalengan"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Scrim gelap hangat agar kontras teks putih tetap >= 4.5:1 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1F2421]/92 via-[#1F2421]/45 to-[#1F2421]/30"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-on-dark-accent uppercase">
              Pulosari, Pangalengan — Kabupaten Bandung
            </p>

            <h1 className="font-editorial text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {site.tagline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F4F1EA] sm:text-lg">
              Destinasi glamping premium tepi sungai yang mengharmoniskan
              kenyamanan modern dengan kesejukan hutan pinus Pangalengan—ideal
              untuk liburan keluarga, gathering komunitas, dan corporate team
              building.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#reservasi"
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors duration-200 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Pesan &amp; Konsultasi Paket</span>
              </a>

              <a
                href="#layanan"
                className="inline-flex min-h-[48px] cursor-pointer items-center rounded-full border border-white/35 bg-foreground/50 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-foreground/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
              >
                Jelajahi Aktivitas &amp; Fasilitas
              </a>
            </div>
          </div>

          {/* Kartu informasi singkat bergaya Glassmorphism (aksen overlay hero) */}
          <div className="lg:col-span-4">
            <div className="rounded-[20px] glass-dark p-5 text-white shadow-xl">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-on-dark-accent uppercase">
                Ringkasan Unit Riverside
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-4 border-t border-white/15 pt-3.5">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs text-on-dark-muted">
                    <Users className="h-3.5 w-3.5 text-on-dark-accent" aria-hidden="true" />
                    <span>Kapasitas</span>
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-white">
                    4 Pax / Unit
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-xs text-on-dark-muted">
                    <Flame className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                    <span>Eksklusif</span>
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-white">
                    Private Api Unggun
                  </dd>
                </div>
              </dl>
              <p className="mt-3.5 border-t border-white/15 pt-3 text-xs leading-relaxed text-[#E7E3D9]">
                Termasuk 2 Queen Bed, kamar mandi pribadi dengan water heater,
                sarapan 4 pax, dan WiFi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
