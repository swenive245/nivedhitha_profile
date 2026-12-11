/**
 * ============================================================================
 * VECTARISE ANALYTICS — GOOGLE APPS SCRIPT CONTACT FORM WEB APP
 * ============================================================================
 * Deploy this script under vectariseanalytics@gmail.com at https://script.google.com
 * (or bound to a Google Sheet via Extensions -> Apps Script) to receive enquiries
 * directly via Gmail and optionally log leads to Google Sheets.
 *
 * Deployment settings:
 *   Deploy -> New deployment -> Type: Web app
 *   Execute as: Me (vectariseanalytics@gmail.com)
 *   Who has access: Anyone
 *
 * Copy the resulting Web App URL (ending in /exec) into:
 *   VITE_FORM_PROVIDER=apps_script
 *   VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ID/exec
 * ============================================================================
 */

var RECIPIENT_EMAIL = 'vectariseanalytics@gmail.com';
var BRAND_NAME = 'Vectarise Analytics';
// Optional: paste a Google Sheet ID here to log enquiries into an "Enquiries" tab.
// Leave empty "" if you only want email notifications (or bind script directly to a Sheet).
var SPREADSHEET_ID = '';
var SHEET_TAB_NAME = 'Enquiries';

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: BRAND_NAME + ' Contact Form Endpoint',
  });
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '';
    var data = raw ? JSON.parse(raw) : (e && e.parameter ? e.parameter : {});

    // Silent drop if hidden honeypot field is filled by automated bots
    if (data.honeypot && String(data.honeypot).trim().length > 0) {
      return jsonResponse({ ok: true });
    }

    var name = String(data.name || '').trim();
    var email = String(data.email || '').trim();
    var phone = String(data.phone || '').trim();
    var service = String(data.service || 'General Enquiry').trim();
    var website = String(data.website || 'Not provided').trim();
    var budget = String(data.budget || 'Not specified').trim();
    var message = String(data.message || '').trim();

    if (!name || !email || !phone || !message) {
      return jsonResponse({
        ok: false,
        error: 'Missing required enquiry fields (name, email, phone, message).',
      });
    }

    var subject = '[' + BRAND_NAME + '] New Enquiry (' + service + ') — ' + name;
    var emailBody = [
      'You received a new website enquiry from ' + BRAND_NAME + ':',
      '',
      'Name: ' + name,
      'Business Email: ' + email,
      'Phone / WhatsApp: ' + phone,
      'Enquiry Category: ' + service,
      'Company Website: ' + website,
      'Project Budget: ' + budget,
      '',
      'Project Details:',
      message,
      '',
      'Submitted at: ' + new Date().toISOString(),
    ].join('\n');

    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: subject,
      body: emailBody,
    });

    logToSheetIfConfigured([
      new Date(),
      name,
      email,
      phone,
      service,
      website,
      budget,
      message,
    ]);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : 'Unable to process enquiry.',
    });
  }
}

function logToSheetIfConfigured(rowValues) {
  var ss = null;
  if (SPREADSHEET_ID) {
    ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  } else {
    try {
      ss = SpreadsheetApp.getActiveSpreadsheet();
    } catch (e) {
      ss = null;
    }
  }

  if (!ss) return;

  var sheet = ss.getSheetByName(SHEET_TAB_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_TAB_NAME);
    sheet.appendRow([
      'Timestamp',
      'Name',
      'Email',
      'Phone / WhatsApp',
      'Enquiry Category',
      'Website',
      'Budget',
      'Project Details',
    ]);
  }
  sheet.appendRow(rowValues);
}
