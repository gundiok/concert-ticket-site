# Hours log

Full Stack Open project: Kätälyst concert ticket site.

Hours are conservative estimates, partly logged during work and partly reconstructed from the commit history.

| Date | Hours | Work |
| --- | --- | --- |
| 2026-09-30 | 2 | Vite + React + MUI setup, React Router with layout, event list and detail pages, minimal Express server |
| 2026-10-10 | 5 | Express API with MongoDB: Atlas, Mongoose model, seed script |
| 2026-10-10 | 3 | Loaders fetching events from the API, price and date formatting |
| 2026-10-10 | 2 | Dark theme and custom fonts |
| 2026-10-10 | 4 | Nav, footer, error page, tickets page |
| 2026-10-10 | 3 | Hero with band logo, about section |
| 2026-10-10 | 2 | Media page with videos and photo gallery |
| 2026-10-10 | 1 | Intro animation |
| 2026-10-10 | 1 | Development API proxy |
| 2026-10-17 | 2 | Upcoming event section redesign |
| 2026-10-19 | 4 | Deployment to Render, SPA fallback route, privacy and terms pages |
| 2026-10-24 | 9 | Ticket capacity, order numbers and lookup, checkout form with quantity selector, order action, confirmation page, sticky footer |
| 2026-10-27 | 1 | Order validation (quantity rules, name/email schema validation, trim and max lengths in schema and form), server-side order total, ticket capacity with atomic reservation (409 when sold out) |
| 2026-10-27 | 1 | Error handler and unknown API endpoint middleware, route testing with REST Client, GitHub issue for deferred work |
| 2026-10-28 | 1 | Redirect buyers to Stripe Checkout after creating order |
| 2026-11-03 | 2 | webhook, signature verification, status page |
| 2026-11-03 | 2 | Admin auth: User model, createAdmin script with bcrypt, JWT login route, requireAuth middleware, JWT error handling, protected admin stats endpoint |
| 2026-11-03 | 1 | Stats page data |
| 2026-11-04 | 1.5 | Production debugging on Render: missing STRIPE_KEY crash, webhook signature failures (trimmed secret), separate local and production webhook secrets, FRONTEND_URL from config for Stripe redirects |
| 2026-11-04 | 1 | QR ticket on paid orders (qrcode.react) encoding the check-in URL, order status on the confirmation page |
| 2026-11-12 | 2.5 | Admin frontend: login page and action, token storage, protected stats loader with 401 handling, stats table, logout |
| 2026-11-12 | 0.5 | JWT_SECRET on Render, live admin login test |
| 2026-11-17 | 1 | Project README, first version |
| 2026-11 (date not recorded) | 1 | Check-in backend: checkedIn field on Order, admin GET and PATCH check-in routes with atomic update |
| 2026-12-08 | 0.5 | Portfolio version decision, band photos from Facebook, band page text and styling |
| 2026-12-08 | 0.5 | Check-in route fixes (fallback response for failed updates), manual REST Client tests of all cases |
| 2026-12-14 | 0.5 | Check-in loader: token check, 401 handling, error handling for unknown orders |
| 2026-12-14 | 1 | Check-in page: status display (valid / already used / not paid), event details, null-safe event fields |
| 2026-12-14 | 0.5 | Check-in action and button, check-in time display |
| 2026-12-14 | 0.5 | Return to check-in page after login (redirectTo with open-redirect guard) |
| 2026-12-14 | 0.5 | Fix stats crash on orders whose event was deleted |
| 2026-12-14 | 1 | Test setup: split app from server, separate test database, cross-env test script, event route tests |
| 2026-12-15 | 1.5 | Check-in tests with Supertest (admin login setup, paid, already used, unpaid, no token), explicit missing-token check in requireAuth |
| 2026-12-15 | 1 | Deploy to Render: fixed a case-sensitive import that broke the Linux build, full live test in Stripe test mode with a phone QR scan, fixed check-in time showing for unchecked tickets |
| 2026-12-16 | 0.5 | Order API tests with Supertest: invalid quantity, unknown event, no overselling (ticket count unchanged in the database) |
| 2026-12-16 | 0.5 | Cleanup: removed debug and personal-data logs, .env.example, Mongoose returnDocument option, seed script prints database name only |
| 2026-12-16 | 0.5 | README rewrite: features, how it works, key decisions, API table, testing, run locally, known limitations |
| 2026-12-16 | 0.5 | Redesigned order confirmation page (event details, QR layout) and check-in page for phone use, README screenshots |



**Total: 63 h**