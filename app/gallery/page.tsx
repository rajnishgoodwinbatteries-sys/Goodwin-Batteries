import { Metadata } from "next";
import GalleryClient from "./GalleryClient";
import VideoShowcaseSection from "@/components/home/VideoShowcaseSection";

export const metadata: Metadata = {
  title: "Videos, Reels, Product Motion & Media Gallery",
  description: "Watch Goodwin Batteries official Hinglish launch films, 360° product showcases, two-wheeler & inverter battery videos, and 20W-40 4T engine oil reels.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#F6F8F7] text-slate-900">
      <GalleryClient />
      <VideoShowcaseSection />
    </main>
  );
}
