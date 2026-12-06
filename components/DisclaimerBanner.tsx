import React from "react";
import { Info, ShieldAlert } from "lucide-react";

interface DisclaimerBannerProps {
  className?: string;
}

export default function DisclaimerBanner({ className = "" }: DisclaimerBannerProps) {
  return (
    <aside aria-label="Official Disclaimer" className={`bg-brand-navy text-white text-xs py-2 px-4 border-b border-brand-navy-light ${className}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong className="font-semibold text-amber-300">Independent Information Portal:</strong>{" "}
            tcstracking.org is an independent parcel tracking resource and is not affiliated with, endorsed by, or representing TCS Express.
          </span>
        </div>
        <div className="hidden md:flex items-center gap-1.5 text-slate-300 shrink-0">
          <ShieldAlert className="w-3.5 h-3.5 text-slate-400" />
          <span>Non-official third-party utility</span>
        </div>
      </div>
    </aside>
  );
}
