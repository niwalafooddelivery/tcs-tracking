import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  Search,
  CheckCircle2,
  Clock,
  Truck,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  ShieldAlert,
  Compass,
} from "lucide-react";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "TCS Tracking Guide – CN Number Format, Status Meanings & Daraz COD",
  description:
    "Step-by-step guide to TCS tracking online in Pakistan: find your 10 to 13-digit CN number, separate Daraz Order ID from TCS tracking ID, decode Closed on Arrival or In Transit statuses, and fix delays.",
  path: "/tracking-guide",
  image: "/images/parcel-packing.jpg",
  imageAlt: "TCS courier tracking guide and parcel consignment number overview",
});

export default function TrackingGuidePage() {
  return (
    <div className="py-12 lg:py-16 bg-white min-h-screen">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Tracking Guide", path: "/tracking-guide" },
        ]}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-brand-red transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Tracking Guide</span>
        </nav>

        {/* Header + Visual Airbill/Parcel Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-light-red text-[#F21E26] text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Complete Guide &amp; Instructions</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#252525] tracking-tight">
              How to Track Your TCS Courier Parcel Online
            </h1>
            <div className="h-1 w-14 rounded-full bg-[#F21E26]" />
            <p className="text-base text-slate-600 leading-relaxed">
              A complete walkthrough on finding your 10 to 13-digit Consignment Note (CN) number, distinguishing a Daraz Order ID from a TCS tracking ID, understanding status terms like <em>In Transit</em> and <em>Closed on Arrival</em>, and resolving courier delays across domestic and international routes.
            </p>
          </div>
          <div className="relative lg:col-span-5 h-52 sm:h-60 rounded-xl overflow-hidden shadow-md border border-slate-200">
            <Image
              src="/images/parcel-packing.jpg"
              alt="Parcel packaging and TCS consignment note receipt guide"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Quick CTA to Tracker */}
        <div className="bg-brand-bg border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-bold text-slate-900 text-base">Ready to track a TCS parcel online?</p>
            <p className="text-xs text-slate-500">
              Enter your consignment number directly into our independent TCS CN tracking tool.
            </p>
          </div>
          <Link
            href="/track"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red text-white text-sm font-semibold hover:bg-brand-red-hover shadow-sm transition-all shrink-0"
          >
            <Search className="w-4 h-4" />
            <span>Open TCS Parcel Tracker</span>
          </Link>
        </div>

        {/* Section 1: What is a CN Number */}
        <section id="what-is-cn" className="space-y-4 scroll-mt-24">
          <h2 className="text-2xl font-bold text-brand-navy flex items-center gap-2">
            <FileText className="w-5 h-5 text-brand-red" />
            What is a TCS Consignment Number (CN Number)?
          </h2>
          <div className="prose text-slate-700 text-sm sm:text-base leading-relaxed space-y-3">
            <p>
              A <strong>Consignment Number (CN number)</strong> is the unique reference code assigned to your parcel or document envelope when booked with TCS Express. Domestic Pakistan shipments commonly use <strong>9 to 12 numeric digits</strong> (such as 10- or 11-digit codes), while corporate e-commerce or international air waybills can span <strong>8 to 15 alphanumeric characters</strong>.
            </p>
            <p>
              Every physical shipment carries a barcode encoding this CN number. As the package passes through intake counters, regional sorting gateways (such as Karachi, Lahore, Islamabad, and Faisalabad hubs), linehaul cargo trucks, and last-mile delivery riders, each barcode scan records a timestamped movement milestone. For multi-piece bookings, the receipt may list both a parent CN and individual piece references—entering the primary CN tracks the entire consignment.
            </p>
          </div>
        </section>

        {/* Section 2: Where to Find Your Tracking ID */}
        <section id="find-tracking-id" className="space-y-4 scroll-mt-24">
          <h2 className="text-2xl font-bold text-brand-navy flex items-center gap-2">
            <Search className="w-5 h-5 text-brand-red" />
            Where Can You Find Your TCS Tracking Number?
          </h2>
          <p className="text-sm text-slate-600">
            Depending on how your shipment was initiated, your consignment number will appear in one of several places:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-brand-red uppercase">Format 1</span>
              <h3 className="font-bold text-slate-900 text-base">Paper Air Waybill (AWB) Booking Slip</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                If you dispatched a parcel in person at a TCS Express Centre, examine the printed paper receipt or carbon-copy slip. Look at the upper right-hand corner under the header <strong>&quot;Consignment Note No.&quot;</strong> or directly beneath the printed barcode.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-brand-red uppercase">Format 2</span>
              <h3 className="font-bold text-slate-900 text-base">Mobile SMS Booking Alert</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Most domestic courier bookings generate an automated SMS sent to the consignee’s mobile number. The SMS typically reads: <em>&quot;Your shipment has been booked under CN #XXXXXXXXX and is in transit.&quot;</em>
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-brand-red uppercase">Format 3</span>
              <h3 className="font-bold text-slate-900 text-base">Online Shopping Order Confirmation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                For online orders (including Daraz, fashion retailers, and e-commerce stores using Cash on Delivery), check your order status email or dispatch notice for the courier tracking reference.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-bold text-brand-red uppercase">Format 4</span>
              <h3 className="font-bold text-slate-900 text-base">Thermal Shipping Label</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                If you received a pre-labeled merchant box, the CN number is printed directly beneath the main linear barcode on the adhesive label attached to the package box.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Step-by-Step Instructions */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-brand-navy">
            Step-by-Step Instructions to Track Online
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4 p-5 rounded-2xl border border-slate-200 bg-white">
              <span className="w-8 h-8 rounded-full bg-brand-red text-white flex items-center justify-center font-bold text-sm shrink-0">
                1
              </span>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  Navigate to the Tracking Search Box
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Open <Link href="/track" className="text-brand-red underline">tcstracking.org/track</Link> or use the search field located on our homepage.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-5 rounded-2xl border border-slate-200 bg-white">
              <span className="w-8 h-8 rounded-full bg-brand-red text-white flex items-center justify-center font-bold text-sm shrink-0">
                2
              </span>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  Input Your CN Number
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Type your 8 to 15-digit number into the field. You do not need to include any hyphens, slashes, or spaces.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-5 rounded-2xl border border-slate-200 bg-white">
              <span className="w-8 h-8 rounded-full bg-brand-red text-white flex items-center justify-center font-bold text-sm shrink-0">
                3
              </span>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  Click &apos;Track Shipment&apos;
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Press the submit button or hit Enter. The server queries the tracking gateway and outputs your package details.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-5 rounded-2xl border border-slate-200 bg-white">
              <span className="w-8 h-8 rounded-full bg-brand-red text-white flex items-center justify-center font-bold text-sm shrink-0">
                4
              </span>
              <div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  Review Checkpoints and Timeline History
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Examine the chronological scan history to see where your package is located, what courier facility processed it, and its estimated delivery phase.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Status Dictionary */}
        <section id="status-meanings" className="space-y-4 scroll-mt-24">
          <h2 className="text-2xl font-bold text-brand-navy flex items-center gap-2">
            <Clock className="w-5 h-5 text-brand-red" />
            Courier Tracking Status Dictionary
          </h2>
          <p className="text-sm text-slate-600">
            Below are definitions for each standard checkpoint status you may encounter:
          </p>

          <div className="space-y-3">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-sky-500" />
                <h3 className="font-bold text-slate-900 text-sm">Shipment Booked</h3>
              </div>
              <p className="text-xs text-slate-600">
                The airway bill record has been entered into the central courier manifest system. The physical package is at the booking desk awaiting consolidation into a transfer bag.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <h3 className="font-bold text-slate-900 text-sm">Shipment Picked Up</h3>
              </div>
              <p className="text-xs text-slate-600">
                A courier route vehicle has collected the parcel from the intake centre or business shipper facility and brought it to the primary transit hub.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                <h3 className="font-bold text-slate-900 text-sm">In Transit</h3>
              </div>
              <p className="text-xs text-slate-600">
                The parcel is moving across cities or regional sectors via linehaul freight, scheduled night truck routes, or domestic cargo flights.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <h3 className="font-bold text-slate-900 text-sm">Arrived at Destination Hub / Closed on Arrival</h3>
              </div>
              <p className="text-xs text-slate-600">
                The shipment arrived at the destination city facility (such as Karachi, Lahore, Islamabad, Faisalabad, or Multan) and was scanned off the linehaul vehicle. <em>Closed on Arrival</em> means the branch closed for the day or holds the parcel for next-day delivery dispatch or customer self-collection.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-red-600" />
                <h3 className="font-bold text-slate-900 text-sm">Out for Delivery</h3>
              </div>
              <p className="text-xs text-slate-600">
                The parcel has been handed over to the local courier rider and is on its delivery run to the consignee&apos;s address today. Keep COD payment ready if it is a Cash on Delivery order.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <h3 className="font-bold text-slate-900 text-sm">Delivered (Proof of Delivery / POD)</h3>
              </div>
              <p className="text-xs text-slate-600">
                The delivery is completed. The consignee or an authorized recipient signed for the parcel on the delivery manifest or rider scanner, and the receiver name is logged as Proof of Delivery (POD).
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <h3 className="font-bold text-slate-900 text-sm">Delivery Attempt Failed / Returned to Shipper (RTS)</h3>
              </div>
              <p className="text-xs text-slate-600">
                The courier rider could not complete handover (premises locked, recipient unreachable, COD cash not ready, or incomplete address). After repeated failed attempts or refusal, the status may change to <em>Shipment on Hold</em> or <em>Returned to Shipper (RTS)</em>.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Troubleshooting Delays */}
        <section id="delivery-delays" className="space-y-4 scroll-mt-24">
          <h2 className="text-2xl font-bold text-brand-navy flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            Troubleshooting Common Tracking Issues & Delays
          </h2>
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200">
              <h3 className="font-bold text-amber-900 text-base mb-1">
                Issue: &quot;Consignment Not Found&quot;
              </h3>
              <p className="text-xs text-amber-800 leading-relaxed">
                If your CN number yields no results immediately after booking, do not panic. Physical shipments are recorded on paper or local POS devices before batch uploading to the central tracking network. Allow 2 to 6 hours after drop-off for the initial intake scan to appear online.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-red-50/70 border border-red-200">
              <h3 className="font-bold text-red-900 text-base mb-1">
                Issue: Parcel Stuck in &quot;In Transit&quot;
              </h3>
              <p className="text-xs text-red-800 leading-relaxed">
                Between major distance corridors (such as Karachi to Peshawar or Quetta), shipments undergo long highway transit. Checkpoints are logged when shipments arrive at intermediate transshipment terminals, so a gap of 12-24 hours without new scans during cross-country freight is normal.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Official Support Interventions (Clean White Box) */}
        <section className="bg-white border border-slate-200 shadow-sm text-[#252525] rounded-2xl p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#252525] flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-[#F21E26]" />
            Contacting Official TCS Express Support
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong>Important Reminder:</strong> Because <strong>tcstracking.org</strong> is an independent tracking information directory, we do not physically manage courier vans, express counters, or warehouse packages.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            If you need to change your delivery address, reschedule delivery times, or report a lost booking slip, please contact the official TCS customer care channels directly or visit your nearest physical express center with your CN number and national identity document.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#F21E26] hover:text-[#CC1219] transition-colors"
            >
              <span>Visit our Contact &amp; Support Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
