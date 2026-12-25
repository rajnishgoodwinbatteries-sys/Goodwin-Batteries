import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Goodwin Batteries | Sales, Dealership & Customer Care",
  description:
    "Contact Goodwin Batteries in Delhi and Indore for battery enquiries, warranty assistance, or wholesale dealer & distributor partnerships (+91 96677 24411).",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
