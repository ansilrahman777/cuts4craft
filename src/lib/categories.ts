export type CategorySlug =
  | "wedding"
  | "nikah"
  | "engagement"
  | "save-the-date"
  | "haldi-mehendi"
  | "birthday"
  | "baby-shower"
  | "naming-ceremony"
  | "housewarming"
  | "anniversary"
  | "corporate";

export type Category = {
  slug: CategorySlug;
  name: string;
  short: string;
  /** SEO title, without the brand suffix */
  seoTitle: string;
  seoDescription: string;
  intro: string;
  body: string[];
  includes: string[];
  keywords: string[];
  /** Tile colours on the marketing site */
  tone: { bg: string; ink: string };
};

export const categories: Category[] = [
  {
    slug: "wedding",
    name: "Wedding",
    short: "Ceremony, reception and every family event in one link.",
    seoTitle: "Digital Wedding Invitations & Wedding Invitation Websites",
    seoDescription:
      "Premium digital wedding invitation websites with tap-to-open reveal, countdown, venue maps, RSVP and WhatsApp sharing. Kerala, Hindu, Christian and modern designs for India and the UAE.",
    intro:
      "A wedding invitation your guests open like an envelope — then find the muhurtham time, the reception venue and the route on one page.",
    body: [
      "Every Cuts 4 Craft wedding invitation is a small website built for your day. Guests tap to open, see your names and date, and scroll through each function — betrothal, wedding, reception — with times, venues and a one-tap Google Maps link.",
      "Choose a preset design and we customise the colours, fonts, wording and language, or ask us to create something entirely new. Pair it with printed cards from our craft studio for elders who prefer paper.",
    ],
    includes: ["Wedding ceremony", "Reception", "Church wedding", "Temple wedding", "Destination wedding"],
    keywords: ["digital wedding invitation", "wedding invitation website", "Kerala wedding invitation", "wedding e-invite UAE"],
    tone: { bg: "#955961", ink: "#fbf6f4" },
  },
  {
    slug: "nikah",
    name: "Nikah",
    short: "Bismillah openings, arches and Quranic verses done with care.",
    seoTitle: "Nikah Invitations — Digital Muslim Wedding Invitation Websites",
    seoDescription:
      "Elegant digital Nikah invitations with Bismillah, Arabic calligraphy, Islamic geometric patterns, walima details, maps and RSVP. Designed for families in Kerala and the UAE.",
    intro:
      "Nikah and walima invitations that open with Bismillah and carry the warmth of the family's dua — in English, Malayalam or Arabic.",
    body: [
      "Our Nikah designs draw on arches, geometric star patterns and gold leaf. Add the Nikah, walima and mylanchi (henna) nights as separate events, each with its own time and location.",
      "Arabic text is set in proper Naskh typography, and verses can be shown with your preferred translation.",
    ],
    includes: ["Nikah", "Walima", "Mylanchi night", "Reception"],
    keywords: ["Nikah invitation", "Muslim wedding invitation", "walima invitation", "Islamic wedding e-invite"],
    tone: { bg: "#1f4d43", ink: "#f3e9d2" },
  },
  {
    slug: "engagement",
    name: "Engagement",
    short: "Ring ceremonies and betrothals, announced beautifully.",
    seoTitle: "Engagement Invitations — Digital Betrothal & Ring Ceremony Invites",
    seoDescription:
      "Digital engagement and betrothal invitations with countdown, venue map and RSVP. Elegant, modern and traditional designs shared as a single WhatsApp link.",
    intro: "Announce the yes. Engagement invitations for ring ceremonies, betrothals and nischayam functions.",
    body: [
      "Engagement invitations are usually shared quickly with a smaller circle — a link is perfect. Pick a design, send us the details and share it the same week.",
      "Want the wedding invitation to match later? We keep your engagement design on file so both feel like one story.",
    ],
    includes: ["Ring ceremony", "Betrothal", "Nischayam", "Mangni"],
    keywords: ["engagement invitation", "betrothal invitation", "ring ceremony invitation", "digital engagement invite"],
    tone: { bg: "#e7c9c3", ink: "#3a1e25" },
  },
  {
    slug: "save-the-date",
    name: "Save the Date",
    short: "The first hello, months before the big day.",
    seoTitle: "Save the Date Invitations — Digital Save the Date Cards",
    seoDescription:
      "Digital save the date cards and mini websites with a live countdown. Share months ahead with family abroad, then upgrade to the full invitation.",
    intro: "Give guests abroad time to book flights — a save the date with a live countdown to your day.",
    body: [
      "A save the date only needs a few lines: names, date and city. We make it beautiful and add a countdown so it stays useful until the full invitation arrives.",
    ],
    includes: ["Wedding save the date", "Engagement save the date", "Destination save the date"],
    keywords: ["save the date", "digital save the date", "save the date card online"],
    tone: { bg: "#2b2f36", ink: "#eed9d6" },
  },
  {
    slug: "haldi-mehendi",
    name: "Haldi & Mehendi",
    short: "Colourful invites for the pre-wedding celebrations.",
    seoTitle: "Haldi & Mehendi Invitations — Digital Pre-Wedding Invites",
    seoDescription:
      "Vibrant digital haldi, mehendi, mylanchi and sangeet invitations with dress-code notes, maps and RSVP. Matching sets for your wedding week.",
    intro: "Haldi mornings, mehendi evenings and sangeet nights — bright invitations with dress codes built in.",
    body: [
      "Pre-wedding functions have their own mood. Add a dress-code line, a playlist note or a 'bring your dancing shoes' message, and we'll style it to match.",
    ],
    includes: ["Haldi", "Mehendi", "Mylanchi", "Sangeet", "Bridal shower"],
    keywords: ["haldi invitation", "mehendi invitation", "mylanchi invitation", "sangeet invitation"],
    tone: { bg: "#e2b33c", ink: "#3a1e25" },
  },
  {
    slug: "birthday",
    name: "Birthday",
    short: "First birthdays to fiftieth — playful or elegant.",
    seoTitle: "Birthday Invitations — Digital Birthday Party Invitation Websites",
    seoDescription:
      "Fun and elegant digital birthday invitations for first birthdays, kids' parties and milestone celebrations — with theme, countdown, map and RSVP.",
    intro: "From a first birthday to a fiftieth — invitations with balloons, confetti or quiet elegance.",
    body: [
      "Kids' party, milestone dinner or surprise celebration — share the theme, time and place in one link, and collect RSVPs so you know how much cake to order.",
    ],
    includes: ["First birthday", "Kids' party", "Milestone birthday", "Surprise party"],
    keywords: ["birthday invitation", "first birthday invitation", "digital birthday invite", "kids party invitation"],
    tone: { bg: "#f2b8c6", ink: "#3a1e25" },
  },
  {
    slug: "baby-shower",
    name: "Baby Shower",
    short: "Soft, sweet invitations for the little one on the way.",
    seoTitle: "Baby Shower Invitations — Digital Baby Shower & Valakappu Invites",
    seoDescription:
      "Sweet digital baby shower, seemantham and valakappu invitations in soft pastels — with event details, map and RSVP.",
    intro: "Baby showers, seemantham and valakappu — gentle pastel invitations for a very special wait.",
    body: [
      "Keep it a surprise or reveal it on the day — our baby shower designs come in blush, sky and mint, and you can add a gift registry or wishes note.",
    ],
    includes: ["Baby shower", "Seemantham", "Valakappu", "Gender reveal"],
    keywords: ["baby shower invitation", "valakappu invitation", "seemantham invitation", "gender reveal invitation"],
    tone: { bg: "#bcd7e6", ink: "#1f3a4a" },
  },
  {
    slug: "naming-ceremony",
    name: "Naming & Baptism",
    short: "Noolukettu, Aqiqah, Baptism and naming ceremonies.",
    seoTitle: "Naming Ceremony & Baptism Invitations — Noolukettu, Aqiqah, Baptism",
    seoDescription:
      "Digital invitations for naming ceremonies, noolukettu, Aqiqah, baptism and first holy communion — gentle designs with maps and RSVP.",
    intro: "Welcome the newest member of the family — naming, noolukettu, Aqiqah, baptism and holy communion invitations.",
    body: [
      "Every tradition names its children differently. Tell us the ceremony and we'll set the right blessing at the top of the invitation.",
    ],
    includes: ["Naming ceremony", "Noolukettu", "Aqiqah", "Baptism", "First Holy Communion"],
    keywords: ["naming ceremony invitation", "baptism invitation", "noolukettu invitation", "aqiqah invitation"],
    tone: { bg: "#d9e4d2", ink: "#26392b" },
  },
  {
    slug: "housewarming",
    name: "Housewarming",
    short: "Gruhapravesham and new-home blessings.",
    seoTitle: "Housewarming Invitations — Digital Gruhapravesham Invites",
    seoDescription:
      "Traditional and modern digital housewarming and gruhapravesham invitations with lamp motifs, address map and RSVP.",
    intro: "Open the doors to your new home — gruhapravesham and housewarming invitations with the address one tap away.",
    body: [
      "New homes are often hard to find. Your invitation includes a precise map pin so guests arrive without a single phone call.",
    ],
    includes: ["Gruhapravesham", "Housewarming", "Paalukachal", "House blessing"],
    keywords: ["housewarming invitation", "gruhapravesham invitation", "griha pravesh invitation"],
    tone: { bg: "#f3e2b5", ink: "#5b2a12" },
  },
  {
    slug: "anniversary",
    name: "Anniversary",
    short: "Silver, golden and every year worth toasting.",
    seoTitle: "Anniversary Invitations — Digital Silver & Golden Jubilee Invites",
    seoDescription:
      "Elegant digital anniversary invitations for 25th silver and 50th golden jubilees — with countdown, venue map and RSVP.",
    intro: "Twenty-five years, fifty years — anniversary invitations that feel as considered as the marriage.",
    body: [
      "Anniversary celebrations are often organised by children for their parents. We make it simple to plan the surprise and gather everyone.",
    ],
    includes: ["Silver jubilee", "Golden jubilee", "Vow renewal", "Anniversary dinner"],
    keywords: ["anniversary invitation", "silver jubilee invitation", "golden jubilee invitation"],
    tone: { bg: "#c9ced6", ink: "#2b2f36" },
  },
  {
    slug: "corporate",
    name: "Corporate & Launch",
    short: "Product launches, inaugurations and annual events.",
    seoTitle: "Corporate Event Invitations — Digital Launch & Inauguration Invites",
    seoDescription:
      "Professional digital invitations for product launches, store inaugurations, annual days and corporate events — branded, mobile-first, with RSVP.",
    intro: "Shop openings, product launches and annual days — branded invitations that look like your company.",
    body: [
      "We set the invitation in your brand colours and fonts, add your logo and agenda, and collect guest confirmations for planning.",
    ],
    includes: ["Inauguration", "Product launch", "Annual day", "Conference", "Gala dinner"],
    keywords: ["corporate event invitation", "inauguration invitation", "launch event invitation"],
    tone: { bg: "#1d2027", ink: "#d8c09a" },
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
