// Peti cadangan Mini Game. Pasang dalam Google Sheet BARU, bukan Sheet Battle.
// 1. Sheet baru > Extensions > Apps Script, padam kod asal, tampal semua ni, Save
// 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone
// 3. Salin link yang berakhir dengan /exec, dan letak dalam SARAN_URL di index.html
var JENIS = ['Idea baru', 'Ada masalah', 'Lain-lain'], HAD = 5000;

function doPost(e) {
  var kunci = LockService.getScriptLock();
  try {
    kunci.waitLock(10000);
    var d = JSON.parse(e.postData.contents), teks = bersih(d.t, 500);
    if (teks.length < 5) return jawab({ ok: false, ralat: 'kosong' });
    var buku = SpreadsheetApp.getActiveSpreadsheet(), s = buku.getSheetByName('Cadangan');
    if (!s) { s = buku.insertSheet('Cadangan'); s.appendRow(['Masa', 'Jenis', 'Cadangan', 'Nama', 'Versi', 'Status']); s.setFrozenRows(1); }
    if (s.getLastRow() > HAD) return jawab({ ok: false, ralat: 'penuh' });
    s.appendRow([new Date(), JENIS.indexOf(d.j) < 0 ? 'Lain-lain' : d.j, teks, bersih(d.n, 20), Number(d.v) || '', 'Baru']);
    return jawab({ ok: true });
  } catch (x) {
    return jawab({ ok: false, ralat: 'gagal' });
  } finally {
    kunci.releaseLock();
  }
}
// Teks yang bermula dengan = + - @ boleh jadi formula dalam Sheet, jadi ditanda sebagai teks biasa
function bersih(t, had) { t = String(t || '').trim().slice(0, had); return /^[=+\-@]/.test(t) ? "'" + t : t; }
function jawab(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
