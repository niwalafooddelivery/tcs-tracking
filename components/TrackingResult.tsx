"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Truck,
  Box,
  MapPin,
  Calendar,
  AlertTriangle,
  Copy,
  Check,
  Printer,
  RotateCcw,
  ShieldCheck,
  Scale,
  Layers,
} from "lucide-react";
import { TrackingData, ShipmentStatus } from "@/lib/tracking/tracking-types";
import TrackingTimeline from "./TrackingTimeline";

interface TrackingResultProps {
  data: TrackingData;
  onReset?: () => void;
}

export default function TrackingResult({ data, onReset }: TrackingResultProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCn = () => {
    navigator.clipboard.writeText(data.cnNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Status badge styling
  const getStatusBadge = (status: ShipmentStatus) => {
    switch (status) {
      case "DELIVERED":
        return {
          bg: "bg-emerald-50 text-emerald-700 border-emerald-200",
          dot: "bg-emerald-500",
          icon: CheckCircle2,
          label: "Delivered",
        };
      case "OUT_FOR_DELIVERY":
        return {
          bg: "bg-red-50 text-red-700 border-red-200",
          dot: "bg-red-500",
          icon: Truck,
          label: "Out for Delivery",
        };
      case "IN_TRANSIT":
      case "ARRIVED_AT_DESTINATION":
        return {
          bg: "bg-indigo-50 text-indigo-700 border-indigo-200",
          dot: "bg-indigo-500",
          icon: Truck,
          label: "In Transit",
        };
      case "PICKED_UP":
        return {
          bg: "bg-amber-50 text-amber-700 border-amber-200",
          dot: "bg-amber-500",
          icon: Box,
          label: "Picked Up",
        };
      case "BOOKED":
        return {
          bg: "bg-sky-50 text-sky-700 border-sky-200",
          dot: "bg-sky-500",
          icon: Clock,
          label: "Shipment Booked",
        };
      default:
        return {
          bg: "bg-slate-50 text-slate-700 border-slate-200",
          dot: "bg-slate-400",
          icon: Clock,
          label: status,
        };
    }
  };

  const badge = getStatusBadge(data.status);
  const StatusIcon = badge.icon;

  // Stages for high-level visual indicator
  const stages: { key: ShipmentStatus; label: string }[] = [
    { key: "BOOKED", label: "Booked" },
    { key: "PICKED_UP", label: "Picked Up" },
    { key: "IN_TRANSIT", label: "In Transit" },
    { key: "ARRIVED_AT_DESTINATION", label: "At Destination" },
    { key: "OUT_FOR_DELIVERY", label: "Out for Delivery" },
    { key: "DELIVERED", label: "Delivered" },
  ];

  // Map status index to determine progress
  const stageWeights: Record<ShipmentStatus, number> = {
    BOOKED: 1,
    PICKED_UP: 2,
    IN_TRANSIT: 3,
    ARRIVED_AT_DESTINATION: 4,
    OUT_FOR_DELIVERY: 5,
    DELIVERED: 6,
    RETURNED: 3,
    EXCEPTION: 3,
    UNKNOWN: 1,
  };

  const currentWeight = stageWeights[data.status] || 1;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Demo Mode Notice Banner if mock data */}
      {data.isMock && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 sm:p-5 text-amber-900 shadow-sm flex items-start gap-3.5">
          <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold text-amber-800 uppercase tracking-wide text-xs bg-amber-200 px-2 py-0.5 rounded">
                Simulated Preview Mode
              </span>
              <span className="text-xs text-amber-700 font-medium">Test Data Environment</span>
            </div>
            <p className="leading-relaxed">
              <strong>Notice:</strong> This result is <strong>simulated demonstration data</strong> designed to preview the courier dashboard and UI layout. Official live TCS tracking requires enterprise API authorization.
            </p>
          </div>
        </div>
      )}

      {/* Main Result Card */}
      <div className="bg-white rounded-2xl shadow-card border border-slate-200 overflow-hidden">
        {/* Header Bar */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 to-brand-navy text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Consignment Number
              </span>
              <button
                onClick={handleCopyCn}
                className="inline-flex items-center gap-1 text-xs bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded transition-colors text-slate-200"
                title="Copy CN Number"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <h2 className="text-2xl sm:text-3xl font-mono font-bold tracking-tight text-white flex items-center gap-3">
              {data.cnNumber}
            </h2>
            {data.serviceType && (
              <p className="text-xs text-red-200 font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-red-300" />
                Service: {data.serviceType}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border shadow-sm ${badge.bg}`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${badge.dot} animate-pulse`} />
              <StatusIcon className="w-4 h-4" />
              <span>{data.statusLabel || badge.label}</span>
            </div>

            <span className="text-xs text-slate-300 font-mono">
              Last manifest update: {data.lastUpdate}
            </span>
          </div>
        </div>

        {/* Shipment Route Summary Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-slate-50 border-b border-slate-200">
          <div>
            <span className="text-xs text-slate-500 font-medium block mb-1">Origin City</span>
            <div className="flex items-center gap-1.5 font-bold text-slate-800 text-sm sm:text-base">
              <MapPin className="w-4 h-4 text-brand-red shrink-0" />
              <span>{data.originCity || "Not Specified"}</span>
            </div>
            {data.originHub && <span className="text-[11px] font-mono text-slate-400">{data.originHub}</span>}
          </div>

          <div>
            <span className="text-xs text-slate-500 font-medium block mb-1">Destination City</span>
            <div className="flex items-center gap-1.5 font-bold text-slate-800 text-sm sm:text-base">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{data.destinationCity || "Not Specified"}</span>
            </div>
            {data.destinationHub && (
              <span className="text-[11px] font-mono text-slate-400">{data.destinationHub}</span>
            )}
          </div>

          <div>
            <span className="text-xs text-slate-500 font-medium block mb-1">Booking Date</span>
            <div className="flex items-center gap-1.5 font-bold text-slate-800 text-sm sm:text-base">
              <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
              <span>{data.bookingDate || "N/A"}</span>
            </div>
          </div>

          <div>
            <span className="text-xs text-slate-500 font-medium block mb-1">Estimated Delivery</span>
            <div className="flex items-center gap-1.5 font-bold text-brand-red text-sm sm:text-base">
              <Clock className="w-4 h-4 text-brand-red shrink-0" />
              <span>{data.estimatedDelivery || "Standard Transit Time"}</span>
            </div>
          </div>
        </div>

        {/* Additional Consignment Specifications */}
        {(data.weightKg !== undefined || data.pieces !== undefined) && (
          <div className="px-6 py-3 bg-white border-b border-slate-100 flex items-center gap-6 text-xs text-slate-600">
            {data.weightKg !== undefined && (
              <div className="flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  Gross Weight: <strong>{data.weightKg} kg</strong>
                </span>
              </div>
            )}
            {data.pieces !== undefined && (
              <div className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  Pieces: <strong>{data.pieces}</strong>
                </span>
              </div>
            )}
          </div>
        )}

        {/* Visual Progress Steps Bar */}
        <div className="p-6 sm:p-8 border-b border-slate-150">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
            Courier Shipment Progress
          </h3>
          <div className="relative">
            {/* Progress track line */}
            <div className="hidden sm:block absolute top-4 left-6 right-6 h-1 bg-slate-200 -z-0">
              <div
                className="h-full bg-brand-red transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.max(0, ((currentWeight - 1) / (stages.length - 1)) * 100))}%`,
                }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 relative z-10">
              {stages.map((stage, idx) => {
                const stageNum = idx + 1;
                const isPassed = currentWeight >= stageNum;
                const isCurrent = currentWeight === stageNum;

                return (
                  <div key={stage.key} className="flex flex-col items-center text-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        isCurrent
                          ? "bg-brand-red text-white ring-4 ring-red-100 shadow-md"
                          : isPassed
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-400 border border-slate-200"
                      }`}
                    >
                      {isPassed ? <Check className="w-4 h-4" /> : stageNum}
                    </div>
                    <span
                      className={`text-xs mt-2 font-medium ${
                        isCurrent
                          ? "text-brand-red font-bold"
                          : isPassed
                          ? "text-slate-800"
                          : "text-slate-400"
                      }`}
                    >
                      {stage.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Detailed Timeline Events */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Shipment Activity History</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Chronological list of all recorded scans and checkpoint events
              </p>
            </div>

            <div className="flex items-center gap-2 no-print">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                title="Print tracking summary"
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">Print</span>
              </button>

              {onReset && (
                <button
                  onClick={onReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors"
                  title="Search another consignment number"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>New Search</span>
                </button>
              )}
            </div>
          </div>

          <TrackingTimeline checkpoints={data.checkpoints} currentStatus={data.status} />
        </div>
      </div>
    </div>
  );
}
