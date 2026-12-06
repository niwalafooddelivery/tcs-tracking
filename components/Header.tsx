"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Compass, HelpCircle, Info, Mail, Package, MapPin } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/", icon: Compass },
    { name: "Track Shipment", href: "/track", icon: Search },
    { name: "Tracking Guide", href: "/tracking-guide", icon: Package },
    { name: "FAQ", href: "/faq", icon: HelpCircle },
    { name: "About Us", href: "/about", icon: Info },
    { name: "Contact Us", href: "/contact", icon: Mail },
  ];

  return (
    <header className="sticky top-0 z-50 shadow-sm no-print">
      {/* Main Crimson Brand Header with pure white logo directly on red */}
      <div className="bg-[#F21E26] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3 lg:py-3.5 gap-4">
            {/* Pure Main White Logo Only (matching Image 4) */}
            <Link
              href="/"
              className="flex items-center group focus:outline-none focus:ring-2 focus:ring-white/80 rounded py-0.5 shrink-0"
              aria-label="TCS Tracking Home"
            >
              <div className="relative w-[112px] h-[48px] sm:w-[132px] sm:h-[54px] shrink-0 group-hover:scale-[1.02] transition-transform">
                <Image
                  src="/images/tcs-logo-white.png"
                  alt="TCS Tracking Portal Logo"
                  fill
                  priority
                  sizes="132px"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            {/* Desktop Two-Row Utility + Nav */}
            <div className="hidden md:flex flex-col items-end gap-2">
              {/* Top Utility Badges Row */}
              <div className="hidden lg:flex items-center gap-2 text-[11px] font-semibold">
                <Link
                  href="/tracking-guide#status-meanings"
                  className="bg-white text-[#252525] hover:bg-slate-100 px-3 py-1 rounded transition-colors shadow-xs"
                >
                  Status Dictionary
                </Link>
                <Link
                  href="/tracking-guide#what-is-cn"
                  className="bg-white text-[#252525] hover:bg-slate-100 px-3 py-1 rounded transition-colors shadow-xs"
                >
                  CN Format Guide
                </Link>
                <span className="inline-flex items-center gap-1 text-white/95 pl-2">
                  <MapPin className="w-3.5 h-3.5" />
                  Pakistan
                </span>
              </div>

              {/* Bottom Main Navigation Row */}
              <div className="flex items-center gap-1 lg:gap-2">
                <nav className="flex items-center gap-0.5 lg:gap-1" aria-label="Main navigation">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        className={`px-3 py-1.5 rounded text-sm font-medium transition-colors whitespace-nowrap ${
                          isActive
                            ? "bg-white/20 text-white font-semibold"
                            : "text-white/95 hover:bg-white/15 hover:text-white"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>

                <Link
                  href="/track"
                  className="ml-2 inline-flex items-center justify-center gap-1.5 px-5 py-1.5 rounded-sm bg-[#CC1219] hover:bg-[#9E0B11] text-white text-sm font-semibold border border-white/25 shadow-sm transition-colors whitespace-nowrap"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Track Now</span>
                </Link>
              </div>
            </div>

            {/* Mobile Menu Hamburger */}
            <div className="flex md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-white hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white shadow-xl animate-in slide-in-from-top duration-200">
          <div className="px-4 pt-3 pb-5 space-y-1.5">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#F21E26] bg-red-50 font-semibold"
                      : "text-slate-700 hover:text-[#F21E26] hover:bg-slate-50"
                  }`}
                >
                  <Icon className="w-4 h-4 text-slate-400" />
                  <span>{link.name}</span>
                </Link>
              );
            })}

            <div className="pt-3 border-t border-slate-100">
              <Link
                href="/track"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-[#F21E26] text-white font-semibold text-sm hover:bg-[#CC1219] shadow-sm"
              >
                <Search className="w-4 h-4" />
                <span>Track Your Parcel Online</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
