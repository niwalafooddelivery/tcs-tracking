import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import TrackClient from "./TrackClient";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  searchParams,
}: {
  searchParams?: Promise<{ cn?: string }>;
}): Promise<Metadata> {
  const resolved = searchParams ? await searchParams : undefined;
  const hasQueryCn = Boolean(resolved?.cn && resolved.cn.trim().length > 0);

  return buildPageMetadata({
    title: "TCS CN Tracking Online – Track TCS Parcel & Delivery Status",
    description:
      "Enter your 10 to 13-digit TCS consignment number (CN) to track courier parcels, COD orders, Daraz shipments, transit hub scans, and delivery updates across Pakistan.",
    path: "/track",
    image: "/images/courier-delivery.jpg",
    imageAlt: "Track TCS parcel online with consignment note lookup in Pakistan",
    robots: hasQueryCn
      ? { index: false, follow: true }
      : { index: true, follow: true },
  });
}

export default function TrackPage() {
  return (
    <div className="py-12 lg:py-16 bg-brand-bg min-h-[calc(100vh-200px)]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Track Shipment", path: "/track" },
        ]}
      />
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
            <span>TCS CN Tracking Portal</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
            TCS Tracking by CN Number
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Enter your 10 to 13-digit Consignment Number (or up to 5 CN numbers separated by commas) to check Overnight Express, Cash on Delivery (COD), Daraz, and international shipment updates across Karachi, Lahore, Islamabad, and all Pakistan hubs.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="py-16 text-center text-slate-500">
              <div className="animate-spin w-8 h-8 border-4 border-brand-red border-t-transparent rounded-full mx-auto mb-3" />
              <p className="font-medium text-sm">Loading tracking portal...</p>
            </div>
          }
        >
          <TrackClient />
        </Suspense>
      </div>
    </div>
  );
}
