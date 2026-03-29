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

  const MAX_RETRIES = 3;
  let attempt = 0;

  while (attempt < MAX_RETRIES) {
    try {
      const timestamp = new Date().toISOString();
      const url = SHEETS_WEBHOOK_URL as string;
      const bodyData = JSON.stringify({ email, timestamp, source });

      // Let Node's native fetch automatically follow the 302 redirect from Google Apps Script.
      // It will POST the data, follow the 302 Location header, switch to a GET request,
      // and natively return the final execution contents (status 200).
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: bodyData,
        redirect: "follow",
      });

      if (!response.ok) {
        throw new Error(`Google Sheets Webhook Failed: ${response.status} ${response.statusText}`);
      }

      // CRITICAL: Google Apps Script returns 200 OK even when the script crashes internally.
      // It returns an HTML error page instead of JSON. We must detect this explicitly.
      const contentType = response.headers.get("content-type") ?? "";
      const responseText = await response.text();

      if (!contentType.includes("application/json")) {
        // Google returned HTML — this is a script-level error (e.g. getActiveSpreadsheet() null)
        // Extract the error message from the HTML for better logging
        const errorMatch = responseText.match(/<div[^>]*>([^<]*(?:Error|TypeError|Exception)[^<]*)<\/div>/i);
        const scriptError = errorMatch ? errorMatch[1].replace(/&#39;/g, "'").replace(/&quot;/g, '"') : "Unknown Apps Script error";
        throw new Error(`Google Apps Script error (returned HTML instead of JSON): ${scriptError}`);
      }

      const responseJson = JSON.parse(responseText);
      if (responseJson.status !== "ok") {
        throw new Error(`Google Apps Script returned error: ${responseJson.message ?? JSON.stringify(responseJson)}`);
      }

      return true;

    } catch (error) {
      attempt++;
      logger.error({ email, error, attempt }, "Failed attempt to add to Google Sheets waitlist");
      
      if (attempt >= MAX_RETRIES) {
        throw new AppError("SHEET_INSERT_FAILED", "Failed to register user to waitlist DB completely.", 500, { cause: error });
      }
      
      // Exponential backoff: 1s, 2s, 4s...
      await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt - 1) * 1000));
    }
  }

  return false;
}
