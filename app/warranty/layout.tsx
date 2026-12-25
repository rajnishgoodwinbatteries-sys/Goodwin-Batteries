import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Warranty Check, Registration & Replacement Policy",
  description:
    "Check your Goodwin Batteries digital warranty status online by serial number, register a new battery, or review our transparent replacement warranty terms.",
  alternates: { canonical: "/warranty" },
};

export default function WarrantyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
