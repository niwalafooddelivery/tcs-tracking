import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServicesShowcase from "@/components/ServicesShowcase";
import LogisticsCarousel from "@/components/LogisticsCarousel";
import HowToTrack from "@/components/HowToTrack";
import CustomerSupport from "@/components/CustomerSupport";
import SEOContent from "@/components/SEOContent";
import FAQ from "@/components/FAQ";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "TCS Tracking Online Pakistan – Track TCS Parcel, Courier & CN Number",
  description:
    "Track TCS courier and parcel shipments online across Pakistan with your 10 to 13-digit CN number. Check Cash on Delivery (COD), Daraz, Overnight Express, and international delivery status updates.",
  path: "/",
  useAbsoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <LogisticsCarousel />
      <HowToTrack />
      <CustomerSupport />
      <SEOContent />
      <FAQ />
    </>
  );
}
