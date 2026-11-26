# KROMA Store — ហាងសម្លៀកបំពាក់ (Storefront + Admin)

បើក `index.html` (ហាង) និង `admin/index.html` (Admin)។ ពេលបើក Admin ដំបូង ត្រូវបង្កើតគណនីម្ចាស់ហាង (គ្មានលេខសម្ងាត់លំនាំដើមទេ)។
Open `index.html` for the store and `admin/index.html` for the dashboard. On first visit the admin asks you to create the owner account (no default password).

> ដើម្បីឲ្យហាង និង Admin ចែករំលែកទិន្នន័យ សូមដំណើរការតាម server (ឧ. `python3 -m http.server` ឬ hosting)។
> To share data between store and admin, serve the folder over HTTP (e.g. `python3 -m http.server`) or any static host — some browsers isolate `file://` pages.

## Folder map — where to edit what
```
index.html                    Storefront page (SEO meta, script order)
admin/index.html              Admin page
assets/css/
  base.css                    Colors, fonts, buttons, inputs  (design tokens at top)
  store.css                   Header, hero, product grid, quick view, cart, footer
  admin.css                   Sidebar, stats, tables, forms
assets/js/
  config.js                   Brand, categories, sizes, currencies & rates, free-shipping threshold
  data/seed.js                Demo products & orders (add products here)
  core/storage.js             Save/load (replace with API calls when you add a backend)
  core/utils.js               Shared helpers, money formatting
  core/i18n.js                Language engine (add a language = LANGS + a file in i18n/)
  i18n/en.js                  English translations (key = Khmer text)
  store/store.js              Storefront pages: layout, grid, quick view, cart
  store/events.js             Storefront clicks (add to cart, checkout, currency)
  store/main.js               Storefront entry point
  admin/lang.js              Admin labels (Khmer + English glossary)
  admin/auth.js              Accounts, password hashing, sessions, lockout, roles, audit log
  admin/shell.js             Layout, login/setup screens, modal, shared helpers
  admin/pages/               dashboard · products · orders · customers · users · settings · activity
  admin/events.js            Click/submit/change dispatcher (pages register handlers)
  admin/main.js              Admin entry point
```
Script order in the HTML matters: config → data → core → i18n → page files → main.

## Before going live
## Admin system
- Login: PBKDF2-SHA256 hashed passwords (random salt), min 8 chars with letters+numbers, 5 failed tries = 5 min lockout, 30 min idle auto sign-out.
- Roles: Owner (everything, users, settings, data) · Manager (products, orders, customers, log) · Staff (dashboard, orders).
- Modules: dashboard + 7-day chart, products (images, draft, SKU), orders (status workflow, invoice print, cancel restocks), customers (CSV), users, settings (shipping, rates, password), JSON import/export, activity log.
- **Security note:** accounts and data live in the browser (localStorage), so this protects the interface only. Anyone with access to the device/browser can read or edit the data. Real security needs a server.

## Before going live
1. Move accounts, sessions and data to a real backend/API (Node, Laravel, Supabase, Firebase...) - replace `core/storage.js` and `admin/auth.js`.
3. Add online payment (e.g. ABA PayWay / KHQR, Stripe) at checkout.
4. Update contact info in `store/store.js` footer, SEO tags in `index.html`, currency rates in `config.js`.
