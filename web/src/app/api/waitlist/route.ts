import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "crypto";
import { registerWaitlist } from "@/services/waitlist.service";
import { logger } from "@/lib/logger";
import { AppError } from "@/core/errors/AppError";

const WaitlistSchema = z.object({
  email: z.string().email("Invalid email format"),
}).strict();

export async function POST(req: NextRequest) {
  const requestId = crypto.randomUUID();

  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: { code: "INVALID_INPUT", message: "Request body must be valid JSON." } },
        { status: 400, headers: { "X-Request-Id": requestId } }
      );
    }

    const result = WaitlistSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: { code: "INVALID_INPUT", message: result.error.issues[0].message } },
        { status: 422, headers: { "X-Request-Id": requestId } }
      );
    }

    const { email } = result.data;
    const serviceResult = await registerWaitlist(email, "lumiq_homepage", requestId);

    if (serviceResult.alreadyRegistered) {
      return NextResponse.json(
        { success: true, alreadyRegistered: true },
        { headers: { "X-Request-Id": requestId } }
      );
    }

    return NextResponse.json({ success: true }, { headers: { "X-Request-Id": requestId } });

  } catch (error) {
    logger.error({ error, requestId }, "Waitlist API Error");

    if (error instanceof AppError) {
      return NextResponse.json(
        { success: false, error: { code: error.code, message: error.message } },
        { status: error.statusCode, headers: { "X-Request-Id": requestId } }
      );
    }

    return NextResponse.json(
      { success: false, error: { code: "INTERNAL_ERROR", message: "Failed to process request." } },
      { status: 500, headers: { "X-Request-Id": requestId } }
    );
  }
}
