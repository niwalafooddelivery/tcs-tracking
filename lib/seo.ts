import type { Metadata } from "next";

const rawEnvUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/+$/, "");
const isLocalEnvUrl =
  !rawEnvUrl ||
  rawEnvUrl.includes("localhost") ||
  rawEnvUrl.includes("127.0.0.1") ||
  rawEnvUrl.startsWith("http://");

/**
 * Canonical production origin enforced across metadata, sitemaps, robots, and Schema.org.
 * Falls back to https://tcstracking.org whenever local dev env URLs are active.
 */
export const SITE_URL = isLocalEnvUrl ? "https://tcstracking.org" : rawEnvUrl;
export const SITE_NAME = "TCS Tracking Portal";
export const DEFAULT_OG_IMAGE = "/images/red-delivery-van.jpg";

export function canonicalUrl(path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  robots?: Metadata["robots"];
  useAbsoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = "TCS parcel tracking and independent courier status lookup portal",
  robots,
  useAbsoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const url = canonicalUrl(path);
  const fullImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title: useAbsoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    ...(robots ? { robots } : {}),
    openGraph: {
      title: useAbsoluteTitle ? title : `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: useAbsoluteTitle ? title : `${title} | ${SITE_NAME}`,
      description,
      images: [fullImage],
    },
  };
}
