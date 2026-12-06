import React from "react";
import Link from "next/link";
import Image from "next/image";

/**
 * Customer Support split showcase with staggered 2x2 support center photo collage.
 */
export default function CustomerSupport() {
  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Staggered 2x2 Call Center Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5 items-start max-w-md mx-auto lg:max-w-none w-full">
            <div className="flex flex-col gap-4 sm:gap-5">
              <div className="relative aspect-square overflow-hidden bg-slate-100 shadow-xs">
                <Image
                  src="/images/support-1.jpg"
                  alt="Customer support representative wearing a headset at tracking help desk"
                  fill
                  sizes="(max-width: 640px) 45vw, 240px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden bg-slate-100 shadow-xs">
                <Image
                  src="/images/support-2.jpg"
                  alt="Courier customer care team seated at parcel support desks"
                  fill
                  sizes="(max-width: 640px) 45vw, 240px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:gap-5 mt-8 sm:mt-12">
              <div className="relative aspect-square overflow-hidden bg-slate-100 shadow-xs">
                <Image
                  src="/images/support-3.jpg"
                  alt="Support specialist reviewing parcel consignment status on workstation"
                  fill
                  sizes="(max-width: 640px) 45vw, 240px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden bg-slate-100 shadow-xs">
                <Image
                  src="/images/support-4.jpg"
                  alt="Customer service operations floor assisting parcel tracking inquiries"
                  fill
                  sizes="(max-width: 640px) 45vw, 240px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Support Copy */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <h2 className="text-3xl font-bold text-[#252525] tracking-tight">
              Customer Support
            </h2>
            <div className="mt-3 h-[3px] w-11 bg-[#E31E26]" />
            <p className="mt-5 text-[14.5px] leading-relaxed text-[#555555] max-w-md">
              With the goal of making parcel tracking clearer and more helpful every day, our support resources assist you in verifying CN numbers, understanding transit scan updates, and connecting with the proper delivery support channels for your shipment queries.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center px-12 py-2.5 rounded-[3px] bg-[#D81921] hover:bg-[#B8141B] text-white text-xs sm:text-sm font-medium shadow-xs transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
