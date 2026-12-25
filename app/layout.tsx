import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";
import { getGlobalSettings } from "@/lib/data";
import { GlobalSettingsProvider } from "@/components/GlobalSettingsProvider";
import { GOODWIN_CONFIG } from "@/config/goodwin";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://goodwinbatteries.in"),
  title: {
    default: "Goodwin Batteries India | Automotive, Two-Wheeler, Inverter Batteries & 4T Engine Oil",
    template: "%s | Goodwin Batteries",
  },
  description:
    "Goodwin Batteries — Your Trusted Power Source. Shop two-wheeler VRLA batteries, car & SUV batteries, inverter & solar backup batteries, and BS6 20W-40 4T synthetic motorcycle engine oil across India. Pan-India dealer & distributor opportunities available.",
  keywords: [
    "Goodwin Batteries",
    "Goodwin Batteries India",
    "two wheeler battery India",
    "motorcycle battery VRLA",
    "car battery India",
    "inverter battery tubular",
    "20W-40 4T motorcycle engine oil",
    "Goodwin engine oil",
    "battery distributor India",
    "battery dealer opportunity",
    "wholesale automotive batteries",
  ],
  authors: [{ name: "Goodwin Batteries", url: "https://goodwinbatteries.in" }],
  creator: "Goodwin Batteries",
  publisher: "Goodwin Batteries",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://goodwinbatteries.in",
    siteName: "Goodwin Batteries",
    title: "Goodwin Batteries India | Your Trusted Power Source",
    description:
      "Dependable two-wheeler, automotive, commercial, inverter batteries & 20W-40 4T motorcycle engine oil built for Indian roads.",
    images: [
      {
        url: "/assets/logo/Goodwin.png",
        width: 1200,
        height: 630,
        alt: "Goodwin Batteries — Your Trusted Power Source",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Goodwin Batteries India | Your Trusted Power Source",
    description:
      "Two-wheeler, automotive, inverter batteries & BS6 20W-40 4T synthetic engine oil across India.",
    images: ["/assets/logo/Goodwin.png"],
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/assets/logo/g-logo.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  alternates: {
    canonical: "/",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getGlobalSettings();

  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", inter.variable, outfit.variable, jetbrainsMono.variable, "font-sans")}
    >
      <body className="min-h-full flex flex-col font-sans text-foreground bg-background">
        <GlobalSettingsProvider settings={settings}>
          <ClientLayoutWrapper>
            {children}
          </ClientLayoutWrapper>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "Organization",
                    "@id": "https://goodwinbatteries.in/#organization",
                    name: settings?.company_name || "Goodwin Batteries",
                    url: "https://goodwinbatteries.in",
                    logo: "https://goodwinbatteries.in/assets/logo/Goodwin.png",
                    telephone: "+91-9667724411",
                    sameAs: [
                      GOODWIN_CONFIG.social.instagram,
                      GOODWIN_CONFIG.social.facebook,
                      GOODWIN_CONFIG.social.linkedin,
                      GOODWIN_CONFIG.social.youtube,
                    ],
                  },
                  {
                    "@type": "WebSite",
                    "@id": "https://goodwinbatteries.in/#website",
                    url: "https://goodwinbatteries.in",
                    name: "Goodwin Batteries",
                    publisher: { "@id": "https://goodwinbatteries.in/#organization" },
                    potentialAction: {
                      "@type": "SearchAction",
                      target: "https://goodwinbatteries.in/products?q={search_term_string}",
                      "query-input": "required name=search_term_string",
                    },
                  },
                  {
                    "@type": "LocalBusiness",
                    "@id": "https://goodwinbatteries.in/#localbusiness",
                    name: settings?.company_name || "Goodwin Batteries",
                    url: "https://goodwinbatteries.in",
                    image: "https://goodwinbatteries.in/assets/logo/Goodwin.png",
                    telephone: settings?.phone_sales || "+91-9667724411",
                    address: {
                      "@type": "PostalAddress",
                      streetAddress: settings?.address || GOODWIN_CONFIG.headOffice.address,
                      addressLocality: settings?.city || GOODWIN_CONFIG.headOffice.city,
                      addressRegion: settings?.state || GOODWIN_CONFIG.headOffice.state,
                      postalCode: settings?.pincode || GOODWIN_CONFIG.headOffice.pincode,
                      addressCountry: "IN",
                    },
                  },
                ],
              }),
            }}
          />
        </GlobalSettingsProvider>
      </body>
    </html>
  );
}
