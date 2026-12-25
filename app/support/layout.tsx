import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Support, Digital Warranty Registration & Claims",
  description:
    "Register your Goodwin battery warranty online, verify serial numbers, submit claims, or connect with Goodwin Batteries customer care.",
  alternates: { canonical: "/support" },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
