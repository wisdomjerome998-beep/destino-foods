# Destino Foods

## Run the browser demo

1. Install frontend dependencies with `npm install` in `frontend/`.
2. Start the Vite app with `npm run dev` in `frontend/`.
3. Create a customer account, or use the demo admin account:
   - Email: `admin@destino.demo`
   - Password: `DestinoDemo2026!`

The browser-only demo stores accounts, cart contents, and orders in local storage. Demo passwords are hashed for the demo flow, but this is not production authentication. Demo bank account details are deliberately fake and no funds move.

## Run the API-backed app

1. Start MongoDB.
2. Copy `backend/.env.example` to `backend/.env`, set `MONGODB_URI`, and replace `JWT_SECRET` with a unique random value of at least 32 characters.
3. Optionally set `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` (at least 12 characters). The server creates this account as an administrator on first startup only.
4. Start the API with `npm install` and `npm run dev` in `backend/`.
5. Copy `frontend/.env.example` to `frontend/.env.local`, set `VITE_API_URL` to the API URL, and restart Vite.

With `PAYMENT_MODE=demo`, the API persists test orders in MongoDB but displays dummy transfer instructions only. To try Paystack bank-transfer checkout, set `PAYMENT_MODE=paystack` and `PAYSTACK_SECRET_KEY` to a Paystack **test** secret (`sk_test_...`). The API rejects live keys, initializes a bank-transfer checkout on the server, and verifies the reference, amount, and currency with Paystack before marking an order paid. Never put a Paystack secret in frontend environment variables.

Before a real launch, configure production hosting, HTTPS, a production database, monitoring, rate limits, secure cookie/token policy, privacy/legal pages, and operational delivery settings. This implementation is intentionally restricted to Paystack test keys.
