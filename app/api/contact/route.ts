import { NextRequest, NextResponse } from "next/server";
import { validateContactForm } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    const rateLimitResult = rateLimit(`contact_${ip}`, 5, 60000); // 5 contact submissions per minute

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many messages sent. Please wait a minute before submitting again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const validation = validateContactForm(body);

    if (!validation.isValid) {
      return NextResponse.json(
        {
          success: false,
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    // In production, dispatch email / webhook / ticket
    // Log sanitized inquiry for server audit
    console.log(`[Contact Form Received] From: ${body.name} <${body.email}> Subject: ${body.subject}`);

    return NextResponse.json({
      success: true,
      message:
        "Thank you for contacting us. Your message has been received. Please note that physical courier delivery queries must be directed to official TCS Express support centres.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing your message.",
      },
      { status: 500 }
    );
  }
}
