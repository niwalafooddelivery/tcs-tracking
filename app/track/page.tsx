import React, { Suspense } from "react";
import type { Metadata } from "next";
import TrackClient from "./TrackClient";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata({
  searchParams,
}: {
  searchParams?: { cn?: string };
}): Metadata {
  const hasQueryCn = Boolean(searchParams?.cn && searchParams.cn.trim().length > 0);

  return buildPageMetadata({
    title: "TCS CN Tracking – Track TCS Parcel",
    description:
      "Enter your 8 to 15-digit TCS consignment number (CN) to track courier parcels, transit hub scans, and delivery updates online in Pakistan.",
    path: "/track",
    image: "/images/courier-delivery.jpg",
    imageAlt: "Track TCS parcel online with consignment note lookup",
    robots: hasQueryCn
      ? { index: false, follow: true }
      : { index: true, follow: true },
  });
}

export default function TrackPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Track Shipment", path: "/track" },
        ]}
      />
      <Suspense
        fallback={
          <div className="py-24 text-center text-slate-500">
            <div className="animate-spin w-8 h-8 border-4 border-brand-red border-t-transparent rounded-full mx-auto mb-3" />
            <p className="font-medium text-sm">Loading tracking portal...</p>
          </div>
        }
      >
        <TrackClient />
      </Suspense>
    </>
  );
}
