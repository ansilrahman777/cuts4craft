# INVITO — Digital invitations

Built and powered by [Brotobros](https://brotobros.com).

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Motion (Framer Motion) · GSAP + ScrollTrigger/MotionPath · Lenis smooth scroll · TypeScript

## Run

```bash
npm install
cp .env.example .env.local      # set NEXT_PUBLIC_SITE_URL to your real domain
npm run dev                     # http://localhost:3000
npm run build && npm start      # production
STATIC_EXPORT=1 npm run build   # optional: static site in /out for any static host
```

Deploys to Vercel as-is (all pages are statically generated).

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home — dark hero with a live invitation inside the phone, occasions, photo designs, Nikah collection, features, process, products |
| `/templates` | All designs with occasion + style filters |
| `/services` | Occasions overview, ways to work, custom products |
| `/services/[category]` | 11 SEO landing pages (wedding, nikah, engagement, …) |
| `/demo/[slug]` | Live invitation demo — tap-to-open gate, countdown, events, maps, calendar, RSVP, share, music picker, photo gallery |
| `/about`, `/faq`, `/contact`, `/works` | Studio pages (`/works` is a placeholder for future work) |

## Where to edit

- **Business details, WhatsApp numbers, domain, Instagram/email** → `src/lib/site.ts`
- **Occasions / categories + SEO copy** → `src/lib/categories.ts`
- **Templates (designs + sample content + palettes)** → `src/lib/templates.ts`
- **FAQ** → `src/lib/faqs.ts` · **Products, features, steps** → `src/lib/products.ts`
- **Brand colours & fonts** → `@theme` block in `src/app/globals.css` (espresso, cocoa, sand, gold, cream — sampled from the INVITO logo)
- **Logo & icons** → `src/components/site/InvitoLogo.tsx` (vector wordmark, flower, Brotobros mark), `src/app/icon.svg`, `icon.png`, `apple-icon.png`, `public/icon-*.png`
- **Volika font** → add `Volika.woff2` (and/or `Volika.otf`) to `public/fonts/volika/` — it's a commercial font, so it isn't bundled. Headings (`font-brand`) use Bodoni Moda until it's there.

### Adding a new design

Add an object to `templates` in `src/lib/templates.ts`: pick a `theme` (royal, floral, editorial, arabesque, kasavu, celestial, confetti, arch), a palette (or a new one), and the content. It instantly appears in the gallery, its category page, the sitemap-linked lists and gets its own `/demo/<slug>` page.

### Design styles (12 themes, 45 designs)

Illustrated: royal, floral, editorial, arabesque, kasavu, celestial, confetti, arch.
Photo-led: **cinematic** (full-screen photo website with section nav, story chapters, scratch-to-reveal card, gallery), **mughal** (photo in a gilded arch, jali lattice), **scrapbook** (polaroids, washi tape, linen), **noor** (near-black, gold dust, octagon portrait).

Layouts: phones get a full-screen cover then the details; from tablet width up, illustrated/arch designs pin the cover on the left and scroll the details on the right, while cinematic designs become a full-width photo website. Cover type is fluid (`fs-*` utility in `globals.css`) so names never overflow on 320px phones.

### Photos

All photography is INVITO's own, stored in `public/photos/` as WebP at three widths (`<name>-480.webp`, `-800`, `-1122`) and listed in `src/lib/photos.ts`, grouped by ceremony (Muslim, Christian, Hindu, haldi). Each design only uses photos that match its religion and occasion; birthday, baby shower, naming, housewarming and corporate designs stay illustrated.

To add a photo: export it as WebP at 480, 800 and 1122px wide into `public/photos/`, add an entry in `photos.ts` (set `pos` so faces stay in frame), then reference it from a template's `photos: { hero, portrait, gallery }` or `story`. For a client's real invitation, do the same with their pictures.

### Music

`src/lib/music.ts` lists the background tracks in `/public/music`. All six are original compositions synthesised by `scripts/compose-music.py` (no samples), so they're free to use: Mehfil (oud & daf, Nikah), Kaayal (veena & tanpura), First Light (piano), Starlit (music box), Confetti (party), Evergreen (strings). Each template sets `music: "<id>"` (or `null` for silence); otherwise it defaults by occasion. Demo visitors can switch tracks from the demo bar. To use a client's own song, add the MP3 to `/public/music` and an entry in `music.ts` — only use songs the client has the rights to (film songs are copyrighted). Regenerate or tweak the originals with `python3 scripts/compose-music.py public/music` (needs numpy, scipy, ffmpeg).

### Adding a new design style (theme)

Create `src/components/invitation/themes/<name>.tsx` exporting a `ThemeSpec` (fonts, gate type, `Cover`, `Divider`, section `title`/`card`/`formCard`/`photoFrame` classes, optional `Backdrop`, `layout`, `nav`, `inviteCard`), register it in `themes/index.ts` and add the id to `ThemeId`.

### Turning a demo into a real client invitation

Copy a template entry, change the slug/content, then optionally set:
- `rsvpWhatsapp: "9198XXXXXXXX"` → RSVPs open WhatsApp to the host
- `music: "<track id>"` → see Music above (plays after the guest taps open)

For client invitations you may want a separate route (e.g. `/invite/[slug]`) rendering `<InvitationShell tpl={...} demo={false} />` to hide the demo bar.

## SEO included

Per-page titles/descriptions/canonicals, Open Graph + Twitter cards, generated OG image, `sitemap.xml`, `robots.txt`, web manifest, icons from the logo, JSON-LD (ProfessionalService, WebSite, BreadcrumbList, Service + OfferCatalog per category, ItemList, FAQPage), semantic headings, accessible focus states, reduced-motion support. Demo pages are `noindex, follow` so category pages rank instead of 31 thin pages.

After deploying: set `NEXT_PUBLIC_SITE_URL`, verify the domain in Google Search Console, submit `/sitemap.xml`, and create a Google Business Profile with the same name and WhatsApp numbers.
