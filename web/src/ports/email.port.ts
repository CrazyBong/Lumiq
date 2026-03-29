import { Resend } from "resend";
import { logger } from "@/lib/logger";
import { AppError } from "@/core/errors/AppError";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWaitlistConfirmation(email: string): Promise<boolean> {
  try {
    const { error: resendError } = await resend.emails.send({
      from: "Lumiq <hello@lumiq.ai>",
      to: email,
      subject: "you're on the list ✦",
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 24px; background: #0a0a0a; color: #fff; border-radius: 12px;">
          <h1 style="font-size: 24px; margin-bottom: 8px;">you're in. 🎉</h1>
          <p style="color: #aaa; line-height: 1.6;">
            hey — thanks for joining the Lumiq waitlist. you're early, which means
            you'll be among the first to get access to <strong style="color: #fff">Varunastra</strong>
            and whatever we ship next.
          </p>
          <p style="color: #aaa; line-height: 1.6;">
            we'll be in touch soon. in the meantime, follow along on 
            <a href="https://twitter.com/lumiqai" style="color: #5eead4">Twitter</a>.
          </p>
          <p style="color: #555; font-size: 12px; margin-top: 32px;">
            — the lumiq team (just two founders, but we move fast)
          </p>
        </div>
      `,
    });

    if (resendError) {
       logger.error({ email, resendError }, "Resend API returned an error (likely unverified domain or invalid API key)");
       throw new Error(`Resend API Error: ${resendError.message}`);
    }
    
    return true;
  } catch (error) {
    logger.error({ email, error }, "Failed to send Resend confirmation email");
    throw new AppError("EMAIL_DISPATCH_FAILED", "Failed to dispatch confirmation email.", 500, { cause: error });
  }
}
