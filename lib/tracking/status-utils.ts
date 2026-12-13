import {
  ShipmentStatus,
  TrackingData,
  TrackingResponse,
} from "./tracking-types";

export const PORTAL_DISCLAIMER =
  "Independent portal. Not affiliated with, authorized, or operated by TCS Express.";

export function normalizeShipmentStatus(value: unknown): ShipmentStatus {
  const s = String(value ?? "").toLowerCase().trim();
  if (!s) return "UNKNOWN";
  if (s.includes("deliver") && !s.includes("out for deliver") && !s.includes("undeliver") && !s.includes("not deliver")) {
    return "DELIVERED";
  }
  if (s.includes("out for delivery") || s.includes("outfordelivery") || s.includes("with delivery courier") || s.includes("with courier")) {
    return "OUT_FOR_DELIVERY";
  }
  if (s.includes("arrived at destination") || s.includes("awaiting receiver collection") || s.includes("available for pickup")) {
    return "ARRIVED_AT_DESTINATION";
  }
  if (s.includes("return") || s.includes("undeliver")) {
    return "RETURNED";
  }
  if (s.includes("pick") || s.includes("collect")) {
    return "PICKED_UP";
  }
  if (
    s.includes("transit") ||
    s.includes("depart") ||
    s.includes("arriv") ||
    s.includes("gateway") ||
    s.includes("hub") ||
    s.includes("on the way") ||
    s.includes("intransit")
  ) {
    return "IN_TRANSIT";
  }
  if (s.includes("book") || s.includes("manifest") || s.includes("inforeceived") || s.includes("info received") || s.includes("pending")) {
    return "BOOKED";
  }
  if (s.includes("exception") || s.includes("fail") || s.includes("delay") || s.includes("issue") || s.includes("alert")) {
    return "EXCEPTION";
  }
  return "UNKNOWN";
}

export function isConfiguredSecret(val: string | undefined): val is string {
  if (!val) return false;
  const trimmed = val.trim();
  return (
    trimmed.length > 0 &&
    !trimmed.startsWith("PASTE_") &&
    !trimmed.startsWith("replace_with_") &&
    !trimmed.startsWith("your_")
  );
}

export function buildTrackingError(
  provider: string,
  code: string,
  message: string,
  httpStatus?: number
): TrackingResponse {
  return {
    success: false,
    error: {
      code,
      message,
      details: httpStatus ? `Provider HTTP status: ${httpStatus}` : undefined,
    },
    meta: {
      provider,
      isDemoMode: false,
      timestamp: new Date().toISOString(),
      disclaimer: PORTAL_DISCLAIMER,
    },
  };
}

export function buildTrackingSuccess(provider: string, data: TrackingData): TrackingResponse {
  return {
    success: true,
    data,
    meta: {
      provider,
      isDemoMode: false,
      timestamp: new Date().toISOString(),
      disclaimer: PORTAL_DISCLAIMER,
    },
  };
}

export async function fetchJsonWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = 15000
): Promise<{ status: number; ok: boolean; json: any; text: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const headers = new Headers(init.headers);
  // Cloudflare Workers fetch() omits User-Agent by default, which triggers WAF 403 blocks on upstream APIs like Track123.
  if (!headers.has("User-Agent")) {
    headers.set("User-Agent", "TCSTrackingPortal/1.0 (https://tcstracking.org)");
  }
  try {
    const response = await fetch(url, {
      ...init,
      headers,
      signal: controller.signal,
      cache: "no-store",
    });
    const text = await response.text();
    let json: any = null;
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }
    return { status: response.status, ok: response.ok, json, text };
  } finally {
    clearTimeout(timer);
  }
}
