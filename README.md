# Webora Market

A premium, mobile-first luxury accessories storefront demo built with React and Vite.

## Included in this first storefront build
- English and Russian interface
- Kyrgyz Som (KGS) and US Dollar (USD) display
- Responsive luxury storefront and category browsing
- Watches, handbags, jewellery, eyewear, fragrance, accessories and shoes
- Product cards, search, wishlist and shopping bag
- Demo checkout interaction (payment processing is not connected yet)
- Cloudflare Workers static-assets configuration

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

Cloudflare deployment uses `wrangler.toml` and the generated `dist` directory.

## Important
This is a demonstration storefront. Real customer accounts, persistent inventory/orders, admin authentication, delivery integrations and live payment processing must be connected before accepting real orders or payments. Product names and prices are sample catalogue content; currency conversion is an illustrative display rate.
