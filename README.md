# Matrix Business

**Run smarter. Grow faster.**

A React + Vite frontend prototype for a universal business-management platform serving restaurants, cafés, retailers and other small businesses.

## Included
- Responsive marketing homepage and Matrix visual identity
- Interactive demo workspace with overview, sales and orders, inventory, customers, team, reports and settings
- Add/edit sample inventory items and record demo sales with stock checks
- Browser-local demo data, with JSON export and reset controls
- Responsive navigation for desktop and mobile

## Run locally
```bash
npm install
npm run dev
```

## Important prototype limitations
This is still a frontend demonstration, not a production SaaS application. The demo dashboard stores sample changes in the current browser only. It does not create real business accounts or connect users across devices.

Authentication, database storage, strict tenant isolation, real employee permissions, audit logging, backups, subscription billing, payment processing, and live business reporting are not implemented. The displayed records and sales figures are sample data. Do not enter real customer, employee, or financial information.

Before onboarding real businesses, implement and independently test secure authentication, strict per-business data isolation, role-based permissions enforced on the server, audit logging, backups, privacy controls, and compliant payment processing.
