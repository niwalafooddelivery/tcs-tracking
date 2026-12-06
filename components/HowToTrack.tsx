import React from "react";
import { Search, MousePointerClick, CheckCircle } from "lucide-react";

export default function HowToTrack() {
  const steps = [
    {
      step: "01",
      title: "Enter your TCS CN number",
      description:
        "Locate the 8 to 15-digit Consignment Note (CN) number printed on your booking slip, shipping receipt, or e-commerce delivery SMS, and enter it into the search box.",
      icon: Search,
    },
    {
      step: "02",
      title: "Click Track Shipment",
      description:
        "Hit the 'Track Shipment' button or press Enter. Our server system securely validates your consignment number and queries the courier tracking provider.",
      icon: MousePointerClick,
    },
    {
      step: "03",
      title: "View available parcel tracking updates",
      description:
        "Review your parcel's current shipment status, booking history, origin and destination hubs, and the chronological timeline of recorded courier scans.",
      icon: CheckCircle,
    },
  ];

  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
            How to Track Your TCS Parcel
          </h2>
          <div className="mx-auto mt-3.5 h-1 w-12 rounded-full bg-[#F21E26]" />
          <p className="mt-4 text-base text-slate-600">
            Follow these three straightforward steps for TCS CN tracking in Pakistan and monitor your documents or courier packages online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-brand-bg rounded-2xl p-8 border border-slate-200 hover:border-brand-red/40 hover:shadow-card-hover transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black text-slate-300 font-mono group-hover:text-brand-red transition-colors">
                      {item.step}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-200 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-brand-navy mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center text-xs font-semibold text-brand-red">
                  <span>Step {index + 1} of 3</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
