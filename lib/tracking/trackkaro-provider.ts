import crypto from "node:crypto";
import { ITrackingProvider, TrackingCheckpoint, TrackingData, TrackingResponse } from "./tracking-types";
import {
  buildTrackingError,
  buildTrackingSuccess,
  fetchJsonWithTimeout,
  isConfiguredSecret,
  normalizeShipmentStatus,
} from "./status-utils";

const BASE_URL = "https://trackkaro.pk/api/v1";

function signHeaders(token: string, bodyJson: string, domain: string): Record<string, string> {
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signature = crypto.createHmac("sha256", token).update(`${bodyJson}|${timestamp}`).digest("hex");

  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-TK-Token": token,
    "X-TK-Domain": domain,
    "X-TK-Timestamp": timestamp,
    "X-TK-Signature": signature,
    "X-TK-Plugin-Ver": "1.0.165",
    "X-TK-Platform": "woocommerce",
    "User-Agent": `WordPress/6.6; ${domain}`,
  };
}

export class TrackKaroProvider implements ITrackingProvider {
  public name = "TrackKaro API v1";
  public isMock = false;

  public async track(cnNumber: string): Promise<TrackingResponse> {
    const token = process.env.TRACKKARO_API_TOKEN;
    if (!isConfiguredSecret(token)) {
      return buildTrackingError(
        this.name,
        "API_CREDENTIALS_REQUIRED",
        "TrackKaro API token is not configured. Add TRACKKARO_API_TOKEN in .env.local."
      );
    }

    const cleanToken = token.trim();
    const domain = process.env.TRACKKARO_DOMAIN || process.env.NEXT_PUBLIC_SITE_URL || "https://tcstracking.org";
    const courierSlug = process.env.TRACKKARO_TCS_SLUG || "tcs";
    const timeoutMs = Number(process.env.TRACKKARO_TIMEOUT_MS || 15000);

    try {
      // 1. Check if already tracked in TrackKaro
      const statusBody = JSON.stringify({ tracking_number: cnNumber, courier: courierSlug });
      let statusRes = await fetchJsonWithTimeout(
        `${BASE_URL}/tracking/status`,
        {
          method: "POST",
          headers: signHeaders(cleanToken, statusBody, domain),
          body: statusBody,
        },
        timeoutMs
      );

      // 2. If not yet registered (404), submit it to TrackKaro and fetch status
      if (statusRes.status === 404) {
        const submitBody = JSON.stringify({
          tracking_number: cnNumber,
          courier_slug: courierSlug,
          order_ref: `WEB-${cnNumber}`,
        });

        const submitRes = await fetchJsonWithTimeout(
          `${BASE_URL}/tracking/submit`,
          {
            method: "POST",
            headers: signHeaders(cleanToken, submitBody, domain),
            body: submitBody,
          },
          timeoutMs
        );

        if (submitRes.status === 401 || submitRes.status === 403) {
          return buildTrackingError(
            this.name,
            "AUTH_FAILED",
            submitRes.json?.message || "TrackKaro rejected the API token or store domain.",
            submitRes.status
          );
        }
        if (submitRes.status === 402 || submitRes.status === 429) {
          return buildTrackingError(
            this.name,
            "RATE_LIMIT_EXCEEDED",
            submitRes.json?.message || "TrackKaro monthly tracking quota or rate limit exceeded.",
            submitRes.status
          );
        }

        statusRes = await fetchJsonWithTimeout(
          `${BASE_URL}/tracking/status`,
          {
            method: "POST",
            headers: signHeaders(cleanToken, statusBody, domain),
            body: statusBody,
          },
          timeoutMs
        );
      }

      if (statusRes.status === 401 || statusRes.status === 403) {
        return buildTrackingError(
          this.name,
          "AUTH_FAILED",
          statusRes.json?.message || "TrackKaro authentication failed.",
          statusRes.status
        );
      }

      const item = statusRes.json?.data;
      if (!statusRes.ok || !item) {
        return buildTrackingError(
          this.name,
          "SHIPMENT_NOT_FOUND",
          statusRes.json?.message || `No live shipment record found for CN #${cnNumber}.`,
          statusRes.status
        );
      }

      const eventsArr = Array.isArray(item.events)
        ? item.events
        : Array.isArray(item.checkpoints)
        ? item.checkpoints
        : [];

      const checkpoints: TrackingCheckpoint[] = eventsArr.map((ev: any, idx: number) => {
        const text = String(ev.description || ev.status || ev.detail || "Shipment update");
        return {
          id: `${cnNumber}-tk-${idx}`,
          status: normalizeShipmentStatus(ev.status || text),
          statusText: text,
          location: String(ev.location || ev.city || ev.station || ""),
          timestamp: String(ev.date || ev.timestamp || ev.time || ""),
        };
      });

      const currentStatusRaw = String(item.current_status || "");

      // TrackKaro polls couriers asynchronously via background worker and requires TCS ENVIO credentials
      // inside TrackKaro Courier Settings for API-mode couriers. Do not present an empty queued job as live data.
      if (
        checkpoints.length === 0 &&
        (!currentStatusRaw || currentStatusRaw.toLowerCase() === "pending") &&
        Number(item.poll_count || 0) === 0
      ) {
        return buildTrackingError(
          this.name,
          "TRACKING_PENDING_SYNC",
          `TrackKaro queued CN #${cnNumber} (status: pending courier sync). Note: TrackKaro requires TCS ENVIO account credentials under Courier Settings -> TCS Courier for live API polling; for instant public lookups without a TCS ENVIO merchant account, add a TrackingMore, Track123, or 17TRACK key in .env.local.`
        );
      }

      const data: TrackingData = {
        cnNumber: String(item.tracking_number || cnNumber),
        serviceType: item.courier_name || "TCS Courier Express",
        status: normalizeShipmentStatus(item.courier_raw_status || currentStatusRaw),
        statusLabel: String(item.courier_raw_status || currentStatusRaw).replace(/_/g, " ").toUpperCase(),
        statusDescription: String(item.status_detail || item.courier_raw_status || currentStatusRaw),
        bookingDate: item.created_at || undefined,
        lastUpdate: String(item.last_polled_at || item.updated_at || new Date().toISOString()),
        estimatedDelivery: item.expected_delivery || item.delivered_at || undefined,
        checkpoints,
        isMock: false,
        providerNotice: "Live tracking data supplied by TrackKaro API.",
      };

      return buildTrackingSuccess(this.name, data);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return buildTrackingError(this.name, "PROVIDER_TIMEOUT", "TrackKaro request timed out. Please try again.");
      }
      return buildTrackingError(this.name, "PROVIDER_NETWORK_ERROR", "Unable to reach TrackKaro tracking service.");
    }
  }
}
