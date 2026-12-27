# ArrowMax — GitHub Pages Store

Women's bags, 4-piece tote sets, wallets & accessories — ArrowMax LLC, Miami, FL.

- **Live site:** https://regymiami.github.io
- **Full store & checkout:** https://arrowmax-llc.square.site

## Structure

- `index.html` — Semantic storefront with SEO, Open Graph preview tags, and JSON-LD product schema
- `styles.css` — Responsive luxury boutique design system
- `app.js` — Product catalog, trilingual switcher (`EN` / `ES` / `PT`), flagship color spotlight, category filtering/sorting, quick-view modal, and analytics hook
- `images/` — Optimized hero visual and clean studio product photos (price stamps removed)

## Next steps to maximize sales

1. **Connect analytics:** Add your Google Analytics 4 (`gtag`) or Meta Pixel (`fbq`) snippet inside `<head>` of `index.html`. `app.js` already fires `view_item`, `select_swatch`, `filter_collection`, and `begin_checkout` events automatically.
2. **Add WhatsApp Business & Instagram:** Send your WhatsApp number (`+1...`) and Instagram `@handle` to add a direct chat button and social links in the header/footer.
3. **Add real customer reviews & shipping policy:** Share verified reviews or your exact return/shipping window to add social proof cards.
4. **Separate color checkout links:** If you create individual Square links for each color of the 4-Piece Tote Set, update `buyUrl` for each item in `app.js` for 1-click checkout.
