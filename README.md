# Ayasha Blooms website

Public brand site for **ayashablooms.com** (EN at `/`, BM at `/ms`).

- Products, prices, lead days and deposit % are read live (ISR, 10 min) from the ops system's Supabase project with the public publishable key. Manage them in the staff Products/Settings pages of https://app.ayashablooms.com — no product data lives in this repo.
- Ordering, product pages and the 3D studio link to `app.ayashablooms.com/catalog`.
- Stack: Next.js 15, Tailwind 4. Brand tokens match the ops app (cream canvas, plum `#7d0a4f`, Jost + Cormorant).

## Env

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (set the same on Vercel).

## Checks

```bash
npm test && npm run lint && npx tsc --noEmit && npm run build
```

UI copy lives in `src/lib/dict.ts`; any key added to `en` must be added to `ms` (enforced by `npm test`).
