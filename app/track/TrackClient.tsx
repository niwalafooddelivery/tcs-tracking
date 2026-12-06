"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  History,
  Trash2,
  Clock,
  HelpCircle,
  Truck,
  ArrowRight,
  Shield,
  FileText,
} from "lucide-react";
import TrackingForm from "@/components/TrackingForm";
import TrackingResult from "@/components/TrackingResult";
import { TrackingResponse } from "@/lib/tracking/tracking-types";

interface RecentItem {
  cn: string;
  status: string;
  timestamp: string;
}

export default function TrackClient() {
  const searchParams = useSearchParams();
  const queryCn = searchParams.get("cn") || "";

  const [currentCn, setCurrentCn] = useState(queryCn);
  const [trackingResult, setTrackingResult] = useState<TrackingResponse | null>(null);
  const [batchResults, setBatchResults] = useState<TrackingResponse[]>([]);
  const [recentSearches, setRecentSearches] = useState<RecentItem[]>([]);

  // Load recent searches from localStorage
  const loadRecentSearches = useCallback(() => {
    try {
      const stored = localStorage.getItem("tcs_recent_searches");
      if (stored) {
        setRecentSearches(JSON.parse(stored));
      }
    } catch {
      // Ignore in private mode
    }
  }, []);

  useEffect(() => {
    loadRecentSearches();
  }, [loadRecentSearches]);

  // If queryCn is present in URL, auto-trigger track
  useEffect(() => {
    if (queryCn) {
      setCurrentCn(queryCn);
      handleDirectQuery(queryCn);
    }
  }, [queryCn]);

  const handleDirectQuery = async (cn: string) => {
    try {
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cnNumber: cn }),
      });
      const data: TrackingResponse = await res.json();
      setTrackingResult(data);
      loadRecentSearches();
    } catch (err) {
      console.error(err);
    }
  };

  const handleClearHistory = () => {
    try {
      localStorage.removeItem("tcs_recent_searches");
      setRecentSearches([]);
    } catch {
      // Ignore
    }
  };

  const handleSelectRecent = (cn: string) => {
    setCurrentCn(cn);
    handleDirectQuery(cn);
  };

  return (
    <div className="py-12 lg:py-16 bg-brand-bg min-h-[calc(100vh-200px)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-brand-red transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Track Shipment</span>
        </nav>

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-brand-red text-xs font-bold uppercase tracking-wider mb-4">
            <Search className="w-3.5 h-3.5" />
            <span>Shipment Tracking Portal</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
            Track TCS Courier Shipment
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Submit your consignment reference to query parcel movement, distribution hub scans, and recorded delivery milestones.
          </p>
        </div>

        {/* Tracking Search Box */}
        <div className="max-w-3xl mx-auto">
          <TrackingForm
            initialCn={currentCn}
            onResult={(response) => {
              setTrackingResult(response);
              loadRecentSearches();
            }}
            onBatchResults={(results) => {
              setBatchResults(results);
              loadRecentSearches();
            }}
            autoFocus={true}
          />
        </div>

        {/* Display Results (Single or Multi-CN Batch) */}
        {(batchResults.length > 1 || (trackingResult?.success && trackingResult.data)) && (
          <div className="mt-10 space-y-6">
            {(batchResults.length > 1 ? batchResults : [trackingResult!]).map((res, idx) =>
              res.success && res.data ? (
                <TrackingResult
                  key={res.data.cnNumber}
                  data={res.data}
                  onReset={() => {
                    setTrackingResult(null);
                    setBatchResults([]);
                    setCurrentCn("");
                  }}
                />
              ) : (
                <div
                  key={`err-${idx}`}
                  className="max-w-4xl mx-auto p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-800"
                >
                  {res.error?.message || "Consignment number not found."}
                </div>
              )
            )}
          </div>
        )}

        {/* Recent Searches Section (Client-Side Privacy Friendly) */}
        {recentSearches.length > 0 && !trackingResult?.data && (
          <div className="max-w-3xl mx-auto bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-sm font-bold text-brand-navy">
                <History className="w-4 h-4 text-brand-red" />
                <span>Your Recent Tracking Inquiries (Local Device Only)</span>
              </div>
              <button
                onClick={handleClearHistory}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-rose-600 transition-colors"
                title="Clear local search history"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recentSearches.map((item) => (
                <button
                  key={item.cn}
                  onClick={() => handleSelectRecent(item.cn)}
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-brand-red hover:bg-red-50/50 text-left transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <Truck className="w-4 h-4 text-slate-400 group-hover:text-brand-red" />
                    <div>
                      <span className="font-mono font-bold text-sm text-slate-800 block">
                        {item.cn}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Status: {item.status.replace(/_/g, " ")}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-brand-red transition-colors" />
                </button>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-slate-400 text-center">
              * Stored strictly in your browser session for your convenience. Not sent to external servers.
            </p>
          </div>
        )}

        {/* Helpful Logistics Quick Links */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          <Link
            href="/tracking-guide#what-is-cn"
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-brand-red hover:shadow-card transition-all group"
          >
            <FileText className="w-6 h-6 text-brand-red mb-3" />
            <h2 className="font-bold text-slate-900 group-hover:text-brand-red transition-colors text-sm">
              Consignment Number Guide
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Learn how to identify and format your CN number from air bills and SMS receipts.
            </p>
          </Link>

          <Link
            href="/tracking-guide#status-meanings"
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-brand-red hover:shadow-card transition-all group"
          >
            <Clock className="w-6 h-6 text-brand-red mb-3" />
            <h2 className="font-bold text-slate-900 group-hover:text-brand-red transition-colors text-sm">
              Courier Status Dictionary
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Detailed explanations of checkpoints like &quot;Out for Delivery&quot; and &quot;In Transit&quot;.
            </p>
          </Link>

          <Link
            href="/faq"
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-brand-red hover:shadow-card transition-all group"
          >
            <HelpCircle className="w-6 h-6 text-brand-red mb-3" />
            <h2 className="font-bold text-slate-900 group-hover:text-brand-red transition-colors text-sm">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Find solutions for common tracking queries, delayed packages, and express procedures.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
