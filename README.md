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
| Colours, fonts, layout | `src/styles.css` (colour variables at the top) |
| Hero illustration | `src/components/HeroScene.tsx` |
| Quote form | `src/components/Contact.tsx` |

The quote form has no server yet: it opens the visitor's email app with their details filled in. To get submissions straight to your inbox, point the form at a form service such as Formspree or Netlify Forms.
