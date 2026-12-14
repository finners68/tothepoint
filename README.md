# To The Point Stonework & Landscaping

The website for Tom and Fin's stonework and landscaping business in North Wales, built with React, TypeScript and Vite.

## Running it

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check and build to dist/
npm run preview    # serve the built site
```

`dist/` is a plain static site, so you can host it anywhere: Netlify, Vercel, GitHub Pages or Cloudflare Pages.

## Where to change things

| What | File |
| --- | --- |
| Business name, area, phone, email, Facebook link | `src/business.ts` |
| Services, team, figures, process steps, FAQs | `src/content.ts` |
| Colours, fonts, spacing | `src/styles.css`: tokens at the top map to `DESIGN.md` |
| Hero and contact illustration | `src/components/HeroScene.tsx` |
| Quote form | `src/components/Contact.tsx` |

The quote form has no server: it opens the visitor's messages app with a text to Tom, ready to send. Add an `email` in `src/business.ts` and it sends by email instead. To receive submissions without the visitor's own app, connect a form service such as Formspree.

## Design

The look follows the design system in `DESIGN.md`: terracotta and olive on white and warm neutral, Palatino headlines, Josefin Sans body text, square buttons and image-led sections with a dark overlay. Palatino and Gill Sans are licensed fonts, so the site uses them where they're installed and falls back to similar system fonts elsewhere. To show them everywhere, buy web licences and add the font files with `@font-face`.
