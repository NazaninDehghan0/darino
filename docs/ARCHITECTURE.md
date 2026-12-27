# Architecture

## Current MVP

Next.js App Router with React and TypeScript. The landing page is a client component because search, category filters, and favorites are local interactions. Product detail and informational pages are statically generated. There is no API or persistence layer in this release. CSS is maintained in `src/app/globals.css`; product sample records are currently source data in the page components.

## Planned modular backend boundary

When marketplace transactions are implemented, keep domain services independent from providers: `auth`, `users`, `listings`, `catalog`, `search`, `booking`, `rental`, `payments`, `deposits`, `messaging`, `notifications`, `reviews`, `disputes`, `subscriptions`, `coupons`, `admin`, `support`, `reports`, and `settings`. Route handlers should validate input at the boundary, call domain services, and keep provider adapters behind interfaces. PostgreSQL via Prisma is a reasonable initial persistence choice; object storage should use an S3-compatible adapter. Map, SMS, email, and payment providers should be replaceable adapters.

This target design is not implemented yet. Do not treat demo copy or local browser state as a real marketplace transaction.
