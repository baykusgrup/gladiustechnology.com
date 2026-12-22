# Gladius Technology — Web Site

Modern rebuild of the former **gladiustechnology.com** WordPress (Startit theme)
corporate site, rebuilt with [Next.js](https://nextjs.org) (App Router) and
deployable on [Vercel](https://vercel.com).

All text content, branding (logo, colors) and images were recovered from the
original 2019 cPanel backup of the site.

## Sections

- Hero slider (Biometric / Mobile / Smart Medical solutions)
- What We Do (Software, Hardware, R&D, Consultancy)
- About Us
- Digital Services
- Business Segment (biometric & solution portfolio)
- Web Portfolio (client web projects)
- Contact + company footer info

## Local development

```bash
npm install
npm run dev
```

## Deploy to Vercel

```bash
npx vercel        # preview
npx vercel --prod # production
```

## Notes

- Contact button uses `mailto:` links (as in the original site) — no backend
  is required, the site is fully static-friendly.
- Images live in `public/images` and were resized/compressed from the
  originals in the backup.
