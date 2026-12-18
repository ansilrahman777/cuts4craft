Volika — INVITO's brand display font
------------------------------------
Volika is a commercial font, so it isn't included in this project.
Add the licensed files here with exactly these names:

  Volika.woff2   (preferred, smallest)
  Volika.otf     (fallback)

Converting an .otf/.ttf to .woff2: https://everythingfonts.com/ttf-to-woff2
or `npx ttf2woff2 < Volika.ttf > Volika.woff2`.

It is used for the hero, page titles and section headings (Tailwind: `font-brand`).
Until the files are present, those headings use Bodoni Moda.
If your Volika licence covers uppercase only, add `uppercase` to the h1/h2 styles
in src/app/globals.css.
