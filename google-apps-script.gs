function doPost(e) {
  const p = e.parameter;
  const reply = ok => ContentService.createTextOutput(JSON.stringify({ok})).setMimeType(ContentService.MimeType.JSON);
  if (!['Да','Возможно','Нет'].includes(p.return)) return reply(false);
  if (['feeling','interest'].some(k => !(p[k] || '').trim())) return reply(false);
  if (['feeling','interest','missing','dislike'].some(k => (p[k] || '').length > 2000)) return reply(false);
  const safe = v => "'" + String(v || '');
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const sheet = SpreadsheetApp.openById('ВСТАВЬТЕ_ID_ТАБЛИЦЫ').getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(['Дата','Эмоция','Интерес','Возвращение','Чего не хватило','Что не понравилось']);
    sheet.appendRow([new Date(),safe(p.feeling),safe(p.interest),safe(p.return),safe(p.missing),safe(p.dislike)]);
    SpreadsheetApp.flush();
    return reply(true);
  } catch (err) { return reply(false); }
  finally { if (lock.hasLock()) lock.releaseLock(); }
}