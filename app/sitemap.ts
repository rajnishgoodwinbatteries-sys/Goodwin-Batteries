import { MetadataRoute } from "next";
import productsData from "@/data/goodwinProducts.json";

const BASE_URL = "https://goodwinbatteries.in";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/products", changeFrequency: "weekly", priority: 0.95 },
  { path: "/dealer-distributor", changeFrequency: "weekly", priority: 0.95 },
  { path: "/battery-finder", changeFrequency: "weekly", priority: 0.9 },
  { path: "/dealers", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/why-goodwin", changeFrequency: "monthly", priority: 0.8 },
  { path: "/warranty", changeFrequency: "monthly", priority: 0.8 },
  { path: "/support", changeFrequency: "monthly", priority: 0.75 },
  { path: "/support/warranty-registration", changeFrequency: "monthly", priority: 0.75 },
  { path: "/support/warranty-status", changeFrequency: "monthly", priority: 0.75 },
  { path: "/support/warranty-claim", changeFrequency: "monthly", priority: 0.7 },
  { path: "/support/faq", changeFrequency: "monthly", priority: 0.75 },
  { path: "/battery-care", changeFrequency: "monthly", priority: 0.75 },
  { path: "/applications", changeFrequency: "monthly", priority: 0.75 },
  { path: "/blogs", changeFrequency: "weekly", priority: 0.8 },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.75 },
  { path: "/global-industry", changeFrequency: "monthly", priority: 0.75 },
  { path: "/vision", changeFrequency: "monthly", priority: 0.65 },
  { path: "/upcoming-products", changeFrequency: "monthly", priority: 0.65 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

const SERVICE_SLUGS = [
  "battery-replacement",
  "emergency-battery-service",
  "doorstep-battery-delivery",
  "jump-start",
  "battery-health-check",
];

const BLOG_SLUGS = [
  "inverter-battery-buying-guide-tubular-vs-flat-plate",
  "7-signs-car-battery-is-dying-how-to-prevent-stranded",
  "two-wheeler-maintenance-free-vrla-batteries-explained",
  "solar-battery-maintenance-monsoon-summer-india",
  "how-to-read-battery-ah-cca-ratings",
  "extend-automotive-battery-life-indian-heat",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productEntries: MetadataRoute.Sitemap = (productsData as Array<{ slug?: string }>)
    .filter((p) => Boolean(p.slug))
    .map((p) => ({
      url: `${BASE_URL}/products/${p.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));

  const serviceEntries: MetadataRoute.Sitemap = SERVICE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_SLUGS.map((slug) => ({
    url: `${BASE_URL}/blogs/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...productEntries, ...serviceEntries, ...blogEntries];
}
