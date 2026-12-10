import type { GuestSegment } from "@/types/landing";

export const DEFAULT_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WA_NUMBER || "6287817342068";

const SEGMENT_LABELS: Record<GuestSegment, string> = {
  family: "Keluarga / Family Staycation",
  community: "Komunitas / Gathering Teman",
  corporate: "Perusahaan / Corporate Team Building",
};

export interface WhatsAppPayload {
  segment: GuestSegment;
  customerName?: string;
  companyOrCommunity?: string;
  checkInDate?: string;
  nights?: number;
  guestCount?: number;
  unitCount?: number;
  selectedServiceTitles?: string[];
  notes?: string;
}

/**
 * Membangun URL click-to-chat WhatsApp terstruktur sesuai docs/API-SPEC.md §4.
 */
export function buildWhatsAppUrl(
  payload: WhatsAppPayload,
  targetNumber: string = DEFAULT_WHATSAPP_NUMBER,
): string {
  const cleanNumber = targetNumber.replace(/[^\d]/g, "");
  const segmentLabel = SEGMENT_LABELS[payload.segment];
  const nameLine = [payload.customerName?.trim(), payload.companyOrCommunity?.trim()]
    .filter(Boolean)
    .join(" — ");

  const lines = [
    "Halo Admin Namu Hejo Glamping Riverside,",
    "Saya ingin menanyakan ketersediaan & penawaran paket:",
    "",
    `- Tipe Tamu: ${segmentLabel}`,
    `- Nama / Instansi: ${nameLine || "(Belum diisi)"}`,
    `- Rencana Tanggal: ${payload.checkInDate || "(Fleksibel)"}${
      payload.nights ? ` (${payload.nights} malam)` : ""
    }`,
    `- Jumlah Peserta: ${payload.guestCount ? `${payload.guestCount} orang` : "(Menyesuaikan)"}${
      payload.unitCount ? ` · Estimasi ${payload.unitCount} unit tenda` : ""
    }`,
    `- Layanan Diminati: ${
      payload.selectedServiceTitles && payload.selectedServiceTitles.length > 0
        ? payload.selectedServiceTitles.join(", ")
        : "Glamping Riverside"
    }`,
    `- Catatan: ${payload.notes?.trim() || "-"}`,
    "",
    "Terima kasih!",
  ];

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
