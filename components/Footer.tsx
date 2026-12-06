"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUp, Globe, HelpCircle, Shield, FileText } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [quickCn, setQuickCn] = useState("");
  const router = useRouter();

  const handleQuickLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = quickCn.trim();
    if (!cleaned) {
      router.push("/track");
      return;
    }
    router.push(`/track?cn=${encodeURIComponent(cleaned)}`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-auto no-print">
      {/* Top Clean White 4-Column Footer matching TCS Express structure */}
      <div className="bg-white border-t border-slate-200 py-14 px-4 sm:px-6 lg:px-8 text-[#333333]">
        <div className="max-w-[70rem] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Portal Information */}
          <div className="space-y-3">
            <p className="text-lg font-bold text-[#252525]">Portal Information</p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-[#F21E26] transition-colors">
                  About Portal
                </Link>
              </li>
              <li>
                <Link href="/tracking-guide" className="hover:text-[#F21E26] transition-colors">
                  Tracking Guide
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#F21E26] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F21E26] transition-colors">
                  Contact &amp; Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Tracking Tools */}
          <div className="space-y-3">
            <p className="text-lg font-bold text-[#252525]">Courier Tracking</p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/track" className="hover:text-[#F21E26] transition-colors">
                  Track TCS Shipment
                </Link>
              </li>
              <li>
                <Link href="/tracking-guide#what-is-cn" className="hover:text-[#F21E26] transition-colors">
                  What is a CN Number?
                </Link>
              </li>
              <li>
                <Link href="/tracking-guide#status-meanings" className="hover:text-[#F21E26] transition-colors">
                  Status Meanings
                </Link>
              </li>
              <li>
                <Link href="/tracking-guide#delivery-delays" className="hover:text-[#F21E26] transition-colors">
                  Resolving Delays
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Independent Service Notice */}
          <div className="space-y-3">
            <p className="text-lg font-bold text-[#252525]">Service Disclosure</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              tcstracking.org is an independent courier tracking &amp; guide portal for Pakistan shipments.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Not affiliated with, endorsed by, or operated by TCS (Pvt) Ltd / TCS Express (tcsexpress.com).
            </p>
          </div>

          {/* Column 4: Quick CN Lookup + Quick Links */}
          <div>
            <p className="text-lg font-bold text-[#252525] mb-3">Quick CN Lookup</p>
            <form onSubmit={handleQuickLookup} className="flex items-stretch">
              <input
                type="text"
                value={quickCn}
                onChange={(e) => setQuickCn(e.target.value)}
                placeholder="Enter CN Number"
                aria-label="Quick CN lookup"
                className="flex-1 min-w-0 h-9 px-3 text-sm bg-white border border-slate-300 rounded-l-sm focus:outline-none focus:border-[#F21E26]"
              />
              <button
                type="submit"
                aria-label="Track CN"
                className="w-12 h-9 bg-[#ED1C24] hover:bg-[#CC1219] text-white flex items-center justify-center rounded-r-sm transition-colors shrink-0"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="text-base font-bold text-[#252525] mt-7 mb-3">Resources</p>
            <div className="flex items-center gap-4 text-slate-600">
              <Link href="/track" aria-label="Track TCS Parcel Online" className="hover:text-[#F21E26] transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
              <Link href="/tracking-guide" aria-label="TCS Tracking Guide" className="hover:text-[#F21E26] transition-colors">
                <FileText className="w-5 h-5" />
              </Link>
              <Link href="/faq" aria-label="TCS Tracking FAQ" className="hover:text-[#F21E26] transition-colors">
                <HelpCircle className="w-5 h-5" />
              </Link>
              <Link href="/privacy-policy" aria-label="Privacy Policy" className="hover:text-[#F21E26] transition-colors">
                <Shield className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Light Gray Legal Bar matching TCS Express */}
      <div className="bg-[#F2F2F2] border-t border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[70rem] mx-auto py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#606060]">
          <p className="text-center sm:text-left">
            {currentYear} © tcstracking.org — Independent Parcel Tracking Portal. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-[#F21E26] transition-colors">
              Terms of Use
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#F21E26] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/faq" className="hover:text-[#F21E26] transition-colors">
              FAQs
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Scroll to Top Red Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-5 right-5 z-40 w-10 h-10 rounded-full bg-[#F21E26] hover:bg-[#CC1219] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
