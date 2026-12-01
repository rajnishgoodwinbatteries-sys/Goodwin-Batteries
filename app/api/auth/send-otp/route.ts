import { NextResponse } from "next/server";
import { generateAndSaveOtp } from "@/lib/otp-store";

interface SmsResult {
  sent: boolean;
  provider?: string;
  error?: string;
}

/**
 * Attempts real SMS delivery using whichever SMS provider is configured
 * in Vercel Environment Variables:
 *  1. FAST2SMS_API_KEY
 *  2. TWOFACTOR_API_KEY
 *  3. MSG91_AUTH_KEY + MSG91_TEMPLATE_ID
 *  4. TWILIO_ACCOUNT_SID + TWILIO_AUTH_TOKEN + TWILIO_FROM_NUMBER
 */
async function sendSmsOtp(cleanPhone: string, otp: string): Promise<SmsResult> {
  // 1. Fast2SMS (India OTP Route)
  const fast2smsKey = process.env.FAST2SMS_API_KEY;
  if (fast2smsKey) {
    try {
      const res = await fetch("https://www.fast2sms.com/dev/bulkV2", {
        method: "POST",
        headers: {
          authorization: fast2smsKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          route: "otp",
          variables_values: otp,
          numbers: cleanPhone,
        }),
      });
      const data = await res.json();
      if (res.ok && data?.return === true) {
        return { sent: true, provider: "fast2sms" };
      }
      return { sent: false, provider: "fast2sms", error: data?.message || "Fast2SMS error" };
    } catch (err) {
      return { sent: false, provider: "fast2sms", error: String(err) };
    }
  }

  // 2. 2Factor.in (India Transactional OTP)
  const twoFactorKey = process.env.TWOFACTOR_API_KEY;
  if (twoFactorKey) {
    try {
      const template = process.env.TWOFACTOR_TEMPLATE_NAME || "";
      const url = template
        ? `https://2factor.in/API/V1/${twoFactorKey}/SMS/+91${cleanPhone}/${otp}/${encodeURIComponent(template)}`
        : `https://2factor.in/API/V1/${twoFactorKey}/SMS/+91${cleanPhone}/${otp}`;
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok && data?.Status === "Success") {
        return { sent: true, provider: "2factor" };
      }
      return { sent: false, provider: "2factor", error: data?.Details || "2Factor error" };
    } catch (err) {
      return { sent: false, provider: "2factor", error: String(err) };
    }
  }

  // 3. MSG91 (India DLT OTP API)
  const msg91Key = process.env.MSG91_AUTH_KEY;
  const msg91Template = process.env.MSG91_TEMPLATE_ID;
  if (msg91Key && msg91Template) {
    try {
      const url = `https://control.msg91.com/api/v5/otp?template_id=${encodeURIComponent(msg91Template)}&mobile=91${cleanPhone}&otp=${otp}`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          authkey: msg91Key,
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      if (res.ok && data?.type === "success") {
        return { sent: true, provider: "msg91" };
      }
      return { sent: false, provider: "msg91", error: data?.message || "MSG91 error" };
    } catch (err) {
      return { sent: false, provider: "msg91", error: String(err) };
    }
  }

  // 4. Twilio SMS
  const twilioSid = process.env.TWILIO_ACCOUNT_SID;
  const twilioToken = process.env.TWILIO_AUTH_TOKEN;
  const twilioFrom = process.env.TWILIO_FROM_NUMBER;
  if (twilioSid && twilioToken && twilioFrom) {
    try {
      const auth = Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64");
      const params = new URLSearchParams({
        To: `+91${cleanPhone}`,
        From: twilioFrom,
        Body: `Your Goodwin Batteries verification OTP is ${otp}. Valid for 5 minutes.`,
      });
      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${auth}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: params.toString(),
        }
      );
      if (res.ok) {
        return { sent: true, provider: "twilio" };
      }
      const data = await res.json();
      return { sent: false, provider: "twilio", error: data?.message || "Twilio error" };
    } catch (err) {
      return { sent: false, provider: "twilio", error: String(err) };
    }
  }

  // No SMS provider configured in environment
  return { sent: false };
}

export async function POST(req: Request) {
  try {
    const { phone } = await req.json();
    const cleanPhone = String(phone || "").replace(/\D/g, "").slice(-10);

    if (cleanPhone.length !== 10) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const { otp, expiresAt, challengeToken } = generateAndSaveOtp(cleanPhone);

    // Attempt real SMS delivery if a provider is configured
    const smsResult = await sendSmsOtp(cleanPhone, otp);

    if (smsResult.provider && !smsResult.sent) {
      console.error(`[Goodwin Auth] SMS provider ${smsResult.provider} failed:`, smsResult.error);
    }

    const hasConfiguredSmsGateway = Boolean(smsResult.provider);
    const deliveredViaSms = smsResult.sent;

    // Only expose on-screen fallback OTP if NO external SMS provider succeeded
    // (Prevents stranding customers before SMS API keys are configured in Vercel)
    const shouldShowInstantOtp =
      !deliveredViaSms && (!hasConfiguredSmsGateway || process.env.NODE_ENV !== "production");

    const response = NextResponse.json({
      success: true,
      deliveryMode: deliveredViaSms ? "sms" : "instant",
      provider: smsResult.provider || "instant-verify",
      message: deliveredViaSms
        ? `OTP sent via SMS to +91 ${cleanPhone}`
        : `Instant verification code ready for +91 ${cleanPhone}`,
      expiresAt,
      challengeToken,
      ...(shouldShowInstantOtp ? { deliveredOtp: otp } : {}),
    });

    // Set secure HttpOnly challenge cookie
    response.cookies.set("goodwin_otp_challenge", challengeToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 300, // 5 minutes
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Error in send-otp route:", error);
    return NextResponse.json(
      { error: "Failed to send OTP. Please try again." },
      { status: 500 }
    );
  }
}
