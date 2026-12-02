# AgentWhisper

AI agents, real-time agent assistance and conversation intelligence. Next.js, React, TypeScript, Tailwind, Supabase and Gemini.

## Setup
1. `npm install`
2. Create a Supabase project. In the SQL editor run `supabase/migrations/0001_init.sql`, then `0002_storage.sql`.
3. In Supabase Authentication > URL configuration set the Site URL and add `<site>/auth/callback` as a redirect URL.
4. Copy `.env.example` to `.env.local` and fill it in.
5. `npm run dev`

## Checks
- `npm test` : schema and row level security (in-process Postgres), scoring, Stripe signature checks
- `npm run typecheck`, `npm run build`

## Deploy on Vercel
Import the repository, add every variable from `.env.example`, set `NEXT_PUBLIC_SITE_URL` to the production URL and deploy.
`NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.

## Payments
- In Stripe add a webhook endpoint `<site>/api/stripe/webhook` for `checkout.session.completed`,
  `checkout.session.async_payment_succeeded`, `customer.subscription.updated`, `customer.subscription.deleted`,
  and put its signing secret in `STRIPE_WEBHOOK_SECRET`.
- Plans are matched by amount: $47 Starter, $57 Plus, $97 Pro. Upgrade from the Billing page so the workspace id is attached.
- Payments that cannot be matched are listed under `/dashboard/admin` (accounts in `ADMIN_EMAILS`) for manual activation.
- The supplied links are Stripe **test mode** links.

## Verification status
| Area | Status |
|---|---|
| Public pages and internal links | Build passes; 85 URLs returned 200 locally |
| Database schema, RLS, credit and agent limits | Tested against PGlite with a stand-in for Supabase auth |
| Sign-up, login, dashboard modules, storage uploads | **Not tested**: needs a Supabase project |
| AI features | **Not working yet**: the supplied Gemini key returned 403 (billing not enabled on its project) |
| Stripe webhook | Signature and amount logic unit tested; no end-to-end payment |

## Known limitations
- Original CSS/SVG artwork stands in for photography and video.
- Customer stories are labelled illustrative scenarios; legal pages are drafts for counsel.
- No team invitations, vendor connectors, telephony/voice, or live call streaming. Conversations are pasted, uploaded or sent by API.
- Deputy Agent drafts and analyzes; it does not write into third-party systems.
- Spanish and Japanese locales and the reference's content archives are not reproduced.
- Rate limiting is per server instance.

See `docs/BLUEPRINT.md` for the page and module inventory.
