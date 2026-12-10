"use client";

import { useRef, useState } from "react";
import {
  Building2,
  Check,
  CheckCircle2,
  MessageCircle,
  Send,
  Users,
  UsersRound,
} from "lucide-react";
import { hasExternalInquiryApi, submitInquiry } from "@/lib/api-client";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { GuestSegment, ServiceCategory } from "@/types/landing";

interface BookingBuilderProps {
  categories: ServiceCategory[];
  whatsappNumber: string;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
}

const SEGMENTS: Array<{
  id: GuestSegment;
  label: string;
  desc: string;
  icon: typeof Users;
}> = [
  {
    id: "family",
    label: "Keluarga",
    desc: "Staycation 1–2 unit tepi sungai",
    icon: Users,
  },
  {
    id: "community",
    label: "Komunitas",
    desc: "Trip seru, rafting & gathering",
    icon: UsersRound,
  },
  {
    id: "corporate",
    label: "Perusahaan",
    desc: "Outing & team building resmi",
    icon: Building2,
  },
];

export function BookingBuilder({
  categories,
  whatsappNumber,
  selectedServiceIds,
  onToggleService,
}: BookingBuilderProps) {
  const [segment, setSegment] = useState<GuestSegment>("family");
  const [customerName, setCustomerName] = useState("");
  const [companyOrCommunity, setCompanyOrCommunity] = useState("");
  const [guestWhatsapp, setGuestWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [nights, setNights] = useState(1);
  const [guestCount, setGuestCount] = useState(4);
  const [notes, setNotes] = useState("");
  const [websiteTrap, setWebsiteTrap] = useState("");
  const [showAllServices, setShowAllServices] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiFeedback, setApiFeedback] = useState<{
    type: "success" | "fallback";
    message: string;
    waUrl: string;
  } | null>(null);

  const errorSummaryRef = useRef<HTMLDivElement | null>(null);

  const allServices = categories.flatMap((c) => c.items);
  const selectedServices = allServices.filter((item) =>
    selectedServiceIds.includes(item.id),
  );
  const selectedTitles = selectedServices.map((item) => item.title);

  const computedWaUrl = buildWhatsAppUrl(
    {
      segment,
      customerName,
      companyOrCommunity,
      checkInDate,
      nights,
      guestCount,
      selectedServiceTitles: selectedTitles,
      notes,
    },
    whatsappNumber,
  );

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      next.customerName = "Masukkan nama kontak minimal 2 karakter.";
    }
    if (
      (segment === "corporate" || segment === "community") &&
      !companyOrCommunity.trim()
    ) {
      next.companyOrCommunity =
        segment === "corporate"
          ? "Masukkan nama perusahaan / instansi."
          : "Masukkan nama komunitas / rombongan.";
    }
    if (!guestWhatsapp.trim() || guestWhatsapp.replace(/[^\d]/g, "").length < 9) {
      next.guestWhatsapp = "Masukkan nomor WhatsApp aktif (minimal 9 digit).";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Format email tidak valid.";
    }
    if (!checkInDate) {
      next.checkInDate = "Pilih perkiraan tanggal check-in.";
    }
    if (!guestCount || guestCount < 1) {
      next.guestCount = "Jumlah peserta minimal 1 orang.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiFeedback(null);

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setTimeout(() => errorSummaryRef.current?.focus(), 20);
      return;
    }

    setErrors({});

    if (!hasExternalInquiryApi()) {
      window.open(computedWaUrl, "_blank", "noopener,noreferrer");
      setApiFeedback({
        type: "success",
        message:
          "Ringkasan paket Anda telah disiapkan. Jika jendela WhatsApp tidak terbuka otomatis, klik tombol di bawah.",
        waUrl: computedWaUrl,
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInquiry({
        segment,
        customer_name: customerName.trim(),
        company_or_community: companyOrCommunity.trim() || undefined,
        whatsapp_number: guestWhatsapp.replace(/[^\d]/g, ""),
        email: email.trim() || undefined,
        check_in_date: checkInDate,
        nights,
        guest_count: guestCount,
        selected_service_ids: selectedServiceIds,
        notes: notes.trim() || undefined,
        source: "landing-page",
        website_trap: websiteTrap,
      });

      if (response.success && response.data) {
        const waUrl = response.data.whatsapp_redirect_url || computedWaUrl;
        setApiFeedback({
          type: "success",
          message: `Permintaan (${response.data.inquiry_id}) berhasil dicatat. Anda dapat melanjutkan konfirmasi langsung ke WhatsApp tim Namu Hejo.`,
          waUrl,
        });
      } else {
        setApiFeedback({
          type: "fallback",
          message:
            response.error?.message ||
            "Server sedang sibuk. Silakan lanjutkan permintaan Anda langsung via WhatsApp.",
          waUrl: computedWaUrl,
        });
      }
    } catch {
      setApiFeedback({
        type: "fallback",
        message:
          "Koneksi ke server CMS terkendala. Jangan khawatir—Anda tetap bisa kirim rencana ini langsung via WhatsApp.",
        waUrl: computedWaUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const errorEntries = Object.entries(errors);

  return (
    <section
      id="reservasi"
      className="border-t border-border bg-surface-nature py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Intro & Direct Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              04 / Reservasi &amp; Penawaran
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Rencanakan Staycation atau Gathering Anda
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Pilih tipe tamu, tanggal rencana, dan aktivitas yang diminati.
              Tim admin Namu Hejo akan membantu cek ketersediaan unit serta
              menyusun penawaran sesuai kebutuhan Anda.
            </p>

            <div className="mt-8 rounded-[20px] border border-border bg-white p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                Ringkasan Pilihan Anda
              </p>
              <ul className="mt-3 space-y-2 text-sm text-foreground">
                <li className="flex items-center gap-2 font-medium text-primary">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Glamping Riverside (4 Pax / Unit)</span>
                </li>
                {selectedServices.map((srv) => (
                  <li
                    key={srv.id}
                    className="flex items-center justify-between gap-2 rounded-lg bg-surface-nature px-3 py-1.5 text-xs font-medium text-foreground"
                  >
                    <span>{srv.title}</span>
                    <button
                      type="button"
                      onClick={() => onToggleService(srv.id)}
                      className="cursor-pointer text-muted-foreground hover:text-red-700"
                      aria-label={`Hapus ${srv.title}`}
                    >
                      Hapus
                    </button>
                  </li>
                ))}
                {selectedServices.length === 0 && (
                  <li className="text-xs text-muted-foreground">
                    Anda bisa menambahkan Rafting, BBQ, atau Team Building dari
                    daftar di samping atau bagian Layanan.
                  </li>
                )}
              </ul>

              <div className="mt-6 border-t border-border pt-4">
                <p className="text-xs text-muted-foreground">
                  Butuh respon cepat tanpa mengisi formulir?
                </p>
                <a
                  href={computedWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-primary px-4 py-2.5 text-center text-sm font-semibold text-primary transition-all hover:bg-primary-soft active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat Langsung Admin (+62 878-1734-2068)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Builder */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[20px] border border-border bg-white p-6 shadow-xs sm:p-8"
            >
              {/* Focusable Error Summary */}
              {errorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  role="alert"
                  tabIndex={-1}
                  aria-labelledby="booking-error-summary-title"
                  className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-red-900 focus:outline-none focus:ring-2 focus:ring-red-600"
                >
                  <h3
                    id="booking-error-summary-title"
                    className="text-sm font-bold"
                  >
                    Mohon lengkapi beberapa data berikut:
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs sm:text-sm">
                    {errorEntries.map(([field, msg]) => (
                      <li key={field}>
                        <a href={`#field-${field}`} className="underline">
                          {msg}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Step 1: Segment */}
              <div>
                <span className="block text-sm font-semibold text-foreground">
                  1. Tipe Tamu
                </span>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {SEGMENTS.map((item) => {
                    const Icon = item.icon;
                    const active = segment === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSegment(item.id);
                          if (item.id === "family") {
                            setGuestCount((c) => (c > 8 ? 4 : c));
                          } else if (item.id === "corporate") {
                            setGuestCount((c) => (c < 10 ? 20 : c));
                          }
                        }}
                        aria-pressed={active}
                        className={`flex min-h-[76px] cursor-pointer flex-col items-start justify-center rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          active
                            ? "border-primary bg-primary-soft text-foreground"
                            : "border-border bg-white text-muted-foreground hover:border-secondary"
                        }`}
                      >
                        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                          <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                          <span>{item.label}</span>
                        </div>
                        <span className="mt-1 text-xs text-muted-foreground">
                          {item.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Fields */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="field-customerName"
                    className="block text-sm font-medium text-foreground"
                  >
                    Nama Pemesan <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-customerName"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    aria-invalid={Boolean(errors.customerName)}
                    aria-describedby={
                      errors.customerName ? "err-customerName" : undefined
                    }
                    placeholder="Contoh: Andi Pratama"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.customerName && (
                    <p
                      id="err-customerName"
                      className="mt-1 text-xs font-medium text-red-700"
                    >
                      {errors.customerName}
                    </p>
                  )}
                </div>

                {(segment === "corporate" || segment === "community") && (
                  <div>
                    <label
                      htmlFor="field-companyOrCommunity"
                      className="block text-sm font-medium text-foreground"
                    >
                      {segment === "corporate"
                        ? "Nama Perusahaan / Instansi"
                        : "Nama Komunitas"}{" "}
                      <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="field-companyOrCommunity"
                      type="text"
                      value={companyOrCommunity}
                      onChange={(e) => setCompanyOrCommunity(e.target.value)}
                      aria-invalid={Boolean(errors.companyOrCommunity)}
                      aria-describedby={
                        errors.companyOrCommunity
                          ? "err-companyOrCommunity"
                          : undefined
                      }
                      placeholder={
                        segment === "corporate"
                          ? "Contoh: PT Karya Nusantara"
                          : "Contoh: Komunitas Trail Bandung"
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    {errors.companyOrCommunity && (
                      <p
                        id="err-companyOrCommunity"
                        className="mt-1 text-xs font-medium text-red-700"
                      >
                        {errors.companyOrCommunity}
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="field-guestWhatsapp"
                    className="block text-sm font-medium text-foreground"
                  >
                    Nomor WhatsApp Anda <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-guestWhatsapp"
                    type="tel"
                    value={guestWhatsapp}
                    onChange={(e) => setGuestWhatsapp(e.target.value)}
                    aria-invalid={Boolean(errors.guestWhatsapp)}
                    aria-describedby={
                      errors.guestWhatsapp ? "err-guestWhatsapp" : undefined
                    }
                    placeholder="Contoh: 081234567890"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.guestWhatsapp && (
                    <p
                      id="err-guestWhatsapp"
                      className="mt-1 text-xs font-medium text-red-700"
                    >
                      {errors.guestWhatsapp}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="field-email"
                    className="block text-sm font-medium text-foreground"
                  >
                    Email{" "}
                    <span className="text-xs text-muted-foreground">
                      (Opsional)
                    </span>
                  </label>
                  <input
                    id="field-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    placeholder="nama@perusahaan.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.email && (
                    <p
                      id="err-email"
                      className="mt-1 text-xs font-medium text-red-700"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="field-checkInDate"
                    className="block text-sm font-medium text-foreground"
                  >
                    Rencana Tanggal Check-in{" "}
                    <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="field-checkInDate"
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    aria-invalid={Boolean(errors.checkInDate)}
                    aria-describedby={
                      errors.checkInDate ? "err-checkInDate" : undefined
                    }
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.checkInDate && (
                    <p
                      id="err-checkInDate"
                      className="mt-1 text-xs font-medium text-red-700"
                    >
                      {errors.checkInDate}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="field-guestCount"
                      className="block text-sm font-medium text-foreground"
                    >
                      Peserta <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="field-guestCount"
                      type="number"
                      min={1}
                      max={500}
                      value={guestCount}
                      onChange={(e) =>
                        setGuestCount(Math.max(1, Number(e.target.value) || 1))
                      }
                      aria-invalid={Boolean(errors.guestCount)}
                      aria-describedby={
                        errors.guestCount ? "err-guestCount" : undefined
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background/50 px-3 py-2.5 text-sm text-foreground focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="field-nights"
                      className="block text-sm font-medium text-foreground"
                    >
                      Malam
                    </label>
                    <input
                      id="field-nights"
                      type="number"
                      min={1}
                      max={14}
                      value={nights}
                      onChange={(e) =>
                        setNights(Math.max(1, Number(e.target.value) || 1))
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border bg-background/50 px-3 py-2.5 text-sm text-foreground focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Progressive Disclosure Service Checklist */}
              <div className="mt-6 border-t border-border pt-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-foreground">
                    Tambahan Aktivitas &amp; Paket F&amp;B
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAllServices((prev) => !prev)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center text-xs font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
                  >
                    {showAllServices
                      ? "Sembunyikan daftar"
                      : `Pilih layanan (${selectedServiceIds.length} dipilih)`}
                  </button>
                </div>

                {showAllServices && (
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {allServices.map((srv) => {
                      const chosen = selectedServiceIds.includes(srv.id);
                      return (
                        <label
                          key={srv.id}
                          className={`flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                            chosen
                              ? "border-primary bg-primary-soft text-foreground"
                              : "border-border bg-white text-muted-foreground hover:border-secondary"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={chosen}
                            onChange={() => onToggleService(srv.id)}
                            className="h-4 w-4 accent-[#2D4A3E]"
                          />
                          <span>{srv.title}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Step 4: Notes */}
              <div className="mt-5">
                <label
                  htmlFor="field-notes"
                  className="block text-sm font-medium text-foreground"
                >
                  Catatan Tambahan{" "}
                  <span className="text-xs text-muted-foreground">
                    (Opsional)
                  </span>
                </label>
                <textarea
                  id="field-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Butuh penawaran resmi PDF untuk HRD, atau request waktu rafting pagi."
                  className="mt-1.5 w-full rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Honeypot Anti-Spam per API-SPEC.md */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_trap">Website</label>
                <input
                  id="website_trap"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteTrap}
                  onChange={(e) => setWebsiteTrap(e.target.value)}
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submitting
                      ? "Mengirim Permintaan..."
                      : "Tanya Ketersediaan via WhatsApp"}
                  </span>
                </button>

                <span className="text-xs text-muted-foreground">
                  Tidak ada biaya di muka · Konsultasi gratis
                </span>
              </div>

              {/* Feedback Banner */}
              {apiFeedback && (
                <div
                  role="status"
                  className={`mt-5 rounded-xl border p-4 ${
                    apiFeedback.type === "success"
                      ? "border-secondary/30 bg-primary-soft text-foreground"
                      : "border-accent/40 bg-[#FEF8EC] text-foreground"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div className="space-y-3">
                      <p className="text-sm font-medium">{apiFeedback.message}</p>
                      <a
                        href={apiFeedback.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Buka WhatsApp Sekarang</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
