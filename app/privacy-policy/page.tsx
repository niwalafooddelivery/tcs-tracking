import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Lock, EyeOff, FileText, CheckCircle2 } from "lucide-react";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Read the tcstracking.org privacy policy: zero permanent CN storage, anonymized rate-limiting logs, local browser search history control, and TLS encryption.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const lastUpdated = "November 27, 2026";

  return (
    <div className="py-12 lg:py-16 bg-white min-h-screen">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-brand-red transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Privacy Policy</span>
        </nav>

        {/* Page Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light-red text-brand-red text-xs font-bold uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5" />
            <span>Privacy & Data Protection</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 font-mono">
            Last Updated: {lastUpdated} | Effective Immediately
          </p>
        </div>

        {/* Core Guarantee Highlight */}
        <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-emerald-800">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Zero Permanent Consignment Logging Guarantee</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
            At <strong>tcstracking.org</strong>, we respect user privacy. We do <strong>not</strong> permanently store consignment note (CN) numbers, recipient names, or physical delivery addresses queried through our search box in any marketing database.
          </p>
        </div>

        {/* Policy Body */}
        <div className="prose text-slate-700 text-sm sm:text-base leading-relaxed space-y-8">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">1. Introduction & Overview</h2>
            <p>
              This Privacy Policy explains how <strong>tcstracking.org</strong> (&quot;we&quot;, &quot;our&quot;, or &quot;the website&quot;) handles information when you visit our independent courier parcel tracking portal. We are committed to transparency and maintaining strict data handling standards.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">2. Information We Process</h2>
            <p>
              When you use our services, we process limited categories of technical data solely to fulfill your tracking requests and safeguard server infrastructure:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
              <li>
                <strong>Consignment Reference Query:</strong> The CN number entered into our tracking box is temporarily forwarded over encrypted HTTPS to the courier tracking service provider to fetch shipment records. Once rendered to your browser session, the query is not permanently archived on our servers.
              </li>
              <li>
                <strong>Server Logs & IP Addresses:</strong> To prevent denial-of-service (DDoS) attacks, brute-force crawling, and automated scraping, our server middleware records anonymized IP addresses and request timestamps. These temporary logs are held in memory for rate limiting and rotated automatically.
              </li>
              <li>
                <strong>Contact Inquiries:</strong> If you voluntarily reach out via our contact form, we collect your name, email address, and message content strictly to respond to your technical inquiry.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">3. Local Storage & Cookies</h2>
            <p>
              Our website uses minimal, functional browser technologies:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
              <li>
                <strong>Client-Side Local Storage:</strong> To improve user convenience, your recent tracking searches are saved locally in your own web browser&apos;s <code>localStorage</code>. This data resides on your device, is never transmitted to third parties, and can be deleted at any moment using the &quot;Clear&quot; button in your tracking dashboard.
              </li>
              <li>
                <strong>Essential Cookies:</strong> We do not deploy invasive cross-site advertising cookies. Only essential security and performance cookies required for Cloudflare edge routing and SSL verification may be utilized.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">4. Third-Party Courier Gateways</h2>
            <p>
              Tracking requests are processed via authorized API connections to courier logistics gateways. While we normalize and present this status data cleanly on your screen, we do not control third-party carriers. Consignment details processed by carriers are subject to their respective corporate privacy terms.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">5. Data Security Standards</h2>
            <p>
              We implement industry-standard security safeguards to protect your interactions with tcstracking.org:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
              <li>End-to-end HTTPS encryption utilizing TLS 1.3 cryptographic protocols.</li>
              <li>Automated rate limiting to mitigate denial of service and automated misuse.</li>
              <li>Secure HTTP response headers including nosniff, frame-ancestors denial, and referrer protections.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">6. Your Data Rights</h2>
            <p>
              Depending on your jurisdiction (such as GDPR in the European Union or applicable data privacy laws), you have the right to request information regarding any personal data we may hold, request corrections, or request deletion of contact messages submitted through our site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-brand-navy">7. Contact the Webmaster</h2>
            <p>
              For any questions regarding this Privacy Policy or our technical data handling practices, please contact us at:
            </p>
            <p className="font-mono text-sm text-brand-red font-bold">
              privacy@tcstracking.org
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
