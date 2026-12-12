# Architecture

## High-level topology

```
Browser / PWA
  └── React + Vite
      ├── Customer storefront
      ├── Customer account and checkout
      └── Protected admin workspace
              │ /api
              ▼
        Express REST API
          ├── Routes and validation
          ├── Controllers
          ├── Domain services
          ├── Authorization middleware
          └── Mongoose models
                 │
                 ▼
              MongoDB
```

## Frontend boundaries
- `src/app`: application entry, router, providers.
- `src/features/storefront`: discovery, categories, product cards/details.
- `src/features/cart`: persistent cart.
- `src/features/checkout`: guest checkout and location selection.
- `src/features/account`: registration, sign-in, saved addresses, past orders.
- `src/features/admin`: protected admin screens and operations.
- `src/shared`: reusable components, API client, formatting, hooks and utilities.

## Backend boundaries
- `src/config`: environment and database configuration.
- `src/routes`: HTTP route definitions.
- `src/controllers`: request/response orchestration.
- `src/services`: business rules and database orchestration.
- `src/models`: Mongoose schemas.
- `src/middleware`: authentication, authorization, validation and error handling.
- `src/utils`: shared helpers.

## Domain rules
1. Products have dynamic specifications and separately priced variants.
2. No stock quantity or inventory status is stored.
3. Orders are placed without an online payment transaction.
4. Delivery charges and payment method are agreed by phone.
5. Service-area classification determines priority queue and alert behavior; it never blocks an order.
6. Only delivered orders contribute to sales reporting.
7. Low-priority requests expire after 15 days.
8. Alert acknowledgement is shared across admin devices.
9. Admin access is single-owner in the first release, but supports multiple authenticated devices.
10. All passwords are hashed. Customer support access must use a secure, time-limited, audited impersonation mechanism.

## Data ownership
MongoDB is the source of truth for products, variants, orders, alerts, customers, banners, ratings and sales records. Browser storage is only a convenience cache for cart and non-sensitive UI preferences.
