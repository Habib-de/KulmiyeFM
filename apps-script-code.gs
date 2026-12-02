// Kulmiye FM news helper (Google Apps Script) - version 2: add, list last 24 hours, update
// Paste this whole file into Extensions > Apps Script inside your "Kulmiye FM News" sheet.

const PASSCODE = "KulmiyeNews2027!"; // put YOUR passcode back here after pasting
const SHEET_NAME = "News";
const WINDOW_HOURS = 24;

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    if (data.passcode !== PASSCODE) {
      return reply({ ok: false, error: "Wrong passcode." });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) return reply({ ok: false, error: "The sheet tab named News was not found." });

    ensureColumns(sheet);

    const action = data.action || "add";
    if (action === "list") return reply({ ok: true, items: listRecent(sheet) });
    if (action === "update") return reply(updateRow(sheet, data));
    return reply(addRow(sheet, data));
  } catch (err) {
    // The real reason is shown so problems are easy to find
    return reply({ ok: false, error: "Something went wrong: " + (err && err.message ? err.message : err) });
  }
}

// Column G keeps the exact time each item was posted. The sheet may only have 6 columns.
function ensureColumns(sheet) {
  try {
    const max = sheet.getMaxColumns();
    if (max < 7) sheet.insertColumnsAfter(max, 7 - max);
    if (sheet.getRange(1, 7).getValue() === "") sheet.getRange(1, 7).setValue("posted_at");
    if (sheet.getRange(1, 8).getValue() === "") sheet.getRange(1, 8).setValue("language");
  } catch (err) {
    // not fatal: older rows work without it
  }
}

function addRow(sheet, data) {
  const title = clean(data.title, 120);
  if (!title) return { ok: false, error: "Please add a headline." };

  const row = sheet.getLastRow() + 1;
  const range = sheet.getRange(row, 1, 1, 8); // Changed to 8 columns
  range.setNumberFormat("@"); // keep values exactly as typed (text)
  range.setValues([[
    clean(data.date, 20),
    title,
    clean(data.text, 400),
    cleanUrl(data.image),
    cleanUrl(data.link),
    "yes",
    new Date().toISOString(),
    clean(data.language || "en", 5), // <-- NEW: Saves language (default 'en')
  ]]);
  return { ok: true };
}

// News that is still inside the last 24 hours (including hidden ones, so they can be edited)
function listRecent(sheet) {
  const all = sheet.getDataRange().getValues();
  if (all.length < 2) return [];
  // Use the sheet's time zone; if it is empty, use the script's, then Nairobi
  const tz =
    SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone() ||
    Session.getScriptTimeZone() ||
    "Africa/Nairobi";
  const values = all.slice(1);
  const now = Date.now();
  const limit = WINDOW_HOURS * 3600 * 1000;
  const out = [];

  values.forEach((r, i) => {
    const title = String(r[1] || "").trim();
    if (!title) return;

    const day = toIsoDay(r[0], tz);
    const postedDate = r[6] ? new Date(r[6]) : null;
    const posted = postedDate && !isNaN(postedDate) ? postedDate.getTime() : null;

    let from, stamp;
    if (posted) {
      from = stamp = posted;
    } else if (day) {
      // No exact time: the date counts from the start to the end of that day
      from = Utilities.parseDate(day + " 00:00:00", tz, "yyyy-MM-dd HH:mm:ss").getTime();
      stamp = Utilities.parseDate(day + " 23:59:59", tz, "yyyy-MM-dd HH:mm:ss").getTime();
    } else {
      return;
    }
    if (now < from || now > stamp + limit) return;

    out.push({
      row: i + 2,
      date: day,
      title: title,
      text: String(r[2] || ""),
      image: String(r[3] || ""),
      link: String(r[4] || ""),
      show: !["no", "false", "0", "hide", "hidden"].includes(String(r[5] || "").trim().toLowerCase()),
      postedAt: posted,
      stamp: stamp,
    });
  });

  return out.sort((a, b) => b.stamp - a.stamp);
}

function updateRow(sheet, data) {
  const row = Number(data.row);
  if (!row || row < 2 || row > sheet.getLastRow()) {
    return { ok: false, error: "That news item could not be found." };
  }
  // Safety check: the row must still hold the same headline we showed
  const current = String(sheet.getRange(row, 2).getValue() || "").trim();
  if (current !== String(data.expectTitle || "").trim()) {
    return { ok: false, error: "This row changed in the sheet. Please close the editor and open it again." };
  }
  const title = clean(data.title, 120);
  if (!title) return { ok: false, error: "Please add a headline." };

  const range = sheet.getRange(row, 1, 1, 6); // the original post time in column G is kept
  range.setNumberFormat("@");
  range.setValues([[
    clean(data.date, 20),
    title,
    clean(data.text, 400),
    cleanUrl(data.image),
    cleanUrl(data.link),
    data.show === false ? "no" : "yes",
  ]]);
  return { ok: true };
}

function toIsoDay(v, tz) {
  if (v instanceof Date && !isNaN(v)) return Utilities.formatDate(v, tz, "yyyy-MM-dd");
  const s = String(v || "").trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return m[1] + "-" + pad(m[2]) + "-" + pad(m[3]);
  m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
  if (m) return m[3] + "-" + pad(m[2]) + "-" + pad(m[1]);
  return "";
}

function pad(n) {
  return ("0" + n).slice(-2);
}

// Stops cells from being treated as formulas
function clean(value, max) {
  let s = String(value || "").trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function cleanUrl(value) {
  const s = String(value || "").trim();
  return /^https?:\/\//i.test(s) ? s.slice(0, 500) : "";
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}