import { logger } from "@/lib/logger";
import { AppError } from "@/core/errors/AppError";

const SHEETS_WEBHOOK_URL = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

export async function findByEmail(email: string): Promise<boolean> {
  // To avoid changing the original Google Apps Script, we perform the uniqueness check 
  // Either via a new endpoint in the Google Script, or, given the current snippet is just a basic `doPost` appendRow, 
  // We can't robustly `findByEmail` unless the Apps Script supports GET.
  // Assuming a full implementation, we'd GET the webhook with an email param. 
  // For now, if the webhook doesn't support reading, we will simulate the idempotency interface 
  // or instruct the user to update their Apps script to support reading.

  // NOTE: Given the Apps script provided in PRD only has `doPost`, let's do a mock return false 
  // if not implemented, but ideally we'd fetch from it. 
  // To strictly meet the user's idempotency requirement: "check if the email already exists in Sheets"
  
  if (!SHEETS_WEBHOOK_URL) {
    logger.warn('SHEETS_WEBHOOK_URL is not set; skipping findByEmail check');
    return false;
  }

  try {
    const res = await fetch(`${SHEETS_WEBHOOK_URL}?action=checkEmail&email=${encodeURIComponent(email)}`, {
      method: "GET",
    });

    if (!res.ok) {
       logger.warn({ status: res.status }, 'Google Sheets returned non-200 for findByEmail');
       return false; // Degradation: assume it doesn't exist so we still add it
    }
    
    // Check if the response is actually JSON before parsing (Apps Script returns HTML if doGet is missing)
    const contentType = res.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      const responseData = await res.json();
      return !!responseData.exists; 
    } else {
      logger.warn('Google Sheets missing doGet JSON support; bypassing idempotency check.');
      return false;
    }

  } catch (error) {
    logger.error({ email, error }, "Failed to check idempotency against Google Sheets");
    // Soft degradation: return false, proceed with creation. It's better than failing the request entirely
    return false;
  }
}

export async function addToWaitlist(email: string, source: string): Promise<boolean> {
  if (!SHEETS_WEBHOOK_URL) {
    logger.warn('SHEETS_WEBHOOK_URL is not set; returning true for development');
    return true;
  }

  try {
    const timestamp = new Date().toISOString();
    
    const response = await fetch(SHEETS_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, timestamp, source }),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets Webhook Failed: ${response.statusText}`);
    }

    return true;
  } catch (error) {
    logger.error({ email, error }, "Failed to add to Google Sheets waitlist");
    throw new AppError("SHEET_INSERT_FAILED", "Failed to register user to waitlist DB", 500, { cause: error });
  }
}
