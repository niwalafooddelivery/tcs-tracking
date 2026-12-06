import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FileText, AlertTriangle, ShieldCheck } from "lucide-react";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions",
  description:
    "Review the terms and conditions for tcstracking.org, an independent courier parcel tracking utility and informational guide not affiliated with TCS Express.",
  path: "/terms",
});

export default function TermsPage() {
  const lastUpdated = "November 27, 2026";

  return (
    <div className="py-12 lg:py-16 bg-white min-h-screen">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Terms and Conditions", path: "/terms" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-brand-red transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Terms and Conditions</span>
        </nav>

        {/* Page Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light-red text-brand-red text-xs font-bold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            <span>Legal Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
            Terms and Conditions
          </h1>
          <p className="text-xs text-slate-500 font-mono">
            Last Updated: {lastUpdated} | Effective Immediately
          </p>
        </div>

        {/* Prominent Independent Notice */}
        <div className="p-6 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-amber-800">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span>Independent Informational Portal Notice</span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed">
            Please read these terms carefully. By accessing <strong>tcstracking.org</strong>, you acknowledge that this website is an <strong>independent informational service</strong> and is <strong>not affiliated with, authorized by, or representing TCS Express</strong> or TCS (Pvt) Limited.
          </p>
        </div>

        {/* Terms Articles */}
        <div className="prose text-slate-700 text-sm sm:text-base leading-relaxed space-y-8">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">1. Acceptance of Terms</h2>
            <p>
              By accessing, browsing, or utilizing the tracking tools, instructional guides, and resources provided on <strong>tcstracking.org</strong>, you signify your agreement to be bound by these Terms and Conditions. If you do not accept these terms, you should discontinue using the website immediately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">2. Nature of Service & Disclaimers</h2>
            <p>
              <strong>tcstracking.org</strong> functions solely as an informational portal designed to help consumers track their consignment shipments and understand courier status terms.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
              <li>
                <strong>No Physical Courier Operations:</strong> We do not operate courier warehouses, vans, airplanes, or delivery personnel. We cannot reroute parcels, change recipient addresses, collect cash on delivery, or expedite physical transport.
              </li>
              <li>
                <strong>Information Provided &quot;As-Is&quot;:</strong> Tracking data and status checkpoints displayed on this portal are retrieved from third-party logistics records. While we strive to present accurate data, we make no representations or warranties of any kind regarding accuracy, completeness, or real-time availability.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">3. Intellectual Property & Fair Use</h2>
            <p>
              The design, layout, custom code, graphics, original articles, and unique features of tcstracking.org are the intellectual property of the website owners and are protected by applicable copyright laws.
            </p>
            <p>
              The names &quot;TCS&quot;, &quot;TCS Express&quot;, and related trademarks, trade names, and logos are the registered trademarks of their respective proprietors. Their use on this website constitutes <em>nominative fair use</em> strictly to inform consumers about the courier carrier to which specific consignment numbers belong.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">4. Acceptable Use Policy</h2>
            <p>
              When utilizing our tracking search interface, you agree:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
              <li>Not to submit queries through automated bots, scrapers, or excessive programmatic loops.</li>
              <li>Not to attempt to bypass server rate limits, firewall protections, or access controls.</li>
              <li>Not to introduce malicious scripts, SQL injections, or denial-of-service traffic.</li>
              <li>To only query consignment numbers for which you are the lawful sender, consignee, or authorized party.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">5. Limitation of Liability</h2>
            <p>
              Under no circumstances shall tcstracking.org, its developers, or affiliates be liable for any direct, indirect, incidental, consequential, or punitive damages arising from the use or inability to use this website, including but not limited to parcel delivery delays, damaged goods, missed deadlines, or discrepancies in tracking records.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">6. Inquiries and Legal Contact</h2>
            <p>
              For legal inquiries, copyright notices, or questions concerning these Terms and Conditions, please contact:
            </p>
            <p className="font-mono text-sm text-brand-red font-bold">
              legal@tcstracking.org
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
