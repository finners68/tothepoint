# To The Point Stoneworks & Landscaping

The website for a new local stoneworks and landscaping business, built with React, TypeScript and Vite.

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
| Business name, phone, email, hours | `src/business.ts` (set `detailsAreReal: true` once they're real) |
| Services, process steps, values, FAQs | `src/content.ts` |
| Colours, fonts, spacing | `src/styles.css`: tokens at the top map to `DESIGN.md` |
| Hero and contact illustration | `src/components/HeroScene.tsx` |
| Quote form | `src/components/Contact.tsx` |

The quote form has no server yet: it opens the visitor's email app with their details filled in. To get submissions straight to your inbox, point the form at a form service such as Formspree or Netlify Forms.

## Design

The look follows the design system in `DESIGN.md`: terracotta and olive on white and warm neutral, Palatino headlines, Josefin Sans body text, square buttons and image-led sections with a dark overlay. Palatino and Gill Sans are licensed fonts, so the site uses them where they're installed and falls back to similar system fonts elsewhere. To show them everywhere, buy web licences and add the font files with `@font-face`.
