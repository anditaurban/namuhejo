"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Check, Plus, X } from "lucide-react";
import type { BentoSpan, ServiceCategory, ServiceItem } from "@/types/landing";

interface ServicesBentoProps {
  categories: ServiceCategory[];
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
}

const SPAN_CLASSES: Record<BentoSpan, string> = {
  "2x2": "sm:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[260px]",
  "2x1": "sm:col-span-1 lg:col-span-2 lg:row-span-1 min-h-[240px]",
  "1x1": "sm:col-span-1 lg:col-span-1 lg:row-span-1 min-h-[240px]",
};

export function ServicesBento({
  categories,
  selectedServiceIds,
  onToggleService,
}: ServicesBentoProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [activeModalItem, setActiveModalItem] = useState<ServiceItem | null>(
    null,
  );
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeModalButtonRef = useRef<HTMLButtonElement | null>(null);

  const tabs = [
    { id: "all", label: "Semua Layanan" },
    ...categories.map((cat) => ({
      id: cat.id,
      label: `${cat.code} · ${cat.title}`,
    })),
  ];

  const visibleItems: Array<ServiceItem & { categoryTitle: string }> =
    categories
      .filter((cat) => activeTab === "all" || cat.id === activeTab)
      .flatMap((cat) =>
        cat.items.map((item) => ({
          ...item,
          categoryTitle: `${cat.code} · ${cat.title}`,
        })),
      );

  useEffect(() => {
    if (!activeModalItem) return;
    closeModalButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalItem(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalItem]);

  const handleCloseModal = () => {
    setActiveModalItem(null);
    lastTriggerRef.current?.focus();
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIndex =
      e.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
    setActiveTab(tabs[nextIndex].id);
  };

  return (
    <section id="layanan" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              03 / Kategori B–E · Layanan &amp; Aktivitas
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Aktivitas Outdoor, Gathering, Kuliner &amp; Fasilitas Umum
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Filter kategori di bawah atau pilih aktivitas yang Anda minati agar
            otomatis masuk ke daftar rencana penawaran.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori layanan Namu Hejo"
          className="mt-8 flex flex-wrap gap-2"
        >
          {tabs.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`min-h-[44px] cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  isSelected
                    ? "bg-primary text-white"
                    : "border border-border bg-surface-nature text-foreground/85 hover:bg-muted"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Bento Grid */}
        <div
          role="tabpanel"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[240px]"
        >
          {visibleItems.map((item) => {
            const cover = item.media[0];
            const isChosen = selectedServiceIds.includes(item.id);
            const spanClass =
              activeTab === "all"
                ? SPAN_CLASSES[item.bento_span]
                : "sm:col-span-1 lg:col-span-2 lg:row-span-1 min-h-[250px]";
            const isPortrait = cover && cover.height > cover.width;

            return (
              <article
                key={item.id}
                className={`group relative flex flex-col justify-end overflow-hidden rounded-[20px] border border-border bg-foreground ${spanClass}`}
              >
                {cover && (
                  <Image
                    src={cover.url}
                    alt={cover.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      isPortrait ? "object-top" : "object-center"
                    }`}
                  />
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F2421]/92 via-[#1F2421]/30 to-transparent"
                />

                {/* Top Right Select Action */}
                <div className="absolute right-3 top-3 z-10">
                  <button
                    type="button"
                    onClick={() => onToggleService(item.id)}
                    aria-pressed={isChosen}
                    aria-label={
                      isChosen
                        ? `Hapus ${item.title} dari rencana paket`
                        : `Tambahkan ${item.title} ke rencana paket`
                    }
                    className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isChosen
                        ? "bg-primary text-white hover:bg-primary-hover"
                        : "bg-foreground/75 text-white hover:bg-foreground"
                    }`}
                  >
                    {isChosen ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Dipilih</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pilih</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 p-5 text-white">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-on-dark-accent uppercase">
                    {item.categoryTitle}
                  </span>
                  <h3 className="font-editorial mt-1 text-xl font-bold leading-snug sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#EFECE4] sm:text-sm">
                    {item.summary}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      lastTriggerRef.current = e.currentTarget;
                      setActiveModalItem(item);
                    }}
                    className="mt-2.5 inline-flex min-h-[36px] cursor-pointer items-center rounded-md text-xs font-semibold text-on-dark-accent underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark-accent"
                  >
                    Lihat foto &amp; detail
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Detail Modal */}
      {activeModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/70 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseModal();
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[20px] bg-white shadow-2xl">
            <div className="relative aspect-[16/10] w-full bg-surface-nature">
              {activeModalItem.media[0] && (
                <Image
                  src={activeModalItem.media[0].url}
                  alt={activeModalItem.media[0].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              )}
              <button
                ref={closeModalButtonRef}
                type="button"
                onClick={handleCloseModal}
                aria-label="Tutup detail layanan"
                className="absolute right-3 top-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-foreground/80 text-white transition-colors hover:bg-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                Kategori {activeModalItem.category_code} · Namu Hejo
              </p>
              <h3
                id="service-modal-title"
                className="font-editorial mt-2 text-2xl font-bold text-foreground sm:text-3xl"
              >
                {activeModalItem.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {activeModalItem.summary}
              </p>

              {activeModalItem.media.length > 1 && (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {activeModalItem.media.slice(1).map((m) => (
                    <div
                      key={m.id}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border"
                    >
                      <Image
                        src={m.url}
                        alt={m.alt}
                        fill
                        sizes="300px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={() => onToggleService(activeModalItem.id)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                    selectedServiceIds.includes(activeModalItem.id)
                      ? "bg-primary-soft text-primary hover:bg-muted"
                      : "bg-primary text-white hover:bg-primary-hover"
                  }`}
                >
                  {selectedServiceIds.includes(activeModalItem.id) ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Sudah di Rencana Paket</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Tambahkan ke Rencana Paket</span>
                    </>
                  )}
                </button>

                <a
                  href="#reservasi"
                  onClick={() => {
                    if (!selectedServiceIds.includes(activeModalItem.id)) {
                      onToggleService(activeModalItem.id);
                    }
                    setActiveModalItem(null);
                  }}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-nature focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Lanjut ke Form Penawaran
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
