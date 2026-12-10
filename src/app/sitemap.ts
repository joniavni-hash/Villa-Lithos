import { MetadataRoute } from "next";

// lastModified is the date the page's content last changed (ISO date, rendered as UTC midnight).
// It is kept here by hand: whenever a page changes, bump its date in LASTMOD below.
// Before 2026-12-02 every URL carried the build time, which told search engines
// nothing about which pages had actually changed.
const LASTMOD: Record<string, string> = {
  "/": "2026-12-02",
  "/luxury-villa-porto-rafti": "2026-12-02",
  "/villas-near-athens-airport": "2026-11-17",
  "/large-family-villa-greece": "2026-12-02",
  "/porto-rafti-vs-mykonos-vs-santorini": "2026-11-17",
  "/corporate-retreats": "2026-12-10",
  "/porto-rafti": "2026-12-02",
  "/plan-a-group-stay": "2026-12-02",
  "/wellness-retreat-villa-greece": "2026-12-02",
  "/padel-villa-athens": "2026-12-02",
  "/articles": "2026-12-02",
  "/articles/porto-rafti-family-holiday-greece": "2026-10-13",
  "/articles/things-to-do-near-athens-with-kids": "2026-10-23",
  "/articles/luxury-villa-lithos-family-retreat": "2026-12-02",
  "/articles/porto-rafti-alternative-greek-islands": "2026-10-24",
  "/articles/multi-generational-trip-greece": "2026-10-13",
  "/articles/pesach-greece-2026-villa-lithos": "2026-12-02",
  "/articles/private-villa-greece-vs-hotel": "2026-10-23",
  "/articles/villa-lithos-summer-2026-availability": "2026-10-13",
  "/articles/best-beaches-porto-rafti": "2026-11-20",
  "/articles/day-trips-from-porto-rafti": "2026-11-22",
  "/articles/wellness-retreats-greece-mainland": "2026-12-02",
  "/articles/eating-in-porto-rafti": "2026-11-13",
  "/privacy": "2026-11-20",
  "/terms": "2026-10-11",
};

function lastmod(path: string): Date {
  const d = LASTMOD[path];
  if (!d) throw new Error(`sitemap: no lastmod for ${path}; add it to LASTMOD`);
  return new Date(`${d}T00:00:00Z`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.villalithos.com";

  const landingSlugs = [
    "luxury-villa-porto-rafti",
    "villas-near-athens-airport",
    "large-family-villa-greece",
    "porto-rafti-vs-mykonos-vs-santorini",
    "corporate-retreats",
    "porto-rafti",
    "plan-a-group-stay",
    "wellness-retreat-villa-greece",
    "padel-villa-athens",
  ];

  const articleSlugs = [
    "porto-rafti-family-holiday-greece",
    "things-to-do-near-athens-with-kids",
    "luxury-villa-lithos-family-retreat",
    "porto-rafti-alternative-greek-islands",
    "multi-generational-trip-greece",
    "pesach-greece-2026-villa-lithos",
    "private-villa-greece-vs-hotel",
    "villa-lithos-summer-2026-availability",
    "best-beaches-porto-rafti",
    "day-trips-from-porto-rafti",
    "wellness-retreats-greece-mainland",
    "eating-in-porto-rafti",
  ];

  return [
    {
      url: baseUrl,
      lastModified: lastmod("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...landingSlugs.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: lastmod(`/${slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/articles`,
      lastModified: lastmod("/articles"),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...articleSlugs.map((slug) => ({
      url: `${baseUrl}/articles/${slug}`,
      lastModified: lastmod(`/articles/${slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: `${baseUrl}/privacy`, lastModified: lastmod("/privacy"), changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: lastmod("/terms"), changeFrequency: "yearly" as const, priority: 0.3 },
  ];
}
