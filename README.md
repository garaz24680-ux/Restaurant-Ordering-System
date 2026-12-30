# Tabletop Ordering Demo

A browser-based restaurant tabletop ordering demo hosted on **GitHub Pages** and backed by **Supabase** (Postgres, Realtime, and Auth). Built for testing on tablets, spare phones, or laptops—not intended for real payment processing.

## Pages

- **`index.html`** — Customer tabletop menu with category tabs, item modifiers, kitchen notes, **Call Server** / **Request Check** alerts, and a digital receipt with simulated tip and checkout. Add `?table=4` to the URL to pre-select a table.
- **`kitchen.html`** — Live kitchen display screen showing incoming tickets, service/payment alerts, ready/bump controls, and 86 (sold-out) toggles.
- **`admin.html`** — Login-protected admin dashboard with daily sales totals, order history by date, restaurant settings (name, tax rate, table count), menu CRUD, and a visual modifier builder.
- **`config.js`** — Supabase client setup (`SUPABASE_URL` and public publishable key), currency formatting, fallback SVG dish thumbnails, and Realtime subscriptions.

## Setup

1. Create a Supabase project and run the SQL schema for `settings`, `menu_items`, `orders`, and `alerts` with Realtime enabled on those tables.
2. Under **Authentication → Users**, add an admin account with **Auto Confirm User** enabled so you can sign in on `admin.html`.
3. Put your Supabase Project URL and public publishable key (`sb_publishable_...`) in `config.js`. Never commit a `service_role` or `sb_secret_` key.
4. In your GitHub repo, open **Settings → Pages** and deploy from `main` / `/ (root)`.

## Notes

- Checkout on `index.html` is a demo simulation and does not charge cards or collect card numbers.
- If `menu_items` and `settings` writes are restricted to `authenticated` users via Row Level Security, sign in via `admin.html` in the same browser before toggling sold-out items on `kitchen.html`.
