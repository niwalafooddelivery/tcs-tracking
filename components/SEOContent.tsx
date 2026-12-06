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
} from "lucide-react";

export default function SEOContent() {
  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section 1: Overview */}
        <div className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
            Understanding TCS Tracking &amp; Courier Shipment Monitoring
          </h2>
          <div className="h-1 w-12 rounded-full bg-[#F21E26]" />
          <p className="text-base text-slate-700 leading-relaxed">
            In modern express logistics and supply chain networks, shipment tracking provides senders and recipients with visibility from pickup to proof of delivery. <strong>TCS Tracking</strong> enables customers across Pakistan and international lanes to monitor packages using the unique <strong>consignment number (CN number)</strong> printed at booking. Whether you are checking legal documents, personal gifts, or Cash on Delivery (COD) retail orders, <strong>TCS Tracking Online</strong> lets you follow transit progress reliably.
          </p>
          <p className="text-base text-slate-700 leading-relaxed">
            As an independent parcel tracking portal, <strong>tcstracking.org</strong> (not affiliated with TCS Express) provides a fast, uncluttered interface for <strong>TCS Courier Tracking</strong> and <strong>TCS CN Tracking</strong> in Pakistan. Use our{" "}
            <Link href="/track" className="text-[#F21E26] font-semibold hover:underline">
              TCS CN tracking search tool
            </Link>{" "}
            to view manifest scans, city hubs, and chronological milestones, or read our{" "}
            <Link href="/tracking-guide" className="text-[#F21E26] font-semibold hover:underline">
              complete TCS tracking guide
            </Link>{" "}
            and{" "}
            <Link href="/faq" className="text-[#F21E26] font-semibold hover:underline">
              courier delivery FAQs
            </Link>{" "}
            to interpret status updates.
          </p>
        </div>

        {/* Section 2: What is a CN Number and How to Find It */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="bg-brand-bg rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <h3 className="text-xl font-bold text-brand-navy flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-red" />
              What is a TCS Consignment Number (CN)?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A <strong>TCS Consignment Number</strong> (often abbreviated as <strong>CN Number</strong> or <strong>Tracking ID</strong>) is an 8 to 15-digit unique tracking reference assigned to a specific parcel or document when it is registered at a TCS Express Centre or booked through a corporate courier account.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              This unique tracking reference number acts as the barcode identifier scanned at each transfer node—including the origin city collection counter, provincial sorting gateways, air and sea freight dispatch terminals, and the destination delivery facility.
            </p>
          </div>

          <div className="bg-brand-bg rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <h3 className="text-xl font-bold text-brand-navy flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-red" />
              Where to Find Your Tracking Number
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Printed Booking Receipt:</strong> Located in bold at the top-right corner of the physical paper airway bill (AWB) or thermal label handed to you at the counter.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>SMS Notification:</strong> Most merchants and courier booking systems automatically dispatch an SMS alert with your CN number once the parcel is scanned into the system.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Online Order Confirmation:</strong> For purchases made through e-commerce retailers, your shipment reference number is listed under your account order history or dispatch email.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 3: Understanding Common Shipment Statuses */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
            Deciphering TCS Shipment Status Updates
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            When you check your <strong>TCS shipment status</strong>, the system reports various standardized milestone events. Below is an overview of standard courier terminology and what each checkpoint status indicates:
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-100/80 text-brand-navy font-bold uppercase text-xs border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4">Shipment Status</th>
                  <th className="py-3.5 px-4">Courier Meaning</th>
                  <th className="py-3.5 px-4 hidden sm:table-cell">Typical Next Step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">Shipment Booked</td>
                  <td className="py-3.5 px-4">
                    The sender has created the consignment record at an express centre or online portal.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Intake scan and linehaul transport handover.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">Shipment Picked Up</td>
                  <td className="py-3.5 px-4">
                    The parcel has been physically collected from the counter or shipper address and transferred to the primary sorting terminal.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Sorting by destination route code.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">In Transit</td>
                  <td className="py-3.5 px-4">
                    The package is actively traveling between distribution gateways via domestic air express, road linehaul cargo, or regional freight transport.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Arrival at the destination city gateway.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">Arrived at Destination</td>
                  <td className="py-3.5 px-4">
                    The shipment has arrived at the local distribution facility corresponding to the recipient delivery address.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Assignment to local courier route.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-brand-red">Out for Delivery</td>
                  <td className="py-3.5 px-4">
                    A courier rider or delivery agent has loaded the parcel onto their vehicle and is actively completing delivery attempts today.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Delivery at recipient door and POD signature.
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-emerald-700">Delivered</td>
                  <td className="py-3.5 px-4">
                    The consignment has been received and signed for by the consignee or authorized recipient.
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 hidden sm:table-cell">
                    Completed shipment cycle.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 4: E-commerce, COD, and Freight Logistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-brand-red flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-brand-navy">E-Commerce & COD Shipping</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              For online retail transactions utilizing <strong>Cash on Delivery (COD)</strong>, courier drivers collect payments directly upon handover. The tracking status will confirm when the consignment has been fulfilled and payment remitted.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-brand-navy">International Express Courier</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              When tracking international consignments traveling across borders, parcels navigate <strong>customs brokerage</strong> and inspection clearances at major aviation hubs before being handed over to partner international carriers.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-brand-navy">Secure Search Protection</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your tracking queries are protected with end-to-end HTTPS SSL encryption. To safeguard your privacy, <strong>tcstracking.org</strong> does not retain personal consignee records or sell tracking logs to commercial advertisers.
            </p>
          </div>
        </div>

        {/* Section 5: Helpful Guidance on Delivery Delays */}
        <div className="bg-gradient-to-br from-slate-900 to-brand-navy text-white rounded-2xl p-8 sm:p-10 space-y-5">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>Troubleshooting &amp; Guidance</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            What Should You Do If Your TCS Parcel is Delayed?
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            While most domestic overnight express packages arrive within 24 to 48 hours between major metropolitan centres, occasional operational delays may occur due to severe weather disruptions, regional transport strikes, customs clearance verifications, or incomplete destination address details.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs text-slate-300">
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <strong className="text-white block mb-1">1. Re-check the CN Number</strong>
              Verify that no digits were transposed or omitted from your airway bill receipt.
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <strong className="text-white block mb-1">2. Inspect Checkpoint Scans</strong>
              Look at the latest recorded hub location in the tracking timeline for specific courier remarks.
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/10">
              <strong className="text-white block mb-1">3. Contact Official Support</strong>
              For physical delivery interventions, contact your local TCS Express Centre with your CN reference.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
