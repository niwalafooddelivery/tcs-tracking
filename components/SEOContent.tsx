import React from "react";
import Link from "next/link";
import {
  MapPin,
  Truck,
  Globe,
  Clock,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  Package,
  Smartphone,
} from "lucide-react";

export default function SEOContent() {
  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section 1: Overview */}
        <div className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
            TCS Tracking Online Pakistan – Track Your Courier &amp; Parcel Status
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#F21E26]" />
          <p className="text-base text-slate-700 leading-relaxed">
            <strong>TCS Tracking</strong> allows senders, online shoppers, and businesses across Pakistan and international destinations to follow a parcel from booking to final <strong>Proof of Delivery (POD)</strong>. Every shipment accepted at a <strong>TCS Express Centre</strong> or picked up by a rider receives a unique <strong>Consignment Number (CN number)</strong>—also referred to as a tracking ID, tracking number, or Air Waybill (AWB) code. Whether you are checking an urgent document, an e-commerce <strong>Cash on Delivery (COD)</strong> order, a Daraz package, or an international shipment, <strong>TCS Courier Tracking</strong> gives you visibility into each facility scan.
          </p>
          <p className="text-base text-slate-700 leading-relaxed">
            As an independent parcel tracking portal, <strong>tcstracking.org</strong> (not affiliated with or operated by TCS Express) offers a clean, fast, mobile-friendly dashboard for <strong>TCS Parcel Tracking</strong> across major hubs including <strong>Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, and Gujranwala</strong>. Use our{" "}
            <Link href="/track" className="text-[#F21E26] font-semibold hover:underline">
              TCS CN tracking search tool
            </Link>{" "}
            to check up to 5 consignment numbers at once, review our{" "}
            <Link href="/tracking-guide" className="text-[#F21E26] font-semibold hover:underline">
              complete TCS tracking &amp; status guide
            </Link>
            , or browse{" "}
            <Link href="/faq" className="text-[#F21E26] font-semibold hover:underline">
              TCS courier delivery FAQs
            </Link>{" "}
            and{" "}
            <Link href="/contact" className="text-[#F21E26] font-semibold hover:underline">
              helpline directory
            </Link>
            .
          </p>
        </div>

        {/* Section 2: What is a CN Number and Where to Find It */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="bg-brand-bg rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <h3 className="text-xl font-bold text-brand-navy flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-red" />
              What is a TCS Consignment Number (CN)?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A <strong>TCS Consignment Number (CN)</strong> is typically a <strong>10 to 13-digit numeric tracking code</strong> (some legacy or corporate references span 8 to 15 alphanumeric characters) printed on your booking slip or thermal shipping label. Some receipts print a label like <code>CN 7701234567</code>, but only the digits are needed when searching online—without spaces or hyphens.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              This barcode acts as your parcel&apos;s digital fingerprint across origin booking desks, regional sorting gateways, domestic air express and road linehaul trucks, and destination delivery riders. Keep in mind that a marketplace <strong>Order ID</strong> (such as a Daraz or store invoice number) is different from your actual <strong>TCS CN number</strong>.
            </p>
          </div>

          <div className="bg-brand-bg rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <h3 className="text-xl font-bold text-brand-navy flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-red" />
              Where to Find Your TCS Tracking Number
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Printed Air Waybill (AWB) Receipt:</strong> Check the top-right corner or beneath the barcode on the counter booking slip handed to the sender at any TCS Express Centre.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>SMS &amp; WhatsApp Dispatch Alerts:</strong> Once booked, an automated SMS notification with the consignment number is normally sent to the registered mobile phone number.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Daraz &amp; Online Store Order Details:</strong> After an e-commerce seller marks your order as <em>Shipped</em>, check the shipment details or dispatch email for the TCS courier tracking ID (separate from the store Order #).
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 2B: Tracking Daraz Orders & Mobile Number Tracking */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-3">
            <h3 className="text-lg font-bold text-brand-navy flex items-center gap-2">
              <Package className="w-5 h-5 text-brand-red" />
              Tracking Daraz &amp; E-Commerce COD Orders via TCS
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Many Pakistani e-commerce stores, Daraz sellers, and fashion brands ship Cash on Delivery (COD) parcels via TCS Express. Note that a Daraz Order ID only tracks store packing inside the shopping app; once the seller hands the package to TCS, copy the assigned <strong>TCS tracking number</strong> from your shipping confirmation SMS or order logistics section and paste it into our{" "}
              <Link href="/track" className="text-[#F21E26] font-semibold hover:underline">
                parcel tracker
              </Link>{" "}
              to inspect hub-by-hub courier movement.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-3">
            <h3 className="text-lg font-bold text-brand-navy flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-brand-red" />
              Can You Track a TCS Parcel by Mobile Number?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              If you lost your physical receipt, this independent web portal requires a valid <strong>CN number</strong> to query shipments securely without collecting phone numbers. However, you can retrieve lost CN numbers tied to your booking phone number through the official TCS Express mobile app (using OTP verification), TCS WhatsApp/SMS services, or by calling the official <strong>TCS helpline (111-123-456)</strong> using the mobile number provided at booking.
            </p>
          </div>
        </div>

        {/* Section 3: Understanding Common Shipment Statuses */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
            TCS Shipment Status Meanings &amp; Tracking Decoder
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            When checking your <strong>TCS delivery status</strong>, each checkpoint reflects a physical barcode scan recorded at a hub or delivery vehicle rather than continuous GPS telemetry. Below is what common TCS tracking statuses mean:
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-100/80 text-brand-navy font-bold uppercase text-xs border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4">Shipment Status</th>
                  <th className="py-3.5 px-4">What It Means</th>
                  <th className="py-3.5 px-4 hidden sm:table-cell">Typical Next Step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">Shipment Booked</td>
                  <td className="py-3.5 px-4">
                    The CN number and air waybill record have been created at a TCS Express Centre or corporate portal.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Manifest intake scan and origin dispatch.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">Shipment Picked Up</td>
                  <td className="py-3.5 px-4">
                    A courier rider or collection vehicle has picked up the parcel from the sender and transferred it to the origin hub.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Route sorting by destination city code.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">In Transit</td>
                  <td className="py-3.5 px-4">
                    The parcel is moving between regional gateways (such as Karachi, Lahore, or Islamabad) via air express or road linehaul cargo.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Arrival scan at destination city terminal.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">Arrived at Destination / Closed on Arrival</td>
                  <td className="py-3.5 px-4">
                    The consignment reached the destination facility. <em>Closed on Arrival</em> usually indicates the branch closed for the day or awaits morning rider dispatch or self-collection.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Assigned to morning delivery route or pickup desk.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-brand-red">Out for Delivery</td>
                  <td className="py-3.5 px-4">
                    A local TCS rider has the parcel on their delivery run and is scheduled to attempt doorstep delivery today.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Recipient handover, COD collection, and POD signature.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-emerald-700">Delivered (POD)</td>
                  <td className="py-3.5 px-4">
                    The parcel was handed over to the recipient or authorized person, with Proof of Delivery (receiver name or signature) logged.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Shipment cycle completed.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-amber-700">Delivery Attempt Failed / On Hold</td>
                  <td className="py-3.5 px-4">
                    Delivery could not be completed (premises locked, recipient unreachable, incomplete address, or COD cash unavailable).
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Re-attempt next working day or self-collection at branch.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-rose-700">Returned to Shipper (RTS)</td>
                  <td className="py-3.5 px-4">
                    After unsuccessful delivery attempts, refusal, or hold expiry, the parcel is routed back to the sender&apos;s origin address.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Sender receives return handover.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 4: TCS Courier Services, International & Privacy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-brand-red flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-brand-navy">Overnight, Red Box, Overland &amp; Sentiments</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Standard domestic courier services include <strong>Overnight Express</strong> (typically 1–2 working days between major cities), <strong>Same Day</strong> intra-city service, <strong>TCS Red Box</strong> flat-rate packaging, heavy <strong>Overland Cargo</strong> (3–5 working days), and <strong>TCS Sentiments Express</strong> for gifts.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-brand-navy">TCS International Express &amp; Air Freight</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              International parcels to the UAE, UK, USA, Saudi Arabia, Canada, and Europe pass through export hubs, <strong>customs brokerage</strong> inspections, and international air or sea freight partners. Transit duration varies by destination customs clearance.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-brand-navy">Privacy-First CN Lookup</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every search on <strong>tcstracking.org</strong> runs over HTTPS TLS encryption. We do not permanently store your consignment numbers, phone numbers, or delivery history on server databases—recent lookups stay strictly inside your own browser.
            </p>
          </div>
        </div>

        {/* Section 5: Helpful Guidance on Delivery Delays & Official Helpline */}
        <div className="bg-gradient-to-br from-slate-900 to-brand-navy text-white rounded-2xl p-8 sm:p-10 space-y-5">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>Troubleshooting &amp; Official Helpline</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            What Should You Do If Your TCS Tracking Status Is Stuck or Delayed?
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Newly booked CN numbers can take 2 to 6 hours to appear online, and a gap of 12 to 24 hours without new scans during long-haul highway transit is normal. However, if your tracking status has not updated for more than <strong>48 working hours</strong>, or shows a failed delivery attempt, take these steps:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs text-slate-300">
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <strong className="text-white block mb-1">1. Verify the CN Format</strong>
              Confirm the 10–13 digit consignment number without spaces, dashes, or the &quot;CN&quot; label, and verify it isn&apos;t a store Order ID.
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <strong className="text-white block mb-1">2. Check Last Hub Scan</strong>
              Review the latest destination hub or rider remark on your timeline to see if address verification or self-collection is needed.
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <strong className="text-white block mb-1">3. Call Official TCS UAN</strong>
              For rerouting, urgent complaints, or branch pickup, call TCS Pakistan Helpline <strong>111-123-456</strong> or email <code>customercare@tcs.com.pk</code> with your CN.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
