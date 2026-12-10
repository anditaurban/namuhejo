import type { InquiryRequest, InquiryResponse } from "@/types/landing";

const CLIENT_API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

export function hasExternalInquiryApi(): boolean {
  return Boolean(CLIENT_API_BASE_URL);
}

/**
 * Mengirim permintaan penawaran ke REST API backend (POST /api/v1/inquiries).
 * Jika API belum dikonfigurasi, caller langsung mengarahkan ke WhatsApp builder.
 */
export async function submitInquiry(
  payload: InquiryRequest,
): Promise<InquiryResponse> {
  if (!CLIENT_API_BASE_URL) {
    return {
      success: false,
      error: {
        code: "API_NOT_CONFIGURED",
        message: "Backend CMS belum dikonfigurasi.",
      },
    };
  }

  const base = CLIENT_API_BASE_URL.replace(/\/$/, "");
  const res = await fetch(`${base}/api/v1/inquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => null)) as InquiryResponse | null;
  if (!res.ok || !data) {
    return (
      data || {
        success: false,
        error: {
          code: "NETWORK_ERROR",
          message: "Gagal menghubungi server. Silakan lanjutkan via WhatsApp.",
        },
      }
    );
  }

  return data;
}
