# Pal Electrical Plumbing and Hardware

A mobile-first commerce platform for Pal Electrical Plumbing and Hardware, Andheri East, Mumbai.

## Repository layout

- `frontend/` — React + Vite customer storefront and admin application.
- `backend/` — Express API, MongoDB models, controllers, middleware, and services.
- `docs/` — architecture, requirements traceability, API conventions, and implementation plan.

## Project principles

- Keep customer storefront and admin experiences clean and separated by route and authorization.
- Keep backend responsibilities layered: routes → controllers → services → models.
- Never maintain product inventory or stock quantities.
- Product attributes are dynamic and variants carry their own prices.
- Orders do not collect online payment; payment and delivery charges are finalized by phone.
- Priority-area orders alert the admin; other orders enter a low-priority request queue.
- Passwords must be securely hashed. Admin customer support uses an audited impersonation flow, never password disclosure.
- Do not commit secrets. Configure environment variables from the supplied `.env.example` files.

## Getting started

See `docs/DEVELOPMENT.md` for local setup and `docs/REQUIREMENTS-TRACEABILITY.md` for the 73-point coverage checklist.

The first implementation milestone establishes the clean app structure, configuration, health endpoint, and documentation. Feature modules are implemented incrementally and verified against the checklist.
