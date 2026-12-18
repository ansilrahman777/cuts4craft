/**
 * INVITO's own sample photography, used in the demo invitations.
 * Files live in /public/photos as `<name>-480.webp`, `<name>-800.webp` and
 * `<name>-1122.webp`. `pos` keeps faces in frame when a photo is cropped.
 *
 * Photos are grouped by ceremony so each design only shows pictures that
 * match its religion and occasion.
 */
export type PhotoMeta = { src: string; alt: string; pos?: string };

export const photos = {
  /* Muslim — Nikah, walima, mylanchi */
  hijabBrideSage: { src: "/photos/hijab-bride-sage", alt: "Bride in a sage hijab and embroidered gown with gold jewellery", pos: "50% 14%" },
  nikahEmerald: { src: "/photos/nikah-emerald", alt: "Couple at their Nikah, the bride in an emerald saree and green hijab", pos: "50% 28%" },
  nikahMaroon: { src: "/photos/nikah-maroon", alt: "Bride in a maroon bridal lehenga and hijab with the groom in an ivory sherwani", pos: "50% 22%" },
  nikahBlush: { src: "/photos/nikah-blush", alt: "Newlyweds seated on the stage, the bride in a blush gown and veil", pos: "50% 42%" },
  nikahSage: { src: "/photos/nikah-sage", alt: "Couple holding hands, the bride in a sage sharara and hijab", pos: "50% 20%" },
  nikahIceBlue: { src: "/photos/nikah-ice-blue", alt: "Couple walking in, the bride in an ice-blue gown and hijab", pos: "50% 24%" },
  nikahLavender: { src: "/photos/nikah-lavender", alt: "Couple at the reception, the bride in a lavender gown and hijab", pos: "50% 20%" },

  /* Christian — church wedding, minnukettu, manthrakodi, reception */
  christianBride: { src: "/photos/christian-bride", alt: "Bride in a white lace gown and veil holding a bouquet", pos: "50% 16%" },
  churchRings: { src: "/photos/church-rings", alt: "Couple exchanging rings at the church altar", pos: "50% 20%" },
  minnukettu: { src: "/photos/minnukettu", alt: "Groom tying the minnu during the church wedding", pos: "50% 36%" },
  manthrakodi: { src: "/photos/manthrakodi", alt: "Groom placing the manthrakodi over the bride at the altar", pos: "50% 40%" },
  receptionCouple: { src: "/photos/reception-couple", alt: "Couple at their reception, the bride in an embellished champagne saree", pos: "50% 20%" },

  /* Hindu — Kerala wedding */
  hinduBrideRed: { src: "/photos/hindu-bride-red", alt: "Bride in a red and gold silk saree with temple jewellery beside a nilavilakku", pos: "50% 14%" },
  groomSherwani: { src: "/photos/groom-sherwani", alt: "Groom in a cream sherwani at the floral stage", pos: "50% 12%" },
  haldiFamily: { src: "/photos/haldi-family", alt: "Bride laughing as family apply turmeric at the haldi", pos: "50% 34%" },

  /* Haldi */
  haldiCouple: { src: "/photos/haldi-couple", alt: "Couple laughing together at their haldi", pos: "50% 34%" },
} satisfies Record<string, PhotoMeta>;

export type PhotoId = keyof typeof photos;

const WIDTHS = [480, 800, 1122] as const;
const isLocal = (src: string) => src.startsWith("/photos/");

/** Smallest stored width that covers `w`. External URLs are returned as-is. */
export function photoUrl(src: string, w: number) {
  if (!isLocal(src)) return src;
  const best = WIDTHS.find((x) => x >= w) ?? WIDTHS[WIDTHS.length - 1];
  return `${src}-${best}.webp`;
}

export function photoSrcSet(src: string) {
  if (!isLocal(src)) return undefined;
  return WIDTHS.map((w) => `${src}-${w}.webp ${w}w`).join(", ");
}
