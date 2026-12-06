import React from "react";
import {
  Search,
  RefreshCw,
  LayoutDashboard,
  Smartphone,
  BookOpen,
  ShieldCheck,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Easy Online Tracking",
      description:
        "Quickly retrieve available parcel movements and courier transit records using just your consignment number.",
      icon: Search,
    },
    {
      title: "Shipment Status Updates",
      description:
        "Check courier milestone events including booking receipt, sorting hub arrival, linehaul dispatch, and delivery confirmation.",
      icon: RefreshCw,
    },
    {
      title: "Simple Tracking Interface",
      description:
        "Designed without cluttered advertisements, confusing popups, or unnecessary registration barriers.",
      icon: LayoutDashboard,
    },
    {
      title: "Mobile-Friendly Experience",
      description:
        "Optimized for smartphones, tablets, and desktops so you can check package locations on any device on the go.",
      icon: Smartphone,
    },
    {
      title: "Tracking Guide & Resources",
      description:
        "Comprehensive educational guides detailing CN number lookup, tracking status definitions, and resolution tips for delayed parcels.",
      icon: BookOpen,
    },
    {
      title: "Secure Search Experience",
      description:
        "Protected by modern SSL encryption, rate limiting, and zero permanent storage of personal consignment searches.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="py-20 bg-brand-bg border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-red uppercase tracking-widest bg-brand-light-red px-3 py-1 rounded-full border border-red-200">
            Platform Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mt-4">
            Built for Accurate, Frictionless Tracking
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Everything you need to stay informed on your courier shipments with clarity, speed, and privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-7 border border-slate-200 hover:border-brand-red/30 hover:shadow-card-hover transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-light-red flex items-center justify-center text-brand-red mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-brand-navy mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
