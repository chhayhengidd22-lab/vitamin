# VitaCare – frontend demo (core scaffold)
Run with any static server (JSON loading needs http): `python3 -m http.server 8000` then open http://localhost:8000
## Structure
- `*.html` pages (index, products, cart) – each loads only its own JS module
- `assets/css/` base (tokens), layout, components
- `assets/js/core/` storage, i18n, cart, products loader · `components/` shell, product-card · `pages/` one module per page
- `data/translations.json` (km/en), `data/products.json` (sample data)
- `admin/`, `pages/` reserved for the remaining pages
## Built
Khmer/English switcher (default Khmer, saved in LocalStorage), shared header/footer, home, product search/category/sort, cart with quantity, subtotal, shipping, total.
## Checkout and orders
`checkout.html` (validated form, Cash on Delivery or demo-only ABA/KHQR), `order.html?id=` (confirmation, items, status tracker), `orders.html` (orders placed in this browser). Orders save to the same LocalStorage store as admin, so they appear in admin Orders. No payment is ever processed.

## Content pages
`product.html?id=` (details: ingredients, use, warnings, manufacturer/registration placeholders, Add to cart, Buy now), `about`, `faq`, `contact` (validated, demo only: nothing is sent), `privacy`, `terms`. All text is sample copy to be replaced and legally reviewed.

## Home slider and animations
Tick "Show as new in the home slider" when adding a product in Admin > Products: it joins the slowly scrolling New arrivals strip on the home page (newest first, pauses on hover). The shop now reads the same product list as admin. Animations live in `assets/css/animations.css` and respect reduced-motion settings.

## Product images
Admin > Products has an image picker (JPG/PNG/WebP, max 5 MB). The image is resized in the browser and stored in LocalStorage (demo only; real uploads need secure server-side storage). It shows on product cards, the home slider and the product page.

## Product images and info
Admin > Products now has image upload (up to 3, resized in the browser and saved as data URLs in LocalStorage: demo only), bilingual description, ingredients, suggested use, warnings, plus manufacturer and registration number. The shop shows the first image on cards and a gallery on the details page. Coupons (Admin > Coupons) can be applied at checkout.

## Background photo and slider motion
Admin > Website settings: upload a shop photo as the background of every customer page (resized, stored in LocalStorage, adjustable white overlay for readability). The New arrivals strip glides left and right continuously and pauses on hover.

## More customer pages
`categories`, `promotions`, `blog` + `blog-detail?id=`, `login`, `register`, `profile`. Login is a DEMO (hashed password in LocalStorage, not real authentication).

## Admin (open `admin/index.html`)
All 16 modules exist: dashboard, products, orders plus categories, customers, inventory, promotions, coupons, banners, blog, reviews, payments, shipping, reports, users, settings (generic CRUD in `assets/js/admin/crud.js` configured by `modules.js`). Blog, categories and promotions feed the shop pages.
Dashboard (stats, sales-by-day chart, top products, recent orders), Products (add/edit/delete/search, modal form, Khmer+English names), Orders (search, status filter, status update, cancel). Data: `data/orders.json` seeded into LocalStorage (`admin_products`, `admin_orders`). Admin is NOT access-protected: no real auth is possible in frontend code. Admin product edits do not yet feed the customer shop.

## Not built yet
Product details, categories, promotions, blog, FAQ, contact, checkout, auth, profile, orders, legal pages, remaining admin modules (categories, customers, inventory, promotions, coupons, banners, blog, reviews, payments, shipping, reports, users, settings).
## Limits
LocalStorage is not a secure database; frontend login is not real authentication; real payments and orders need a trusted provider and a backend API (Laravel/MySQL planned). Sample products/prices are placeholders.
