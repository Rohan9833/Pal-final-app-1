# Requirements Traceability — 73 points

This checklist preserves the decisions in the planning discussion. The implementation status is intentionally **Planned** until a feature is coded and tested. Each requirement is assigned to a module and a verification check so none is silently dropped.

| # | Requirement | Owning module | Verification |
|---:|---|---|---|
| 1 | Main categories: Electricals, Plumbing, Hardware | Catalog | Admin can create products in each category |
| 2 | Dynamic product-specific attributes | Catalog | Bulb and pipe can have different specification keys |
| 3 | No inventory or stock tracking | Catalog | No stock quantity/status fields or UI |
| 4 | Optimize for ~1,000 products and variants | Catalog/performance | Pagination, indexed search, lazy images; load test |
| 5 | Delivery fee is decided by phone, not displayed upfront | Checkout/orders | No delivery fee calculation or charge at checkout |
| 6 | No online payment; method decided on phone | Orders | No payment gateway integration |
| 7 | Same-day delivery focus; shop hours 8:30 AM–10 PM daily | Store info/orders | Hours shown; order confirmation copy accurate |
| 8 | Priority areas: Andheri East/West, Jogeshwari, Vile Parle, Powai, Marol, Sakinaka; accept all locations | Orders | Area classifier routes priority vs request without blocking |
| 9 | Logo and one fixed theme; logo based on described P mark | Brand/design | Single theme tokens; approved logo asset |
| 10 | Free admin panel alert + customer WhatsApp button; paid API can be future addition | Alerts/checkout | In-app sound alert and click-to-WhatsApp handoff |
| 11 | Admin-manageable subcategories | Catalog | CRUD and storefront category navigation |
| 12 | Brands shown and selectable as price-bearing variants | Catalog | Brand variant has independent price |
| 13 | Multiple product images | Catalog/media | Upload and gallery display |
| 14 | Manual product creation and Excel bulk upload | Admin/catalog | Both workflows import valid data |
| 15 | Current-location permission at checkout | Checkout/location | Browser permission prompt and location capture |
| 16 | Guest checkout; optional account saves details/location | Account/checkout | Guest and registered order paths work |
| 17 | Optional struck-through MRP and selling price | Catalog/pricing | MRP omitted cleanly when not configured |
| 18 | Single admin user, usable across multiple devices | Admin/auth | Same account sees consistent server state |
| 19 | Simple Meesho-inspired header: menu, logo, search, cart | Storefront | Responsive header matches structure |
| 20 | GitHub repository; hosting likely Vercel, domain later; MERN | Platform | Build/deploy docs and environment configuration |
| 21 | Google login or mobile + password registration; no OTP | Account/auth | Supported auth methods; no OTP dependency |
| 22 | No bottom navigation bar | Storefront | Mobile UI has no fixed bottom nav |
| 23 | Compact filter/sort button; options must not obstruct product browsing | Catalog/search UI | Filter opens compact control/drawer |
| 24 | No customer tracking timeline; provide call number for status | Orders | Confirmation provides contact number, not tracking |
| 25 | Admin order lifecycle simplified later to Delivered/Cancelled | Admin/orders | Only final action controls on order |
| 26 | Excel template provided for bulk upload with images | Admin/catalog | Template and import validation |
| 27 | Hide/show products; Featured/Best Seller flags | Catalog | Visibility and merchandising controls |
| 28 | English, Hindi, Marathi on customer and admin sides | i18n | Language selection works in both apps |
| 29 | Mobile + password registration; final safe design is hashed passwords and admin Login as Customer / reset | Auth/admin | Password hash verified; impersonation audited |
| 30 | Small startup language line below header, disappears after selection | i18n | First-visit selector and persisted preference |
| 31 | Contact numbers: 9833247309 and 8104457588 | Store info | Both numbers exposed for call and WhatsApp |
| 32 | No sticky bottom Add to Cart; cart count badge on header icon | Cart/storefront | Header badge reflects selected cart quantity |
| 33 | No wishlist/favourites | Storefront | No wishlist UI or API |
| 34 | Rating link only in footer; never prompt | Ratings | No popups/prompts; footer link only |
| 35 | Optional image/video banners managed by admin | Banners | Banner absent when none active |
| 36 | No per-number or per-order quantity limit | Checkout/orders | No arbitrary order quantity cap |
| 37 | Compact admin dashboard, useful metrics, not cluttered | Admin/dashboard | Compact summary and recent orders |
| 38 | No order export or print slip | Admin/orders | No export/print workflow |
| 39 | Whole-page auto-translation; no manual triplicate content authoring | i18n | Translation covers dynamic and static UI where supported |
| 40 | Banner click opens editable title + paragraph detail page | Banners | Banner detail route renders saved content |
| 41 | Shop/website stars + optional comment | Ratings | Rating can be submitted without comment |
| 42 | Address, hours, both contacts, services include motor rewinding and house wiring | Store info | Footer/contact page contains approved info |
| 43 | Two product cards per row on mobile | Storefront | Mobile viewport visual test |
| 44 | Every variant has its own searchable listing card; parent shows cheapest starting price | Catalog/search | Search returns exact variant; parent starting price correct |
| 45 | Suggestions, voice search, typo-tolerant approximate matching, debounced requests | Search | Suggestions, voice input where supported, typo tests, debounce test |
| 46 | Admin duplicate product, admin search, bulk price changes | Admin/catalog | Each tool has functional tests |
| 47 | New-order sound repeats until acknowledged; browser notifications too | Alerts | Alert remains active until acknowledgement |
| 48 | Account supports saved addresses, past orders, editable name/number | Account | CRUD and order history tests |
| 49 | Repair/service contact option for motor rewinding, wiring, plumbing repair | Store info | Call action available; no service enquiry form/list |
| 50 | Product page shows selected product and small cards for other variants | Product details | Variant cards shown below primary selection |
| 51 | Do not translate brand names or technical specifications | i18n/catalog | Technical values preserved during translation |
| 52 | Banners support start/end schedule and manual end | Banners | Expired and manually ended banners hidden |
| 53 | Admin can delete rating comments | Admin/ratings | Moderation action removes comment |
| 54 | Acknowledgement stops sound across all admin devices | Alerts/realtime | Multi-client test verifies synchronized stop |
| 55 | No alternate phone or note box at checkout | Checkout | Checkout contains neither field |
| 56 | Customer can move map pin after GPS selection | Checkout/location | Map marker can be repositioned and saved |
| 57 | PWA Add to Home Screen | Platform/frontend | Manifest, service worker and installability audit |
| 58 | Product pages should be discoverable through Google SEO | SEO/catalog | Crawlable product URLs and metadata |
| 59 | Services are call-only; no service list or enquiry form | Storefront | Service CTA only calls shop |
| 60 | Variant selection updates main image, price and specs on same page | Product details | Switching variant updates selected content |
| 61 | Multiple optional banners may be active within schedule | Banners | Homepage renders all active banners |
| 62 | Separate ratings page lets visitors rate and see ratings | Ratings | Public page lists ratings and form |
| 63 | Service calls have no order-area restriction | Store info | Call CTA available independent of address |
| 64 | Homepage is a mixed product feed | Storefront | Feed interleaves catalog products |
| 65 | Hamburger menu includes categories, account, orders, language, service call, address/hours, ratings | Navigation | Each destination/action works |
| 66 | Cart persists after closing and reopening site | Cart | Cart survives reload/browser restart |
| 67 | No maximum product or order quantity | Cart/checkout | Large quantity accepted within safe numeric bounds |
| 68 | Admin has only Delivered and Cancelled; Delivered saves products/prices to DB for sales | Admin/orders/sales | Delivered action creates immutable sales record |
| 69 | Low-priority requests auto-delete after 15 days | Orders/jobs | Scheduled cleanup removes expired requests |
| 70 | Separate sales report filters day, date range, month, year, all | Admin/sales | Each filter returns delivered-order totals |
| 71 | Uploaded images auto-compress and square-crop | Media | Processed image dimensions/size verified |
| 72 | One fixed colour theme; no theme switch | Design system | No theme toggle; single token set |
| 73 | Logo: circle, inner ring, P centered, simple outline lightning mark | Brand/design | Logo approved against supplied description |

## Security and implementation notes
- Requirement 29's original plaintext-password request is not implemented. Passwords must never be stored or displayed in plaintext. Use a modern password hash and a controlled, audited admin impersonation flow.
- Location permission is optional; provide manual address entry when permission is denied.
- Auto-translation must preserve brand and technical-specification tokens and should not be trusted as the canonical source for product data.
- The exact boundary of “nearby” should be configurable by admin, using the named areas as the initial priority list.
- The actual store address and coordinates should be confirmed before production use.

## Delivery rule
A row changes from Planned to Implemented only after its code exists. It changes to Verified only after the stated check passes. A feature is not complete merely because a screen or endpoint exists.
