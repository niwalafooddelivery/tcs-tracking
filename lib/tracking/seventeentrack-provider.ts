import { ITrackingProvider, TrackingCheckpoint, TrackingData, TrackingResponse } from "./tracking-types";
import {
  buildTrackingError,
  buildTrackingSuccess,
  fetchJsonWithTimeout,
  isConfiguredSecret,
  normalizeShipmentStatus,
} from "./status-utils";

const BASE_URL = "https://api.17track.net/track/v2.4";
const TCS_CARRIER_CODE = Number(process.env.SEVENTEENTRACK_TCS_CARRIER || 100260);

export class SeventeenTrackProvider implements ITrackingProvider {
  public name = "17TRACK API v2.4";
  public isMock = false;

  public async track(cnNumber: string): Promise<TrackingResponse> {
    const token = process.env.SEVENTEENTRACK_API_KEY;
    if (!isConfiguredSecret(token)) {
      return buildTrackingError(
        this.name,
        "API_CREDENTIALS_REQUIRED",
        "17TRACK token is not configured. Add SEVENTEENTRACK_API_KEY in .env.local."
      );
    }

    const timeoutMs = Number(process.env.SEVENTEENTRACK_TIMEOUT_MS || 15000);
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "17token": token.trim(),
    };
    const payload = [{ number: cnNumber, carrier: TCS_CARRIER_CODE }];

    try {
      // 1. Register tracking number (non-fatal if already registered)
      const regRes = await fetchJsonWithTimeout(
        `${BASE_URL}/register`,
        {
          method: "POST",
          headers,
          body: JSON.stringify(payload),
        },
        timeoutMs
      );

      if (regRes.status === 401 || regRes.status === 403) {
        return buildTrackingError(this.name, "AUTH_FAILED", "17TRACK API token is invalid or unauthorized.", regRes.status);
      }
      if (regRes.status === 429) {
        return buildTrackingError(this.name, "RATE_LIMIT_EXCEEDED", "17TRACK API quota or rate limit exceeded.", 429);
      }

      // 2. Retrieve tracking info
      const infoRes = await fetchJsonWithTimeout(
        `${BASE_URL}/gettrackinfo`,
        {
          method: "POST",
          headers,
          body: JSON.stringify(payload),
        },
        timeoutMs
      );

      if (infoRes.status === 401 || infoRes.status === 403) {
        return buildTrackingError(this.name, "AUTH_FAILED", "17TRACK authentication failed.", infoRes.status);
      }
      if (infoRes.status === 429) {
        return buildTrackingError(this.name, "RATE_LIMIT_EXCEEDED", "17TRACK rate limit exceeded.", 429);
      }

      const accepted = Array.isArray(infoRes.json?.data?.accepted) ? infoRes.json.data.accepted : [];
      const item = accepted[0];
      const trackObj = item?.track;

      if (!item || !trackObj) {
        return buildTrackingError(
          this.name,
          "SHIPMENT_NOT_FOUND",
          `No live shipment record found for CN #${cnNumber}. Please verify your consignment number.`
        );
      }

      const events = Array.isArray(trackObj.z1) ? trackObj.z1 : [];
      const checkpoints: TrackingCheckpoint[] = events.map((ev: any, idx: number) => {
        const text = String(ev.details || ev.description || "Shipment update");
        return {
          id: `${cnNumber}-17t-${idx}`,
          status: normalizeShipmentStatus(text),
          statusText: text,
          location: String(ev.location || ""),
          timestamp: String(ev.date || ""),
        };
      });

      const statusText = String(
        trackObj.LatestStatus?.status || trackObj.LatestEvent?.details || checkpoints[0]?.statusText || ""
      );
      if (checkpoints.length === 0 && !statusText) {
        return buildTrackingError(
          this.name,
          "SHIPMENT_NOT_FOUND",
          `No active tracking milestones found yet for CN #${cnNumber}.`
        );
      }

      const data: TrackingData = {
        cnNumber: String(item.number || cnNumber),
        serviceType: "TCS Courier Express",
        status: normalizeShipmentStatus(statusText),
        statusLabel: String(trackObj.LatestStatus?.status || statusText).toUpperCase(),
        statusDescription: String(trackObj.LatestEvent?.details || statusText),
        bookingDate: trackObj.milestone?.in_transit_date || undefined,
        lastUpdate: String(trackObj.LatestEvent?.date || checkpoints[0]?.timestamp || new Date().toISOString()),
        estimatedDelivery: trackObj.milestone?.delivery_date || undefined,
        checkpoints,
        isMock: false,
        providerNotice: "Live tracking data supplied by 17TRACK API.",
      };

      return buildTrackingSuccess(this.name, data);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return buildTrackingError(this.name, "PROVIDER_TIMEOUT", "17TRACK request timed out. Please try again.");
      }
      return buildTrackingError(this.name, "PROVIDER_NETWORK_ERROR", "Unable to reach 17TRACK tracking service.");
    }
  }
}
