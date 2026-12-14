"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Search, FileText, Clock, HelpCircle } from "lucide-react";
import TrackingForm from "./TrackingForm";
import TrackingResult from "./TrackingResult";
import { TrackingResponse } from "@/lib/tracking/tracking-types";

const HERO_SLIDES = [
  {
    image: "/images/red-delivery-van.jpg",
    alt: "TCS courier delivery van operating parcel tracking routes across Pakistan",
    kicker: "PAKISTAN & INTERNATIONAL",
    title: "TCS TRACKING ONLINE",
    subtitle: "Independent TCS courier tracking portal to check parcel status, COD orders, and CN updates across Pakistan.",
  },
  {
    image: "/images/courier-delivery.jpg",
    alt: "Courier rider delivering a tracked TCS parcel with proof of delivery at doorstep",
    kicker: "INSTANT CN STATUS",
    title: "TRACK TCS PARCEL BY CN",
    subtitle: "Enter your 10 to 13-digit consignment number (or up to 5 CNs together) to view live shipment milestones.",
  },
  {
    image: "/images/parcel-sorting.jpg",
    alt: "Express parcels moving through Karachi, Lahore, and Islamabad courier sorting hubs",
    kicker: "HUB TO DOORSTEP",
    title: "EXPRESS & COD UPDATES",
    subtitle: "Check Overnight Express, Overland cargo, origin and destination cities, and proof of delivery scans.",
  },
];

export default function Hero() {
  const [trackingResult, setTrackingResult] = useState<TrackingResponse | null>(null);
  const [batchResults, setBatchResults] = useState<TrackingResponse[]>([]);
  const [slideIdx, setSlideIdx] = useState(0);

  const visibleResults =
    batchResults.length > 1
      ? batchResults
      : trackingResult?.success && trackingResult.data
      ? [trackingResult]
      : [];

  const activeSlide = HERO_SLIDES[slideIdx];

  const prevSlide = () => setSlideIdx((i) => (i === 0 ? HERO_SLIDES.length - 1 : i - 1));
  const nextSlide = () => setSlideIdx((i) => (i === HERO_SLIDES.length - 1 ? 0 : i + 1));

  const quickActions = [
    { label: "Track Parcel", href: "/track", icon: Search },
    { label: "CN Number Guide", href: "/tracking-guide#what-is-cn", icon: FileText },
    { label: "Status Meanings", href: "/tracking-guide#status-meanings", icon: Clock },
    { label: "Tracking FAQs", href: "/faq", icon: HelpCircle },
  ];

  return (
    <section className="relative bg-white pb-8">
      {/* Crisp Full-Width Banner inspired by TCS Express Hero (bright clear photo + angled red panel) */}
      <div className="relative min-h-[430px] sm:min-h-[460px] flex items-center overflow-hidden bg-[#B80D16]">
        {/* Left Angled Brand Crimson Panel */}
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-[44%] bg-gradient-to-br from-[#D40511] via-[#C8102E] to-[#960912] z-10"
          style={{ clipPath: "polygon(0 0, 100% 0, 86% 100%, 0 100%)" }}
        />

        {/* Right / Full Clear Courier Image (Bright & Unobscured) */}
        <div className="absolute inset-0 lg:left-[34%]">
          <Image
            src={activeSlide.image}
            alt={activeSlide.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover object-center transition-opacity duration-500"
          />
          {/* Light contrast scrim only where needed for crisp white text */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#A50A14]/90 via-black/35 to-black/25 lg:from-[#9E0B14]/70 lg:via-black/25 lg:to-black/15" />
        </div>

        {/* Left & Right Carousel Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous banner slide"
          className="hidden sm:flex absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 hover:bg-black/55 text-white items-center justify-center transition-colors z-30"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next banner slide"
          className="hidden sm:flex absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 hover:bg-black/55 text-white items-center justify-center transition-colors z-30"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Banner Content + Centered Tracking Bar */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-14 pt-8 pb-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Promo Copy on Crimson Panel */}
            <div className="lg:col-span-4 text-white space-y-2.5 text-center lg:text-left">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-red-100 bg-black/20 px-2.5 py-0.5 rounded">
                {activeSlide.kicker}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-black uppercase leading-tight tracking-tight drop-shadow-sm">
                {activeSlide.title}
              </h1>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed max-w-sm mx-auto lg:mx-0">
                {activeSlide.subtitle}
              </p>
            </div>

            {/* Center/Right Clear Track Your Shipment Bar */}
            <div className="lg:col-span-8 max-w-[660px] w-full mx-auto lg:mx-0">
              <div className="p-4 sm:p-5 rounded-md bg-black/35 backdrop-blur-[2px] border border-white/15 shadow-xl">
                <h2 className="text-lg sm:text-xl font-bold text-white mb-3 tracking-tight">
                  Track Your Shipment
                </h2>
                <TrackingForm
                  variant="hero"
                  onResult={(response) => setTrackingResult(response)}
                  onBatchResults={(results) => setBatchResults(results)}
                  autoFocus={false}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Carousel Dots */}
        <div className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSlideIdx(idx)}
              aria-label={`Go to banner slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === slideIdx ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Floating 4-Card Quick Action Strip Overlapping Hero Bottom */}
      <div className="relative z-30 max-w-[832px] mx-auto px-4 -mt-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 bg-white rounded-md shadow-xl border border-slate-200/80 divide-x divide-y sm:divide-y-0 divide-slate-200 overflow-hidden">
          {quickActions.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex flex-col items-center justify-center gap-2.5 py-6 px-4 text-center hover:bg-red-50/60 transition-colors group"
              >
                <Icon className="w-7 h-7 text-[#333333] group-hover:text-[#F21E26] transition-colors stroke-[1.75]" />
                <span className="text-xs sm:text-sm font-semibold text-[#333333] group-hover:text-[#F21E26] transition-colors">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Live Tracking Results Area */}
      {visibleResults.length > 0 && (
        <div id="tracking-result-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 scroll-mt-24 space-y-6">
          {visibleResults.map((res, idx) =>
            res.success && res.data ? (
              <TrackingResult
                key={res.data.cnNumber}
                data={res.data}
                onReset={() => {
                  setTrackingResult(null);
                  setBatchResults([]);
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
    </section>
  );
}
