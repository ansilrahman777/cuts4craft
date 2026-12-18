import type { CategorySlug } from "./categories";
import type { PhotoId } from "./photos";
import type { TrackId } from "./music";

export type ThemeId =
  | "royal"
  | "floral"
  | "editorial"
  | "arabesque"
  | "kasavu"
  | "celestial"
  | "confetti"
  | "arch"
  | "cinematic"
  | "mughal"
  | "scrapbook"
  | "noor";

export type Palette = {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  accent2: string;
  onAccent: string;
};

export type InvEvent = {
  title: string;
  /** YYYY-MM-DD — demos roll forward automatically once the date has passed */
  date: string;
  /** 24h HH:MM, local time of the venue */
  start: string;
  end?: string;
  venue: string;
  address: string;
  note?: string;
};

export type Person = { role: string; name: string; detail?: string };

export type InvitationContent = {
  blessing?: string;
  blessingArabic?: string;
  /** Couple layouts use both names; single-host layouts use headline only */
  names?: [string, string];
  headline: string;
  monogram: string;
  /** Short line under/above the names, e.g. "are getting married" */
  occasion: string;
  /** Big badge for playful themes ("1", "Haldi", "Oh baby!") */
  badge?: string;
  message: string;
  people?: Person[];
  verse?: { text: string; arabic?: string; ref: string };
  events: InvEvent[];
  dressCode?: string;
  closing: string;
  signoff: string;
  hashtag?: string;
};

export type Template = {
  slug: string;
  name: string;
  category: CategorySlug;
  theme: ThemeId;
  palette: Palette;
  description: string;
  featured?: boolean;
  /** Background music from src/lib/music.ts. `null` = no music. Defaults by occasion. */
  music?: TrackId | null;
  photos?: { hero?: PhotoId; portrait?: PhotoId; gallery?: PhotoId[] };
  story?: { when: string; title: string; text: string; photo?: PhotoId }[];
  /** Optional: RSVPs open WhatsApp to this number in a live invitation */
  rsvpWhatsapp?: string;
  content: InvitationContent;
};

/* ---------------------------- Palettes ---------------------------- */
const P = {
  royalMaroon: { bg: "#4a1420", surface: "#5a1a28", ink: "#f6e7cf", muted: "#d9bfa0", accent: "#d4af6a", accent2: "#8c2a3a", onAccent: "#3a0f19" },
  royalEmerald: { bg: "#0f3b33", surface: "#134a40", ink: "#f2e8d0", muted: "#c9c0a2", accent: "#d6b46d", accent2: "#1d5c50", onAccent: "#0b2d27" },
  royalNavy: { bg: "#14213d", surface: "#1b2b4f", ink: "#f1e6d2", muted: "#c3b8a4", accent: "#d2b06c", accent2: "#273a66", onAccent: "#0f1a31" },
  royalSilver: { bg: "#2f3237", surface: "#3a3e44", ink: "#eceef0", muted: "#b9bec5", accent: "#c9ced6", accent2: "#4a4f57", onAccent: "#25282c" },
  royalCharcoal: { bg: "#1b1b1f", surface: "#232328", ink: "#f2eadb", muted: "#bfb5a3", accent: "#c8a15f", accent2: "#33302a", onAccent: "#1b1b1f" },

  floralBlush: { bg: "#fbf1ee", surface: "#ffffff", ink: "#4a2c32", muted: "#8c6b70", accent: "#c97b84", accent2: "#8fa58a", onAccent: "#ffffff" },
  floralSage: { bg: "#f1f3ec", surface: "#ffffff", ink: "#2f3d2f", muted: "#6f7d6c", accent: "#7f9a74", accent2: "#d9a6a1", onAccent: "#ffffff" },
  floralLavender: { bg: "#f4f1f8", surface: "#ffffff", ink: "#3b3150", muted: "#7c7290", accent: "#9a85c4", accent2: "#9db59a", onAccent: "#ffffff" },
  floralPeach: { bg: "#fdf0e4", surface: "#fffaf5", ink: "#3f2a1d", muted: "#8a6a55", accent: "#e08d5f", accent2: "#5e8a4f", onAccent: "#ffffff" },
  floralSky: { bg: "#eef4f8", surface: "#ffffff", ink: "#22394a", muted: "#62798a", accent: "#7aa5c4", accent2: "#c9b28a", onAccent: "#ffffff" },

  editorialIvory: { bg: "#f7f3ec", surface: "#fffdf8", ink: "#1c1a17", muted: "#6d665c", accent: "#1c1a17", accent2: "#b49a6a", onAccent: "#f7f3ec" },
  editorialNoir: { bg: "#151515", surface: "#1e1e1e", ink: "#f2efe9", muted: "#9b958b", accent: "#e8d9b8", accent2: "#7a6a4b", onAccent: "#151515" },
  editorialChampagne: { bg: "#efe4d3", surface: "#f8f1e6", ink: "#2a2118", muted: "#7a6a57", accent: "#8a5a2b", accent2: "#c4a57a", onAccent: "#f8f1e6" },
  editorialGold: { bg: "#fbf7ee", surface: "#ffffff", ink: "#2b2414", muted: "#7c6f52", accent: "#a8832f", accent2: "#d9c38f", onAccent: "#ffffff" },
  editorialCorporate: { bg: "#0f1115", surface: "#171a20", ink: "#eef1f5", muted: "#8a93a3", accent: "#7cc4c0", accent2: "#2c333f", onAccent: "#0f1115" },

  arabesqueEmerald: { bg: "#0c3a32", surface: "#114539", ink: "#f4ead2", muted: "#c7bf9f", accent: "#d9b56a", accent2: "#1b5a4c", onAccent: "#0a2e28" },
  arabesqueMidnight: { bg: "#101a33", surface: "#16234a", ink: "#f1e7d0", muted: "#bdb39d", accent: "#d8b66f", accent2: "#24346a", onAccent: "#0c1428" },
  arabesqueSand: { bg: "#f3ead9", surface: "#fbf6ec", ink: "#1f3d3a", muted: "#6b7d77", accent: "#2f7a6f", accent2: "#c99d5b", onAccent: "#fbf6ec" },

  kasavuGold: { bg: "#fbf5e6", surface: "#fffcf3", ink: "#3d2a10", muted: "#7f6a48", accent: "#c4973b", accent2: "#c4973b", onAccent: "#fffcf3" },
  kasavuMaroon: { bg: "#fbf5e6", surface: "#fffcf3", ink: "#3f1a14", muted: "#86614f", accent: "#c4973b", accent2: "#8a1f1f", onAccent: "#fffcf3" },
  kasavuGreen: { bg: "#fbf6ea", surface: "#fffdf5", ink: "#22351f", muted: "#6d7a5e", accent: "#c4973b", accent2: "#2f6b3a", onAccent: "#fffdf5" },

  celestialNavy: { bg: "#0b1330", surface: "#121c42", ink: "#eef0fa", muted: "#a5abc8", accent: "#e6c98a", accent2: "#3a4a8a", onAccent: "#0b1330" },
  celestialPlum: { bg: "#24112e", surface: "#2f173c", ink: "#f6ecf6", muted: "#c3a9c6", accent: "#e9c4a0", accent2: "#5b2c6f", onAccent: "#24112e" },
  celestialDusk: { bg: "#2a3466", surface: "#34407a", ink: "#f4f1ff", muted: "#c2c3e6", accent: "#f6d9a6", accent2: "#a7b6ef", onAccent: "#2a3466" },

  confettiPink: { bg: "#fff0f4", surface: "#ffffff", ink: "#4a2238", muted: "#8f6479", accent: "#ef6f9a", accent2: "#ffc94d", onAccent: "#ffffff" },
  confettiSky: { bg: "#ecf6ff", surface: "#ffffff", ink: "#16324f", muted: "#5d7891", accent: "#3b8fe0", accent2: "#ffb347", onAccent: "#ffffff" },
  confettiMint: { bg: "#eefaf5", surface: "#ffffff", ink: "#1f4038", muted: "#5f8178", accent: "#45b08c", accent2: "#f6a5b9", onAccent: "#ffffff" },
  confettiMarigold: { bg: "#fff7dc", surface: "#fffdf3", ink: "#4a2a06", muted: "#8b6a33", accent: "#f0a20b", accent2: "#d9480f", onAccent: "#ffffff" },

  archTerracotta: { bg: "#f6ece3", surface: "#fffaf5", ink: "#4a2a1f", muted: "#8b6b5d", accent: "#c0694a", accent2: "#d8b38f", onAccent: "#fffaf5" },
  archOlive: { bg: "#f2f0e6", surface: "#fbfaf4", ink: "#2f3324", muted: "#737761", accent: "#6f7a4b", accent2: "#d2c6a5", onAccent: "#fbfaf4" },
  archSand: { bg: "#f5efe6", surface: "#fffcf7", ink: "#3a2f27", muted: "#85766a", accent: "#a88466", accent2: "#d9c7b2", onAccent: "#fffcf7" },

  cinematicCrimson: { bg: "#f8f1e8", surface: "#fffaf3", ink: "#2a1414", muted: "#7a5c55", accent: "#b3122e", accent2: "#d4af6a", onAccent: "#fffaf3" },
  cinematicKerala: { bg: "#fbf4ea", surface: "#ffffff", ink: "#2b1810", muted: "#7d6152", accent: "#c8102e", accent2: "#e2b65c", onAccent: "#ffffff" },
  cinematicNight: { bg: "#141113", surface: "#1d191c", ink: "#f4ece4", muted: "#a99c93", accent: "#d8b26e", accent2: "#e7c98d", onAccent: "#141113" },
  cinematicSun: { bg: "#fff6e3", surface: "#fffdf6", ink: "#3b2508", muted: "#8a6a3a", accent: "#e08a00", accent2: "#ffd25a", onAccent: "#ffffff" },
  mughalIvory: { bg: "#f6efe3", surface: "#fffaf1", ink: "#3a2416", muted: "#83684f", accent: "#b48a3c", accent2: "#9b2c3f", onAccent: "#fffaf1" },
  mughalRose: { bg: "#f8ece8", surface: "#fffaf8", ink: "#45222a", muted: "#8e6870", accent: "#b88a5a", accent2: "#a2475a", onAccent: "#fffaf8" },
  mughalSage: { bg: "#eef1e6", surface: "#fbfcf6", ink: "#25321f", muted: "#6d7a62", accent: "#a88a3d", accent2: "#3f6a3a", onAccent: "#fbfcf6" },
  mughalHenna: { bg: "#f1eadb", surface: "#fbf7ee", ink: "#2c2a14", muted: "#787354", accent: "#9c7b2e", accent2: "#5e6b1f", onAccent: "#fbf7ee" },
  scrapLinen: { bg: "#efe8dc", surface: "#fbf8f2", ink: "#2d2a26", muted: "#6f6860", accent: "#b04a3a", accent2: "#c9b27c", onAccent: "#fbf8f2" },
  scrapCoast: { bg: "#e9eef0", surface: "#fbfcfc", ink: "#21323a", muted: "#5f7480", accent: "#c0603f", accent2: "#9ec5d1", onAccent: "#fbfcfc" },
  scrapBlush: { bg: "#f4e8e6", surface: "#fffafa", ink: "#3a2428", muted: "#86686c", accent: "#9c4a5c", accent2: "#e3b8a8", onAccent: "#fffafa" },
  noorGold: { bg: "#0d0c0f", surface: "#16141a", ink: "#f3ead8", muted: "#a89c86", accent: "#d6b46a", accent2: "#5a4a2a", onAccent: "#0d0c0f" },
  noorEmerald: { bg: "#061a16", surface: "#0b2620", ink: "#efe7d2", muted: "#9fb2a6", accent: "#d8b56b", accent2: "#174d40", onAccent: "#061a16" },
  noorWine: { bg: "#1a0a10", surface: "#25111a", ink: "#f4e6e0", muted: "#b49aa1", accent: "#dcb878", accent2: "#5d1f33", onAccent: "#1a0a10" },
} satisfies Record<string, Palette>;

/* ---------------------------- Templates ---------------------------- */
export const templates: Template[] = [
  /* ---------- Wedding ---------- */
  {
    slug: "maharani-maroon",
    music: "kaayal",
    photos: { gallery: ["hinduBrideRed", "groomSherwani", "haldiFamily"] },
    name: "Maharani",
    category: "wedding",
    theme: "royal",
    palette: P.royalMaroon,
    featured: true,
    description: "Wax-sealed envelope, maroon velvet and antique gold for a grand traditional wedding.",
    content: {
      blessing: "With the blessings of Lord Guruvayurappan",
      names: ["Arjun", "Meera"],
      headline: "Arjun & Meera",
      monogram: "AM",
      occasion: "The wedding of",
      message:
        "Together with our families, we joyfully invite you and your loved ones to bless us with your presence as we begin our life together.",
      people: [
        { role: "The groom", name: "Arjun Menon", detail: "Son of Mr. Suresh Menon & Mrs. Latha Suresh, Thrissur" },
        { role: "The bride", name: "Meera Nair", detail: "Daughter of Mr. Ramesh Nair & Mrs. Sindhu Ramesh, Palakkad" },
      ],
      events: [
        { title: "Muhurtham", date: "2027-02-14", start: "10:30", end: "11:15", venue: "Sree Krishna Kalyana Mandapam", address: "East Nada, Guruvayur, Kerala" },
        { title: "Reception", date: "2027-02-14", start: "18:30", end: "21:30", venue: "Lakshmi Convention Centre", address: "Punkunnam, Thrissur, Kerala" },
      ],
      closing: "Your presence is the greatest gift we could ask for.",
      signoff: "With love, the Menon & Nair families",
      hashtag: "#ArjunWedsMeera",
    },
  },
  {
    slug: "kasavu-gold",
    music: "kaayal",
    photos: { gallery: ["hinduBrideRed", "haldiFamily", "groomSherwani"] },
    name: "Kasavu",
    category: "wedding",
    theme: "kasavu",
    palette: P.kasavuGold,
    featured: true,
    description: "Inspired by the gold border of a Kerala kasavu saree, with a glowing nilavilakku.",
    content: {
      blessing: "Shubha Vivaham",
      names: ["Vishnu", "Anjali"],
      headline: "Vishnu & Anjali",
      monogram: "VA",
      occasion: "request the honour of your presence at their wedding",
      message:
        "With joy in our hearts and the blessings of our elders, we invite you to share the auspicious moment of our wedding and the sadya that follows.",
      people: [
        { role: "The groom", name: "Vishnu Prasad", detail: "Son of Mr. K. Prasad & Mrs. Geetha Prasad, Kottayam" },
        { role: "The bride", name: "Anjali Krishnan", detail: "Daughter of Mr. P. Krishnan & Mrs. Usha Krishnan, Thiruvalla" },
      ],
      events: [
        { title: "Wedding", date: "2027-01-24", start: "11:00", end: "11:45", venue: "Devi Temple Auditorium", address: "Thiruvalla, Pathanamthitta, Kerala" },
        { title: "Sadya", date: "2027-01-24", start: "12:00", end: "14:30", venue: "Devi Temple Auditorium", address: "Thiruvalla, Pathanamthitta, Kerala" },
        { title: "Reception", date: "2027-01-25", start: "18:00", end: "21:00", venue: "Riverside Convention Hall", address: "Kodimatha, Kottayam, Kerala" },
      ],
      closing: "Come, bless the couple and share the feast.",
      signoff: "Prasad & Krishnan families",
    },
  },
  {
    slug: "blush-garden",
    music: "first-light",
    photos: { gallery: ["churchRings", "minnukettu", "manthrakodi", "christianBride", "receptionCouple"] },
    name: "Blush Garden",
    category: "wedding",
    theme: "floral",
    palette: P.floralBlush,
    featured: true,
    description: "Hand-drawn roses and eucalyptus in blush and sage — soft, romantic, timeless.",
    content: {
      blessing: "Together with their families",
      names: ["Joel", "Ann Maria"],
      headline: "Joel & Ann Maria",
      monogram: "JA",
      occasion: "invite you to celebrate their holy matrimony",
      message:
        "Two hearts, one faith, one promise. We would love for you to witness our vows and celebrate with us afterwards.",
      people: [
        { role: "The groom", name: "Joel Thomas", detail: "Son of Mr. Thomas Varghese & Mrs. Lissy Thomas, Kochi" },
        { role: "The bride", name: "Ann Maria Joseph", detail: "Daughter of Mr. Joseph Mathew & Mrs. Annie Joseph, Changanassery" },
      ],
      verse: { text: "Love is patient and is kind.", ref: "1 Corinthians 13:4 (WEB)" },
      events: [
        { title: "Holy Matrimony", date: "2027-04-17", start: "11:00", venue: "St. Mary's Church", address: "Changanassery, Kottayam, Kerala" },
        { title: "Reception", date: "2027-04-17", start: "13:00", end: "16:00", venue: "Grand Pavilion Hall", address: "Changanassery, Kottayam, Kerala" },
      ],
      closing: "We can't wait to celebrate with you.",
      signoff: "Joel & Ann Maria",
      hashtag: "#JoelAndAnn",
    },
  },
  {
    slug: "ivory-edit",
    name: "Ivory Edit",
    category: "wedding",
    theme: "editorial",
    palette: P.editorialIvory,
    featured: true,
    description: "Magazine-style typography, oversized dates and quiet ivory — for modern couples.",
    content: {
      blessing: "The wedding of",
      names: ["Rahul", "Sneha"],
      headline: "Rahul & Sneha",
      monogram: "RS",
      occasion: "are getting married",
      message:
        "After seven years, two cities and countless cups of chai — we're making it official. Join us for an evening of vows, dinner and dancing.",
      events: [
        { title: "Ceremony", date: "2027-03-06", start: "17:00", end: "18:00", venue: "The Courtyard", address: "Jumeirah, Dubai, UAE" },
        { title: "Dinner & dancing", date: "2027-03-06", start: "19:00", end: "23:30", venue: "The Courtyard Ballroom", address: "Jumeirah, Dubai, UAE" },
      ],
      dressCode: "Black tie optional",
      closing: "Dress up, eat well, dance late.",
      signoff: "Rahul & Sneha",
      hashtag: "#RahulMeetsSneha",
    },
  },
  {
    slug: "midnight-vows",
    photos: { gallery: ["hinduBrideRed", "groomSherwani"] },
    name: "Midnight Vows",
    category: "wedding",
    theme: "celestial",
    palette: P.celestialNavy,
    description: "A night sky of twinkling stars and a golden crescent for evening receptions.",
    content: {
      blessing: "Under the same sky",
      names: ["Nikhil", "Devika"],
      headline: "Nikhil & Devika",
      monogram: "ND",
      occasion: "invite you to their wedding reception",
      message: "Our stars finally aligned. Join us for an evening of food, music and blessings as we celebrate our marriage.",
      people: [
        { role: "The groom", name: "Nikhil Raj", detail: "Son of Mr. Rajendran & Mrs. Beena Raj, Kozhikode" },
        { role: "The bride", name: "Devika Mohan", detail: "Daughter of Mr. Mohan Das & Mrs. Shyla Mohan, Kannur" },
      ],
      events: [{ title: "Reception", date: "2027-05-09", start: "19:00", end: "22:30", venue: "Seaside Convention Centre", address: "Beach Road, Kozhikode, Kerala" }],
      closing: "See you under the stars.",
      signoff: "Nikhil & Devika",
    },
  },

  /* ---------- Nikah ---------- */
  {
    slug: "emerald-arch",
    music: "mehfil",
    photos: { gallery: ["nikahEmerald", "nikahMaroon", "hijabBrideSage", "nikahBlush"] },
    name: "Emerald Arch",
    category: "nikah",
    theme: "arabesque",
    palette: P.arabesqueEmerald,
    featured: true,
    description: "Gilded arch, eight-point star pattern and Bismillah calligraphy on deep emerald.",
    content: {
      blessing: "In the name of Allah, the Most Gracious, the Most Merciful",
      blessingArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      names: ["Rizwan", "Nasrin"],
      headline: "Rizwan & Nasrin",
      monogram: "RN",
      occasion: "Nikah ceremony",
      message:
        "With the grace of Allah and the blessings of our elders, we request your gracious presence and duas at the Nikah of our beloved children.",
      people: [
        { role: "The groom", name: "Muhammed Rizwan", detail: "Son of Mr. Abdul Rasheed & Mrs. Sajitha, Malappuram" },
        { role: "The bride", name: "Fathima Nasrin", detail: "Daughter of Mr. Ashraf K. & Mrs. Shameena, Kozhikode" },
      ],
      verse: { arabic: "وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً", text: "And He placed between you affection and mercy.", ref: "Surah Ar-Rum 30:21" },
      events: [
        { title: "Nikah", date: "2027-01-10", start: "11:00", end: "12:00", venue: "Juma Masjid", address: "Kondotty, Malappuram, Kerala" },
        { title: "Walima", date: "2027-01-10", start: "12:30", end: "15:30", venue: "Al Ameen Convention Centre", address: "Kondotty, Malappuram, Kerala" },
      ],
      closing: "Please keep the couple in your duas.",
      signoff: "Rasheed & Ashraf families",
    },
  },
  {
    slug: "noor-midnight",
    music: "mehfil",
    photos: { gallery: ["nikahIceBlue", "nikahLavender", "nikahSage"] },
    name: "Noor",
    category: "nikah",
    theme: "arabesque",
    palette: P.arabesqueMidnight,
    description: "Midnight blue and lantern gold — an elegant Nikah invitation for the UAE.",
    content: {
      blessing: "In the name of Allah, the Most Gracious, the Most Merciful",
      blessingArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      names: ["Ameen", "Hiba"],
      headline: "Ameen & Hiba",
      monogram: "AH",
      occasion: "Nikah & Walima",
      message: "By the will of Allah, our families are joining together. We would be honoured to have you with us for the Nikah and the walima dinner.",
      events: [
        { title: "Nikah", date: "2027-02-05", start: "16:30", end: "17:30", venue: "Al Noor Mosque", address: "Al Majaz, Sharjah, UAE" },
        { title: "Walima dinner", date: "2027-02-05", start: "19:30", end: "22:30", venue: "Al Majaz Ballroom", address: "Al Majaz, Sharjah, UAE" },
      ],
      closing: "May Allah bless them and unite them in goodness.",
      signoff: "With duas, the families of Ameen & Hiba",
    },
  },
  {
    slug: "zarin-emerald",
    music: "mehfil",
    name: "Zarin",
    category: "nikah",
    theme: "royal",
    palette: P.royalEmerald,
    description: "A royal emerald envelope with a golden seal for a regal Nikah.",
    photos: { gallery: ["nikahEmerald", "hijabBrideSage"] },
    content: {
      blessing: "Bismillahir Rahmanir Raheem",
      blessingArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      names: ["Shahid", "Ayisha"],
      headline: "Shahid & Ayisha",
      monogram: "SA",
      occasion: "The Nikah of",
      message: "We seek your presence and prayers as our families come together in the sacred bond of Nikah.",
      events: [
        { title: "Nikah", date: "2027-03-20", start: "10:30", venue: "Town Juma Masjid", address: "Kasaragod, Kerala" },
        { title: "Reception", date: "2027-03-20", start: "12:30", end: "16:00", venue: "Crescent Auditorium", address: "Kasaragod, Kerala" },
      ],
      closing: "Your duas mean the world to us.",
      signoff: "The families of Shahid & Ayisha",
    },
  },
  {
    slug: "jasmine-sage",
    music: "mehfil",
    photos: { gallery: ["hijabBrideSage", "nikahSage", "nikahBlush"] },
    name: "Jasmine",
    category: "nikah",
    theme: "floral",
    palette: P.floralSage,
    description: "Fresh sage greenery and jasmine blooms for Nikah and mylanchi nights.",
    content: {
      blessing: "Bismillahir Rahmanir Raheem",
      blessingArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      names: ["Irfan", "Nehla"],
      headline: "Irfan & Nehla",
      monogram: "IN",
      occasion: "invite you to their Nikah",
      message: "With hearts full of gratitude, we invite you to the mylanchi night and Nikah of our dear children.",
      events: [
        { title: "Mylanchi night", date: "2027-04-02", start: "19:00", end: "22:00", venue: "Bride's residence", address: "Perinthalmanna, Malappuram, Kerala", note: "Henna, songs and a little oppana" },
        { title: "Nikah", date: "2027-04-03", start: "11:00", venue: "Grand Masjid", address: "Perinthalmanna, Malappuram, Kerala" },
        { title: "Walima", date: "2027-04-03", start: "12:30", end: "15:30", venue: "Green Valley Auditorium", address: "Perinthalmanna, Malappuram, Kerala" },
      ],
      closing: "Please remember the couple in your duas.",
      signoff: "Irfan & Nehla's families",
    },
  },

  /* ---------- Engagement ---------- */
  {
    slug: "desert-arch",
    name: "Desert Arch",
    category: "engagement",
    theme: "arch",
    palette: P.archTerracotta,
    featured: true,
    description: "A warm boho arch with a setting sun and pampas lines — relaxed and modern.",
    content: {
      blessing: "We said yes",
      names: ["Aditya", "Kavya"],
      headline: "Aditya & Kavya",
      monogram: "AK",
      occasion: "Engagement ceremony",
      message: "We're engaged! Celebrate the start of our forever with a ring ceremony, good food and the people we love most.",
      events: [{ title: "Ring ceremony", date: "2027-02-20", start: "17:30", end: "21:00", venue: "The Garden Terrace", address: "Kakkanad, Kochi, Kerala" }],
      dressCode: "Earthy tones",
      closing: "Bring your smiles — we'll bring the rings.",
      signoff: "Aditya & Kavya",
    },
  },
  {
    slug: "plum-night",
    name: "Plum Night",
    category: "engagement",
    theme: "celestial",
    palette: P.celestialPlum,
    description: "Velvet plum sky and a soft golden moon for an evening engagement.",
    content: {
      blessing: "Written in the stars",
      names: ["Sinan", "Afna"],
      headline: "Sinan & Afna",
      monogram: "SA",
      occasion: "Engagement ceremony",
      message: "With the blessings of Allah and our families, we invite you to our engagement — an evening of duas, dinner and joy.",
      events: [{ title: "Engagement", date: "2027-01-31", start: "18:00", end: "21:00", venue: "Moonlight Banquet Hall", address: "Tirur, Malappuram, Kerala" }],
      closing: "Your duas make it complete.",
      signoff: "Sinan & Afna",
    },
  },
  {
    slug: "lavender-lane",
    name: "Lavender Lane",
    category: "engagement",
    theme: "floral",
    palette: P.floralLavender,
    description: "Lavender sprigs and wildflowers in a dreamy, light palette.",
    content: {
      blessing: "With joy, our families announce",
      names: ["Jerin", "Rose"],
      headline: "Jerin & Rose",
      monogram: "JR",
      occasion: "Engagement",
      message: "We invite you to join us at the church for our engagement and lunch after the ceremony.",
      events: [
        { title: "Engagement", date: "2027-03-13", start: "10:30", venue: "St. Joseph's Church", address: "Pala, Kottayam, Kerala" },
        { title: "Lunch", date: "2027-03-13", start: "12:30", end: "14:30", venue: "Parish Hall", address: "Pala, Kottayam, Kerala" },
      ],
      closing: "We'd love to see you there.",
      signoff: "Jerin & Rose",
    },
  },

  /* ---------- Save the date ---------- */
  {
    slug: "noir-save-the-date",
    name: "Noir",
    category: "save-the-date",
    theme: "editorial",
    palette: P.editorialNoir,
    featured: true,
    description: "Bold black-and-champagne typography — a save the date that feels like a film title.",
    content: {
      blessing: "Save the date",
      names: ["Karthik", "Diya"],
      headline: "Karthik & Diya",
      monogram: "KD",
      occasion: "are getting married",
      message: "Mark your calendars and book those flights — the formal invitation will follow.",
      events: [{ title: "The wedding", date: "2027-06-12", start: "10:00", venue: "Bengaluru", address: "Bengaluru, Karnataka, India" }],
      closing: "Formal invitation to follow.",
      signoff: "Karthik & Diya",
    },
  },
  {
    slug: "olive-grove",
    name: "Olive Grove",
    category: "save-the-date",
    theme: "arch",
    palette: P.archOlive,
    description: "Olive green arch, minimal lines — a calm, modern save the date.",
    content: {
      blessing: "Save the date",
      names: ["Sam", "Nikita"],
      headline: "Sam & Nikita",
      monogram: "SN",
      occasion: "are tying the knot",
      message: "We're getting married in Goa and we want you there. Details to follow soon.",
      events: [{ title: "Wedding weekend", date: "2027-11-20", start: "16:00", venue: "Goa", address: "Candolim, Goa, India" }],
      closing: "Invitation to follow.",
      signoff: "Sam & Nikita",
    },
  },
  {
    slug: "regal-navy",
    name: "Regal Navy",
    category: "save-the-date",
    theme: "royal",
    palette: P.royalNavy,
    description: "Navy envelope and gold seal — a formal save the date for family abroad.",
    content: {
      blessing: "Kindly save the date",
      names: ["Faris", "Lina"],
      headline: "Faris & Lina",
      monogram: "FL",
      occasion: "for the wedding of",
      message: "We are delighted to share that we will be married in Abu Dhabi. A formal invitation will follow.",
      events: [{ title: "Wedding", date: "2027-04-24", start: "19:00", venue: "Abu Dhabi", address: "Corniche, Abu Dhabi, UAE" }],
      closing: "Formal invitation to follow.",
      signoff: "Faris & Lina",
    },
  },

  /* ---------- Haldi & Mehendi ---------- */
  {
    slug: "marigold-haldi",
    photos: { gallery: ["haldiFamily", "haldiCouple"] },
    name: "Marigold",
    category: "haldi-mehendi",
    theme: "confetti",
    palette: P.confettiMarigold,
    description: "Sunny marigold and turmeric tones for a joyful haldi morning.",
    content: {
      blessing: "Turmeric, laughter & love",
      headline: "Anjali's Haldi",
      monogram: "AH",
      occasion: "You're invited to the haldi",
      badge: "Haldi",
      message: "Come dressed in yellow and ready to get messy — it's haldi time before the big day!",
      events: [{ title: "Haldi ceremony", date: "2027-01-23", start: "09:30", end: "12:30", venue: "Krishnan residence", address: "Thiruvalla, Pathanamthitta, Kerala" }],
      dressCode: "Yellow, please!",
      closing: "Bring your brightest smile.",
      signoff: "Anjali & family",
    },
  },
  {
    slug: "henna-bloom",
    music: "mehfil",
    photos: { gallery: ["hijabBrideSage", "nikahBlush"] },
    name: "Henna Bloom",
    category: "haldi-mehendi",
    theme: "floral",
    palette: P.floralPeach,
    description: "Peach blossoms and henna green for mehendi and mylanchi evenings.",
    content: {
      blessing: "A night of henna & music",
      headline: "Nasrin's Mehendi",
      monogram: "N",
      occasion: "Mehendi night",
      message: "Join us for an evening of henna, songs and sweets as we celebrate the bride-to-be.",
      events: [{ title: "Mehendi night", date: "2027-01-08", start: "18:30", end: "22:30", venue: "Ashraf residence", address: "Kozhikode, Kerala" }],
      dressCode: "Greens & pastels",
      closing: "Your hands, our henna.",
      signoff: "The bride's family",
    },
  },

  /* ---------- Birthday ---------- */
  {
    slug: "sweet-one",
    name: "Sweet One",
    category: "birthday",
    theme: "confetti",
    palette: P.confettiPink,
    featured: true,
    description: "Balloons, confetti and candy pink for a first birthday party.",
    content: {
      blessing: "Our little princess is turning",
      headline: "Aara turns one!",
      monogram: "A",
      occasion: "First birthday party",
      badge: "1",
      message: "One year of giggles and tiny toes! Join us for cake, games and lots of love as Aara celebrates her first birthday.",
      events: [{ title: "Birthday party", date: "2027-02-27", start: "16:00", end: "19:00", venue: "Funville Party Hall", address: "Al Nahda, Dubai, UAE" }],
      closing: "Come hungry for cake!",
      signoff: "Shibu, Neethu & Aara",
    },
  },
  {
    slug: "little-captain",
    name: "Little Captain",
    category: "birthday",
    theme: "confetti",
    palette: P.confettiSky,
    description: "Sky blue and sunshine orange for a kids' adventure party.",
    content: {
      blessing: "Ahoy! Captain Ayaan is turning",
      headline: "Ayaan is five!",
      monogram: "A",
      occasion: "Birthday adventure",
      badge: "5",
      message: "Set sail for games, treasure hunts and cake. Little crew members welcome!",
      events: [{ title: "Birthday party", date: "2027-03-14", start: "16:30", end: "19:30", venue: "Harbour Play Café", address: "Marine Drive, Kochi, Kerala" }],
      closing: "All hands on deck!",
      signoff: "Ayaan's family",
    },
  },
  {
    slug: "fifty-champagne",
    name: "Fifty & Fabulous",
    category: "birthday",
    theme: "editorial",
    palette: P.editorialChampagne,
    description: "Champagne tones and big editorial numerals for milestone birthdays.",
    content: {
      blessing: "Celebrating fifty years of",
      headline: "Lalitha at 50",
      monogram: "L",
      occasion: "a milestone birthday dinner",
      message: "Join us for an evening of dinner, stories and toasts as we celebrate Amma's fiftieth birthday.",
      events: [{ title: "Birthday dinner", date: "2027-05-22", start: "19:30", end: "22:30", venue: "The Terrace Restaurant", address: "Vazhuthacaud, Thiruvananthapuram, Kerala" }],
      dressCode: "Smart evening wear",
      closing: "It's a surprise — please don't tell her!",
      signoff: "Arun & Asha",
    },
  },

  /* ---------- Baby shower ---------- */
  {
    slug: "little-bloom",
    name: "Little Bloom",
    category: "baby-shower",
    theme: "confetti",
    palette: P.confettiMint,
    description: "Mint and blush pastels with floating balloons for a gentle baby shower.",
    content: {
      blessing: "A little one is on the way",
      headline: "Baby shower for Neha",
      monogram: "N",
      occasion: "Baby shower",
      badge: "Oh baby!",
      message: "Please join us for a baby shower honouring Neha — with games, sweets and blessings for the little one.",
      events: [{ title: "Baby shower", date: "2027-02-13", start: "15:30", end: "18:30", venue: "Neha's home", address: "Aluva, Ernakulam, Kerala" }],
      closing: "Bring your blessings and your best baby advice.",
      signoff: "Hosted by the family",
    },
  },
  {
    slug: "twinkle-star",
    name: "Twinkle",
    category: "baby-shower",
    theme: "celestial",
    palette: P.celestialDusk,
    description: "A dusky lilac sky and twinkling stars — a dreamy valakappu or baby shower.",
    content: {
      blessing: "Twinkle, twinkle, little star",
      headline: "Divya's Valakappu",
      monogram: "D",
      occasion: "Valakappu & baby shower",
      message: "With joy we invite you to bless Divya and the little star on the way at her valakappu ceremony.",
      events: [{ title: "Valakappu", date: "2027-03-27", start: "10:00", end: "13:00", venue: "Sreenivas residence", address: "Palakkad, Kerala" }],
      closing: "Bangles, blessings and a lovely lunch await.",
      signoff: "Sreenivas & family",
    },
  },

  /* ---------- Naming & Baptism ---------- */
  {
    slug: "thottil-noolukettu",
    music: "kaayal",
    name: "Thottil",
    category: "naming-ceremony",
    theme: "kasavu",
    palette: P.kasavuGreen,
    description: "Kasavu borders in leaf green with a golden lamp — for noolukettu and naming.",
    content: {
      blessing: "With the grace of the Almighty",
      headline: "Noolukettu of our little one",
      monogram: "N",
      occasion: "Noolukettu & naming ceremony",
      message: "Our son is twenty-eight days old, and we would love you to join us as we tie his first thread and give him his name.",
      events: [{ title: "Noolukettu", date: "2027-01-17", start: "10:00", end: "12:30", venue: "Mangalath House", address: "Ottapalam, Palakkad, Kerala" }],
      closing: "Come bless our little one.",
      signoff: "Hari, Revathi & family",
    },
  },
  {
    slug: "grace-baptism",
    name: "Grace",
    category: "naming-ceremony",
    theme: "floral",
    palette: P.floralSky,
    description: "Soft sky blue and dove-grey florals for a baptism or holy communion.",
    content: {
      blessing: "With grateful hearts",
      headline: "Baptism of Evan",
      monogram: "E",
      occasion: "Holy Baptism",
      message: "We invite you to join us as our son Evan receives the sacrament of Holy Baptism, followed by lunch.",
      events: [
        { title: "Holy Baptism", date: "2027-02-07", start: "09:30", venue: "St. Thomas Church", address: "Thrissur, Kerala" },
        { title: "Lunch", date: "2027-02-07", start: "12:00", end: "14:00", venue: "Parish Hall", address: "Thrissur, Kerala" },
      ],
      closing: "Your prayers are our blessing.",
      signoff: "George, Sherin & Evan",
    },
  },
  {
    slug: "barakah-aqiqah",
    music: "mehfil",
    name: "Barakah",
    category: "naming-ceremony",
    theme: "arabesque",
    palette: P.arabesqueSand,
    description: "Sand and teal geometric patterns for an Aqiqah or naming.",
    content: {
      blessing: "In the name of Allah, the Most Gracious, the Most Merciful",
      blessingArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      headline: "Aqiqah of Zayan",
      monogram: "Z",
      occasion: "Aqiqah",
      message: "Alhamdulillah, Allah has blessed us with a baby boy. Please join us for the Aqiqah of our son, Muhammed Zayan.",
      events: [{ title: "Aqiqah lunch", date: "2027-01-29", start: "12:30", end: "15:00", venue: "Family residence", address: "Al Qusais, Dubai, UAE" }],
      closing: "Please remember Zayan in your duas.",
      signoff: "Nashid, Rinsha & Zayan",
    },
  },

  /* ---------- Housewarming ---------- */
  {
    slug: "nilavilakku-home",
    music: "kaayal",
    name: "Nilavilakku",
    category: "housewarming",
    theme: "kasavu",
    palette: P.kasavuMaroon,
    featured: true,
    description: "Maroon-bordered kasavu and a glowing lamp for a traditional gruhapravesham.",
    content: {
      blessing: "Gruhapravesham",
      headline: "Our new home, Sreeragam",
      monogram: "S",
      occasion: "Housewarming ceremony",
      message: "With the blessings of the Almighty, we are entering our new home. We would be delighted to have you with us for the gruhapravesham and lunch.",
      events: [{ title: "Gruhapravesham", date: "2027-02-11", start: "06:30", end: "13:00", venue: "Sreeragam", address: "Kaloor, Kochi, Kerala", note: "Lunch from 12:00" }],
      closing: "Our doors are open — come in.",
      signoff: "Rajeev, Smitha & family",
    },
  },
  {
    slug: "home-arch",
    name: "Home Arch",
    category: "housewarming",
    theme: "arch",
    palette: P.archSand,
    description: "A clean sandstone arch — a modern housewarming for city apartments.",
    content: {
      blessing: "New keys, new memories",
      headline: "Housewarming at No. 1204",
      monogram: "SR",
      occasion: "Housewarming",
      message: "We finally have a place to call home! Come over for dinner and help us make the first memories.",
      events: [{ title: "Housewarming dinner", date: "2027-03-05", start: "19:30", end: "23:00", venue: "Apartment 1204, Marina Heights", address: "Dubai Marina, Dubai, UAE" }],
      closing: "Bring your appetite — we've got the rest.",
      signoff: "Sajid & Rinsha",
    },
  },

  /* ---------- Anniversary ---------- */
  {
    slug: "silver-jubilee",
    name: "Silver Jubilee",
    category: "anniversary",
    theme: "royal",
    palette: P.royalSilver,
    description: "Silver foil and charcoal — a dignified 25th anniversary celebration.",
    content: {
      blessing: "Twenty-five years of love",
      names: ["Thomas", "Mary"],
      headline: "Thomas & Mary",
      monogram: "TM",
      occasion: "Silver jubilee of",
      message: "Please join us for a thanksgiving mass and dinner as we celebrate twenty-five years of our parents' marriage.",
      events: [
        { title: "Thanksgiving mass", date: "2027-04-10", start: "17:00", venue: "St. Antony's Church", address: "Kaloor, Kochi, Kerala" },
        { title: "Dinner", date: "2027-04-10", start: "19:00", end: "22:00", venue: "Silverline Hall", address: "Kaloor, Kochi, Kerala" },
      ],
      closing: "Here's to twenty-five more.",
      signoff: "Their children, Ann & Jose",
    },
  },
  {
    slug: "golden-years",
    name: "Golden Years",
    category: "anniversary",
    theme: "editorial",
    palette: P.editorialGold,
    description: "Gold numerals and generous whitespace for a 50th wedding anniversary.",
    content: {
      blessing: "Fifty golden years",
      names: ["Gopinathan", "Sarada"],
      headline: "Gopinathan & Sarada",
      monogram: "GS",
      occasion: "golden wedding anniversary",
      message: "Fifty years ago, they promised each other forever. Join the family for lunch as we celebrate a lifetime together.",
      events: [{ title: "Anniversary lunch", date: "2027-05-30", start: "12:00", end: "15:00", venue: "Heritage Hall", address: "Kollam, Kerala" }],
      closing: "Fifty years, one love.",
      signoff: "Children & grandchildren",
    },
  },

  /* ---------- Corporate ---------- */
  {
    slug: "launch-night",
    name: "Launch Night",
    category: "corporate",
    theme: "editorial",
    palette: P.editorialCorporate,
    description: "A sleek dark invitation for product launches and brand evenings.",
    content: {
      blessing: "You're invited",
      headline: "Luma Studio launch",
      monogram: "LS",
      occasion: "Launch evening",
      message: "Be among the first to see our new collection. An evening of previews, conversations and canapés.",
      events: [{ title: "Launch evening", date: "2027-03-18", start: "19:00", end: "22:00", venue: "Gallery 9", address: "Alserkal Avenue, Al Quoz, Dubai, UAE" }],
      dressCode: "Cocktail",
      closing: "Please RSVP — limited spaces.",
      signoff: "Team Luma",
    },
  },
  {
    slug: "grand-opening",
    name: "Grand Opening",
    category: "corporate",
    theme: "royal",
    palette: P.royalCharcoal,
    description: "Charcoal and gold leaf for store inaugurations and grand openings.",
    content: {
      blessing: "Cordially invites you",
      headline: "Saffron & Oud",
      monogram: "SO",
      occasion: "Grand opening of",
      message: "We are delighted to invite you to the inauguration of our new flagship store. Join us for the ribbon cutting and refreshments.",
      events: [{ title: "Inauguration", date: "2027-02-25", start: "18:00", end: "21:00", venue: "Saffron & Oud flagship", address: "Al Wahda, Abu Dhabi, UAE" }],
      closing: "We look forward to welcoming you.",
      signoff: "The Saffron & Oud team",
    },
  },
  /* ================= Photo-led designs ================= */
  {
    slug: "malabar-film",
    name: "Malabar Film",
    category: "nikah",
    theme: "cinematic",
    palette: P.cinematicCrimson,
    featured: true,
    music: "mehfil",
    description: "A cinematic photo website — full-screen portraits, your story, a scratch-to-reveal date and a gallery.",
    photos: {
      hero: "nikahBlush",
      portrait: "hijabBrideSage",
      gallery: ["nikahEmerald", "nikahMaroon", "nikahSage", "nikahIceBlue", "nikahLavender"],
    },
    story: [
      { when: "2024", title: "A family visit", text: "Our families met over chai and pathiri, and kept finding reasons to meet again.", photo: "nikahSage" },
      { when: "2025", title: "The yes", text: "One quiet evening, two families, and a ring passed across the table with a dua.", photo: "nikahIceBlue" },
      { when: "2027", title: "Our Nikah", text: "With Allah's blessing, we begin the rest of our story — and we'd love you there.", photo: "nikahEmerald" },
    ],
    content: {
      blessing: "In the name of Allah, the Most Gracious, the Most Merciful",
      blessingArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      names: ["Shamil", "Diya"],
      headline: "Shamil & Diya",
      monogram: "SD",
      occasion: "Request the honour of your presence and duas at their Nikah",
      message:
        "With the grace of Allah and the blessings of our elders, we invite you and your family to the Nikah of our children, followed by the walima.",
      people: [
        { role: "The groom", name: "Muhammed Shamil", detail: "Son of Mr. Abdul Latheef & Mrs. Rasiya, Kozhikode" },
        { role: "The bride", name: "Fathima Diya", detail: "Daughter of Mr. Shoukath Ali & Mrs. Jaseena, Malappuram" },
      ],
      verse: { arabic: "وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً", text: "And He placed between you affection and mercy.", ref: "Surah Ar-Rum 30:21" },
      events: [
        { title: "Mylanchi night", date: "2027-02-12", start: "19:00", end: "22:30", venue: "Bride's residence", address: "Kottakkal, Malappuram, Kerala", note: "Henna, oppana and sweets" },
        { title: "Nikah", date: "2027-02-14", start: "11:00", end: "12:00", venue: "Juma Masjid", address: "Kottakkal, Malappuram, Kerala" },
        { title: "Walima", date: "2027-02-14", start: "12:30", end: "16:00", venue: "Pearl Convention Centre", address: "Kottakkal, Malappuram, Kerala" },
      ],
      closing: "Please keep us in your duas.",
      signoff: "Latheef & Shoukath families",
      hashtag: "#ShamilWedsDiya",
    },
  },
  {
    slug: "altar-story",
    name: "Altar Story",
    category: "wedding",
    theme: "cinematic",
    palette: P.cinematicKerala,
    featured: true,
    music: "first-light",
    description: "A cinematic church-wedding website — the ring exchange, minnukettu and manthrakodi as story chapters, with scratch reveal and gallery.",
    photos: { hero: "churchRings", portrait: "christianBride", gallery: ["minnukettu", "manthrakodi", "receptionCouple", "christianBride"] },
    story: [
      { when: "The vows", title: "Rings at the altar", text: "Before God and our families, we promise each other a lifetime.", photo: "churchRings" },
      { when: "Minnukettu", title: "The minnu", text: "The thread of seven strands, tied with the blessing of the Church.", photo: "minnukettu" },
      { when: "Manthrakodi", title: "The wedding saree", text: "The manthrakodi placed over her head — the gift that makes us family.", photo: "manthrakodi" },
    ],
    content: {
      blessing: "Together with their families",
      names: ["Alan", "Riya"],
      headline: "Alan & Riya",
      monogram: "AR",
      occasion: "Invite you to witness their Holy Matrimony",
      message: "By the grace of God and with the blessings of our parents, we invite you to our wedding Holy Mass and the reception that follows.",
      people: [
        { role: "The groom", name: "Alan Mathew", detail: "Son of Mr. Mathew Joseph & Mrs. Sherly Mathew, Kottayam" },
        { role: "The bride", name: "Riya Thomas", detail: "Daughter of Mr. Thomas Kurian & Mrs. Mini Thomas, Pala" },
      ],
      verse: { text: "What therefore God has joined together, don't let man separate.", ref: "Mark 10:9 (WEB)" },
      events: [
        { title: "Holy Matrimony", date: "2027-01-28", start: "11:00", end: "12:30", venue: "St. Thomas Forane Church", address: "Pala, Kottayam, Kerala" },
        { title: "Reception", date: "2027-01-28", start: "13:00", end: "16:00", venue: "Riverside Convention Centre", address: "Pala, Kottayam, Kerala" },
      ],
      closing: "Your presence and prayers are our greatest gift.",
      signoff: "Alan & Riya",
      hashtag: "#AlanWedsRiya",
    },
  },
  {
    slug: "golden-hour",
    name: "Golden Hour",
    category: "wedding",
    theme: "cinematic",
    palette: P.cinematicNight,
    music: "first-light",
    description: "Moody, dark and gold — a full-screen photo website for evening weddings.",
    photos: { hero: "nikahLavender", portrait: "hijabBrideSage", gallery: ["nikahMaroon", "nikahBlush", "nikahIceBlue", "nikahEmerald"] },
    content: {
      blessing: "Bismillahir Rahmanir Raheem",
      names: ["Adil", "Nourin"],
      headline: "Adil & Nourin",
      monogram: "AN",
      occasion: "Nikah & reception, Dubai",
      message: "Alhamdulillah — we're getting married. Join us for the Nikah and an evening reception with family and friends.",
      events: [
        { title: "Nikah", date: "2027-03-12", start: "17:00", end: "18:00", venue: "Al Farooq Mosque", address: "Al Safa, Dubai, UAE" },
        { title: "Reception", date: "2027-03-12", start: "19:30", end: "23:00", venue: "The Grand Ballroom", address: "Al Habtoor City, Dubai, UAE" },
      ],
      dressCode: "Formal, jewel tones",
      closing: "See you at golden hour.",
      signoff: "Adil & Nourin",
    },
  },
  {
    slug: "marigold-film",
    name: "Marigold Film",
    category: "haldi-mehendi",
    theme: "cinematic",
    palette: P.cinematicSun,
    music: "confetti",
    description: "A sunny full-screen photo invitation for haldi mornings.",
    photos: { hero: "haldiFamily", gallery: ["haldiCouple", "hinduBrideRed"] },
    content: {
      blessing: "Turmeric, flowers & laughter",
      headline: "Anupama's Haldi",
      monogram: "A",
      occasion: "Come in yellow — it's haldi time",
      message: "Before the wedding, a morning of turmeric, marigolds, music and a lot of laughter. Wear yellow and come ready to get messy.",
      events: [{ title: "Haldi", date: "2027-02-06", start: "09:00", end: "12:30", venue: "Anupama's home", address: "Tripunithura, Ernakulam, Kerala" }],
      dressCode: "Yellow, please",
      closing: "Bring your brightest smile.",
      signoff: "Anupama & family",
    },
  },
  {
    slug: "mughal-arch",
    name: "Mughal Arch",
    category: "nikah",
    theme: "mughal",
    palette: P.mughalIvory,
    featured: true,
    music: "mehfil",
    description: "Ivory jali, a gilded arch framing your photo, and Bismillah in gold — with scratch reveal.",
    photos: { hero: "hijabBrideSage", portrait: "hijabBrideSage", gallery: ["nikahMaroon", "nikahBlush", "nikahEmerald"] },
    content: {
      blessing: "In the name of Allah, the Most Gracious, the Most Merciful",
      blessingArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      names: ["Anas", "Shahana"],
      headline: "Anas & Shahana",
      monogram: "AS",
      occasion: "Nikah ceremony",
      message: "By the will of Allah and with the blessings of our parents, we request your presence and duas at our Nikah and walima.",
      people: [
        { role: "The groom", name: "Muhammed Anas", detail: "Son of Mr. Basheer & Mrs. Sabira, Thalassery" },
        { role: "The bride", name: "Shahana Sherin", detail: "Daughter of Mr. Hamza & Mrs. Ramla, Kannur" },
      ],
      events: [
        { title: "Nikah", date: "2027-01-24", start: "10:30", end: "11:30", venue: "Odathil Palli", address: "Thalassery, Kannur, Kerala" },
        { title: "Walima", date: "2027-01-24", start: "12:30", end: "16:00", venue: "Seabreeze Auditorium", address: "Thalassery, Kannur, Kerala" },
      ],
      closing: "May Allah bless this union.",
      signoff: "Basheer & Hamza families",
    },
  },
  {
    slug: "jali-rose",
    name: "Jali Rose",
    category: "wedding",
    theme: "mughal",
    palette: P.mughalRose,
    music: "first-light",
    description: "Rose-gold arch and lattice, with the bride's portrait in a palace window.",
    photos: { hero: "hinduBrideRed", portrait: "hinduBrideRed", gallery: ["groomSherwani", "haldiFamily"] },
    content: {
      blessing: "With the blessings of our elders",
      names: ["Vivek", "Aswathy"],
      headline: "Vivek & Aswathy",
      monogram: "VA",
      occasion: "Wedding ceremony",
      message: "We joyfully invite you to bless us on our wedding day and join us for the reception that evening.",
      events: [
        { title: "Wedding", date: "2027-05-02", start: "10:45", end: "11:30", venue: "Sree Durga Auditorium", address: "Kollam, Kerala" },
        { title: "Reception", date: "2027-05-02", start: "18:30", end: "21:30", venue: "The Raviz", address: "Ashtamudi, Kollam, Kerala" },
      ],
      closing: "Your presence is our blessing.",
      signoff: "Vivek & Aswathy",
    },
  },
  {
    slug: "ivory-jharokha",
    name: "Jharokha",
    category: "engagement",
    theme: "mughal",
    palette: P.mughalSage,
    music: "mehfil",
    description: "Sage lattice and a gilded window — an engagement invitation with Arabic calligraphy.",
    photos: { hero: "nikahSage", gallery: ["nikahIceBlue", "hijabBrideSage"] },
    content: {
      blessing: "In the name of Allah, the Most Gracious, the Most Merciful",
      blessingArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      names: ["Hashim", "Liyana"],
      headline: "Hashim & Liyana",
      monogram: "HL",
      occasion: "Engagement",
      message: "Alhamdulillah, our families have agreed. We invite you to our engagement ceremony and dinner.",
      events: [{ title: "Engagement", date: "2027-02-20", start: "18:30", end: "21:30", venue: "Al Nahda Hall", address: "Al Nahda, Sharjah, UAE" }],
      closing: "Please keep us in your duas.",
      signoff: "Hashim & Liyana",
    },
  },
  {
    slug: "mylanchi-night",
    name: "Mylanchi Night",
    category: "haldi-mehendi",
    theme: "mughal",
    palette: P.mughalHenna,
    music: "mehfil",
    description: "Henna-green arch, lattice and gold — for mylanchi and mehendi evenings.",
    photos: { hero: "hijabBrideSage", gallery: ["nikahBlush", "nikahEmerald"] },
    content: {
      blessing: "A night of henna, songs & sweets",
      headline: "Liya's Mylanchi",
      monogram: "L",
      occasion: "Mylanchi night",
      message: "Join us for an evening of henna, oppana and mappila songs as we celebrate our Liya before her Nikah.",
      events: [{ title: "Mylanchi night", date: "2027-03-04", start: "19:00", end: "22:30", venue: "Family residence", address: "Ponnani, Malappuram, Kerala" }],
      dressCode: "Greens & golds",
      closing: "Bring your hands — we'll bring the henna.",
      signoff: "Liya's family",
    },
  },
  {
    slug: "linen-notes",
    name: "Linen Notes",
    category: "save-the-date",
    theme: "scrapbook",
    palette: P.scrapLinen,
    featured: true,
    music: "evergreen",
    description: "Polaroids, washi tape and a typewritten date on linen — a scrapbook save the date.",
    photos: { hero: "nikahSage", portrait: "nikahBlush", gallery: ["nikahEmerald", "nikahIceBlue"] },
    content: {
      blessing: "Save the date",
      names: ["Nihal", "Hanan"],
      headline: "Nihal & Hanan",
      monogram: "NH",
      occasion: "are getting married, in sha Allah",
      message: "Mark your calendars and book your flights home — the formal invitation will follow soon.",
      events: [{ title: "Nikah", date: "2027-08-21", start: "11:00", venue: "Kochi", address: "Kochi, Kerala, India" }],
      closing: "Invitation to follow.",
      signoff: "Nihal & Hanan",
    },
  },
  {
    slug: "postcard-love",
    name: "Postcard",
    category: "engagement",
    theme: "scrapbook",
    palette: P.scrapCoast,
    music: "mehfil",
    description: "Coastal blues and taped polaroids — a relaxed engagement invitation.",
    photos: { hero: "nikahIceBlue", portrait: "nikahLavender", gallery: ["nikahSage", "hijabBrideSage"] },
    content: {
      blessing: "We're engaged",
      names: ["Rameez", "Fida"],
      headline: "Rameez & Fida",
      monogram: "RF",
      occasion: "Engagement by the sea, in sha Allah",
      message: "Alhamdulillah, our families have said yes! Join us for the ring ceremony and dinner by the sea.",
      events: [{ title: "Engagement", date: "2027-02-27", start: "17:00", end: "21:00", venue: "Beach House", address: "Cherai, Ernakulam, Kerala" }],
      dressCode: "Pastels",
      closing: "Please keep us in your duas.",
      signoff: "Rameez & Fida",
    },
  },
  {
    slug: "ten-years",
    name: "Ten Years",
    category: "anniversary",
    theme: "scrapbook",
    palette: P.scrapBlush,
    music: "evergreen",
    description: "A scrapbook of memories for a tenth anniversary dinner.",
    photos: { hero: "nikahLavender", portrait: "nikahMaroon", gallery: ["nikahIceBlue", "nikahBlush"] },
    content: {
      blessing: "Ten years",
      names: ["Rashid", "Sahla"],
      headline: "Rashid & Sahla",
      monogram: "RS",
      occasion: "celebrating ten years of marriage",
      message: "A decade, two kids and countless cups of sulaimani later — join us for a family dinner to say Alhamdulillah.",
      events: [{ title: "Anniversary dinner", date: "2027-04-16", start: "20:00", end: "23:00", venue: "Mandi House", address: "Al Barsha, Dubai, UAE" }],
      closing: "Here's to the next ten.",
      signoff: "Rashid & Sahla",
    },
  },
  {
    slug: "premium-gold",
    name: "Premium Gold",
    category: "nikah",
    theme: "noor",
    palette: P.noorGold,
    featured: true,
    music: "mehfil",
    description: "Near-black, drifting gold dust and an octagonal frame — a luxurious Nikah invitation.",
    photos: { portrait: "nikahMaroon", gallery: ["nikahLavender", "nikahIceBlue", "nikahBlush", "nikahEmerald"] },
    content: {
      blessing: "In the name of Allah, the Most Gracious, the Most Merciful",
      blessingArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      names: ["Jasim", "Nihala"],
      headline: "Jasim & Nihala",
      monogram: "JN",
      occasion: "The Nikah of",
      message: "With hearts full of gratitude to Allah, we invite you to witness the Nikah of our children and share the walima dinner.",
      people: [
        { role: "The groom", name: "Muhammed Jasim", detail: "Son of Mr. Sulaiman & Mrs. Najma, Abu Dhabi" },
        { role: "The bride", name: "Nihala Fathima", detail: "Daughter of Mr. Abdul Kareem & Mrs. Saleena, Dubai" },
      ],
      verse: { arabic: "وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً", text: "And He placed between you affection and mercy.", ref: "Surah Ar-Rum 30:21" },
      events: [
        { title: "Nikah", date: "2027-02-19", start: "16:30", end: "17:30", venue: "Sheikh Khalifa Mosque", address: "Al Ain, Abu Dhabi, UAE" },
        { title: "Walima dinner", date: "2027-02-19", start: "19:30", end: "23:00", venue: "Palace Ballroom", address: "Al Ain, Abu Dhabi, UAE" },
      ],
      closing: "May Allah unite them in goodness.",
      signoff: "Sulaiman & Abdul Kareem families",
    },
  },
  {
    slug: "noor-walima",
    name: "Walima Noor",
    category: "nikah",
    theme: "noor",
    palette: P.noorEmerald,
    music: "mehfil",
    description: "Deep emerald with gold dust — an elegant walima or reception invitation.",
    photos: { portrait: "nikahEmerald", gallery: ["nikahBlush", "nikahSage"] },
    content: {
      blessing: "Bismillahir Rahmanir Raheem",
      blessingArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
      names: ["Fadil", "Rinsha"],
      headline: "Fadil & Rinsha",
      monogram: "FR",
      occasion: "Walima reception",
      message: "Alhamdulillah, Fadil and Rinsha are now married. Please join us for the walima reception and dinner.",
      events: [{ title: "Walima", date: "2027-03-26", start: "19:00", end: "22:30", venue: "Emerald Convention Centre", address: "Perinthalmanna, Malappuram, Kerala" }],
      closing: "Your presence completes our joy.",
      signoff: "The families of Fadil & Rinsha",
    },
  },
  {
    slug: "gold-reception",
    name: "Wine & Gold",
    category: "wedding",
    theme: "noor",
    palette: P.noorWine,
    music: "first-light",
    description: "Wine-dark velvet and gold dust for a glamorous evening reception.",
    photos: { portrait: "hinduBrideRed", gallery: ["groomSherwani", "haldiFamily"] },
    content: {
      blessing: "With the blessings of our families",
      names: ["Sreerag", "Anupama"],
      headline: "Sreerag & Anupama",
      monogram: "SA",
      occasion: "Wedding reception",
      message: "We tied the knot in the morning — join us in the evening to dine, dance and celebrate.",
      events: [{ title: "Reception", date: "2027-02-08", start: "19:00", end: "22:30", venue: "Le Méridien Convention Centre", address: "Maradu, Kochi, Kerala" }],
      dressCode: "Evening glam",
      closing: "Let's celebrate.",
      signoff: "Sreerag & Anupama",
    },
  },

];

export const getTemplate = (slug: string) => templates.find((t) => t.slug === slug);
export const templatesByCategory = (slug: string) => templates.filter((t) => t.category === slug);
export const featuredTemplates = templates.filter((t) => t.featured);

const categoryMusic: Record<CategorySlug, TrackId> = {
  wedding: "first-light",
  nikah: "mehfil",
  engagement: "first-light",
  "save-the-date": "evergreen",
  "haldi-mehendi": "confetti",
  birthday: "confetti",
  "baby-shower": "starlit",
  "naming-ceremony": "starlit",
  housewarming: "kaayal",
  anniversary: "evergreen",
  corporate: "evergreen",
};

/** The track a template starts with (null = no music). */
export const musicFor = (t: Template): TrackId | null => (t.music === undefined ? categoryMusic[t.category] : t.music);
