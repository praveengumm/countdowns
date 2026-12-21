# Countdowns — free website, free hosting

Static site (HTML/CSS/JS). No server, no database, no cost.

## Files
- `index.html` – page shell
- `style.css` – design
- `events.js` – **the only file you edit** to add sections/events
- `app.js` – routing + countdown logic

## Test locally
Double-click `index.html` (or run `python -m http.server` in this folder and open http://localhost:8000).

## Deploy free on GitHub Pages
1. Create a free account at github.com.
2. New repository → name it `countdowns` → Public → Create.
3. "uploading an existing file" → drag all 5 files → Commit.
4. Repo → Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / root → Save.
5. After ~1 minute your site is live at `https://<your-username>.github.io/countdowns/`.

## Alternative: Cloudflare Pages / Netlify (drag & drop)
- Netlify: app.netlify.com/drop → drag the folder → instant URL.
- Cloudflare Pages: Workers & Pages → Create → Pages → Upload assets.

## Add events with NO coding (Google Sheet)
### Step A — one-time setup (5 min)
1. Go to sheets.google.com → Blank spreadsheet.
2. File → Import → Upload `sheet-template.csv` → "Replace spreadsheet".
3. Select column B (Date) → Format → Number → **Plain text** (keeps dates exactly as typed).
4. File → Share → **Publish to web** → choose the sheet tab, format **Comma-separated values (.csv)** → Publish → copy the link.
5. Open `events.js`, paste the link in `SHEET_CSV_URL = "…"`, commit on GitHub. Done forever.

### Step B — every time you want to add something (30 seconds, works on phone)
Open the sheet, add a row at the bottom:

| Title | Date | Time (optional) | Category | Tagline (optional) |
|---|---|---|---|---|
| Rainfall expected in Hyderabad | 2027-06-10 | 18:00 | 🌧️ Weather | First monsoon showers |

- Date: `2027-06-10` or `10/06/2027` (day first). Time: `18:00` or `6:30 PM`.
- New category? Just type a new name (start with an emoji for its icon). A new section appears automatically.
- The website updates within a minute or two. No redeploy needed.
- To remove an event, delete its row.
- Once everything is in the sheet, set `USE_ONLY_SHEET = true` in `events.js`.

## Add an event in code (alternative)
Open `events.js`, copy a line in `EVENTS`, change `id`, `cat`, `title`, `date`, `tagline`. Commit.

## Free custom domain (optional)
Free subdomains like `yourname.github.io` are enough. A custom domain (~₹800/yr) is the only optional cost.
