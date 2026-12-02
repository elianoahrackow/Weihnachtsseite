// Google Apps Script: speichert die Sterne-Bewertungen in einer Google-Tabelle.
// Einrichtung steht in README.md.
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var sterne = Math.max(1, Math.min(5, parseInt(d.sterne, 10) || 0));
  var blatt = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (blatt.getLastRow() === 0) blatt.appendRow(["Zeit", "Vinaigrette", "Sterne", "Name"]);
  blatt.appendRow([new Date(), String(d.vinaigrette).slice(0, 40), sterne, String(d.name || "").slice(0, 40)]);
  return ContentService.createTextOutput("ok");
}
