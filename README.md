# Victory Sports Hub UG

Web app for Victory Sports Hub UG (Arua Park Plaza, Kampala), built with Vite and plain JavaScript, ready for Netlify and PWA installation.

## Local Development

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```

## Adding Real Photos

Place original `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` photos in `images-src/`:

- **Category covers**: `images-src/covers/{categoryKey}.jpg`
  - Keys: `jerseys`, `boots`, `balls`, `guards`, `bballs`, `courtshoes`, `bkits`, `bacc`, `running`, `gymwear`, `caps`, `bags`, `custjersey`, `custkit`, `custmore`
- **Product photos**: `images-src/products/{categoryKey}/{n}-{view}.jpg`
  - `n` = 1-based product number in that category (`1`, `2`, ...)
  - `view` = `1` (front), `2` (back), `3` (detail)
- **Owner & customer stories**:
  - `images-src/people/owner.jpg`
  - `images-src/people/story-{n}.jpg` (`story-1.jpg`, `story-2.jpg`, ...)

Then run:

```bash
npm run images
```

This converts images to WebP in `public/img/` and updates `src/images.manifest.json`. Any missing photo automatically falls back to the built-in artwork.

## Editing Shop Info & Catalogue

Edit `src/content.js` to update:

- `LEADERS` (owner name, role, bio)
- `STORIES` (customer testimonials)
- `WA` and `WA_CUSTOM` (WhatsApp sales and custom-order numbers)
- `SHOP` (address, opening hours, Google Maps query)
- `CAT_ROWS` (categories, product names, and UGX prices)

## Deploying to Netlify

1. Push this folder to a GitHub repository (`main` branch).
2. In Netlify, click **Add new site** → **Import an existing project** → choose GitHub and select the repo.
3. Netlify reads `netlify.toml` automatically (`npm run build`, publish `dist`, Node 20).
4. Click **Deploy site**.

## Phase 2 (Future Backend — Documentation Only)

Not wired up in this demo (cart uses `localStorage` and orders go through WhatsApp). Planned database tables for Phase 2:

- `products` — `id`, `category_key`, `name`, `price_ugx`, `kind`, `is_custom`, `active`, `sort_order`
- `product_images` — `id`, `product_id`, `view_index` (1–3), `url`, `alt`
- `orders` — `id`, `items_json`, `total_ugx`, `customer_phone`, `status`, `created_at`
- `custom_orders` — `id`, `item_type`, `main_color`, `trim_color`, `text_color`, `back_name`, `back_number`, `size`, `quantity`, `notes`, `customer_phone`, `created_at`
