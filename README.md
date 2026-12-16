# Kätälyst: Band Website & Ticketing

Website and ticketing system built for **Kätälyst**, a Helsinki rock/metal band. Fans can browse events, buy tickets with Stripe and get a QR ticket. Staff check tickets in at the door by scanning the QR code with a phone.

**Live demo:** https://katalyst-site-a5ck.onrender.com

> The site runs in **Stripe test mode**, so no real money moves. To try a purchase, pay with card `4242 4242 4242 4242`, any future expiry date and any CVC.
> The free Render instance sleeps when idle, so the first load can take up to a minute.

<!-- Screenshots: save them in docs/screenshots/ and keep or adjust these lines -->
![Order confirmation with QR ticket](docs/screenshots/confirmation.png)
![Door check-in on a phone](docs/screenshots/checkin-phone.png)

## Features

**For buyers**
- Band, events, media and legal pages, responsive on mobile
- Order form with quantity selector and validation
- Payment with Stripe Checkout (card and MobilePay)
- Order confirmation page with a QR ticket once the payment is confirmed

**For staff**
- Admin login
- Sales overview: tickets sold, tickets left and revenue per event
- Door check-in: scanning a ticket's QR code opens a check-in page that shows **VALID**, **ALREADY USED** or **NOT PAID**, with a button to check the ticket in

## Tech stack

- **Frontend:** React, Vite, React Router (loaders and actions), Material UI
- **Backend:** Node.js, Express 5, MongoDB Atlas with Mongoose
- **Auth:** JWT, passwords hashed with bcrypt
- **Payments:** Stripe Checkout and a signed Stripe webhook
- **Testing:** Node's built-in test runner (`node:test`) with Supertest, against a separate test database
- **Deployment:** Render, one service (Express serves the built React app)

## How it works

1. **Order:** the buyer picks a quantity. The server validates the order and works out the total from the event's price, so the browser can't change it.
2. **Ticket reservation:** tickets are reserved with one atomic database update that only succeeds if enough tickets are left. Two buyers can't get the last ticket at the same time.
3. **Payment:** the buyer is sent to Stripe Checkout.
4. **Webhook:** Stripe calls the backend when the payment succeeds. The backend verifies the webhook's signature and marks the order as paid.
5. **Ticket:** the confirmation page shows a QR code that links to the ticket's check-in page.
6. **Check-in:** staff scan the QR code with a phone. If they aren't logged in, they log in and are sent straight back to the ticket. Checking in is also one atomic update, so the same ticket can't get in twice, even if two phones scan it at once.

## Key decisions

- **Atomic updates for tickets and check-ins** instead of "read, check, then write", which prevents overselling and double check-ins under concurrent requests.
- **Server-side totals:** the price always comes from the database, never from the request.
- **Verified Stripe webhooks:** a fake "payment succeeded" request is rejected because its signature doesn't match.
- **Safe login redirect:** after login, staff return to the page they came from, but only to paths on this site, which blocks open-redirect attacks.
- **One Render service:** Express serves both the API and the built frontend, which keeps hosting simple and avoids CORS.
- **Separate test database:** tests wipe and rebuild their data on every run, so they never touch real orders.

## API

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/api/events` | | List events |
| GET | `/api/events/:id` | | One event |
| POST | `/api/orders` | | Create an order and start Stripe Checkout |
| GET | `/api/orders/:id` | | Order details for the confirmation page |
| POST | `/api/webhooks/stripe` | Stripe signature | Mark orders as paid |
| POST | `/api/login` | | Admin login, returns a JWT |
| GET | `/api/admin/stats` | Admin | Sales per event |
| GET | `/api/admin/checkin/:orderNumber` | Admin | Ticket status for check-in |
| PATCH | `/api/admin/checkin/:orderNumber` | Admin | Check a ticket in |

## Testing

```
cd backend
npm test
```

Tests cover the event routes, order validation (invalid quantities, unknown events, overselling) and check-in (valid ticket, already used, unpaid, missing token). They run against a separate MongoDB database set in `MONGODB_TEST_URI`.

## Run locally

```
git clone https://github.com/gundiok/concert-ticket-site.git
cd concert-ticket-site
npm install
npm install --prefix backend
npm install --prefix frontend
```

1. Copy `backend/.env.example` to `backend/.env` and fill in the values (MongoDB URIs, Stripe test keys, JWT secret).
2. Add sample events:
   ```
   cd backend
   npm run seed
   ```
   ⚠️ The seed script **deletes all events** before inserting new ones. Never run it against a database with real orders.
3. Create an admin user (password at least 12 characters):
   ```
   node createAdmin.js <username> <password>
   ```
4. Start the frontend and backend together from the project root:
   ```
   npm run dev
   ```
5. To receive payment webhooks locally, run the [Stripe CLI](https://docs.stripe.com/stripe-cli) and put the secret it prints into `STRIPE_WEBHOOK_SECRET`:
   ```
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

The admin pages are at `/admin`.

## Known limitations

- The admin token is stored in `localStorage`. An httpOnly cookie would be safer against XSS (tracked as a GitHub issue).
- Tickets are shown on the confirmation page but not emailed yet.
- One QR code covers the whole order, not each ticket separately.
- Unpaid orders keep their reserved tickets; they don't expire yet.
- The "My tickets" lookup page is not finished.

## About this project

Built for a real band as my project for the University of Helsinki's [Full Stack Open](https://fullstackopen.com/en/) course. Band name, photos and text are used with the band's permission. The site is a portfolio version and runs in Stripe test mode.
