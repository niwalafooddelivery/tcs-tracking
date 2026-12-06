import React from "react";
import { CheckCircle2, Clock, MapPin, Truck, Box, AlertCircle } from "lucide-react";
import { TrackingCheckpoint, ShipmentStatus } from "@/lib/tracking/tracking-types";

interface TrackingTimelineProps {
  checkpoints: TrackingCheckpoint[];
  currentStatus: ShipmentStatus;
}

export default function TrackingTimeline({ checkpoints, currentStatus }: TrackingTimelineProps) {
  if (!checkpoints || checkpoints.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-xl border border-slate-200">
        <Clock className="w-8 h-8 mx-auto text-slate-400 mb-2" />
        <p className="font-medium">No tracking checkpoints have been recorded for this consignment yet.</p>
        <p className="text-xs text-slate-400 mt-1">
          Detailed movement events will display here as the courier updates the manifest.
        </p>
      </div>
    );
  }

  // Checkpoint icon selector
  const getCheckpointIcon = (status: ShipmentStatus, isLatest: boolean) => {
    switch (status) {
      case "DELIVERED":
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case "OUT_FOR_DELIVERY":
        return <Truck className="w-5 h-5 text-red-600" />;
      case "ARRIVED_AT_DESTINATION":
      case "IN_TRANSIT":
        return <Truck className="w-5 h-5 text-indigo-600" />;
      case "PICKED_UP":
      case "BOOKED":
        return <Box className="w-5 h-5 text-sky-600" />;
      case "EXCEPTION":
      case "RETURNED":
        return <AlertCircle className="w-5 h-5 text-rose-600" />;
      default:
        return <Clock className="w-5 h-5 text-slate-500" />;
    }
  };

  // Sort checkpoints newest-first by timestamp regardless of provider ordering
  const sortedCheckpoints = [...checkpoints].sort((a, b) => {
    const ta = Date.parse(a.timestamp || "");
    const tb = Date.parse(b.timestamp || "");
    if (!Number.isNaN(ta) && !Number.isNaN(tb) && ta !== tb) {
      return tb - ta;
    }
    return 0;
  });

  return (
    <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
      {sortedCheckpoints.map((cp, index) => {
        const isLatest = index === 0;

        return (
          <div key={cp.id || index} className="relative group">
            {/* Timeline bullet dot */}
            <div
              className={`absolute -left-6 sm:-left-8 top-1 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center ring-4 transition-all ${
                isLatest
                  ? "bg-white ring-red-100 shadow-md text-brand-red"
                  : "bg-white ring-slate-100 text-slate-400"
              }`}
            >
              {getCheckpointIcon(cp.status, isLatest)}
            </div>

            {/* Event content box */}
            <div
              className={`p-4 sm:p-5 rounded-xl border transition-all ${
                isLatest
                  ? "bg-red-50/50 border-red-200 shadow-sm"
                  : "bg-white border-slate-150 hover:border-slate-300"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                <span className="font-bold text-slate-900 text-base flex items-center gap-2">
                  {cp.statusText}
                  {isLatest && (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-red-600 text-white">
                      Latest Activity
                    </span>
                  )}
                </span>
                <span className="text-xs font-mono font-medium text-slate-500">
                  {cp.timestamp}
                </span>
              </div>

              {cp.location && (
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" />
                  <span>{cp.location}</span>
                </div>
              )}

              {cp.activityDetails && (
                <p className="text-sm text-slate-700 leading-relaxed">
                  {cp.activityDetails}
                </p>
              )}

              {cp.courierRemarks && (
                <div className="mt-2 text-xs text-slate-500 bg-white/70 p-2 rounded-lg border border-slate-200/60">
                  <strong className="text-slate-700">Remarks: </strong>
                  {cp.courierRemarks}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
