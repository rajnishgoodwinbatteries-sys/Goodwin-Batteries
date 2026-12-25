import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authorized Battery Dealers & Distributors Locator India",
  description:
    "Find your nearest authorized Goodwin Batteries dealer, retailer, or service point across India by city, state, or pincode.",
  alternates: { canonical: "/dealers" },
};

export default function DealersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
