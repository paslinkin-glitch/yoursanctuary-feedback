function doPost(e) {
  const p = e.parameter;
  const allowed = {
    feeling: ['Спокойствие','Погружение','Грусть','Скуку','Раздражение','Ничего особенного','Другое'],
    interest: ['1 — совсем нет','2','3','4','5 — очень'],
    return: ['Да','Возможно','Нет']
  };
  const reply = ok => ContentService.createTextOutput(JSON.stringify({ok})).setMimeType(ContentService.MimeType.JSON);
  if (!Object.keys(allowed).every(k => allowed[k].includes(p[k]))) return reply(false);
  if (['missing','dislike'].some(k => (p[k] || '').length > 2000)) return reply(false);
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