
const FORMS = {
  custom: {
    sheet: 'Kue Custom',
    fields: ['nama', 'jenis', 'tanggal', 'jumlah', 'whatsapp'],
    header: ['Waktu Kirim', 'Nama Lengkap', 'Jenis Kue', 'Tanggal Pengambilan', 'Jumlah Pesanan', 'Nomor WhatsApp']
  },
  online: {
    sheet: 'Pemesanan Online',
    fields: ['nama', 'produk', 'jumlah', 'metode', 'whatsapp'],
    header: ['Waktu Kirim', 'Nama Lengkap', 'Pilihan Produk', 'Jumlah', 'Metode Pengambilan', 'Nomor WhatsApp']
  }
};
 
// Jalankan sekali dari editor untuk membuat kedua sheet beserta judul kolomnya
function initialSetup() {
  Object.keys(FORMS).forEach(function (key) {
    getSheet(FORMS[key]);
  });
}
 
function getSheet(config) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(config.sheet) || book.insertSheet(config.sheet);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(config.header);
    sheet.getRange(1, 1, 1, config.header.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}
 
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const config = FORMS[e.parameter.form];
    if (!config) return reply({ ok: false, error: 'Formulir tidak dikenal' });
 
    const values = config.fields.map(function (field) {
      return String(e.parameter[field] || '').trim().slice(0, 100);
    });
    if (values.some(function (v) { return !v; })) return reply({ ok: false, error: 'Data belum lengkap' });
 
    const sheet = getSheet(config);
    // Tanda kutip menjaga angka 0 di depan nomor WA dan mencegah input dibaca sebagai rumus
    const safe = values.map(function (v, i) {
      return (config.fields[i] === 'whatsapp' || /^[=+\-@]/.test(v)) ? "'" + v : v;
    });
    sheet.appendRow([new Date()].concat(safe));
    return reply({ ok: true });
  } catch (error) {
    return reply({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}
 
function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
 