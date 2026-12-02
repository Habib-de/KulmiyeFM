import { NEWS_SHEET_CSV_URL } from "../config";

export const CACHE_KEY = "kulmiye-news-cache-v2";
export const WINDOW_HOURS = 24; // news counts as "latest" for this many hours

/* ---------- reading the sheet ---------- */

// Small CSV reader: handles quotes, commas and line breaks inside cells
function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else inQuotes = false;
      } else cell += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      cell = "";
      rows.push(row);
      row = [];
    } else cell += c;
  }
  if (cell !== "" || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

const safeUrl = (u) => (/^https?:\/\//i.test((u || "").trim()) ? u.trim() : "");

// Returns { start, end } (local time) for a date written as 2026-11-29 or 29/11/2026
function dayRange(str) {
  const s = (str || "").trim();
  if (!s) return null;
  let y, m, d;
  let match = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (match) {
    [, y, m, d] = match.map(Number);
  } else if ((match = s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/))) {
    d = Number(match[1]);
    m = Number(match[2]);
    y = Number(match[3]);
  } else {
    const t = new Date(s);
    if (isNaN(t)) return null;
    y = t.getFullYear();
    m = t.getMonth() + 1;
    d = t.getDate();
  }
  return {
    start: new Date(y, m - 1, d, 0, 0, 0).getTime(),
    end: new Date(y, m - 1, d, 23, 59, 59).getTime(),
  };
}

export function toItems(csvText) {
  const rows = parseCSV(csvText).filter((r) => r.some((c) => c.trim() !== ""));
  if (rows.length < 2) return [];
  const head = rows[0].map((h) => h.trim().toLowerCase());
  const col = (names) => head.findIndex((h) => names.includes(h));
  const idx = {
    date: col(["date"]),
    title: col(["title", "headline"]),
    text: col(["text", "short text", "summary", "description"]),
    image: col(["image", "image link", "image url", "photo"]),
    link: col(["link", "url", "read more"]),
    show: col(["show", "visible", "publish", "published"]),
    posted: col(["posted_at", "posted at", "timestamp"]),
    lang: col(["language", "lang"]),
  };
  const get = (r, i) => (i >= 0 ? (r[i] || "").trim() : "");

  return rows
    .slice(1)
    .map((r, n) => {
      const dateRaw = get(r, idx.date);
      const range = dayRange(dateRaw);
      const postedMs = get(r, idx.posted) ? new Date(get(r, idx.posted)).getTime() : NaN;

      // "from" = when the news starts counting, "stamp" = its time for the 24-hour rule
      let from = null;
      let stamp = null;
      if (!isNaN(postedMs)) {
        from = stamp = postedMs;
      } else if (range) {
        from = range.start;
        stamp = range.end; // typed by hand without a time: counts until the end of that day
      }

      return {
        id: `${n}-${get(r, idx.title)}`,
        title: get(r, idx.title),
        text: get(r, idx.text),
        image: safeUrl(get(r, idx.image)),
        link: safeUrl(get(r, idx.link)),
        dateRaw,
        time: range ? range.start : null,
        from,
        stamp,
        hidden: ["no", "false", "0", "hide", "hidden"].includes(get(r, idx.show).toLowerCase()),
        lang: get(r, idx.lang).toLowerCase() || "en",
      };
    })
    .filter((it) => it.title && !it.hidden)
    .sort((a, b) => (b.stamp ?? b.time ?? -Infinity) - (a.stamp ?? a.time ?? -Infinity));
}

export const formatDate = (it) =>
  it.time != null
    ? new Date(it.time).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : it.dateRaw;

// Is this news inside the last 24 hours?
export const isRecent = (it, now = Date.now()) =>
  it.stamp != null && it.from != null && now >= it.from && now <= it.stamp + WINDOW_HOURS * 3600 * 1000;

/* ---------- loading (shared, so the sheet is fetched only once) ---------- */

export function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    return Array.isArray(cached) ? cached : [];
  } catch {
    return [];
  }
}

let pending = null;

export function fetchNews() {
  if (!pending) {
    const sep = NEWS_SHEET_CSV_URL.includes("?") ? "&" : "?";
    pending = fetch(`${NEWS_SHEET_CSV_URL}${sep}t=${Date.now()}`)
      .then((r) => {
        if (!r.ok) throw new Error("bad response");
        return r.text();
      })
      .then((text) => {
        const list = toItems(text);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(list));
        } catch {
          /* ignore */
        }
        return list;
      })
      .catch((err) => {
        pending = null; // allow a retry later
        throw err;
      });
  }
  return pending;
}