// All events now come ONLY from your Google Sheet. Nothing is hard-coded here.
// 👉 Paste your Google Sheet "published CSV" link between the quotes below, then commit.
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZ7b-uYGAZ3jl64YuQgE3EI1Zdzer8EOZq8hN80jcErgJyfyVrOurQYyTRnUpmxsA0aSMeMLU40XkE/pub?output=csv";

// Kept for compatibility (sheet.js reads it). Built-in events are removed, so this does nothing now.
const USE_ONLY_SHEET = true;

// Section colours/icons. Sheet categories that match a name below reuse its colour;
// any new category you type in the sheet is created automatically.
const CATEGORIES = [
  { id: "celebrations", name: "Celebrations",     emoji: "🎉", hue: 285 },
  { id: "festivals",    name: "Indian Festivals", emoji: "🪔", hue: 28 },
  { id: "national",     name: "National Days",    emoji: "🇮🇳", hue: 150 },
  { id: "sky",          name: "Sky & Space",      emoji: "🌘", hue: 215 },
  { id: "others",       name: "Others",           emoji: "✨", hue: 340 },
];

// Intentionally empty: add events as rows in your Google Sheet instead.
const EVENTS = [];
