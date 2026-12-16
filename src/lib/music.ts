/**
 * Background music library. Every track here is an original composition
 * synthesised for Cuts 4 Craft (see scripts/compose-music.py), so it is free
 * to use. To add a client's own song, drop an MP3 they have the rights to in
 * /public/music and add an entry below.
 */
export const tracks = {
  mehfil: {
    title: "Mehfil",
    mood: "Oud and daf in a Hijaz scale",
    suits: "Nikah, walima, mylanchi",
    file: "/music/mehfil.mp3",
  },
  kaayal: {
    title: "Kaayal",
    mood: "Veena and tanpura, Mohanam raga",
    suits: "Kerala weddings, housewarming, naming",
    file: "/music/kaayal.mp3",
  },
  "first-light": {
    title: "First Light",
    mood: "Romantic piano",
    suits: "Weddings, engagements, receptions",
    file: "/music/first-light.mp3",
  },
  starlit: {
    title: "Starlit",
    mood: "Music box and soft pads",
    suits: "Night themes, baby showers, baptism",
    file: "/music/starlit.mp3",
  },
  confetti: {
    title: "Confetti",
    mood: "Ukulele, claps and bells",
    suits: "Birthdays, haldi, parties",
    file: "/music/confetti.mp3",
  },
  evergreen: {
    title: "Evergreen",
    mood: "Warm strings",
    suits: "Anniversaries, save the dates, corporate",
    file: "/music/evergreen.mp3",
  },
} as const;

export type TrackId = keyof typeof tracks;
export const trackIds = Object.keys(tracks) as TrackId[];
