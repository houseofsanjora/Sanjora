# Sanjora — Handcrafted Objects for Considered Living

A premium storefront for Sanjora, organised around three collections: AURA (candles), FORMA (InstaCast) and LUSTER (resin art).

## Stack
- Next.js App Router, React and TypeScript
- CSS design system with responsive layouts
- Product catalogue currently seeded as editable local data
- Guest cart and wishlist persisted in browser storage

## Getting started
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` when adding integrations.
4. Run `npm run dev` and open http://localhost:3000.

## Production integrations
Payments, order persistence, email delivery, uploads and admin operations must be configured and tested before accepting live orders. Never expose payment secrets in browser code.
