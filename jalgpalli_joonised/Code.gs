// Google Apps Script – seo see skript enda Google'i tabeliga.
// Tabeli esimesel real peavad olema veerupäised:
// nimi | number | varavad | assistid | kiirus | varv

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

  if (e.parameter.action === "add") {
    sheet.appendRow([
      e.parameter.nimi,
      Number(e.parameter.number),
      Number(e.parameter.varavad),
      Number(e.parameter.assistid),
      Number(e.parameter.kiirus),
      e.parameter.varv || "#176b43"
    ]);
  }

  const values = sheet.getDataRange().getValues();
  const mangijad = values.slice(1).filter(rida => rida[0] !== "").map(rida => ({
    nimi: String(rida[0]),
    number: Number(rida[1]),
    varavad: Number(rida[2]),
    assistid: Number(rida[3]),
    kiirus: Number(rida[4]),
    varv: String(rida[5] || "#176b43")
  }));

  return ContentService
    .createTextOutput(JSON.stringify(mangijad))
    .setMimeType(ContentService.MimeType.JSON);
}
