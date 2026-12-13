import {
  ITrackingProvider,
  TrackingResponse,
  TrackingData,
  TrackingCheckpoint,
  ShipmentStatus,
} from "./tracking-types";

const HOST = "trackease-api-170-couriers-supported.p.rapidapi.com";
const DISCLAIMER = "Independent tracking portal; not affiliated with or operated by TCS Express.";

function statusFrom(value: unknown): ShipmentStatus {
  const s = String(value ?? "").toLowerCase().trim();
  if (s.includes("deliver") && !s.includes("out for deliver") && !s.includes("undeliver")) return "DELIVERED";
  if (s.includes("out for delivery") || s.includes("with delivery courier") || s.includes("with courier")) return "OUT_FOR_DELIVERY";
  if (s.includes("return")) return "RETURNED";
  if (s.includes("pick") || s.includes("collect")) return "PICKED_UP";
  if (s.includes("transit") || s.includes("depart") || s.includes("arriv") || s.includes("gateway") || s.includes("hub") || s.includes("on the way")) return "IN_TRANSIT";
  if (s.includes("book") || s.includes("manifest") || s.includes("received") || s.includes("info received")) return "BOOKED";
  if (s.includes("exception") || s.includes("fail") || s.includes("delay") || s.includes("issue")) return "EXCEPTION";
  return "UNKNOWN";
}

function fail(code: string, message: string, httpStatus?: number): TrackingResponse {
  return {
    success: false,
    error: {
      code,
      message,
      details: httpStatus ? `Provider HTTP status: ${httpStatus}` : undefined,
    },
    meta: {
      provider: "TrackEase / RapidAPI",
      isDemoMode: false,
      timestamp: new Date().toISOString(),
      disclaimer: DISCLAIMER,
    },
  };
}

export class TrackEaseProvider implements ITrackingProvider {
  public name = "TrackEase / RapidAPI";
  public isMock = false;

  async track(cnNumber: string): Promise<TrackingResponse> {
    const key = process.env.RAPIDAPI_KEY?.trim();

    // Guard: Require a valid non-placeholder API key
    if (!key || key === "" || key.startsWith("PASTE_")) {
      return fail(
        "RAPIDAPI_KEY_REQUIRED",
        "RapidAPI key is not configured on the server yet. Please add your actual RAPIDAPI_KEY in .env.local to enable live tracking."
      );
    }

    const timeoutMs = Number(process.env.RAPIDAPI_TIMEOUT_MS || 25000);
    const sanitizedCn = encodeURIComponent(cnNumber.trim());

    // Try primary documented slug 'tcs-courie', then standard fallbacks if 400/404 occurs
    const candidateSlugs = ["tcs-courie", "tcs-courier", "tcs"];

    const fetchEndpoint = async (slug: string) => {
      const url = `https://${HOST}/${slug}/${sanitizedCn}`;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), timeoutMs);

      try {
        // Safe server-side log: request details without exposing the API key
        console.log(`[TrackEase Request] POST ${url}`);

        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": "TCSTrackingPortal/1.0 (https://tcstracking.org)",
            "x-rapidapi-host": HOST,
            "x-rapidapi-key": key,
          },
          body: JSON.stringify({}),
          signal: controller.signal,
          cache: "no-store",
        });

        const rawText = await response.text();
        let raw: any = null;
        try {
          raw = JSON.parse(rawText);
        } catch {
          raw = null;
        }

        // Safe server-side log: HTTP status and body summary
        console.log(`[TrackEase Response] Slug: ${slug} | Status: ${response.status} ${response.statusText}`);
        console.log(`[TrackEase Response Body] ${rawText.slice(0, 500)}`);

        return { response, raw, rawText };
      } finally {
        clearTimeout(timeout);
      }
    };

    try {
      let lastResult = await fetchEndpoint(candidateSlugs[0]);

      for (let i = 1; i < candidateSlugs.length; i++) {
        if (lastResult.response.ok) break;
        if (lastResult.response.status !== 400 && lastResult.response.status !== 404) break;

        const nextSlug = candidateSlugs[i];
        console.log(`[TrackEase] Slug '${candidateSlugs[i - 1]}' returned ${lastResult.response.status}. Trying '${nextSlug}'...`);
        const nextResult = await fetchEndpoint(nextSlug);
        if (nextResult.response.ok || (nextResult.rawText && nextResult.rawText !== "Bad request")) {
          lastResult = nextResult;
        }
      }

      const { response, raw, rawText } = lastResult;

      // Handle specific HTTP response statuses cleanly for end users
      if (response.status === 400 || response.status === 404) {
        const upstreamMsg = raw?.message || raw?.error || "";
        const isGenericBadRequest = !upstreamMsg || upstreamMsg.toLowerCase() === "bad request";
        return fail(
          "SHIPMENT_NOT_FOUND",
          isGenericBadRequest
            ? `No live shipment record found for CN #${cnNumber}. Please verify your TCS consignment number from your booking receipt or SMS, or allow 2–4 hours if newly booked.`
            : upstreamMsg,
          response.status
        );
      }

      if (response.status === 401) {
        return fail(
          "RAPIDAPI_UNAUTHORIZED",
          raw?.message || "Invalid RapidAPI key or unauthorized request. Please check your RAPIDAPI_KEY in .env.local.",
          401
        );
      }

      if (response.status === 403) {
        return fail(
          "RAPIDAPI_FORBIDDEN",
          raw?.message || "RapidAPI access forbidden. Please verify your TrackEase API subscription in the RapidAPI dashboard.",
          403
        );
      }

      if (response.status === 429) {
        return fail(
          "RATE_LIMIT_EXCEEDED",
          raw?.message || "RapidAPI / TrackEase rate limit or quota exceeded. Please try again later.",
          429
        );
      }

      if (response.status >= 500) {
        return fail(
          "UPSTREAM_SERVER_ERROR",
          "TrackEase courier service is temporarily experiencing server issues. Please retry shortly.",
          response.status
        );
      }

      if (!response.ok) {
        return fail(
          "TRACKING_PROVIDER_ERROR",
          raw?.message || `TrackEase returned an error (${response.status}). Please retry later.`,
          response.status
        );
      }

      if (!raw || typeof raw !== "object") {
        return fail("INVALID_PROVIDER_RESPONSE", "TrackEase returned an unreadable response payload.");
      }

      // TrackEase response normalization
      const root: any = raw;
      const payload: any = root.data ?? root.result ?? root.tracking ?? root;

      // Extract events/checkpoints
      const eventList: any[] = Array.isArray(payload.events)
        ? payload.events
        : Array.isArray(payload.checkpoints)
        ? payload.checkpoints
        : Array.isArray(payload.tracking_history)
        ? payload.tracking_history
        : Array.isArray(payload.history)
        ? payload.history
        : Array.isArray(payload.scans)
        ? payload.scans
        : Array.isArray(payload.activities)
        ? payload.activities
        : Array.isArray(payload.timeline)
        ? payload.timeline
        : [];

      const checkpoints: TrackingCheckpoint[] = eventList.map((event: any, i: number) => {
        const text = String(
          event.status ?? event.description ?? event.activity ?? event.event ?? event.message ?? "Shipment update"
        );
        return {
          id: String(event.id ?? `${cnNumber}-${i}`),
          status: statusFrom(text),
          statusText: text,
          location: String(event.location ?? event.station ?? event.city ?? event.hub ?? ""),
          timestamp: String(event.timestamp ?? event.date ?? event.datetime ?? event.time ?? event.checkpoint_time ?? ""),
          activityDetails: event.details || event.detail || event.remark ? String(event.details || event.detail || event.remark) : undefined,
          courierRemarks: event.remarks || event.comment ? String(event.remarks || event.comment) : undefined,
        };
      });

      const statusText = String(
        payload.status ??
          payload.current_status ??
          payload.status_text ??
          checkpoints[0]?.statusText ??
          "Status unavailable"
      );

      // Do not report an empty response as valid tracking
      if (!eventList.length && !payload.status && !payload.current_status && !payload.status_text) {
        return fail(
          "SHIPMENT_NOT_FOUND",
          `No shipment records or movement history were found for consignment number ${cnNumber}.`
        );
      }

      const data: TrackingData = {
        cnNumber: String(payload.tracking_number ?? payload.trackingNumber ?? payload.awb ?? cnNumber),
        serviceType: payload.courier ?? payload.service_type ?? payload.service ?? "TCS Courier Express",
        status: statusFrom(statusText),
        statusLabel: statusText,
        statusDescription: String(payload.description ?? payload.message ?? statusText),
        bookingDate: payload.booking_date ?? payload.booked_at ?? payload.bookingDate ?? undefined,
        originCity: payload.origin ?? payload.origin_city ?? payload.originCity ?? payload.from ?? undefined,
        destinationCity: payload.destination ?? payload.destination_city ?? payload.destinationCity ?? payload.to ?? undefined,
        originHub: payload.origin_hub ?? payload.originHub ?? undefined,
        destinationHub: payload.destination_hub ?? payload.destinationHub ?? undefined,
        lastUpdate: String(payload.last_updated ?? payload.last_update ?? payload.updated_at ?? checkpoints[0]?.timestamp ?? new Date().toISOString()),
        estimatedDelivery: payload.estimated_delivery ?? payload.estimatedDelivery ?? payload.eta ?? undefined,
        checkpoints,
        isMock: false,
        providerNotice: "Live courier tracking data supplied by TrackEase API.",
      };

      return {
        success: true,
        data,
        meta: {
          provider: this.name,
          isDemoMode: false,
          timestamp: new Date().toISOString(),
          disclaimer: DISCLAIMER,
        },
      };
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return fail("PROVIDER_TIMEOUT", "TrackEase tracking provider timed out (25s limit). Please try again.");
      }
      return fail("PROVIDER_NETWORK_ERROR", "Could not connect to the TrackEase tracking provider.");
    }
  }
}
