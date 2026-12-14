import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Shield,
  Zap,
  Lock,
  Globe,
  ArrowRight,
} from "lucide-react";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About tcstracking.org – Independent TCS Courier Tracking Portal",
  description:
    "Learn how tcstracking.org operates as a fast, privacy-first, independent TCS parcel tracking portal in Pakistan for CN lookups, COD orders, Overnight Express, and international shipments.",
  path: "/about",
  image: "/images/parcel-sorting.jpg",
  imageAlt: "About TCS Tracking Portal independent parcel tracking portal in Pakistan",
});

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen pb-16">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />
      {/* Full-Width Silver-Gray Geometric Collage Banner matching Image 6 */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#d4d7dc] via-[#eceef1] to-[#cfd3d8] border-b border-slate-200 h-[250px] sm:h-[310px] flex items-center justify-center">
        {/* Subtle Angled Background Stripes */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-10 w-64 bg-white/30 skew-x-[-22deg] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-16 w-72 bg-white/25 skew-x-[22deg] pointer-events-none"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          {/* Stylized Slanted Courier Photo Collage Emblem */}
          <div
            className="w-48 h-44 sm:w-64 sm:h-56 shadow-2xl overflow-hidden bg-slate-800 border-2 border-white/60 grid grid-cols-2 grid-rows-2 gap-1 shrink-0"
            style={{ clipPath: "polygon(18% 0%, 72% 0%, 100% 50%, 58% 100%, 28% 100%, 62% 50%, 10% 50%)" }}
          >
            <div className="relative w-full h-full">
              <Image src="/images/red-delivery-van.jpg" alt="TCS courier delivery van fleet in Pakistan" fill priority sizes="140px" className="object-cover" />
            </div>
            <div className="relative w-full h-full">
              <Image src="/images/courier-delivery.jpg" alt="Courier handing tracked parcel to recipient at doorstep" fill priority sizes="140px" className="object-cover" />
            </div>
            <div className="relative w-full h-full">
              <Image src="/images/parcel-sorting.jpg" alt="Express logistics sorting hub conveyor" fill priority sizes="140px" className="object-cover" />
            </div>
            <div className="relative w-full h-full">
              <Image src="/images/parcel-packing.jpg" alt="Secured parcel packaging and shipping preparation" fill priority sizes="140px" className="object-cover" />
            </div>
          </div>

          <div className="text-center sm:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#E31823] tracking-tight drop-shadow-xs">
              About Us
            </h1>
            <p className="mt-2 text-xs sm:text-sm font-semibold text-slate-600 max-w-sm">
              Independent parcel tracking portal &amp; shipment status guide
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#F21E26] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">About Us</span>
        </nav>

        {/* Overview Header */}
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#252525] tracking-tight">
            About TCS Tracking Portal
          </h2>
          <div className="h-1 w-14 rounded-full bg-[#F21E26]" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
            An independent, user-first courier tracking portal engineered to deliver fast, clear, and privacy-conscious package tracking for documents, freight, and e-commerce deliveries.
          </p>
        </div>

        {/* Our Purpose */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#252525]">
            Our Purpose &amp; Why We Built This Portal
          </h2>
          <div className="prose text-slate-700 text-sm sm:text-base leading-relaxed space-y-3">
            <p>
              Millions of parcels, legal documents, Overnight Express envelopes, Red Box shipments, and Cash on Delivery (COD) e-commerce orders move across Pakistan every week between hubs like Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, and Quetta. Yet checking consignment updates on mobile phones is often slowed down by heavy ads and confusing pages.
            </p>
            <p>
              We built <strong>tcstracking.org</strong> as an independent TCS parcel tracking portal—not affiliated with, endorsed by, or operated by TCS Express or TCS (Pvt) Limited—to give shoppers, COD sellers, and recipients a fast, uncluttered interface for TCS CN tracking lookups, status decoding, and checkpoint timelines.
            </p>
          </div>
        </div>

        {/* Core Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="p-6 rounded-2xl bg-brand-bg border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-[#F21E26] flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Speed &amp; Simplicity</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              No bloated scripts, no pop-up traps, and zero ad banners that obstruct tracking buttons. Just instant consignment search.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-brand-bg border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Privacy by Design</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We never permanently store users&apos; CN numbers in a central database or resell shipping query logs to marketing brokers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-brand-bg border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Truth &amp; Transparency</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We never fabricate fake live delivery records. When official API access is pending, we clearly label sample demonstration modes.
            </p>
          </div>
        </div>

        {/* Technology Stack Behind the Portal (Clean White Box) */}
        <div className="bg-white border border-slate-200 shadow-sm text-[#252525] rounded-2xl p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#252525] flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#F21E26]" />
            Engineering &amp; Infrastructure
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            tcstracking.org is built using cutting-edge web architecture including <strong>Next.js</strong>, <strong>React</strong>, and <strong>TypeScript</strong>, styled with <strong>Tailwind CSS</strong>, and hosted on high-performance cloud server infrastructure behind <strong>Cloudflare</strong> global edge network for enterprise-grade DDoS mitigation and SSL encryption.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs text-slate-600">
            <div className="border border-slate-200 p-3.5 rounded-xl bg-slate-50">
              <strong className="text-[#252525] block mb-0.5">Next.js App Router</strong>
              Fast server-rendered pages
            </div>
            <div className="border border-slate-200 p-3.5 rounded-xl bg-slate-50">
              <strong className="text-[#252525] block mb-0.5">SSL / TLS 1.3</strong>
              Full end-to-end encryption
            </div>
            <div className="border border-slate-200 p-3.5 rounded-xl bg-slate-50">
              <strong className="text-[#252525] block mb-0.5">Rate Limiting</strong>
              Abuse prevention guards
            </div>
            <div className="border border-slate-200 p-3.5 rounded-xl bg-slate-50">
              <strong className="text-[#252525] block mb-0.5">Adapter Pattern</strong>
              Extensible tracking API
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Have feedback or website inquiries?</h3>
            <p className="text-xs text-slate-500">
              Get in touch with our technical webmaster team regarding platform suggestions.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-[#F21E26] hover:bg-[#CC1219] text-white text-xs font-bold transition-colors shrink-0 shadow-sm"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
