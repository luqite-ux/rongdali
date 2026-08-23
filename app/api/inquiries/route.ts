import { NextResponse } from "next/server";
import { InquiryInput, submitInquiry } from "@/lib/inquiry";
import { createSupabaseCaptchaContextFromEnv, verifyCaptchaSubmission } from "@/lib/inquiry-captcha";

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const captchaSecret = process.env.CAPTCHA_SECRET?.trim();
  if (!captchaSecret) {
    return NextResponse.json({ message: "Verification service is temporarily unavailable." }, { status: 503 });
  }
  try {
    const context = createSupabaseCaptchaContextFromEnv();
    const captcha = await verifyCaptchaSubmission({
      secret: captchaSecret,
      ...context,
      scope: String(json?.captchaScope ?? ""),
      token: String(json?.captchaToken ?? ""),
      answer: String(json?.captchaAnswer ?? ""),
    });
    if (!captcha.ok) {
      return NextResponse.json({ message: "The verification code is incorrect or expired. Please try again." }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ message: "Verification service is temporarily unavailable." }, { status: 503 });
  }
  const parsed = InquiryInput.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ message: "Please complete all required inquiry fields." }, { status: 400 });
  }

  const result = await submitInquiry(parsed.data);
  return NextResponse.json({ message: result.message }, { status: result.status });
}
