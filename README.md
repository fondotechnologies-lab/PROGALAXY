# PROGALAXY
PROGALAXY is an all-in-one digital platform offering children fun games, cartoons, educational videos and creative activities, alongside a digital marketplace where adults can find useful resources for family, parenting, business and everyday life. Free and premium content available.PROGALAXY — A Universe of Fun, Learning &amp; Creativity.
# PROGALAXY frontend (React + Vite)

Frontend starter built to match the backend contract in the supplied `docs/API.md` and Supabase migrations.

## Run locally

1. Install Node.js 20+.
2. Copy `.env.example` to `.env`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` using the Supabase project URL and anon/publishable key. Never put a service-role key or Paystack secret in this frontend.
4. Run `npm install` then `npm run dev`.
5. Run `npm run build` to create the production bundle in `dist/`.

## Included screens

- Public home page
- Kids Zone, age selection, games library (All / Free / Premium), Video Place, Creative Place and Kids Digital Shop
- Adults Store
- Parent Zone with child profile creation and parent purchase-request decisions
- Parent sign-in and registration
- Admin overview, games/videos/activities/products CRUD, customers, orders/payments, staff, website content and audit log
- `payment-complete.html`

## Backend integration notes

- Uses the Supabase anon/publishable key only.
- Staff menu visibility is based on `my_access()`; Supabase RLS remains the actual security boundary.
- Admin dashboard calls `admin_dashboard_stats()`.
- Content uses the documented tables: `games`, `videos`, `activities`, `products`, `profiles`, `orders`, `payments`, `staff`, `site_content`, `audit_log`.
- Parent PIN approvals call `decide_purchase()` and never mark an order paid in the browser.
- Prices use minor units (kobo/cents), following `docs/API.md`.
- Product and content CRUD forms are text/URL based in this first pass. Storage upload controls, premium asset registration, signed asset playback/download, parent PIN setup, checkout initiation, and post-payment order polling still need to be completed before launch. Staff TOTP MFA enrolment/challenge UI is included as an initial implementation but must be tested against the deployed Supabase project.

## Important status

The supplied backend itself says its migrations and Edge Functions are written but NOT deployed or tested. This frontend is an integration-ready first pass, not a production-ready launch. The sample Kids Zone content is clearly frontend preview content; replace it with rows from Supabase once the backend is deployed.
