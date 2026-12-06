import { NextRequest, NextResponse } from "next/server";
import { getActiveProviderNames, getTrackingProvider, trackShipment } from "@/lib/tracking/tracking-provider";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  const provider = getTrackingProvider();
  const activeProviders = getActiveProviderNames();
  return NextResponse.json(
    {
      success: true,
      provider: provider.name,
      activeProviders,
      isDemoMode: provider.isMock,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    }
  );
}

export async function POST(request: NextRequest) {
  try {
    // 1. Identify client for rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    const rateLimitResult = rateLimit(`track_${ip}`, 30, 60000); // 30 requests per minute

    const headers: Record<string, string> = {
      "X-RateLimit-Limit": rateLimitResult.limit.toString(),
      "X-RateLimit-Remaining": rateLimitResult.remaining.toString(),
      "X-RateLimit-Reset": rateLimitResult.reset.toString(),
      "Content-Type": "application/json",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    };

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "RATE_LIMIT_EXCEEDED",
            message: `Too many tracking requests. Please slow down and try again in ${rateLimitResult.reset} seconds.`,
          },
          meta: {
            provider: "RateLimiter",
            isDemoMode: false,
            timestamp: new Date().toISOString(),
            disclaimer: "Independent tracking information portal.",
          },
        },
        { status: 429, headers }
      );
    }

    // 2. Parse request body safely
    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_JSON",
            message: "Malformed JSON payload provided.",
          },
          meta: {
            provider: "API",
            isDemoMode: false,
            timestamp: new Date().toISOString(),
            disclaimer: "Independent tracking information portal.",
          },
        },
        { status: 400, headers }
      );
    }

    const { cnNumber } = body || {};

    if (!cnNumber) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "MISSING_CN_NUMBER",
            message: "Consignment number (cnNumber) is required in the request body.",
          },
          meta: {
            provider: "API",
            isDemoMode: false,
            timestamp: new Date().toISOString(),
            disclaimer: "Independent tracking information portal.",
          },
        },
        { status: 400, headers }
      );
    }

    // 3. Delegate to server-side tracking provider
    const result = await trackShipment(cnNumber);

    const httpStatus = result.success
      ? 200
      : result.error?.code === "INVALID_INPUT"
      ? 400
      : result.error?.code === "SHIPMENT_NOT_FOUND"
      ? 404
      : 200; // Return 200 with structured error object for friendly UI rendering

    return NextResponse.json(result, { status: httpStatus, headers });
  } catch (err: unknown) {
    console.error("[Track API Error]:", err);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "INTERNAL_SERVER_ERROR",
          message: "An unexpected server error occurred while processing the tracking request.",
        },
        meta: {
          provider: "API",
          isDemoMode: false,
          timestamp: new Date().toISOString(),
          disclaimer: "Independent tracking information portal.",
        },
      },
      { status: 500 }
    );
  }
}
