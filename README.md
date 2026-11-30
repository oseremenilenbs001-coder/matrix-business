# Matrix Business

**Run smarter. Grow faster.**

A React + Vite frontend prototype for a universal business-management platform serving restaurants, cafés, retailers and other small businesses.

## Current features
- Responsive marketing homepage and Matrix visual identity
- Interactive demonstration dashboard: overview, sales/orders, inventory, customers, team, reports and settings
- Add/edit sample inventory items and record demo sales with stock checks
- Browser-local demo data, JSON export and reset controls
- Supabase account registration and login screens (requires project configuration)
- Email-confirmation flow and authenticated business creation
- Initial multi-tenant database schema with row-level security (RLS)

## Run locally
1. Install Node.js (LTS).
2. Copy `.env.example` to `.env.local`.
3. Fill in your Supabase project URL and publishable/anon key.
4. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

## Supabase setup — required before real registration works
1. Create a Supabase project.
2. In the Supabase SQL Editor, run `supabase/migrations/0001_account_foundation.sql`.
3. In Supabase Project Settings → API, copy the Project URL and the publishable key (or legacy anon key).
4. Put those values in `.env.local` using the names in `.env.example`.
5. In Supabase Authentication → URL Configuration, set the local Site URL to your local development address (usually `http://localhost:5173`). Add your deployed website URL to the allowed redirect URLs when deployment is configured.
6. Keep email confirmation enabled. Test signup with an email address you control, confirm the email, then log in and create a business.
7. For a hosted deployment, add the same two `VITE_SUPABASE_*` values in the hosting provider's environment-variable settings, then rebuild/redeploy.

Do not commit `.env.local`. Never put a Supabase service-role key in frontend code, GitHub, or any `VITE_*` variable. The browser must use only the publishable/anon key; database access is restricted by RLS.

## What this account phase does
- Creates a profile row when a Supabase Auth user is created.
- Lets a signed-in user create a business through a database function.
- Creates the creator's `owner` membership atomically with the business.
- Lets a user read only businesses they belong to.
- Does not expose direct browser-side business or membership write policies.

## Important limitations
This is not yet a production SaaS application. Account registration and business creation work only after a Supabase project is configured and the SQL migration is applied. The demo dashboard still uses sample data stored in the current browser; it is not connected to the new business account.

Real sales, inventory, customer records, employee invitations, enforceable staff permissions, audit logging, backups, subscription billing, payment processing, and production monitoring are not implemented. Do not enter real customer, employee, or financial information into the demo dashboard.

Before onboarding paying businesses, independently test RLS and tenant isolation with at least two separate test accounts, add server-enforced role permissions and audit logging, configure backups and privacy controls, and complete security review and operational testing.
