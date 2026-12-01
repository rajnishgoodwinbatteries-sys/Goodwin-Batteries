import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customer_name,
      phone,
      email,
      city,
      pincode,
      vehicle_type,
      brand,
      model,
      variant,
      fuel,
      year,
      recommended_product_id,
      recommended_product_name,
      source = "battery-finder",
    } = body || {};

    const cleanPhone = String(phone || "").replace(/\D/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const enquiryId = `GW-BF-${Date.now().toString().slice(-6)}`;
    let persisted = false;

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);

      // 1. Attempt insert into battery_finder_leads
      const { error: leadErr } = await supabase.from("battery_finder_leads").insert({
        enquiry_id: enquiryId,
        customer_name: (customer_name || "Battery Finder Customer").trim(),
        phone: cleanPhone,
        email: email ? String(email).trim() : null,
        brand: brand || vehicle_type || "Unknown",
        model: model || "Not Specified",
        variant: variant || "Standard",
        fuel: fuel || null,
        year: year ? String(year) : null,
        recommended_product_id: recommended_product_id || null,
      });

      if (!leadErr) {
        persisted = true;
      } else {
        // 2. Fallback to enquiries table so no lead is ever lost
        const message = [
          `Source: ${source}`,
          `Vehicle: ${[brand, model, variant, fuel, year].filter(Boolean).join(" • ")}`,
          city ? `City: ${city}` : null,
          pincode ? `Pincode: ${pincode}` : null,
          recommended_product_name
            ? `Recommended Battery: ${recommended_product_name}`
            : "Status: Custom Fitment Verification Requested",
        ]
          .filter(Boolean)
          .join(" | ");

        const { error: enqErr } = await supabase.from("enquiries").insert({
          id: enquiryId,
          name: (customer_name || "Battery Finder Customer").trim(),
          phone: cleanPhone,
          email: email ? String(email).trim() : "",
          city: city ? String(city).trim() : "",
          subject: `Battery Finder Lead: ${brand || ""} ${model || ""}`.trim(),
          message,
          status: "New",
        });

        if (!enqErr) {
          persisted = true;
        }
      }
    }

    return NextResponse.json({
      success: true,
      enquiryId,
      persisted,
      message: "Callback request confirmed. Our fitment specialist will call you shortly.",
    });
  } catch (error) {
    console.error("Battery finder lead API error:", error);
    return NextResponse.json(
      { error: "Unable to submit request right now. Please try WhatsApp support." },
      { status: 500 }
    );
  }
}
