import { Metadata } from "next";
import { getGlobalSettings, getApplications, getProducts } from "@/lib/data";
import HomePageClient from "@/components/home/HomePageClient";

export const metadata: Metadata = {
  title: "Goodwin Batteries India | Two-Wheeler, Car, Inverter Batteries & 4T Engine Oil",
  description:
    "Discover Goodwin Batteries — Your Trusted Power Source. Shop sealed VRLA two-wheeler batteries, automotive starter batteries, deep-cycle inverter batteries, and BS6 20W-40 4T synthetic engine oil with digital warranty.",
  alternates: {
    canonical: "https://goodwinbatteries.in",
  },
};

const HOME_VIDEO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [
    {
      "@type": "VideoObject",
      position: 1,
      name: "Goodwin Batteries + 20W-40 4T Engine Oil Launch Reel",
      description:
        "Official Hinglish launch film showcasing Goodwin Two-Wheeler Batteries, Inverter Batteries, and new BS6 20W-40 4T Fully Synthetic Motorcycle Engine Oil (Silver & Gold 900 ml).",
      thumbnailUrl: "https://goodwinbatteries.in/assets/products/goodwin-engine-oil-20w40-4t-gold-900ml.jpg",
      contentUrl: "https://goodwinbatteries.in/assets/videos/goodwin-engine-oil-launch-reel.mp4",
      uploadDate: "2026-12-23T00:00:00+05:30",
      duration: "PT40S",
    },
    {
      "@type": "VideoObject",
      position: 2,
      name: "Goodwin Batteries — Your Trusted Power Source Brand Film",
      description:
        "Goodwin Batteries brand story film featuring dependable automotive, two-wheeler, and inverter batteries across India.",
      thumbnailUrl: "https://goodwinbatteries.in/assets/products/goodwin-12vgw-tz5lb.png",
      contentUrl: "https://goodwinbatteries.in/assets/videos/goodwin-brand-story-reel.mp4",
      uploadDate: "2026-12-23T00:00:00+05:30",
      duration: "PT32S",
    },
  ],
};

export default async function Home() {
  const settings = await getGlobalSettings();
  const applications = await getApplications();
  const products = await getProducts();

  return (
    <>
      <HomePageClient applications={applications} products={products} settings={settings} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_VIDEO_SCHEMA) }}
      />
    </>
  );
}
