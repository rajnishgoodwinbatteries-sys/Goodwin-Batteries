"use client";

import { B2B_WHATSAPP_DISPLAY, B2BEnquiryType } from "./b2b-whatsapp";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type B2BButtonLocation =
  | "hero_section"
  | "partner_types_section"
  | "product_section"
  | "dealer_section"
  | "distributor_section"
  | "moq_section"
  | "pan_india_section"
  | "enquiry_form"
  | "footer_cta"
  | "sticky_floating_button"
  | "mobile_sticky_cta";

function getCampaignSource(): string {
  if (typeof window === "undefined") return "direct";
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");
    const utmMedium = params.get("utm_medium");
    const gclid = params.get("gclid");
    if (utmSource) return utmMedium ? `${utmSource}/${utmMedium}` : utmSource;
    if (gclid) return "google_ads";
    if (document.referrer) {
      return new URL(document.referrer).hostname;
    }
  } catch {
    // ignore URL parsing errors
  }
  return "direct";
}

const B2B_GA4_MEASUREMENT_ID = "G-98BTTNPFX0";

/**
 * Fires a single analytics event cleanly to B2B GA4 (G-98BTTNPFX0) via gtag
 * and exposes the custom event on GTM's dataLayer (GTM-MJZ83RX4) without
 * firing duplicate GA4 hits.
 */
function dispatchEvent(eventName: string, params: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  const payload = {
    page_location: window.location.href,
    page_path: window.location.pathname,
    campaign_source: getCampaignSource(),
    ...params,
  };

  // Send directly to B2B GA4 property (linked to AW-18111344047)
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, {
      ...payload,
      send_to: B2B_GA4_MEASUREMENT_ID,
    });
  }

  // Push structured custom event for GTM-MJZ83RX4 triggers (Google Ads / custom tags)
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...payload,
    });
  }
}

export function trackWhatsAppClick(options: {
  buttonLocation: B2BButtonLocation;
  enquiryType: B2BEnquiryType;
  category?: string;
}) {
  const baseParams = {
    button_location: options.buttonLocation,
    enquiry_type: options.enquiryType,
    destination_number: B2B_WHATSAPP_DISPLAY,
    ...(options.category ? { product_category: options.category } : {}),
  };

  // Primary WhatsApp click intent event
  dispatchEvent("whatsapp_click", baseParams);

  // Specific secondary intent event mapped to business goal
  if (options.enquiryType === "dealer") {
    dispatchEvent("dealer_enquiry_click", baseParams);
  } else if (options.enquiryType === "distributor") {
    dispatchEvent("distributor_enquiry_click", baseParams);
  } else if (
    options.enquiryType === "bulk_pricing" ||
    options.enquiryType === "moq" ||
    options.enquiryType === "wholesaler" ||
    options.enquiryType === "institutional"
  ) {
    dispatchEvent("bulk_pricing_enquiry_click", baseParams);
  }
}

export function trackProductCategoryClick(categoryName: string, buttonLocation: B2BButtonLocation = "product_section") {
  dispatchEvent("b2b_product_category_click", {
    button_location: buttonLocation,
    product_category: categoryName,
    enquiry_type: "catalogue",
    destination_number: B2B_WHATSAPP_DISPLAY,
  });
}

export function trackB2BFormSubmit(details: {
  businessType: string;
  category: string;
  state: string;
  city: string;
}) {
  dispatchEvent("b2b_enquiry_submit", {
    button_location: "enquiry_form",
    business_type: details.businessType,
    product_category: details.category,
    enquiry_state: details.state,
    enquiry_city: details.city,
  });
}
