/**
 * LUMIQ WAITLIST - Google Apps Script
 * 
 * SETUP INSTRUCTIONS:
 * 1. Open your Google Sheet that stores waitlist data
 * 2. From the URL: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit
 *    Copy the long ID string between /d/ and /edit
 * 3. Paste it below as the SHEET_ID value
 * 4. Make sure a sheet tab named "Waitlist" exists inside the spreadsheet
 * 5. Save the script, then click Deploy > Manage Deployments
 * 6. Click the pencil/edit icon on your deployment, set version to "New version", click Deploy
 */

// ✅ REPLACE THIS with your actual Google Sheet ID from the URL
const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE';

function doPost(e) {
  try {
    // ✅ FIXED: Use openById() instead of getActiveSpreadsheet()
    // getActiveSpreadsheet() returns null in standalone web app deployments
    const sheet = SpreadsheetApp
      .openById(SHEET_ID)
      .getSheetByName("Waitlist");

    if (!sheet) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "error", message: "Sheet tab 'Waitlist' not found" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const data = JSON.parse(e.postData.contents);

    // Validate required fields
    if (!data.email) {
      return ContentService
        .createTextOutput(JSON.stringify({ status: "error", message: "Missing email" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    sheet.appendRow([
      data.email,
      data.timestamp || new Date().toISOString(),
      data.source || "unknown",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: doGet for idempotency check (findByEmail support)
function doGet(e) {
  try {
    const action = e.parameter.action;
    const email = e.parameter.email;

    if (action === 'checkEmail' && email) {
      const sheet = SpreadsheetApp
        .openById(SHEET_ID)
        .getSheetByName("Waitlist");

      if (!sheet) {
        return ContentService
          .createTextOutput(JSON.stringify({ exists: false }))
          .setMimeType(ContentService.MimeType.JSON);
      }

      const data = sheet.getDataRange().getValues();
      const exists = data.some(row => row[0] === email);

      return ContentService
        .createTextOutput(JSON.stringify({ exists }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ exists: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
