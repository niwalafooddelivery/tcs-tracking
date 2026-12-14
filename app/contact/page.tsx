import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Phone, AtSign, Mail, Smartphone, MessageCircle, MapPin } from "lucide-react";
import ContactClient from "./ContactClient";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & TCS Helpline Directory – UAN 111-123-456 & Support",
  description:
    "Contact tcstracking.org for portal feedback and view the official TCS Express Pakistan helpline (UAN 111-123-456), UAE helpline (+971 600 565651), and customer care email.",
  path: "/contact",
  image: "/images/support-1.jpg",
  imageAlt: "TCS helpline UAN 111-123-456 and independent portal contact directory",
});

export default function ContactPage() {
  const hangingIcons = [
    { Icon: Phone, cordH: "h-10 sm:h-14", offset: "mt-0" },
    { Icon: AtSign, cordH: "h-14 sm:h-20", offset: "mt-2" },
    { Icon: Mail, cordH: "h-8 sm:h-12", offset: "mt-0" },
    { Icon: Smartphone, cordH: "h-12 sm:h-16", offset: "mt-1" },
    { Icon: MessageCircle, cordH: "h-10 sm:h-14", offset: "mt-0" },
    { Icon: MapPin, cordH: "h-8 sm:h-11", offset: "mt-0" },
  ];

  return (
    <div className="bg-brand-bg min-h-screen pb-16">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />
      {/* Full-Width Contact Us Hero Banner matching Image 5 */}
      <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_#c2c6cc_0%,_#969ba3_65%,_#767b82_100%)] border-b border-slate-300 h-[250px] sm:h-[310px] flex flex-col items-center justify-center">
        {/* Stylized World Map Silhouette Backdrop */}
        <svg
          viewBox="0 0 1200 400"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-25 text-slate-800 pointer-events-none"
          fill="currentColor"
        >
          <path d="M160,90 C210,70 290,85 320,120 C350,155 310,200 280,220 C260,250 290,300 265,345 C240,365 215,310 210,275 C195,245 140,210 130,170 C115,130 135,105 160,90 Z" />
          <path d="M470,75 C540,60 640,70 695,95 C765,80 885,75 975,115 C1030,140 1045,185 995,215 C945,235 900,220 865,240 C820,270 755,260 725,220 C690,235 660,275 635,330 C600,350 565,315 555,265 C540,225 490,200 475,165 C455,130 445,90 470,75 Z" />
          <path d="M890,265 C935,255 995,270 1015,310 C1025,340 975,365 930,355 C885,345 865,285 890,265 Z" />
        </svg>

        {/* Faint Watermark Text */}
        <span
          aria-hidden="true"
          className="absolute bottom-6 sm:bottom-8 text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-white/25 select-none pointer-events-none"
        >
          Contact Us
        </span>

        {/* 6 Hanging Red Circular Icon Medallions */}
        <div className="relative z-10 flex items-start justify-center gap-2 sm:gap-4 -mt-12 sm:-mt-14">
          {hangingIcons.map(({ Icon, cordH }, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className={`w-0.5 bg-slate-900/80 ${cordH}`} />
              <div className="w-11 h-11 sm:w-16 sm:h-16 rounded-full bg-gradient-to-b from-[#E31823] to-[#B00710] shadow-xl border-2 border-red-400/30 flex items-center justify-center text-white -mt-0.5 hover:scale-105 transition-transform">
                <Icon className="w-5 h-5 sm:w-7 sm:h-7 stroke-[2]" />
              </div>
            </div>
          ))}
        </div>

        {/* Bold Crimson Foreground Title */}
        <h1 className="relative z-20 mt-3 sm:mt-4 text-3xl sm:text-5xl font-black text-[#D40511] drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)] tracking-tight">
          Contact Us
        </h1>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#F21E26] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Contact Us</span>
        </nav>

        <ContactClient />
      </div>
    </div>
  );
}
