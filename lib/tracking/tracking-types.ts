export type ShipmentStatus =
  | "BOOKED"
  | "PICKED_UP"
  | "IN_TRANSIT"
  | "ARRIVED_AT_DESTINATION"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "RETURNED"
  | "EXCEPTION"
  | "UNKNOWN";

export interface TrackingCheckpoint {
  id: string;
  status: ShipmentStatus;
  statusText: string;
  location: string;
  timestamp: string; // ISO format or formatted string
  activityDetails?: string;
  courierRemarks?: string;
}

export interface TrackingData {
  cnNumber: string;
  serviceType?: string;
  status: ShipmentStatus;
  statusLabel: string;
  statusDescription: string;
  bookingDate?: string;
  originCity?: string;
  destinationCity?: string;
  originHub?: string;
  destinationHub?: string;
  shipperName?: string;
  receiverName?: string;
  weightKg?: number;
  pieces?: number;
  lastUpdate: string;
  estimatedDelivery?: string;
  checkpoints: TrackingCheckpoint[];
  isMock: boolean;
  providerNotice?: string;
}

export interface TrackingResponse {
  success: boolean;
  data?: TrackingData;
  error?: {
    code: string;
    message: string;
    details?: string;
  };
  meta: {
    provider: string;
    isDemoMode: boolean;
    timestamp: string;
    disclaimer: string;
  };
}

export interface ITrackingProvider {
  name: string;
  isMock: boolean;
  track(cnNumber: string): Promise<TrackingResponse>;
}
