# Dragon Den

A home on the web for one-of-a-kind crocheted dragons. Every dragon has its own page
(`/ember`, the URL written to the NFC tag in its paw), with its own three-color palette.
Visitors can browse and search the gallery; buyers adopt on Etsy and (soon) claim their dragon's page.

Built with Next.js (App Router, TypeScript) and Supabase.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

With no Supabase settings, the site runs on the sample dragons in `src/lib/sample-dragons.ts`.

## Connect Supabase

1. Create a Supabase project.
2. In the SQL editor, run `supabase/migrations/0001_dragons.sql`, then `supabase/seed.sql` for the sample dragons.
3. Copy `.env.example` to `.env.local` and fill in the project URL and anon key.

## What's here

| Path | What it is |
| --- | --- |
| `src/app/page.tsx` | Gallery: search by name or personality, All / Available / Adopted filters (kept in the URL) |
| `src/app/[slug]/page.tsx` | A dragon's page, styled with that dragon's palette |
| `src/app/shop/page.tsx` | Available dragons, each linking to its Etsy listing |
| `src/app/login/page.tsx` | Placeholder until email magic-link login is built |
| `src/lib/dragons.ts` | Data access (Supabase, or sample data as a fallback) |
| `supabase/migrations/` | Tables and row-level security |

### Data model

- `dragons`: admin-only fields (name, snack, personality, description, photos, palette, status, Etsy link).
  Slugs like `shop` or `login` are reserved so they can't clash with site pages.
- `dragon_claims`: hashed single-use claim codes. No public access at all.
- `owner_profiles` / `owner_photos`: owner display name, bio and up to 20 photos.
  Photos up to 10 MB each. Anything an owner writes is hidden until approved; editing sends it back for approval.

### Palettes

Each dragon's colors must be readable on the cream background (4.5:1 contrast or better).
`npm run check:palettes` checks the sample dragons.

## Not built yet

Email magic-link login, the claim flow, owner editing ("Edit my bio", photo uploads),
the admin and moderation screens, and real photos. Etsy links and all dragon copy are placeholders.
The shop name ("Fluff & Buttons", for fluffandbuttons.com) is a guess; change it in `src/lib/site.ts`.
