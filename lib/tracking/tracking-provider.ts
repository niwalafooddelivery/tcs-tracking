import { ITrackingProvider, TrackingResponse } from "./tracking-types";
import { MockTrackingProvider } from "./mock-provider";
import { TCSTrackingProvider } from "./tcs-provider";
import { TrackEaseProvider } from "./trackease-provider";
import { TrackingMoreProvider } from "./trackingmore-provider";
import { Track123Provider } from "./track123-provider";
import { SeventeenTrackProvider } from "./seventeentrack-provider";
import { TrackKaroProvider } from "./trackkaro-provider";
import { isConfiguredSecret } from "./status-utils";
import { validateAndSanitizeCn } from "../validation";

function getConfiguredLiveProviders(): ITrackingProvider[] {
  const candidates: ITrackingProvider[] = [];

  if (isConfiguredSecret(process.env.TCS_API_BEARER_TOKEN)) {
    candidates.push(new TCSTrackingProvider());
  }
  if (isConfiguredSecret(process.env.TRACKINGMORE_API_KEY)) {
    candidates.push(new TrackingMoreProvider());
  }
  if (isConfiguredSecret(process.env.TRACK123_API_SECRET)) {
    candidates.push(new Track123Provider());
  }
  if (isConfiguredSecret(process.env.SEVENTEENTRACK_API_KEY)) {
    candidates.push(new SeventeenTrackProvider());
  }
  if (isConfiguredSecret(process.env.TRACKKARO_API_TOKEN)) {
    candidates.push(new TrackKaroProvider());
  }
  if (isConfiguredSecret(process.env.RAPIDAPI_KEY)) {
    candidates.push(new TrackEaseProvider());
  }

  return candidates;
}

class MultiProviderOrchestrator implements ITrackingProvider {
  public name = "Multi-Provider Tracking Router";
  public isMock = false;

  public async track(cnNumber: string): Promise<TrackingResponse> {
    const candidates = getConfiguredLiveProviders();

    if (candidates.length === 0) {
      return {
        success: false,
        error: {
          code: "PROVIDER_NOT_CONFIGURED",
          message:
            "No live courier API key is configured yet. Add TRACKINGMORE_API_KEY, TRACK123_API_SECRET, SEVENTEENTRACK_API_KEY, or TCS_API_BEARER_TOKEN in .env.local.",
        },
        meta: {
          provider: this.name,
          isDemoMode: false,
          timestamp: new Date().toISOString(),
          disclaimer: "Independent tracking information portal.",
        },
      };
    }

    let bestFailure: TrackingResponse | null = null;
    const failureRank = (res: TrackingResponse): number => {
      const code = res.error?.code || "";
      const provider = res.meta?.provider || "";
      // Prefer explicit SHIPMENT_NOT_FOUND from primary trackers over queued pending sync or TrackEase 400 fallback
      if (code === "SHIPMENT_NOT_FOUND" && !provider.includes("TrackEase")) return 4;
      if (code === "RATE_LIMIT_EXCEEDED" || code === "AUTH_FAILED") return 3;
      if (code === "TRACKING_PENDING_SYNC") return 2;
      if (provider.includes("TrackEase") && res.error?.details?.includes("400")) return 0;
      return 1;
    };

    for (const provider of candidates) {
      const result = await provider.track(cnNumber);
      if (result.success) {
        return result;
      }

      if (!bestFailure || failureRank(result) > failureRank(bestFailure)) {
        bestFailure = result;
      }
      const errCode = result.error?.code || "";

      // Log failure and continue rotating to the next configured provider
      console.warn(
        `[TrackingRouter] Provider '${provider.name}' did not resolve CN ${cnNumber} (${errCode}).`
      );
    }

    return (
      bestFailure || {
        success: false,
        error: {
          code: "SHIPMENT_NOT_FOUND",
          message: `No live shipment record found for CN #${cnNumber}. Please verify your consignment number.`,
        },
        meta: {
          provider: this.name,
          isDemoMode: false,
          timestamp: new Date().toISOString(),
          disclaimer: "Independent tracking information portal.",
        },
      }
    );
  }
}

export function getActiveProviderNames(): string[] {
  const configuredProvider = (process.env.TRACKING_PROVIDER || "auto").toLowerCase().trim();
  if (configuredProvider === "mock" && process.env.NODE_ENV !== "production") {
    return ["MockTrackingProvider (Development Mode)"];
  }
  if (configuredProvider === "auto" || configuredProvider === "") {
    return getConfiguredLiveProviders().map((p) => p.name);
  }
  return [getTrackingProvider().name];
}

export function getTrackingProvider(): ITrackingProvider {
  const configuredProvider = (process.env.TRACKING_PROVIDER || "auto").toLowerCase().trim();

  if (configuredProvider === "auto" || configuredProvider === "") {
    return new MultiProviderOrchestrator();
  }
  if (configuredProvider === "trackingmore") {
    return new TrackingMoreProvider();
  }
  if (configuredProvider === "track123") {
    return new Track123Provider();
  }
  if (configuredProvider === "17track") {
    return new SeventeenTrackProvider();
  }
  if (configuredProvider === "trackkaro") {
    return new TrackKaroProvider();
  }
  if (configuredProvider === "trackease") {
    return new TrackEaseProvider();
  }
  if (configuredProvider === "tcs") {
    return new TCSTrackingProvider();
  }
  if (configuredProvider === "mock" && process.env.NODE_ENV !== "production") {
    return new MockTrackingProvider();
  }

  return {
    name: "Tracking provider not configured",
    isMock: false,
    async track(): Promise<TrackingResponse> {
      return {
        success: false,
        error: {
          code: "PROVIDER_NOT_CONFIGURED",
          message: "Live tracking is not configured yet. Please try again later.",
        },
        meta: {
          provider: "Configuration",
          isDemoMode: false,
          timestamp: new Date().toISOString(),
          disclaimer: "Independent tracking information portal.",
        },
      };
    },
  };
}

const LIVE_CACHE = new Map<string, { response: TrackingResponse; expiresAt: number }>();
const ACTIVE_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const DELIVERED_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

export async function trackShipment(inputCn: unknown): Promise<TrackingResponse> {
  const validation = validateAndSanitizeCn(inputCn);
  if (!validation.isValid) {
    return {
      success: false,
      error: {
        code: "INVALID_INPUT",
        message: validation.errorMessage || "Invalid consignment number provided.",
      },
      meta: {
        provider: "InputValidation",
        isDemoMode: false,
        timestamp: new Date().toISOString(),
        disclaimer: "Independent tracking information portal.",
      },
    };
  }

  const provider = getTrackingProvider();
  const cn = validation.sanitizedCn;

  if (!provider.isMock) {
    const cached = LIVE_CACHE.get(cn);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.response;
    }
    if (cached) {
      LIVE_CACHE.delete(cn);
    }
  }

  const result = await provider.track(cn);

  if (result.success && !result.meta.isDemoMode && result.data) {
    const ttl = result.data.status === "DELIVERED" ? DELIVERED_CACHE_TTL_MS : ACTIVE_CACHE_TTL_MS;
    LIVE_CACHE.set(cn, { response: result, expiresAt: Date.now() + ttl });
    // Prevent unbounded growth
    if (LIVE_CACHE.size > 500) {
      const oldestKey = LIVE_CACHE.keys().next().value;
      if (oldestKey) LIVE_CACHE.delete(oldestKey);
    }
  }

  return result;
}
