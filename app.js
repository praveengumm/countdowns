// Tiny hash-router + countdown engine. No libraries, no build step.
const $ = (s, r = document) => r.querySelector(s);
const app = $("#app");

let catById = {};
const rebuildCats = () => { catById = Object.fromEntries(CATEGORIES.map(c => [c.id, c])); };
const upcoming = () => EVENTS
  .map(e => ({ ...e, t: new Date(e.date).getTime() }))
  .filter(e => e.t > Date.now() - 24 * 3600 * 1000)   // keep for 1 day after, so "It's here!" shows
  .sort((a, b) => a.t - b.t);

function parts(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
}
const pad = n => String(n).padStart(2, "0");
const miniHTML = id => `<div class="mini" data-timer="${id}">
  <div><b data-k="d">0</b><span>days</span></div><div><b data-k="h">00</b><span>hrs</span></div>
  <div><b data-k="m">00</b><span>min</span></div><div><b data-k="s">00</b><span>sec</span></div></div>`;

function card(e, big = false) {
  const c = catById[e.cat];
  return `<a class="card ${big ? "big" : ""}" href="#/event/${e.id}" style="--hue:${c.hue}">
    <div><span class="badge">${big ? "Next up · " : ""}${c.emoji} ${c.name}</span>
    <h3>${e.title}</h3><small>${e.tagline || ""}</small></div>
    ${miniHTML(e.id)}</a>`;
}

function home() {
  document.documentElement.style.setProperty("--hue", 260);
  const list = upcoming();
  const next = list[0];
  let html = `<section class="hero"><h1>What's coming up?</h1>
    <p>${next ? `Next: <b>${next.title}</b> — tap any card for a full-screen countdown.` : "No upcoming events."}</p></section>`;
  for (const c of CATEGORIES) {
    const evs = list.filter(e => e.cat === c.id);
    if (!evs.length) continue;
    html += `<section class="section" id="${c.id}" style="--hue:${c.hue}"><h2>${c.emoji} ${c.name}</h2><div class="grid">
      ${evs.slice(0, 3).map((e, i) => card(e, i === 0)).join("")}</div>
      ${evs.length > 3 ? `<div class="strip" style="margin-top:18px">${evs.slice(3).map(e => card(e)).join("")}</div>` : ""}
    </section>`;
  }
  app.innerHTML = html;
}

function eventPage(id) {
  const list = upcoming();
  const e = list.find(x => x.id === id);
  if (!e) { location.hash = "#/"; return; }
  const c = catById[e.cat];
  document.documentElement.style.setProperty("--hue", c.hue);
  document.title = `${e.title} countdown`;
  // suggestions: same category first, then soonest others
  const sugg = [...list.filter(x => x.id !== id && x.cat === e.cat), ...list.filter(x => x.id !== id && x.cat !== e.cat)].slice(0, 8);
  app.innerHTML = `<div class="full" style="--hue:${c.hue}">
    <a class="back" href="#/">← All countdowns</a>
    <div class="center">
      <span class="badge">${c.emoji} ${c.name}</span>
      <h1>${e.title}</h1><p>${e.tagline || ""}</p>
      <div class="digits" data-timer="${e.id}">
        ${[["d", "Days"], ["h", "Hours"], ["m", "Minutes"], ["s", "Seconds"]].map(([k, l]) =>
          `<div class="digit"><b data-k="${k}">0</b><span>${l}</span></div>`).join("")}
      </div>
      <div class="target">${new Date(e.date).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
      <button class="fsbtn" id="fs">⛶ Full screen</button>
    </div>
    <div class="suggest"><h4>You might also like</h4>
      <div class="strip">${sugg.map(x => card(x)).join("")}</div></div>
  </div>`;
  $("#fs").onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  window.scrollTo(0, 0);
}

function tick() {
  const events = Object.fromEntries(upcoming().map(e => [e.id, e.t]));
  document.querySelectorAll("[data-timer]").forEach(el => {
    const t = events[el.dataset.timer]; if (!t) return;
    const left = t - Date.now();
    if (left <= 0 && el.classList.contains("digits")) { el.innerHTML = `<div class="done">🎉 It's here!</div>`; return; }
    const p = parts(left);
    el.querySelectorAll("[data-k]").forEach(n => { const k = n.dataset.k; n.textContent = k === "d" ? p.d : pad(p[k]); });
  });
}

function route() {
  const m = location.hash.match(/^#\/event\/(.+)$/);
  document.title = "Countdowns — what's coming up";
  m ? eventPage(m[1]) : home();
  tick();
}

const renderNav = () => { $("#catnav").innerHTML = CATEGORIES.map(c => `<a href="#/" data-go="${c.id}">${c.emoji} ${c.name}</a>`).join(""); };
$("#catnav").addEventListener("click", ev => {
  const a = ev.target.closest("[data-go]"); if (!a) return;
  ev.preventDefault();
  const go = () => document.getElementById(a.dataset.go)?.scrollIntoView({ behavior: "smooth" });
  location.hash.startsWith("#/event") ? (location.hash = "#/", setTimeout(go, 50)) : go();
});

addEventListener("hashchange", route);
setInterval(tick, 1000);
(async () => {
  app.innerHTML = `<section class="hero"><h1>Loading…</h1></section>`;
  await loadSheet();   // pulls your Google Sheet events (if configured)
  rebuildCats(); renderNav(); route();
})();
