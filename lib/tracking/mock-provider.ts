import { ITrackingProvider, TrackingResponse, TrackingData, TrackingCheckpoint } from "./tracking-types";

const DISCLAIMER_TEXT =
  "Independent portal. Not affiliated with, authorized, or operated by TCS Express. Sample data in demonstration mode.";

export class MockTrackingProvider implements ITrackingProvider {
  public name = "MockTrackingProvider (Development Mode)";
  public isMock = true;

  public async track(cnNumber: string): Promise<TrackingResponse> {
    // Artificial small delay (300-500ms) to simulate realistic network latency
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Special test case for simulating "Shipment Not Found"
    if (cnNumber === "0000000000" || cnNumber.toUpperCase() === "NOTFOUND") {
      return {
        success: false,
        error: {
          code: "SHIPMENT_NOT_FOUND",
          message: `Consignment number ${cnNumber} was not found in the tracking database. Please check the CN number on your booking receipt and try again.`,
        },
        meta: {
          provider: this.name,
          isDemoMode: true,
          timestamp: new Date().toISOString(),
          disclaimer: DISCLAIMER_TEXT,
        },
      };
    }

    // Special test case for simulating "API Error / Service Down"
    if (cnNumber === "9999999999") {
      return {
        success: false,
        error: {
          code: "PROVIDER_UNAVAILABLE",
          message: "The courier tracking provider service is currently undergoing scheduled maintenance. Please try again shortly.",
        },
        meta: {
          provider: this.name,
          isDemoMode: true,
          timestamp: new Date().toISOString(),
          disclaimer: DISCLAIMER_TEXT,
        },
      };
    }

    // Generate scenario based on CN ending digit or custom overrides
    const mockData = this.generateSampleData(cnNumber);

    return {
      success: true,
      data: mockData,
      meta: {
        provider: this.name,
        isDemoMode: true,
        timestamp: new Date().toISOString(),
        disclaimer: DISCLAIMER_TEXT,
      },
    };
  }

  private generateSampleData(cnNumber: string): TrackingData {
    const lastChar = cnNumber.slice(-1);

    // Scenario 1: DELIVERED (if CN ends with 1, 2, or 3)
    if (["1", "2", "3", "D"].includes(lastChar)) {
      const checkpoints: TrackingCheckpoint[] = [
        {
          id: "cp-1",
          status: "BOOKED",
          statusText: "Shipment Booked & Document Generated",
          location: "Karachi Central Express Centre",
          timestamp: "2026-11-24 10:15:00",
          activityDetails: "Consignment booked by shipper at Karachi Gulshan Express Centre.",
          courierRemarks: "Booked under Overnight Express service.",
        },
        {
          id: "cp-2",
          status: "PICKED_UP",
          statusText: "Shipment Picked Up & Transferred to Sorting Hub",
          location: "Karachi Logistics Gateway",
          timestamp: "2026-11-24 14:30:00",
          activityDetails: "Package picked up from retail centre and transferred to main sorting terminal.",
        },
        {
          id: "cp-3",
          status: "IN_TRANSIT",
          statusText: "In Transit via Linehaul Air Express",
          location: "Air Freight Hub (KHI -> LHE)",
          timestamp: "2026-11-25 03:45:00",
          activityDetails: "Dispatched from Karachi gateway to Lahore airport logistics facility.",
        },
        {
          id: "cp-4",
          status: "ARRIVED_AT_DESTINATION",
          statusText: "Arrived at Destination Distribution Facility",
          location: "Lahore Regional Hub (Gulberg)",
          timestamp: "2026-11-25 08:20:00",
          activityDetails: "Consignment safely received, deconsolidated, and assigned to delivery zone.",
        },
        {
          id: "cp-5",
          status: "OUT_FOR_DELIVERY",
          statusText: "Dispatched with Courier Courier Rider",
          location: "Lahore Delivery Station",
          timestamp: "2026-11-25 10:00:00",
          activityDetails: "Out for physical delivery with courier delivery agent.",
          courierRemarks: "Contact attempted prior to delivery.",
        },
        {
          id: "cp-6",
          status: "DELIVERED",
          statusText: "Delivered & Signed by Consignee",
          location: "Lahore Delivery Station",
          timestamp: "2026-11-25 13:45:00",
          activityDetails: "Delivered successfully at destination address. Received and signed by consignee.",
          courierRemarks: "Signature on electronic pod device.",
        },
      ];

      return {
        cnNumber,
        serviceType: "Overnight Express (Domestics)",
        status: "DELIVERED",
        statusLabel: "Delivered Successfully",
        statusDescription: "Shipment has been successfully handed over to the receiver at the destination address.",
        bookingDate: "2026-11-24 10:15:00",
        originCity: "Karachi",
        destinationCity: "Lahore",
        originHub: "KHI-KHI-EXP-01",
        destinationHub: "LHE-GLB-DIS-04",
        weightKg: 0.85,
        pieces: 1,
        lastUpdate: "2026-11-25 13:45:00",
        estimatedDelivery: "Delivered on Nov 25, 2026",
        checkpoints,
        isMock: true,
        providerNotice:
          "DEMO MODE NOTICE: This record contains sample test data for preview and user-interface verification. Official TCS API access pending authorization.",
      };
    }

    // Scenario 2: OUT FOR DELIVERY (if CN ends with 4 or 5)
    if (["4", "5", "O"].includes(lastChar)) {
      const checkpoints: TrackingCheckpoint[] = [
        {
          id: "cp-1",
          status: "BOOKED",
          statusText: "Consignment Booked",
          location: "Islamabad F-7 Express Hub",
          timestamp: "2026-11-26 11:20:00",
          activityDetails: "Shipment booked and entered into manifest system.",
        },
        {
          id: "cp-2",
          status: "PICKED_UP",
          statusText: "Picked Up by Courier Vehicle",
          location: "Islamabad Main Hub",
          timestamp: "2026-11-26 15:40:00",
          activityDetails: "Transferred from intake centre to provincial operations facility.",
        },
        {
          id: "cp-3",
          status: "IN_TRANSIT",
          statusText: "In Transit via Motorway Cargo Service",
          location: "Motorway Logistics Corridor",
          timestamp: "2026-11-26 23:10:00",
          activityDetails: "In transit from Islamabad to Rawalpindi / Peshawar sector.",
        },
        {
          id: "cp-4",
          status: "ARRIVED_AT_DESTINATION",
          statusText: "Arrived at Local Delivery Station",
          location: "Peshawar Cantt Logistics Center",
          timestamp: "2026-11-27 07:15:00",
          activityDetails: "Bag unpacked, barcode scanned, and assigned to delivery route.",
        },
        {
          id: "cp-5",
          status: "OUT_FOR_DELIVERY",
          statusText: "Out for Delivery with Route Rider",
          location: "Peshawar Cantt",
          timestamp: "2026-11-27 09:30:00",
          activityDetails: "Package has been dispatched for delivery today. The courier is en route to the recipient.",
          courierRemarks: "Expected completion before 5:00 PM.",
        },
      ];

      return {
        cnNumber,
        serviceType: "Economy Express Freight",
        status: "OUT_FOR_DELIVERY",
        statusLabel: "Out for Delivery",
        statusDescription: "Your parcel is with the local delivery rider and is scheduled for delivery today.",
        bookingDate: "2026-11-26 11:20:00",
        originCity: "Islamabad",
        destinationCity: "Peshawar",
        originHub: "ISB-F7-CTR",
        destinationHub: "PEW-CNT-HUB",
        weightKg: 2.4,
        pieces: 1,
        lastUpdate: "2026-11-27 09:30:00",
        estimatedDelivery: "Expected Today (Nov 27, 2026)",
        checkpoints,
        isMock: true,
        providerNotice:
          "DEMO MODE NOTICE: This record contains sample test data for preview and user-interface verification. Official TCS API access pending authorization.",
      };
    }

    // Scenario 3: IN TRANSIT (Default scenario for other digits, e.g., 6, 7, 8, 9, 0)
    const checkpoints: TrackingCheckpoint[] = [
      {
        id: "cp-1",
        status: "BOOKED",
        statusText: "Shipment Booked at Express Counter",
        location: "Faisalabad Clock Tower Centre",
        timestamp: "2026-11-26 16:10:00",
        activityDetails: "Booking created under E-Commerce COD / Standard Express service.",
      },
      {
        id: "cp-2",
        status: "PICKED_UP",
        statusText: "Picked Up & Processed at Sorting Terminal",
        location: "Faisalabad Transit Hub",
        timestamp: "2026-11-26 20:30:00",
        activityDetails: "Consignment sorted and prepared for regional linehaul transit.",
      },
      {
        id: "cp-3",
        status: "IN_TRANSIT",
        statusText: "In Transit between Courier Logistics Gateways",
        location: "Central Transshipment Gateway",
        timestamp: "2026-11-27 05:40:00",
        activityDetails: "Shipment is actively moving between distribution hubs toward destination city.",
      },
    ];

    return {
      cnNumber,
      serviceType: "TCS Standard Express",
      status: "IN_TRANSIT",
      statusLabel: "In Transit",
      statusDescription: "Your parcel is currently in transit between logistics hubs and is en route to the destination city.",
      bookingDate: "2026-11-26 16:10:00",
      originCity: "Faisalabad",
      destinationCity: "Multan",
      originHub: "FSD-CT-02",
      destinationHub: "MUX-CEN-01",
      weightKg: 1.2,
      pieces: 1,
      lastUpdate: "2026-11-27 05:40:00",
      estimatedDelivery: "Expected within 24-48 business hours",
      checkpoints,
      isMock: true,
      providerNotice:
        "DEMO MODE NOTICE: This record contains sample test data for preview and user-interface verification. Official TCS API access pending authorization.",
    };
  }
}
