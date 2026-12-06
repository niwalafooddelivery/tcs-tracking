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
  title: "TCS Tracking Online Pakistan – Track TCS Parcel & CN Number",
  description:
    "Track TCS parcel and courier shipments online in Pakistan with your CN number. View delivery status and checkpoint milestones on an independent portal.",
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
