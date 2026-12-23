export const B2B_WHATSAPP_NUMBER = "919667724411";
export const B2B_WHATSAPP_DISPLAY = "+91 9667724411";
export const B2B_CONTACT_NAME = "Abhishek Bhaiya";

export type B2BEnquiryType =
  | "bulk_pricing"
  | "dealer"
  | "distributor"
  | "wholesaler"
  | "institutional"
  | "catalogue"
  | "moq"
  | "location";

const BASE_PREFILL_MESSAGE = `Hello Goodwin Batteries Team,

I am interested in becoming a Dealer / Distributor or purchasing batteries in bulk.

Please share the following details:

Name:
Business / Firm Name:
City:
State:
Business Type:
Interested Product Category:
Estimated Order Quantity:

I would like to know the available product categories, MOQ, wholesale pricing and dealership/distributorship requirements.

Please contact me regarding the business opportunity.

Thank you.`;

export function buildB2BWhatsAppMessage(
  enquiryType: B2BEnquiryType = "bulk_pricing",
  options?: { category?: string; businessType?: string }
): string {
  if (enquiryType === "bulk_pricing" && !options?.category && !options?.businessType) {
    return BASE_PREFILL_MESSAGE;
  }

  const businessLabelMap: Record<B2BEnquiryType, string> = {
    bulk_pricing: "Dealer / Distributor / Bulk Buyer",
    dealer: "Retail Battery Dealer",
    distributor: "Battery Distributor",
    wholesaler: "Wholesale Battery Trader",
    institutional: "Institutional / Fleet Buyer",
    catalogue: "Dealer / Wholesale Buyer (Product Catalogue)",
    moq: "Bulk Order / MOQ Enquiry",
    location: "Regional Dealer / Distributor Enquiry",
  };

  const introMap: Record<B2BEnquiryType, string> = {
    bulk_pricing:
      "I am interested in becoming a Dealer / Distributor or purchasing batteries in bulk.",
    dealer: "I am interested in becoming an authorized Goodwin Batteries Dealer.",
    distributor:
      "I am interested in exploring Goodwin Batteries Distributorship opportunities for my region.",
    wholesaler:
      "I am a wholesale battery trader interested in bulk purchase pricing and supply.",
    institutional:
      "I am enquiring regarding institutional / fleet bulk battery procurement requirements.",
    catalogue: options?.category
      ? `I would like to request the product catalogue and wholesale pricing for ${options.category}.`
      : "I would like to request the Goodwin Batteries product catalogue and wholesale pricing.",
    moq: "I would like to discuss Minimum Order Quantity (MOQ), product availability, and bulk pricing.",
    location:
      "I would like to enquire about Goodwin Batteries dealership / distribution availability in my city and state.",
  };

  const bType = options?.businessType || businessLabelMap[enquiryType];
  const categoryLine = options?.category || "";

  return `Hello Goodwin Batteries Team,

${introMap[enquiryType]}

Please share the following details:

Name:
Business / Firm Name:
City:
State:
Business Type: ${bType}
Interested Product Category: ${categoryLine}
Estimated Order Quantity:

I would like to know the available product categories, MOQ, wholesale pricing and dealership/distributorship requirements.

Please contact me regarding the business opportunity.

Thank you.`;
}

export function buildB2BWhatsAppUrl(
  enquiryType: B2BEnquiryType = "bulk_pricing",
  options?: { category?: string; businessType?: string }
): string {
  const message = buildB2BWhatsAppMessage(enquiryType, options);
  return `https://wa.me/${B2B_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildSubmittedFormWhatsAppUrl(fields: {
  name: string;
  firmName: string;
  mobile: string;
  city: string;
  state: string;
  businessType: string;
  category: string;
  monthlyRequirement: string;
  message: string;
  enquiryId?: string;
}): string {
  const text = `Hello Goodwin Batteries Team,

I have submitted a B2B business enquiry${fields.enquiryId ? ` (Ref: ${fields.enquiryId})` : ""}.

Name: ${fields.name}
Business / Firm Name: ${fields.firmName}
Mobile: ${fields.mobile}
City: ${fields.city}
State: ${fields.state}
Business Type: ${fields.businessType}
Interested Product Category: ${fields.category}
Estimated Monthly Requirement: ${fields.monthlyRequirement || "To be discussed"}
Additional Message: ${fields.message || "Please share wholesale pricing & MOQ details."}

Please contact me regarding this business opportunity.

Thank you.`;

  return `https://wa.me/${B2B_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
