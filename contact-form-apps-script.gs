/**
 * Portfolio contact form -> Google Sheet
 * 1. Create a new Google Sheet, open Extensions > Apps Script, and paste this code.
 * 2. Deploy > New deployment > Web app
 *      Execute as: Me
 *      Who has access: Anyone
 * 3. Copy the Web app URL and paste it into SITE.contactEndpoint in index.html.
 */
function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName('Messages') || ss.insertSheet('Messages');
  if (sh.getLastRow() === 0) sh.appendRow(['Timestamp', 'Name', 'Email', 'Message']);
  const p = e.parameter || {};
  sh.appendRow([new Date(), p.name || '', p.email || '', p.message || '']);

  // Optional: email alert for every new message
  // MailApp.sendEmail(Session.getActiveUser().getEmail(), 'New portfolio message from ' + p.name, p.message + '\n\n' + p.email);

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
