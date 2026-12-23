import Script from "next/script";

export const B2B_GTM_ID = "GTM-MJZ83RX4";
export const B2B_GA4_ID = "G-98BTTNPFX0";
export const B2B_GOOGLE_ADS_ID = "AW-18111344047";

/**
 * Dedicated B2B Conversion Tracking Scripts — mounted ONLY on /dealer-distributor.
 * Keeps B2B GTM, GA4, and Google Ads completely isolated from retail website pages.
 */
export default function B2BTrackingScripts() {
  return (
    <>
      {/* Google Tag (gtag.js) for B2B GA4 + Google Ads */}
      <Script
        id="goodwin-b2b-gtag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${B2B_GA4_ID}`}
        strategy="afterInteractive"
      />
      <Script id="goodwin-b2b-gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('js', new Date());
          gtag('config', '${B2B_GA4_ID}', {
            page_path: window.location.pathname,
            send_page_view: true
          });
          gtag('config', '${B2B_GOOGLE_ADS_ID}');
        `}
      </Script>

      {/* Google Tag Manager (GTM-MJZ83RX4) scoped to B2B landing page */}
      <Script id="goodwin-b2b-gtm" strategy="afterInteractive">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${B2B_GTM_ID}');
        `}
      </Script>

      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${B2B_GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager B2B"
        />
      </noscript>
    </>
  );
}
