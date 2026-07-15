/**
 * Bind this script to the target Google Sheet, then deploy as a Web app.
 * Execute as: Me. Who has access: Anyone. Copy the deployment /exec URL to .env.local.
 */
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([new Date(), data.name, data.phone, data.whatsapp, data.email, data.institution, data.department, data.year, data.district, data.program, data.language]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
