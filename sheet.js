// Reads events from a published Google Sheet (CSV) and merges them into the site.
// Columns (row 1 = headers): Title | Date | Time | Category | Tagline
const pad2 = n => String(n).padStart(2, "0");

function parseCSV(text) {
  const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; }
      else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === ",") { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cur); cur = ""; rows.push(row); row = [];
    } else cur += ch;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter(r => r.some(c => c.trim()));
}

// Accepts 2027-12-25, 25/12/2027 (day first), or "25 Dec 2027". Time: 21:30 or 9:30 PM (optional).
function toISO(dateStr, timeStr) {
  let y, mo, d, m; const s = (dateStr || "").trim();
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) { y = +m[1]; mo = +m[2]; d = +m[3]; }
  else if ((m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/))) { d = +m[1]; mo = +m[2]; y = +m[3]; }
  else { const t = new Date(s); if (!s || isNaN(t)) return null; y = t.getFullYear(); mo = t.getMonth() + 1; d = t.getDate(); }
  let hh = 0, mm = 0;
  if ((m = (timeStr || "").trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i))) {
    hh = +m[1]; mm = +m[2];
    if (m[3]) { const pm = m[3].toUpperCase() === "PM"; if (pm && hh < 12) hh += 12; if (!pm && hh === 12) hh = 0; }
  }
  return `${y}-${pad2(mo)}-${pad2(d)}T${pad2(hh)}:${pad2(mm)}:00`;
}

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x";

async function loadSheet() {
  if (typeof SHEET_CSV_URL === "undefined" || !SHEET_CSV_URL) return;
  try {
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 7000);
    const r = await fetch(SHEET_CSV_URL + (SHEET_CSV_URL.includes("?") ? "&" : "?") + "t=" + Date.now(), { signal: ctl.signal });
    clearTimeout(to);
    if (!r.ok) throw new Error(r.status);
    const rows = parseCSV(await r.text());
    if (rows.length < 2) return;
    const head = rows[0].map(h => h.trim().toLowerCase());
    const col = (name, fallback) => { const i = head.indexOf(name); return i >= 0 ? i : fallback; };
    const iT = col("title", 0), iD = col("date", 1), iTm = col("time", 2), iC = col("category", 3), iG = col("tagline", 4);

    const added = [];
    rows.slice(1).forEach((r, n) => {
      const title = (r[iT] || "").trim(), date = toISO(r[iD], r[iTm]);
      if (!title || !date) return;
      let cat = (r[iC] || "Others").trim() || "Others", emoji = "✨";
      const em = cat.match(/^(\p{Extended_Pictographic}\uFE0F?)\s*(.*)$/u);
      if (em) { emoji = em[1]; cat = em[2] || "Others"; }
      if (/^others?$/i.test(cat)) cat = "Others";   // blank, "Other" or "Others" all go to the Others section
      let c = CATEGORIES.find(x => x.id === slug(cat) || x.name.toLowerCase() === cat.toLowerCase());
      if (!c) {
        let h = 0; for (const ch of cat) h = (h * 31 + ch.charCodeAt(0)) % 360;
        c = { id: slug(cat), name: cat, emoji, hue: h }; CATEGORIES.push(c);
      }
      added.push({ id: `s${n}-${slug(title)}`, cat: c.id, title, date, tagline: (r[iG] || "").trim() });
    });
    if (added.length && typeof USE_ONLY_SHEET !== "undefined" && USE_ONLY_SHEET) EVENTS.length = 0;
    EVENTS.push(...added);
  } catch (e) { console.warn("Sheet not loaded, using built-in events.", e); }
}

if (typeof module !== "undefined") module.exports = { parseCSV, toISO };
