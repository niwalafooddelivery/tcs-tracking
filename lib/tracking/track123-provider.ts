import { ITrackingProvider, TrackingCheckpoint, TrackingData, TrackingResponse } from "./tracking-types";
import {
  buildTrackingError,
  buildTrackingSuccess,
  fetchJsonWithTimeout,
  isConfiguredSecret,
  normalizeShipmentStatus,
} from "./status-utils";

const BASE_URL = "https://api.track123.com/gateway/open-api";
const COURIER_CODE = process.env.TRACK123_COURIER_CODE || "tcs";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractAcceptedList(data: any): any[] {
  if (!data?.accepted) return [];
  if (Array.isArray(data.accepted)) return data.accepted;
  if (Array.isArray(data.accepted.content)) return data.accepted.content;
  return [];
}

function extractTrackingDetails(item: any): any[] {
  if (Array.isArray(item?.localLogisticsInfo?.trackingDetails)) {
    return item.localLogisticsInfo.trackingDetails;
  }
  if (Array.isArray(item?.transitDetails)) {
    return item.transitDetails;
  }
  return [];
}

export class Track123Provider implements ITrackingProvider {
  public name = "Track123 Open API";
  public isMock = false;

  public async track(cnNumber: string): Promise<TrackingResponse> {
    const apiSecret = process.env.TRACK123_API_SECRET;
    if (!isConfiguredSecret(apiSecret)) {
      return buildTrackingError(
        this.name,
        "API_CREDENTIALS_REQUIRED",
        "Track123 API secret is not configured. Add TRACK123_API_SECRET in .env.local."
      );
    }

    const timeoutMs = Number(process.env.TRACK123_TIMEOUT_MS || 15000);
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "TCSTrackingPortal/1.0 (https://tcstracking.org)",
      "Track123-Api-Secret": apiSecret.trim(),
    };

    const runQuery = async () =>
      fetchJsonWithTimeout(
        `${BASE_URL}/tk/v2.1/track/query`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            trackNoInfos: [{ trackNo: cnNumber, courierCode: COURIER_CODE }],
          }),
        },
        timeoutMs
      );

    try {
      // 1. Query first (instant & saves import quota if already registered in Track123)
      // Retry once on transient network/connect timeouts before failing over.
      let queryRes;
      try {
        queryRes = await runQuery();
      } catch {
        queryRes = await runQuery();
      }

      if (queryRes.status === 401 || queryRes.status === 403 || queryRes.json?.code === "B0001") {
        return buildTrackingError(this.name, "AUTH_FAILED", "Track123 API secret is invalid or unauthorized.", queryRes.status);
      }
      if (queryRes.status === 429) {
        return buildTrackingError(this.name, "RATE_LIMIT_EXCEEDED", "Track123 rate limit exceeded. Please try again shortly.", 429);
      }

      let accepted = extractAcceptedList(queryRes.json?.data);
      let item = accepted[0];

      // 2. If not registered yet, import it and poll up to 3 times for live TCS data
      if (!item) {
        const importRes = await fetchJsonWithTimeout(
          `${BASE_URL}/tk/v2/track/import`,
          {
            method: "POST",
            headers,
            body: JSON.stringify([{ trackNo: cnNumber, courierCode: COURIER_CODE }]),
          },
          timeoutMs
        );

        if (importRes.status === 401 || importRes.status === 403 || importRes.json?.code === "B0001") {
          return buildTrackingError(this.name, "AUTH_FAILED", "Track123 API secret is invalid or unauthorized.", importRes.status);
        }
        if (importRes.status === 429) {
          return buildTrackingError(this.name, "RATE_LIMIT_EXCEEDED", "Track123 rate limit or quota exceeded.", 429);
        }

        const rejectedImport = Array.isArray(importRes.json?.data?.rejected) ? importRes.json.data.rejected : [];
        if (rejectedImport.length > 0 && extractAcceptedList(importRes.json?.data).length === 0) {
          const msg = rejectedImport[0]?.error?.msg || `Unable to register CN #${cnNumber} with Track123.`;
          return buildTrackingError(this.name, "SHIPMENT_NOT_FOUND", msg);
        }

        for (const delayMs of [1800, 2200, 2500]) {
          await sleep(delayMs);
          queryRes = await runQuery();
          accepted = extractAcceptedList(queryRes.json?.data);
          item = accepted[0];
          const details = extractTrackingDetails(item);
          const statusNow = String(item?.transitStatus || item?.fulfillmentStatus || "");
          if (details.length > 0 || (statusNow && statusNow !== "INIT" && statusNow !== "NO_RECORD")) {
            break;
          }
        }
      }

      if (!item) {
        return buildTrackingError(
          this.name,
          "SHIPMENT_NOT_FOUND",
          `No live shipment record found for CN #${cnNumber}. Please verify your TCS consignment number.`
        );
      }

      const details = extractTrackingDetails(item);
      const checkpoints: TrackingCheckpoint[] = details.map((ev: any, idx: number) => {
        const text = String(ev.eventDetail || ev.detail || "Shipment update");
        const addr = String(ev.address || "").trim();
        const isDelivered = normalizeShipmentStatus(text) === "DELIVERED";
        return {
          id: `${cnNumber}-t123-${idx}`,
          status: normalizeShipmentStatus(ev.transitSubStatus || text),
          statusText: text,
          location: isDelivered && addr ? `Delivered (Signed/Received by: ${addr})` : addr,
          timestamp: String(ev.eventTime || ""),
          activityDetails: isDelivered && addr ? `Received by: ${addr}` : undefined,
        };
      });

      const statusRaw = String(
        item.transitStatus || item.fulfillmentStatus || item.latestEvent || checkpoints[0]?.statusText || ""
      );

      if (checkpoints.length === 0 && (!statusRaw || statusRaw === "INIT" || statusRaw === "NO_RECORD")) {
        return buildTrackingError(
          this.name,
          "SHIPMENT_NOT_FOUND",
          `No live shipment record found yet for CN #${cnNumber}. Please verify your consignment number or try again shortly.`
        );
      }

      // Derive origin and destination cities from TCS facility checkpoints when available
      const facilityLocations = details
        .filter((ev: any) => normalizeShipmentStatus(ev.eventDetail) !== "DELIVERED" && ev.address)
        .map((ev: any) => String(ev.address).trim());
      const originCity = facilityLocations.length > 0 ? facilityLocations[facilityLocations.length - 1] : undefined;
      const destinationCity = facilityLocations.length > 0 ? facilityLocations[0] : undefined;

      const latestEvent = checkpoints[0];
      const data: TrackingData = {
        cnNumber: String(item.trackNo || cnNumber),
        serviceType: item.localLogisticsInfo?.courierNameEN ? `${item.localLogisticsInfo.courierNameEN} Express` : "TCS Courier Express",
        status: normalizeShipmentStatus(statusRaw),
        statusLabel: String(latestEvent?.statusText || statusRaw.replace(/_/g, " ")),
        statusDescription: String(latestEvent?.statusText || statusRaw),
        bookingDate: item.receiptTime || undefined,
        originCity,
        destinationCity,
        lastUpdate: String(item.lastTrackingTime || item.latestTime || latestEvent?.timestamp || new Date().toISOString()),
        estimatedDelivery: item.deliveredTime ? `Delivered (${item.deliveredTime})` : undefined,
        checkpoints,
        isMock: false,
        providerNotice: "Live TCS tracking data retrieved via Track123 API.",
      };

      return buildTrackingSuccess(this.name, data);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return buildTrackingError(this.name, "PROVIDER_TIMEOUT", "Track123 request timed out. Please try again.");
      }
      return buildTrackingError(this.name, "PROVIDER_NETWORK_ERROR", "Unable to reach Track123 tracking service.");
    }
  }
}
