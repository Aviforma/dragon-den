# CLAUDE.md

Website for **Fluff and Buttons** (fluffandbuttons.com, not registered yet), a shop of one-of-a-kind
crocheted dragon plush sold on Etsy. Every dragon has a public page; buyers claim their dragon's page
and add a display name, bio and photos. Full spec: `dragon-plush-site-handoff.md` in the project files
(not in this repo).

## Stack

- Next.js 16 (App Router, React 19, TypeScript, strict). Plain CSS in `src/app/globals.css`, no Tailwind.
- Supabase for database, email login and photo storage. Not connected yet.
- Node 22. `npm` only.

## Commands

```bash
npm install
npm run dev              # http://localhost:3000
npm run build            # must pass before pushing
npm run typecheck        # tsc --noEmit
npm run check:palettes   # every sample dragon color must be >= 4.5:1 on the cream background
```

With no `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`, the site runs on
`src/lib/sample-dragons.ts`. See `.env.example`.

## Layout

- `src/app/page.tsx`: gallery (search by name or personality, All / Available / Adopted, state kept in `?q=&status=`)
- `src/app/[slug]/page.tsx`: a dragon's page. The URL is just the slug (`/ember`) because it's written to the NFC tag in the dragon's paw, so slugs must never change once a tag is written.
- `src/app/shop/page.tsx`: available dragons, linking out to Etsy. Etsy can't be embedded.
- `src/app/login/page.tsx`: placeholder.
- `src/lib/dragons.ts`: the only place that reads data. Supabase if configured, else sample data. Server-only.
- `src/lib/palette.ts`: contrast helpers. `src/components/paletteStyle.ts` turns a palette into CSS variables.
- `supabase/migrations/`: schema and row-level security. `supabase/seed.sql` mirrors the sample dragons; keep them in sync.

## Product rules (don't break these)

- **Per-dragon palette:** each dragon has primary (name, headings), secondary (snack, personality) and detail (body text) hex colors, applied via CSS variables `--primary`, `--secondary`, `--detail`. Text colors need 4.5:1 contrast against `#FFF6EA`.
- **Admin-only fields:** name, slug, snack, personality, description, portrait and second photo, palette, status, Etsy link. Owners can never edit these.
- **Owner fields:** display name, bio, photos. Everything an owner writes is hidden until the admin approves it, and any edit sends it back for approval (enforced by DB triggers). The admin gets notified of new submissions and can remove content at any time.
- **Privacy:** show only an owner's display name publicly. Never real names, emails or phone numbers (buyers may be children).
- **Claim codes:** single use, stored hashed in `dragon_claims`, which has no public access at all. Never select claim data on a public page.
- **Reserved slugs:** `shop`, `login`, `logout`, `claim`, `admin`, `account`, `api`, `auth` (DB check constraint). Add to that list when adding a top-level route.

## Decided (December 2026)

1. Login: email magic link, no passwords. The login page's second step is "check your email", not the 6-digit code shown in the mockup.
2. Custom build on Supabase (database, email login, photo storage).
3. Shop name Fluff and Buttons, domain fluffandbuttons.com.
4. Keep the sample style for now (cream `#FFF6EA`, orange-red `#B4380F`, purple `#6B3FA0`, detail `#4A3F38`, system sans-serif, 20 to 24 px corners, pill buttons at least 44 px tall). May change later.
5. Photos: up to 20 per owner, 10 MB max per upload, automatically resized to web size on upload.
6. Lost card: the card is only needed for the first claim; after that owners log in by email. Before claiming, the owner emails the shop with the dragon's name and Etsy order number; the admin verifies it and issues a new claim code, which invalidates the old one.

## Status

Built: data model, dragon pages, gallery, shop page, sample dragons.
Next, in order: magic-link login and claim flow, owner editing (bio, photo upload with resize), admin and moderation screens with notifications, then NFC tag URLs and adoption cards.
All dragon copy except Ember's, the sample owners, and the Etsy links are placeholders.
