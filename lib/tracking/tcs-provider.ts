import {
  ITrackingProvider,
  TrackingResponse,
  TrackingData,
  TrackingCheckpoint,
  ShipmentStatus,
} from "./tracking-types";

const DISCLAIMER_TEXT =
  "Independent portal. Not affiliated with, authorized, or operated by TCS Express. Tracking data is retrieved from the configured provider.";

const STATUS_MAP: Record<string, ShipmentStatus> = {
  delivered: "DELIVERED",
  "shipment delivered": "DELIVERED",
  "courier out for delivery": "OUT_FOR_DELIVERY",
  "out for delivery": "OUT_FOR_DELIVERY",
  "in transit": "IN_TRANSIT",
  "shipped from": "IN_TRANSIT",
  "shipped to": "IN_TRANSIT",
  "awaiting receiver collection": "ARRIVED_AT_DESTINATION",
  booked: "BOOKED",
  "shipment booked": "BOOKED",
  "picked up": "PICKED_UP",
  "returned to shipper": "RETURNED",
  returned: "RETURNED",
};

function mapStatus(value: unknown): ShipmentStatus {
  if (typeof value !== "string") return "UNKNOWN";
  return STATUS_MAP[value.trim().toLowerCase()] || "UNKNOWN";
}

function errorResult(code: string, message: string, provider = "TCS Official Tracking API"): TrackingResponse {
  return {
    success: false,
    error: { code, message },
    meta: {
      provider,
      isDemoMode: false,
      timestamp: new Date().toISOString(),
      disclaimer: DISCLAIMER_TEXT,
    },
  };
}

export class TCSTrackingProvider implements ITrackingProvider {
  public name = "TCS Official Tracking API";
  public isMock = false;

  private endpoint =
    process.env.TCS_API_TRACK_URL ||
    "https://ociconnect.tcscourier.com/tracking/api/Tracking/GetDynamicTrackDetail";
  private token = process.env.TCS_API_BEARER_TOKEN || "";
  private timeoutMs = Number(process.env.TCS_API_TIMEOUT_MS || 12000);

  public async track(cnNumber: string): Promise<TrackingResponse> {
    if (!this.token) {
      return errorResult(
        "API_CREDENTIALS_REQUIRED",
        "Live tracking is not configured. A TCS-issued Bearer Token is required."
      );
    }

    const url = new URL(this.endpoint);
    url.searchParams.set("consignee", cnNumber);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(url.toString(), {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${this.token}`,
        },
        signal: controller.signal,
        cache: "no-store",
      });

      const raw = await response.json().catch(() => null);

      if (response.status === 401 || response.status === 403) {
        return errorResult("AUTH_FAILED", "TCS API authentication failed. Check the TCS-issued Bearer Token.");
      }
      if (response.status === 404) {
        return errorResult("SHIPMENT_NOT_FOUND", "No shipment record was returned for this CN number.");
      }
      if (!response.ok) {
        return errorResult("UPSTREAM_ERROR", `TCS tracking service returned HTTP ${response.status}.`);
      }

      const shipment = raw?.shipmentinfo?.[0];
      const deliveryEvents = Array.isArray(raw?.deliveryinfo) ? raw.deliveryinfo : [];

      if (!shipment) {
        return errorResult("SHIPMENT_NOT_FOUND", "TCS did not return shipment information for this CN number.");
      }

      const checkpoints: TrackingCheckpoint[] = deliveryEvents.map((event: any, index: number) => {
        const statusText = String(event?.status || "Shipment update");
        return {
          id: `${event?.consignmentno || cnNumber}-${index}`,
          status: mapStatus(statusText),
          statusText,
          location: String(event?.station || ""),
          timestamp: String(event?.datetime || ""),
          activityDetails: event?.recievedby ? `Received by: ${event.recievedby}` : undefined,
          courierRemarks: event?.code ? `Event code: ${event.code}` : undefined,
        };
      });

      const latest = deliveryEvents[0] || deliveryEvents[deliveryEvents.length - 1] || {};
      const currentStatus = mapStatus(latest.status);
      const data: TrackingData = {
        cnNumber: String(shipment.consignmentno || cnNumber),
        status: currentStatus,
        statusLabel: String(latest.status || "Status unavailable"),
        statusDescription: String(latest.status || "TCS shipment status"),
        bookingDate: shipment.bookingdate ? String(shipment.bookingdate) : undefined,
        originCity: shipment.origin ? String(shipment.origin) : undefined,
        destinationCity: shipment.destination ? String(shipment.destination) : undefined,
        shipperName: shipment.shipper ? String(shipment.shipper) : undefined,
        receiverName: shipment.consignee ? String(shipment.consignee) : undefined,
        lastUpdate: latest.datetime ? String(latest.datetime) : new Date().toISOString(),
        checkpoints,
        isMock: false,
      };

      return {
        success: true,
        data,
        meta: {
          provider: this.name,
          isDemoMode: false,
          timestamp: new Date().toISOString(),
          disclaimer: DISCLAIMER_TEXT,
        },
      };
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return errorResult("TIMEOUT", "TCS tracking request timed out. Please try again.");
      }
      return errorResult("NETWORK_ERROR", "Unable to connect to the TCS tracking service.");
    } finally {
      clearTimeout(timer);
    }
  }
}
