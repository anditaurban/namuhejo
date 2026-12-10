import Image from "next/image";
import { MapPin, Sparkles, Trees } from "lucide-react";
import type { HighlightItem, SiteInfo } from "@/types/landing";

interface AboutSectionProps {
  site: SiteInfo;
}

const HIGHLIGHT_ICONS: Record<HighlightItem["icon"], typeof MapPin> = {
  "map-pin": MapPin,
  trees: Trees,
  sparkles: Sparkles,
};

export function AboutSection({ site }: AboutSectionProps) {
  return (
    <section
      id="tentang"
      className="border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Header */}
        <div className="grid gap-6 border-b border-border pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              01 / Tentang Namu Hejo
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              Keseimbangan Kemewahan Modern dan Ketenangan Sungai Pangalengan
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {site.vision}
            </p>
          </div>
        </div>

        {/* Minimalism Split: Aerial Photo + Narasi (kiri), Editorial Highlights & Komitmen (kanan) */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-6">
            <figure className="overflow-hidden rounded-[20px] border border-border bg-surface-nature">
              <Image
                src="/images/about/aerial-riverside.webp"
                alt="Tampak udara kawasan Namu Hejo Glamping Riverside dengan aliran sungai, jembatan kayu, dan hutan hijau"
                width={1100}
                height={639}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full object-cover"
              />
              <figcaption className="border-t border-border px-4 py-2.5 text-xs font-medium text-muted-foreground">
                Panorama udara kawasan Namu Hejo Glamping Riverside di tepi
                sungai Pangalengan.
              </figcaption>
            </figure>

            <div className="space-y-4 text-base leading-relaxed text-foreground/90">
              {site.about_paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Swiss Editorial Lists */}
          <div className="space-y-8 lg:col-span-6">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Kenapa Harus Kami
              </h3>
              <dl className="mt-4 divide-y divide-border border-y border-border">
                {site.highlights.map((item) => {
                  const Icon = HIGHLIGHT_ICONS[item.icon];
                  return (
                    <div key={item.id} className="flex gap-4 py-4">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <dt className="text-base font-semibold text-foreground">
                          {item.title}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                4 Komitmen Pelayanan Kami
              </h3>
              <ol className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {site.missions.map((mission, index) => (
                  <li
                    key={mission.id}
                    className="border-t border-border pt-3.5"
                  >
                    <span className="font-editorial text-lg font-bold text-primary">
                      0{index + 1}
                    </span>
                    <h4 className="mt-1 text-sm font-semibold text-foreground">
                      {mission.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {mission.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
