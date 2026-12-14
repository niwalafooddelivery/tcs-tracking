import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { canonicalUrl, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TCS Tracking Online Pakistan – Track TCS Parcel & CN Number",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Track TCS parcel, courier, COD, and Daraz shipments online in Pakistan using your 10 to 13-digit CN number. Check live delivery status, hub scans, and transit history.",
  keywords: [
    "TCS Tracking",
    "TCS Tracking Online",
    "TCS Courier Tracking",
    "TCS Parcel Tracking",
    "TCS Shipment Tracking",
    "TCS CN Tracking",
    "TCS Tracking Number",
    "TCS Tracking Pakistan",
    "TCS Delivery Status",
    "TCS Express Tracking",
    "Track TCS Parcel",
    "TCS COD Tracking",
    "TCS Consignment Number",
  ],
  authors: [{ name: "tcstracking.org team" }],
  creator: "tcstracking.org",
  publisher: "tcstracking.org",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: canonicalUrl("/"),
  },
  openGraph: {
    title: "TCS Tracking Online Pakistan – Track TCS Parcel & CN Number",
    description:
      "Track TCS parcel and courier shipments online in Pakistan with your CN number. Check available delivery status, transit milestones, and checkpoint updates.",
    url: canonicalUrl("/"),
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
        width: 1200,
        height: 630,
        alt: "TCS Tracking Online – Independent Parcel & Courier Status Portal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TCS Tracking Online Pakistan – Track TCS Parcel & CN Number",
    description:
      "Track TCS parcel and courier shipments online in Pakistan with your CN number.",
    images: [`${SITE_URL}${DEFAULT_OG_IMAGE}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org Structured Data: WebSite with SearchAction & Organization
  const websiteSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          "Independent online courier tracking portal for TCS shipments, CN numbers, and parcel status lookups in Pakistan.",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        potentialAction: [
          {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${SITE_URL}/track?cn={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
          },
        ],
        inLanguage: "en-US",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/tcs-logo.png`,
        },
        description:
          "Independent digital parcel tracking information utility and courier guide in Pakistan. Not affiliated with TCS Express.",
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            url: `${SITE_URL}/contact`,
            availableLanguage: ["English"],
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="font-sans bg-brand-bg text-brand-text flex flex-col min-h-screen selection:bg-red-100 selection:text-brand-navy">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
