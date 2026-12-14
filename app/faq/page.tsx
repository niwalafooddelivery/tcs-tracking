import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search, Mail } from "lucide-react";
import FAQ from "@/components/FAQ";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "TCS Tracking FAQ – CN Format, Daraz Orders, Statuses & Helpline",
  description:
    "Frequently asked questions on TCS tracking online in Pakistan: 10–13 digit CN format, tracking by mobile number, Daraz COD orders, Closed on Arrival meaning, transit times, and UAN 111-123-456.",
  path: "/faq",
  image: "/images/courier-delivery.jpg",
  imageAlt: "TCS courier tracking frequently asked questions and delivery answers",
});

export default function FAQPage() {
  return (
    <div className="py-12 lg:py-16 bg-brand-bg min-h-screen">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-brand-red transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">FAQ</span>
        </nav>

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
            Frequently Asked Questions
          </h1>
          <div className="mx-auto h-1 w-12 rounded-full bg-[#F21E26]" />
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Clear answers on TCS tracking online in Pakistan, 10–13 digit CN number formats, Daraz COD order lookups, tracking by mobile number, statuses like Closed on Arrival, and TCS UAN helpline support.
          </p>
        </div>

        {/* Quick CTA to Tracker */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-bold text-slate-900 text-base">Looking to track your package right now?</p>
            <p className="text-xs text-slate-500">
              Submit your CN number in our TCS parcel tracking tool for instant movement history.
            </p>
          </div>
          <Link
            href="/track"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red text-white text-xs font-bold hover:bg-brand-red-hover shadow-sm transition-all shrink-0"
          >
            <Search className="w-4 h-4" />
            <span>Open TCS CN Tracker</span>
          </Link>
        </div>

        {/* FAQ Component without redundant top heading */}
        <FAQ showHeading={false} headingLevel="h2" className="border-t-0 py-0 bg-transparent" />

        {/* Still Have Questions Box */}
        <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-red-100 text-brand-red flex items-center justify-center mx-auto">
            <Mail className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-brand-navy">Still have tracking questions?</h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            If your query isn&apos;t covered above, browse our step-by-step CN guide or reach out through our support directory.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/tracking-guide"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
            >
              <span>Read TCS Tracking Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold transition-colors"
            >
              <span>Visit Support &amp; Contact Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
