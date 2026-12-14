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
| Business name, area, phone, email, Facebook link, form key | `src/business.ts` |
| Services, team, figures, process steps, FAQs | `src/content.ts` |
| Colours, fonts, spacing | `src/styles.css`: tokens at the top map to `DESIGN.md` |
| Hero and contact illustration | `src/components/HeroScene.tsx` |
| Quote form | `src/components/Contact.tsx` |

The quote form sends enquiries through [Web3Forms](https://web3forms.com), which emails them to tothepointstonework@gmail.com. The access key is in `src/business.ts` (`web3formsKey`); it's a public key, made to sit in website code. If sending fails, the form shows the enquiry with buttons to email or copy it, and the phone number. Test it once the site is live by sending yourself an enquiry.

## Design

The look follows the design system in `DESIGN.md`: terracotta and olive on white and warm neutral, Palatino headlines, Josefin Sans body text, square buttons and image-led sections with a dark overlay. Palatino and Gill Sans are licensed fonts, so the site uses them where they're installed and falls back to similar system fonts elsewhere. To show them everywhere, buy web licences and add the font files with `@font-face`.
