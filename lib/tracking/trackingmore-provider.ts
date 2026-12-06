import { ITrackingProvider, TrackingCheckpoint, TrackingData, TrackingResponse } from "./tracking-types";
import {
  buildTrackingError,
  buildTrackingSuccess,
  fetchJsonWithTimeout,
  isConfiguredSecret,
  normalizeShipmentStatus,
} from "./status-utils";

const BASE_URL = "https://api.trackingmore.com/v4";
const COURIER_CODE = process.env.TRACKINGMORE_COURIER_CODE || "tcs-express";

export class TrackingMoreProvider implements ITrackingProvider {
  public name = "TrackingMore API v4";
  public isMock = false;

  public async track(cnNumber: string): Promise<TrackingResponse> {
    const apiKey = process.env.TRACKINGMORE_API_KEY;
    if (!isConfiguredSecret(apiKey)) {
      return buildTrackingError(
        this.name,
        "API_CREDENTIALS_REQUIRED",
        "TrackingMore API key is not configured. Add TRACKINGMORE_API_KEY in .env.local."
      );
    }

    const timeoutMs = Number(process.env.TRACKINGMORE_TIMEOUT_MS || 15000);
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "Tracking-Api-Key": apiKey.trim(),
    };

    try {
      // 1. Register / create tracking (4101 = already exists, safe to continue to GET)
      const createRes = await fetchJsonWithTimeout(
        `${BASE_URL}/trackings/create`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            tracking_number: cnNumber,
            courier_code: COURIER_CODE,
          }),
        },
        timeoutMs
      );

      if (createRes.status === 401 || createRes.status === 403) {
        return buildTrackingError(this.name, "AUTH_FAILED", "TrackingMore API key is invalid or unauthorized.", createRes.status);
      }
      if (createRes.status === 429) {
        return buildTrackingError(this.name, "RATE_LIMIT_EXCEEDED", "TrackingMore API rate limit exceeded. Please try again shortly.", 429);
      }

      // 2. Fetch tracking details
      const getUrl = new URL(`${BASE_URL}/trackings/get`);
      getUrl.searchParams.set("tracking_numbers", cnNumber);
      getUrl.searchParams.set("courier_code", COURIER_CODE);

      const getRes = await fetchJsonWithTimeout(getUrl.toString(), { method: "GET", headers }, timeoutMs);

      if (getRes.status === 401 || getRes.status === 403) {
        return buildTrackingError(this.name, "AUTH_FAILED", "TrackingMore authentication failed.", getRes.status);
      }
      if (getRes.status === 429) {
        return buildTrackingError(this.name, "RATE_LIMIT_EXCEEDED", "TrackingMore rate limit exceeded.", 429);
      }

      const items = Array.isArray(getRes.json?.data) ? getRes.json.data : [];
      const item = items[0] || (createRes.json?.data && !Array.isArray(createRes.json.data) ? createRes.json.data : null);

      if (!item) {
        return buildTrackingError(
          this.name,
          "SHIPMENT_NOT_FOUND",
          `No live shipment record found for CN #${cnNumber}. Please verify your consignment number.`,
          getRes.status
        );
      }

      const originTrackInfo = Array.isArray(item.origin_info?.trackinfo) ? item.origin_info.trackinfo : [];
      const destTrackInfo = Array.isArray(item.destination_info?.trackinfo) ? item.destination_info.trackinfo : [];
      const rawEvents = originTrackInfo.length > 0 ? originTrackInfo : destTrackInfo;

      const checkpoints: TrackingCheckpoint[] = rawEvents.map((ev: any, idx: number) => {
        const text = String(ev.details || ev.tracking_detail || ev.checkpoint_delivery_status || "Shipment update");
        return {
          id: `${cnNumber}-tm-${idx}`,
          status: normalizeShipmentStatus(ev.checkpoint_delivery_status || text),
          statusText: text,
          location: String(ev.location || ""),
          timestamp: String(ev.date || ev.checkpoint_date || ""),
          activityDetails: ev.substatus ? String(ev.substatus) : undefined,
        };
      });

      const statusRaw = String(item.delivery_status || item.status || checkpoints[0]?.statusText || "");
      if (checkpoints.length === 0 && (!statusRaw || statusRaw.toLowerCase() === "pending")) {
        return buildTrackingError(
          this.name,
          "SHIPMENT_NOT_FOUND",
          `No active tracking milestones found yet for CN #${cnNumber}. Please check the number or try again after courier scan.`
        );
      }

      const data: TrackingData = {
        cnNumber: String(item.tracking_number || cnNumber),
        serviceType: item.origin_info?.service_code || "TCS Courier Express",
        status: normalizeShipmentStatus(statusRaw),
        statusLabel: statusRaw.replace(/([a-z])([A-Z])/g, "$1 $2").toUpperCase(),
        statusDescription: checkpoints[0]?.statusText || statusRaw,
        bookingDate: item.item_received_date || item.created_date || undefined,
        originCity: item.origin_info?.original_country || undefined,
        destinationCity: item.origin_info?.destination_country || undefined,
        weightKg: item.origin_info?.weight ? Number(item.origin_info.weight) : undefined,
        pieces: item.origin_info?.pieces ? Number(item.origin_info.pieces) : undefined,
        lastUpdate: String(item.last_updated_date || checkpoints[0]?.timestamp || new Date().toISOString()),
        estimatedDelivery: item.scheduled_delivery_date || undefined,
        checkpoints,
        isMock: false,
        providerNotice: "Live tracking data supplied by TrackingMore API.",
      };

      return buildTrackingSuccess(this.name, data);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return buildTrackingError(this.name, "PROVIDER_TIMEOUT", "TrackingMore request timed out. Please try again.");
      }
      return buildTrackingError(this.name, "PROVIDER_NETWORK_ERROR", "Unable to reach TrackingMore tracking service.");
    }
  }
}
