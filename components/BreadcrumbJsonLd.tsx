import React from "react";
import { canonicalUrl } from "@/lib/seo";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Emits Schema.org BreadcrumbList JSON-LD matching visible page breadcrumbs.
 */
export default function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
