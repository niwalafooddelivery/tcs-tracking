import fs from "fs";
import path from "path";
import { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";

/**
 * Returns the latest modification timestamp across source files backing a route.
 */
function getRouteLastModified(relativePaths: string[]): Date {
  let latestMs = 0;
  for (const rel of relativePaths) {
    try {
      const fullPath = path.join(process.cwd(), rel);
      const stat = fs.statSync(fullPath);
      if (stat.mtimeMs > latestMs) {
        latestMs = stat.mtimeMs;
      }
    } catch {
      // Ignore unreadable paths at runtime/build
    }
  }
  return latestMs > 0 ? new Date(latestMs) : new Date("2026-12-06T00:00:00Z");
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: canonicalUrl("/"),
      lastModified: getRouteLastModified([
        "app/page.tsx",
        "components/Hero.tsx",
        "components/ServicesShowcase.tsx",
        "components/LogisticsCarousel.tsx",
        "components/HowToTrack.tsx",
        "components/CustomerSupport.tsx",
        "components/SEOContent.tsx",
        "components/FAQ.tsx",
      ]),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: canonicalUrl("/track"),
      lastModified: getRouteLastModified([
        "app/track/page.tsx",
        "app/track/TrackClient.tsx",
        "components/TrackingForm.tsx",
      ]),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: canonicalUrl("/tracking-guide"),
      lastModified: getRouteLastModified(["app/tracking-guide/page.tsx"]),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: canonicalUrl("/faq"),
      lastModified: getRouteLastModified(["app/faq/page.tsx", "components/FAQ.tsx"]),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: canonicalUrl("/about"),
      lastModified: getRouteLastModified(["app/about/page.tsx"]),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: canonicalUrl("/contact"),
      lastModified: getRouteLastModified(["app/contact/page.tsx", "app/contact/ContactClient.tsx"]),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: canonicalUrl("/privacy-policy"),
      lastModified: getRouteLastModified(["app/privacy-policy/page.tsx"]),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: canonicalUrl("/terms"),
      lastModified: getRouteLastModified(["app/terms/page.tsx"]),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
