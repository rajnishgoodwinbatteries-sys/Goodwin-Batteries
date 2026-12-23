import type { Metadata } from "next";
import { getCategories } from "@/lib/data";
import DealerDistributorClient from "@/components/b2b/DealerDistributorClient";
import B2BTrackingScripts from "@/components/b2b/B2BTrackingScripts";

export const metadata: Metadata = {
  title: "Goodwin Batteries Dealer & Distributor Opportunities | Bulk Pricing",
  description:
    "Explore Goodwin Batteries dealer, distributor and wholesale opportunities. Enquire for bulk pricing, MOQ and Pan-India business requirements directly on WhatsApp.",
  keywords: [
    "Battery Distributor in India",
    "Battery Dealership Opportunity",
    "Wholesale Battery Supplier",
    "Automotive Battery Distributor",
    "Battery Dealer Enquiry",
    "Bulk Battery Purchase",
    "Battery Wholesale Pricing",
    "Two Wheeler Battery Wholesale",
    "Car Battery Distributor",
    "Goodwin Batteries Dealer",
  ],
  alternates: {
    canonical: "/dealer-distributor",
  },
  openGraph: {
    title: "Goodwin Batteries Dealer & Distributor Opportunities | Bulk Pricing",
    description:
      "Partner with Goodwin Batteries. Enquire for wholesale battery pricing, MOQ, dealership and Pan-India distribution opportunities directly on WhatsApp.",
    url: "https://goodwinbatteries.in/dealer-distributor",
    siteName: "Goodwin Batteries",
    type: "website",
  },
};

export default async function DealerDistributorPage() {
  const categories = await getCategories();
  return (
    <>
      <B2BTrackingScripts />
      <DealerDistributorClient categories={categories} />
    </>
  );
}
