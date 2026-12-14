"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Truck,
  Plane,
  ShoppingBag,
  Clock,
  ShieldCheck,
  FileText,
  Package,
  MapPin,
  Box,
  Layers,
  CheckCircle2,
  Printer,
  Search,
  ArrowRight,
  Snowflake,
  Warehouse,
} from "lucide-react";

const EXPRESS_SERVICES = [
  { label: "Overnight Express", href: "/tracking-guide#status-meanings", icon: Truck },
  { label: "International", href: "/tracking-guide", icon: Plane },
  { label: "E-Com COD", href: "/track", icon: ShoppingBag },
  { label: "Same Day Delivery", href: "/tracking-guide", icon: Clock },
  { label: "Document Attestation", href: "/tracking-guide", icon: FileText },
  { label: "Red Box Parcel", href: "/track", icon: Box },
  { label: "Time Choice", href: "/tracking-guide", icon: ShieldCheck },
  { label: "Express Centres", href: "/about", icon: MapPin },
];

const LOGISTICS_SERVICES = [
  { label: "Overland Cargo", href: "/tracking-guide", icon: Truck },
  { label: "Warehousing", href: "/about", icon: Warehouse },
  { label: "Cold Chain", href: "/tracking-guide", icon: Snowflake },
  { label: "Air Freight", href: "/tracking-guide", icon: Plane },
  { label: "Distribution", href: "/about", icon: Layers },
  { label: "Bulk Shipments", href: "/track", icon: Package },
  { label: "Multi-CN Batch", href: "/track", icon: Search },
  { label: "Print Tracking Slip", href: "/track", icon: Printer },
];

const MILESTONE_STRIP = [
  { label: "Booked", icon: FileText },
  { label: "Picked Up", icon: Box },
  { label: "Sorting Hub", icon: Layers },
  { label: "Linehaul", icon: Truck },
  { label: "Air Express", icon: Plane },
  { label: "Destination Hub", icon: MapPin },
  { label: "Out for Delivery", icon: Clock },
  { label: "Delivered POD", icon: CheckCircle2 },
];

const PORTAL_GLANCE = [
  { metric: "Live Lookup", caption: "API-Backed Status", icon: Search },
  { metric: "Up to 5 CN", caption: "Batch Tracking", icon: Layers },
  { metric: "6 Stages", caption: "Visual Progress Bar", icon: Truck },
  { metric: "15 Min", caption: "Smart Cache", icon: Clock },
  { metric: "0 Signup", caption: "Instant Public Access", icon: ShieldCheck },
  { metric: "Print Ready", caption: "Receipt Summary", icon: Printer },
];

const PHOTO_CARDS = [
  {
    src: "/images/courier-delivery.jpg",
    alt: "TCS courier rider delivering tracked COD parcel with proof of delivery at doorstep",
    title: "Doorstep & COD Delivery Tracking",
    href: "/tracking-guide#status-meanings",
  },
  {
    src: "/images/red-delivery-van.jpg",
    alt: "TCS Express delivery van operating parcel transit across Karachi, Lahore, and Islamabad",
    title: "Pakistan Nationwide Transit Network",
    href: "/track",
  },
  {
    src: "/images/parcel-packing.jpg",
    alt: "Air waybill label and TCS consignment note CN number guide for shippers",
    title: "CN Number & Daraz Order Guide",
    href: "/tracking-guide#what-is-cn",
  },
];

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      <h2 className="text-2xl sm:text-[32px] font-bold text-[#333333] tracking-tight">
        {title}
      </h2>
      <div className="mx-auto mt-3.5 h-1 w-12 rounded-full bg-[#F21E26]" />
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function ServicesShowcase() {
  const [activeTab, setActiveTab] = useState<"express" | "logistics">("express");
  const currentServices = activeTab === "express" ? EXPRESS_SERVICES : LOGISTICS_SERVICES;

  return (
    <>
      {/* 1. Supported Courier Services Grid (White BG, Tabs + Centered Monochrome Icon Grid) */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Supported Courier & Tracking Services" />

          {/* 2-Tab Switcher matching TCS Express */}
          <div className="flex items-center justify-center gap-8 border-b border-slate-200 max-w-xs mx-auto mb-12">
            <button
              type="button"
              onClick={() => setActiveTab("express")}
              className={`pb-3 text-base font-bold border-b-2 transition-colors ${
                activeTab === "express"
                  ? "text-[#F21E26] border-[#F21E26]"
                  : "text-slate-500 border-transparent hover:text-[#333333]"
              }`}
            >
              Express
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("logistics")}
              className={`pb-3 text-base font-bold border-b-2 transition-colors ${
                activeTab === "logistics"
                  ? "text-[#F21E26] border-[#F21E26]"
                  : "text-slate-500 border-transparent hover:text-[#333333]"
              }`}
            >
              Logistics
            </button>
          </div>

          {/* 4x2 Centered Line-Icon Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-10 gap-x-6 max-w-4xl mx-auto">
            {currentServices.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 flex items-center justify-center rounded-xl border border-slate-100 bg-slate-50/70 group-hover:border-red-200 group-hover:bg-red-50/60 transition-colors mb-3">
                    <Icon className="w-8 h-8 text-[#252525] group-hover:text-[#F21E26] stroke-[1.6] transition-colors" />
                  </div>
                  <span className="text-sm font-medium text-[#333333] group-hover:text-[#F21E26] transition-colors">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Express Network Showcase with Frosted Bottom Strip (Light Gray #F5F5F7 BG) */}
      <section className="py-16 bg-[#F5F5F7] border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Live Shipment Milestone Tracking"
            subtitle="Monitor every courier scan from booking and hub arrival through dispatch and final proof of delivery using one clean tracking portal."
          />

          <div className="text-center mb-10">
            <Link
              href="/track"
              className="inline-flex items-center gap-2 px-7 py-2.5 rounded-sm bg-[#F21E26] hover:bg-[#CC1219] text-white text-sm font-semibold shadow-sm transition-colors"
            >
              <span>Track a Consignment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-900">
            <div className="relative w-full h-[260px] sm:h-[340px]">
              <Image
                src="/images/parcel-sorting.jpg"
                alt="Express warehouse sorting facility handling tracked courier parcels"
                fill
                sizes="(max-width: 1280px) 100vw, 1152px"
                className="object-cover opacity-90"
              />
            </div>

            {/* Frosted Horizontal Milestone Strip matching TCS Express Centre Strip */}
            <div className="sm:absolute sm:inset-x-6 sm:bottom-5 bg-white/95 backdrop-blur-md rounded-lg shadow-lg border border-slate-200/80 px-4 py-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 text-center">
                {MILESTONE_STRIP.map((m) => {
                  const Icon = m.icon;
                  return (
                    <div key={m.label} className="flex flex-col items-center gap-1">
                      <Icon className="w-5 h-5 text-[#F21E26] stroke-[1.75]" />
                      <span className="text-[11px] font-semibold text-[#333333] leading-tight">
                        {m.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Two-Column Feature Highlights matching Developer Portal / Plug-ins Split */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Smart Tracking Tools"
            subtitle="Built to give buyers, sellers, and recipients fast shipment visibility without ads or sign-in walls."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
            <div className="flex flex-col items-center text-center p-8 rounded-xl border border-slate-200 bg-[#FAFAFB] hover:border-red-200 transition-colors">
              <div className="w-20 h-16 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center justify-center mb-5">
                <Search className="w-8 h-8 text-[#F21E26] stroke-[1.75]" />
              </div>
              <h3 className="text-xl font-bold text-[#333333]">Batch Multi-CN Lookup</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-sm">
                Paste up to 5 TCS tracking numbers separated by commas to inspect all parcel locations and statuses together.
              </p>
              <Link
                href="/track"
                className="mt-6 inline-flex items-center px-6 py-2 rounded-sm bg-[#F21E26] hover:bg-[#CC1219] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Open Tracker
              </Link>
            </div>

            <div className="flex flex-col items-center text-center p-8 rounded-xl border border-slate-200 bg-[#FAFAFB] hover:border-red-200 transition-colors">
              <div className="w-20 h-16 rounded-lg bg-white border border-slate-200 shadow-xs flex items-center justify-center mb-5">
                <Printer className="w-8 h-8 text-[#F21E26] stroke-[1.75]" />
              </div>
              <h3 className="text-xl font-bold text-[#333333]">Print-Ready Activity Slip</h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-sm">
                Print clean shipment progress timelines, hub timestamps, and consignee delivery confirmations directly from any browser.
              </p>
              <Link
                href="/tracking-guide"
                className="mt-6 inline-flex items-center px-6 py-2 rounded-sm bg-[#F21E26] hover:bg-[#CC1219] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Read Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Portal At A Glance (Elevated White KPI Card Grid on #F5F5F7) */}
      <section className="py-16 bg-[#F5F5F7] border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Portal At A Glance" />

          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 sm:p-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
              {PORTAL_GLANCE.map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <div key={kpi.metric} className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#F21E26] mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-lg font-extrabold text-[#252525]">{kpi.metric}</div>
                    <div className="text-xs text-slate-500 mt-1">{kpi.caption}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 3-Column Photo Cards matching Working With TCS Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Parcel Delivery & Guides" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PHOTO_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group relative h-60 rounded-md overflow-hidden shadow-sm border border-slate-200 bg-slate-900"
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <h3 className="text-lg font-bold text-white group-hover:text-red-200 transition-colors">
                    {card.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
