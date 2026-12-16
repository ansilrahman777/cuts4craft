/**
 * Sample photography for the demo invitations — all from Unsplash
 * (free for commercial use under the Unsplash License, no attribution required;
 * credited here anyway). Replace with the client's own photos for real invitations:
 * any absolute URL or a file in /public works as `src`.
 */
export type PhotoMeta = { src: string; alt: string; credit: string; pos?: string };

export const photos = {
  hijabBrideGreen: { src: "https://images.unsplash.com/photo-1758141248347-85f72b9c6e78", alt: "Bride in a green hijab with bridal jewellery", credit: "Tasnim Chowdhury", pos: "50% 30%" },
  hijabBrideGarland: { src: "https://images.unsplash.com/photo-1758314243231-af3597989e9b", alt: "Bride in a yellow dress and green hijab holding a floral garland", credit: "Tasnim Chowdhury", pos: "50% 30%" },
  hijabBrideSmile: { src: "https://images.unsplash.com/photo-1758314243773-c8fb632493e6", alt: "Smiling bride in a green hijab and yellow attire", credit: "Tasnim Chowdhury", pos: "50% 30%" },
  nikahCoupleWhite: { src: "https://images.unsplash.com/photo-1771478703113-467f8df7f3db", alt: "Bride in a white hijab and groom in white wedding attire", credit: "Rizky Motion", pos: "50% 35%" },
  nikahCoupleTeal: { src: "https://images.unsplash.com/photo-1779501678407-c212cd23af9f", alt: "Couple in teal wedding attire in front of a wall of roses", credit: "Rizky Motion", pos: "50% 35%" },
  mosqueNight: { src: "https://images.unsplash.com/photo-1742539435999-9520dbf60c73", alt: "Sheikh Zayed Grand Mosque lit up at night", credit: "Hassan Pasha" },
  mosqueDome: { src: "https://images.unsplash.com/photo-1758696229365-997adf6e4a1c", alt: "Mosque dome and minaret illuminated at night", credit: "mdreza jalali" },
  hennaRings: { src: "https://images.unsplash.com/photo-1770346279037-89853a3e8c60", alt: "Hand with intricate mehndi and rings", credit: "Sandy Millar" },
  hennaHandRed: { src: "https://images.unsplash.com/photo-1792519604871-8c58c287dace", alt: "Henna-patterned hand with rings and red embroidery", credit: "Tasnim Chowdhury" },
  hennaHands: { src: "https://images.unsplash.com/photo-1619734089700-842e56497353", alt: "Henna-decorated hands of a bride", credit: "Daniel Lloyd Blunk-Fernández" },
  ringsTable: { src: "https://images.unsplash.com/photo-1697217866029-2aef7068ecee", alt: "Two wedding rings on a table", credit: "Jocelyn Allen" },
  ringsBook: { src: "https://images.unsplash.com/photo-1739387162197-71d328b78987", alt: "Gold wedding rings resting on an open book", credit: "Micah & Sammie Chaffin" },
  brideRed: { src: "https://images.unsplash.com/photo-1771992226261-c1efb190ed34", alt: "Bride in a red and gold saree with gold jewellery", credit: "Rejaul Karim", pos: "50% 25%" },
  haldiBride: { src: "https://images.unsplash.com/photo-1771992231280-5af0aaba26ea", alt: "Bride in yellow with marigold jewellery at her haldi", credit: "Rejaul Karim", pos: "50% 25%" },
  keralaSaree: { src: "https://images.unsplash.com/photo-1727430228383-aa1fb59db8bf", alt: "Bride in a Kerala saree", credit: "shades by 43", pos: "50% 30%" },
  keralaProposal: { src: "https://images.unsplash.com/photo-1727430269557-15707dcd1d83", alt: "Couple at an engagement shoot in Fort Kochi", credit: "shades by 43" },
  keralaField: { src: "https://images.unsplash.com/photo-1715285977818-7bf580da7eeb", alt: "Couple in a field of flowers in Thrissur", credit: "Picnu" },
  garlandCouple: { src: "https://images.unsplash.com/photo-1794599093982-25d249b04c00", alt: "Couple in traditional attire wearing floral garlands", credit: "Sabesh Photography", pos: "50% 30%" },
  stageFlowers: { src: "https://images.unsplash.com/photo-1747041807213-197ed4037279", alt: "Reception stage decorated with flowers", credit: "Onkar Singh" },
  walkwayNight: { src: "https://images.unsplash.com/photo-1795846029802-d8325472d00e", alt: "Flower-lined glass walkway leading to a stage at night", credit: "Royal Photography" },
  receptionTable: { src: "https://images.unsplash.com/photo-1772127822514-682aeffcc0d3", alt: "Outdoor reception table with red roses", credit: "Vidit Goswami" },
  floralCanopy: { src: "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2", alt: "Wedding ritual under a floral canopy", credit: "Amish Thakkar" },
} satisfies Record<string, PhotoMeta>;

export type PhotoId = keyof typeof photos;

/** Unsplash (imgix) URLs accept width/quality params; other URLs are returned untouched. */
export function photoUrl(src: string, w: number) {
  if (!src.includes("images.unsplash.com")) return src;
  return `${src}?auto=format&fit=crop&w=${w}&q=72`;
}
export function photoSrcSet(src: string) {
  if (!src.includes("images.unsplash.com")) return undefined;
  return [480, 800, 1200, 1800].map((w) => `${photoUrl(src, w)} ${w}w`).join(", ");
}
