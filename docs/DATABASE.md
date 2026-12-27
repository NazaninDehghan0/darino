# Database status

No database, Prisma schema, migration, or seed data is included in the MVP. The currently displayed records are static UI fixtures, not database rows or verified listings.

Before enabling rentals, model users and profiles, role/permission assignments, categories and dynamic attributes, listings and ordered media, availability, favorites, bookings, rentals, payments and immutable transactions, deposits, settlements, contract versions and acceptances, handoff/return checklists, conversations and messages, notifications, reviews, disputes, subscriptions/plans, coupons/campaigns, support tickets/messages, audit logs, and system settings.

Use foreign keys, unique constraints for provider transaction identifiers and role assignments, indexes for listing search/filter dimensions and booking dates, and database transactions for state transitions. Enforce overlapping accepted booking prevention in the database, not only in the UI. No such constraints exist in this MVP.
