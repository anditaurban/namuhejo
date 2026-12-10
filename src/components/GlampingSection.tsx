import Image from "next/image";
import {
  Armchair,
  Bath,
  BedDouble,
  Droplets,
  Flame,
  Layers,
  Plug,
  Tent,
  Utensils,
  Wifi,
} from "lucide-react";
import type { GlampingFacility, GlampingInfo } from "@/types/landing";

interface GlampingSectionProps {
  glamping: GlampingInfo;
}

const FACILITY_ICONS: Record<GlampingFacility["icon"], typeof Bath> = {
  bath: Bath,
  flame: Flame,
  droplets: Droplets,
  "bed-double": BedDouble,
  armchair: Armchair,
  layers: Layers,
  plug: Plug,
  utensils: Utensils,
  campfire: Tent,
  wifi: Wifi,
};

export function GlampingSection({ glamping }: GlampingSectionProps) {
  const [heroTent, frontTent, bedTent, , amenitiesTent, bathroomTent, campfire] =
    glamping.media;

  return (
    <section
      id="glamping"
      className="border-b border-border bg-surface-nature py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              02 / Kategori A · Akomodasi Utama
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              {glamping.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            {glamping.subtitle}
          </p>
        </div>

        {/* Bento Gallery Showcase (2 col di tablet, 4 col di desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {heroTent && (
            <figure className="group relative min-h-[260px] overflow-hidden rounded-[20px] border border-border bg-foreground sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:min-h-[420px]">
              <Image
                src={heroTent.url}
                alt={heroTent.alt}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1F2421]/90 to-transparent"
              />
              <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-white">
                <span className="text-sm font-semibold">
                  Unit Tenda Riverside · {glamping.bed_configuration}
                </span>
                <span className="rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-white">
                  {glamping.capacity_per_unit} Pax
                </span>
              </figcaption>
            </figure>
          )}

          {frontTent && (
            <figure className="group relative min-h-[220px] overflow-hidden rounded-[20px] border border-border bg-foreground lg:col-span-1">
              <Image
                src={frontTent.url}
                alt={frontTent.alt}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1F2421]/85 to-transparent"
              />
              <figcaption className="absolute bottom-3 left-3.5 text-xs font-semibold text-white">
                Ruang Santai Hangat
              </figcaption>
            </figure>
          )}

          {campfire && (
            <figure className="group relative min-h-[220px] overflow-hidden rounded-[20px] border border-border bg-foreground lg:col-span-1">
              <Image
                src={campfire.url}
                alt={campfire.alt}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1F2421]/85 to-transparent"
              />
              <figcaption className="absolute bottom-3 left-3.5 text-xs font-semibold text-white">
                Private Api Unggun
              </figcaption>
            </figure>
          )}

          {bedTent && (
            <figure className="group relative min-h-[220px] overflow-hidden rounded-[20px] border border-border bg-foreground lg:col-span-1">
              <Image
                src={bedTent.url}
                alt={bedTent.alt}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1F2421]/85 to-transparent"
              />
              <figcaption className="absolute bottom-3 left-3.5 text-xs font-semibold text-white">
                2 Queen Bed
              </figcaption>
            </figure>
          )}

          {(bathroomTent || amenitiesTent) && (
            <div className="grid grid-cols-2 gap-4 lg:col-span-1">
              {amenitiesTent && (
                <figure className="group relative min-h-[180px] overflow-hidden rounded-[20px] border border-border bg-foreground">
                  <Image
                    src={amenitiesTent.url}
                    alt={amenitiesTent.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 50vw, 15vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1F2421]/85 to-transparent"
                  />
                  <figcaption className="absolute bottom-2.5 left-3 text-xs font-semibold text-white">
                    Amenities
                  </figcaption>
                </figure>
              )}
              {bathroomTent && (
                <figure className="group relative min-h-[180px] overflow-hidden rounded-[20px] border border-border bg-foreground">
                  <Image
                    src={bathroomTent.url}
                    alt={bathroomTent.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 50vw, 15vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1F2421]/85 to-transparent"
                  />
                  <figcaption className="absolute bottom-2.5 left-3 text-xs font-semibold text-white">
                    Kamar Mandi
                  </figcaption>
                </figure>
              )}
            </div>
          )}
        </div>

        {/* 10 Fasilitas Glamping */}
        <div className="mt-8 rounded-[20px] border border-border bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
            <h3 className="text-lg font-semibold text-foreground">
              10 Fasilitas Lengkap di Setiap Unit
            </h3>
            <span className="text-xs font-semibold text-primary">
              Termasuk Sarapan untuk 4 Pax
            </span>
          </div>

          <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-5">
            {glamping.facilities.map((facility) => {
              const Icon = FACILITY_ICONS[facility.icon];
              return (
                <li
                  key={facility.id}
                  className="flex items-center gap-3 rounded-xl border border-border/70 bg-background px-3.5 py-2.5 text-sm font-medium text-foreground"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{facility.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
