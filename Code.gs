const SPREADSHEET_ID = '1TaawwPFPgClgkKZsEQK2dFgn-fGBATEgsDLO1VwJVwE';
const TARGET_GID = 200801881;

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Dashboard Smart Farmer เขต 5')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getSheetDataByGid() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const targetSheet = ss.getSheets().find(sheet => sheet.getSheetId() === TARGET_GID);

  if (!targetSheet) {
    throw new Error('ไม่พบชีตที่มี gid = ' + TARGET_GID);
  }

  const values = targetSheet.getDataRange().getDisplayValues();
  if (!values || values.length < 2) {
    return { sheetName: targetSheet.getName(), headers: [], rows: [] };
  }

  const headers = values[0].map(h => String(h).trim());
  const rows = values.slice(1)
    .filter(row => row.some(cell => String(cell).trim() !== ''))
    .map(row => {
      const obj = {};
      headers.forEach((header, idx) => {
        obj[header || ('col_' + idx)] = row[idx] !== undefined ? row[idx] : '';
      });
      return obj;
    });

  return {
    sheetName: targetSheet.getName(),
    headers: headers,
    rows: rows
  };
}
