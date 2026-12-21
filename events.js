// ✏️ EDIT THIS FILE to add/remove sections and events. No other code changes needed.
// Dates use the visitor's local time. Format: "YYYY-MM-DDTHH:MM:SS"
// Please double-check festival dates (they shift yearly) before publishing.

// 📋 Paste your Google Sheet "published CSV" link between the quotes (see README, Step A).
// Leave empty to use only the events listed below.
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQZ7b-uYGAZ3jl64YuQgE3EI1Zdzer8EOZq8hN80jcErgJyfyVrOurQYyTRnUpmxsA0aSMeMLU40XkE/pubhtml";
// Once your sheet has all your events, set this to true to hide the built-in ones below.
const USE_ONLY_SHEET = false;

const CATEGORIES = [
  { id: "celebrations", name: "Celebrations",  emoji: "🎉", hue: 285 },
  { id: "festivals",    name: "Indian Festivals", emoji: "🪔", hue: 28 },
  { id: "national",     name: "National Days", emoji: "🇮🇳", hue: 150 },
  { id: "sky",          name: "Sky & Space",   emoji: "🌘", hue: 215 },
];

const EVENTS = [
  // Celebrations
  { id: "new-year-2027", cat: "celebrations", title: "New Year 2027",  date: "2027-01-01T00:00:00", tagline: "Fresh start. Fireworks. Resolutions." },
  { id: "valentines-2027", cat: "celebrations", title: "Valentine's Day", date: "2027-02-14T00:00:00", tagline: "Plan something sweet." },
  { id: "christmas-2027", cat: "celebrations", title: "Christmas 2027", date: "2027-12-25T00:00:00", tagline: "Ho ho ho!" },
  { id: "christmas-2026", cat: "celebrations", title: "Christmas 2026", date: "2026-12-25T00:00:00", tagline: "Only days away." },

  // Indian festivals
  { id: "sankranti-2027", cat: "festivals", title: "Makar Sankranti", date: "2027-01-14T00:00:00", tagline: "Kites, sweets and harvest joy." },
  { id: "holi-2027", cat: "festivals", title: "Holi", date: "2027-03-22T00:00:00", tagline: "The festival of colours." },
  { id: "ugadi-2027", cat: "festivals", title: "Ugadi", date: "2027-04-07T00:00:00", tagline: "Telugu & Kannada New Year." },
  { id: "diwali-2027", cat: "festivals", title: "Diwali", date: "2027-10-29T00:00:00", tagline: "The festival of lights." },

  // National days
  { id: "republic-2027", cat: "national", title: "Republic Day", date: "2027-01-26T00:00:00", tagline: "78th Republic Day of India." },
  { id: "independence-2027", cat: "national", title: "Independence Day", date: "2027-08-15T00:00:00", tagline: "Jai Hind!" },
  { id: "gandhi-2027", cat: "national", title: "Gandhi Jayanti", date: "2027-10-02T00:00:00", tagline: "Remembering Bapu." },

  // Sky & space
  { id: "eclipse-2027", cat: "sky", title: "Total Solar Eclipse", date: "2027-08-02T00:00:00", tagline: "The 'eclipse of the century' (Spain, N. Africa, Middle East)." },
];
