import { logger } from "@/lib/logger";
import { findByEmail, addToWaitlist } from "@/ports/sheets.port";
import { sendWaitlistConfirmation } from "@/ports/email.port";

export interface WaitlistResult {
  success: boolean;
  alreadyRegistered?: boolean;
}

export async function registerWaitlist(email: string, source: string, requestId: string): Promise<WaitlistResult> {
  logger.info({ email, source, requestId }, "Processing waitlist registration");
  
  // 1. Check Idempotency
  const exists = await findByEmail(email);
  if (exists) {
    logger.info({ email, requestId }, "Email already exists in waitlist, idempotency hit.");
    return { success: true, alreadyRegistered: true };
  }

  // 2. Add to Google Sheets
  await addToWaitlist(email, source);
  logger.info({ email, requestId }, "Successfully added email to sheets DB");
  
  // 3. Send Confirmation Email via Resend (non-fatal — user is registered regardless)
  try {
    await sendWaitlistConfirmation(email);
    logger.info({ email, requestId }, "Successfully dispatched confirmation email");
  } catch (emailError) {
    // Email failure must NOT fail the registration. Log and continue.
    logger.error({ email, requestId, error: emailError }, "Confirmation email failed — user still registered");
  }

  return { success: true };
}
