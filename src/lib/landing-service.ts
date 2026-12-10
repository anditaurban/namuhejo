import { cacheLife } from "next/cache";
import { FALLBACK_LANDING_DATA } from "@/data/namuhejo-fallback";
import type { LandingDataResponse } from "@/types/landing";

const SERVER_API_BASE_URL =
  process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";

/**
 * Mengambil data landing page (Server-only) dari REST API CMS jika dikonfigurasi,
 * dengan fallback otomatis ke data lokal compro NH.pdf saat API belum aktif atau gagal.
 */
export async function getLandingData(): Promise<LandingDataResponse> {
  "use cache";
  cacheLife({ revalidate: 300 });

  if (!SERVER_API_BASE_URL) {
    return {
      success: true,
      data: FALLBACK_LANDING_DATA,
      meta: {
        version: "1.0",
        updated_at: "2026-12-09T10:00:00Z",
        source: "fallback",
      },
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);

  try {
    const base = SERVER_API_BASE_URL.replace(/\/$/, "");
    const res = await fetch(`${base}/api/v1/landing`, {
      signal: controller.signal,
      headers: {
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      throw new Error(`API returned status ${res.status}`);
    }

    const payload = (await res.json()) as LandingDataResponse;
    if (!payload?.success || !payload?.data?.site) {
      throw new Error("Unexpected API payload shape");
    }

    return {
      ...payload,
      meta: {
        ...payload.meta,
        source: "api",
      },
    };
  } catch {
    return {
      success: true,
      data: FALLBACK_LANDING_DATA,
      meta: {
        version: "1.0",
        updated_at: "2026-12-09T10:00:00Z",
        source: "fallback",
      },
    };
  } finally {
    clearTimeout(timeout);
  }
}
