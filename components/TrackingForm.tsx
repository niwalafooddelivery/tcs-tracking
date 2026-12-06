"use client";

import React, { useState, useEffect } from "react";
import { Search, Loader2, AlertCircle, XCircle, Sparkles } from "lucide-react";
import { TrackingResponse } from "@/lib/tracking/tracking-types";

interface TrackingFormProps {
  onResult?: (response: TrackingResponse | null) => void;
  onBatchResults?: (results: TrackingResponse[]) => void;
  initialCn?: string;
  autoFocus?: boolean;
  className?: string;
  variant?: "hero" | "standard";
}

const MAX_BATCH_CNS = 5;

function parseCnInputs(raw: string): string[] {
  const parts = raw
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return Array.from(new Set(parts));
}

export default function TrackingForm({
  onResult,
  onBatchResults,
  initialCn = "",
  autoFocus = false,
  className = "",
  variant = "standard",
}: TrackingFormProps) {
  const [cnNumber, setCnNumber] = useState(initialCn);
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    if (initialCn) {
      setCnNumber(initialCn);
    }
  }, [initialCn]);

  useEffect(() => {
    let active = true;
    fetch("/api/track")
      .then((res) => (res.ok ? res.json() : null))
      .then((info) => {
        if (active && info && typeof info.isDemoMode === "boolean") {
          setIsDemoMode(info.isDemoMode);
        }
      })
      .catch(() => {
        // Default false in live mode
      });
    return () => {
      active = false;
    };
  }, []);

  const validateSingleCn = (clean: string): string | null => {
    if (clean.length < 6) {
      return `CN "${clean}" is too short (minimum 6 characters).`;
    }
    if (clean.length > 20) {
      return `CN "${clean}" is too long (maximum 20 characters).`;
    }
    if (!/^[a-zA-Z0-9\-_]+$/.test(clean)) {
      return `CN "${clean}" should only contain letters and numbers.`;
    }
    return null;
  };

  const validateInput = (value: string): string[] | null => {
    const tokens = parseCnInputs(value);
    if (tokens.length === 0) {
      setValidationError("Please enter your TCS Consignment Note (CN) number.");
      return null;
    }

    if (tokens.length > MAX_BATCH_CNS) {
      setValidationError(`You can track up to ${MAX_BATCH_CNS} consignment numbers at a time.`);
      return null;
    }

    for (const token of tokens) {
      const err = validateSingleCn(token);
      if (err) {
        setValidationError(err);
        return null;
      }
    }

    setValidationError(null);
    return tokens;
  };

  const saveRecentSearch = (cn: string, status: string) => {
    try {
      const key = "tcs_recent_searches";
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      const filtered = existing.filter((item: any) => item.cn !== cn);
      const updated = [{ cn, status, timestamp: new Date().toISOString() }, ...filtered].slice(0, 5);
      localStorage.setItem(key, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const handleTrack = async (e?: React.FormEvent, customCn?: string) => {
    if (e) e.preventDefault();

    const rawInput = customCn || cnNumber;
    const tokens = validateInput(rawInput);
    if (!tokens) {
      return;
    }

    setLoading(true);
    setApiError(null);
    if (onResult) onResult(null);
    if (onBatchResults) onBatchResults([]);

    try {
      const results = await Promise.all(
        tokens.map(async (token): Promise<TrackingResponse> => {
          const response = await fetch("/api/track", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cnNumber: token }),
          });
          return response.json();
        })
      );

      for (const item of results) {
        if (item.success && item.data) {
          saveRecentSearch(item.data.cnNumber, item.data.status || "IN_TRANSIT");
        }
      }

      if (tokens.length === 1) {
        const single = results[0];
        if (!single.success) {
          setApiError(single.error?.message || "Unable to retrieve tracking information for this consignment number.");
        }
        if (onResult) onResult(single);
        if (onBatchResults && single.success) onBatchResults([single]);
      } else {
        const anySuccess = results.some((r) => r.success);
        if (!anySuccess) {
          setApiError(results[0]?.error?.message || "No live shipment records found for the entered consignment numbers.");
        }
        if (onBatchResults) {
          onBatchResults(results);
        } else if (onResult) {
          onResult(results.find((r) => r.success) || results[0]);
        }
      }
    } catch {
      setApiError("A network error occurred. Please verify your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = (sampleCn: string) => {
    setCnNumber(sampleCn);
    setValidationError(null);
    handleTrack(undefined, sampleCn);
  };

  const isHero = variant === "hero";

  return (
    <div className={`w-full max-w-[660px] mx-auto ${className}`}>
      <form onSubmit={handleTrack} className="relative">
        {/* Flush Joined Search Bar matching TCS Express */}
        <div
          className={`flex flex-col sm:flex-row items-stretch overflow-hidden rounded-sm shadow-lg ${
            isHero ? "border border-white/25" : "border-2 border-[#D40511]/25 bg-white"
          }`}
        >
          <div
            className={`relative flex-1 flex items-center px-3.5 ${
              isHero ? "bg-white/95" : "bg-white"
            }`}
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
            <input
              type="text"
              value={cnNumber}
              onChange={(e) => {
                setCnNumber(e.target.value);
                if (validationError) validateInput(e.target.value);
              }}
              placeholder="Enter your Tracking Number (up to 5 comma-separated)"
              autoFocus={autoFocus}
              disabled={loading}
              className="w-full h-[50px] text-sm sm:text-base text-slate-800 placeholder-slate-400 focus:outline-none font-medium bg-transparent pr-7"
              aria-label="TCS Consignment Number"
            />
            {cnNumber && (
              <button
                type="button"
                onClick={() => {
                  setCnNumber("");
                  setValidationError(null);
                  setApiError(null);
                  if (onResult) onResult(null);
                  if (onBatchResults) onBatchResults([]);
                }}
                className="p-1 text-slate-400 hover:text-slate-600 focus:outline-none"
                aria-label="Clear consignment number input"
              >
                <XCircle className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 px-7 h-[50px] bg-[#D40511] hover:bg-[#B2040E] text-white font-semibold text-sm sm:text-base transition-colors disabled:opacity-75 disabled:cursor-not-allowed shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Tracking...</span>
              </>
            ) : (
              <span>Track Shipment</span>
            )}
          </button>
        </div>

        {/* Validation Error */}
        {validationError && (
          <div
            className={`mt-2.5 flex items-center gap-2 text-xs sm:text-sm font-medium px-3 py-2 rounded ${
              isHero ? "bg-black/65 text-rose-200 border border-rose-400/40" : "text-rose-600"
            }`}
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* API Error */}
        {apiError && (
          <div className="mt-3 p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-2.5 shadow-md text-left">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#D40511]" />
            <div>
              <p className="font-semibold text-[#252525]">Consignment Lookup Notice</p>
              <p className="mt-0.5 text-slate-700">{apiError}</p>
            </div>
          </div>
        )}

        {/* Helper Strip */}
        {isDemoMode ? (
          <div
            className={`mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs ${
              isHero ? "text-white/90" : "text-slate-600"
            }`}
          >
            <span className="flex items-center gap-1 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Try Demo Numbers:
            </span>
            {["7701234561", "7705551234", "7709876549", "0000000000"].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => handleQuickDemo(sample)}
                className="px-2.5 py-1 rounded bg-white/90 text-slate-800 hover:bg-white border border-slate-200 font-mono transition-colors"
              >
                {sample}
              </button>
            ))}
          </div>
        ) : (
          <div
            className={`mt-2.5 text-xs ${
              isHero ? "text-white/85" : "text-slate-500"
            }`}
          >
            <span>Enter 8–15 digit CN number from your booking receipt or SMS.</span>
          </div>
        )}
      </form>
    </div>
  );
}
