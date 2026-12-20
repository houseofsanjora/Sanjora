# SANJORA — Handcrafted Objects for Considered Living

A premium storefront for Sanjora, organised around three collections: AURA (candles), FORMA (InstaCast) and LUSTER (resin art).

## Stack
- Next.js App Router, React and TypeScript
- Responsive editorial storefront styling
- Product catalogue in editable local data (src/lib/catalog.ts)
- Guest cart and wishlist in browser storage
- Prisma schema foundation for PostgreSQL products, orders and reviews

## Getting started
1. Install Node.js 20.9+.
2. Run npm install.
3. Copy .env.example to .env.local.
4. Run npm run dev and open http://localhost:3000.

## Placeholder photography
Current product and lifestyle photos are temporary remote Unsplash images. Replace them with Sanjora's own product photography before launch. Product names, descriptions and prices in src/lib/catalog.ts are sample catalogue content and must be confirmed.

## Database setup
1. Configure DATABASE_URL in .env.local.
2. Run npx prisma generate.
3. Run npx prisma migrate dev --name init to create the schema in your development database.

## Production integrations
Checkout and live payments are intentionally not enabled yet. Razorpay order creation, signature verification, order persistence, email delivery, uploads and admin operations must be implemented and tested before accepting live orders. Keep all payment secrets server-side.
