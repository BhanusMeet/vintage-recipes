# Vintage Recipes

Heritage Indian D2C storefront + admin panel. Vite · React · Tailwind v4 · Framer Motion · React Three Fiber.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/ (Cloudflare Pages / Vercel ready)
```

- **Admin:** `/admin` — demo login `admin@vintagerecipes.in` / `admin123` (client-side demo auth; swap for Firebase Auth).
- **Data:** all content lives behind `src/services/dataService.js`. LocalStorage by default; `src/services/firebaseAdapter.js` is a Firestore + Cloudinary skeleton.
- **Catalogue defaults:** `src/services/seed.js` (bump `SEED_VERSION` to push new defaults to browsers).
- **Product photos:** web-ready WebP in `public/products` and `public/covers`. Raw multi-GB source photography is intentionally not committed.
- **Amazon button:** uses a product's `amazonLink`, otherwise an Amazon search for the product; can be hidden per product in the admin.

Designed & Developed by [buildwithmeet](https://www.instagram.com/buildwithmeett/)
