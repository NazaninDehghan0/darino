# Security status

The MVP stores no account, identity, payment, or listing data and has no backend API. The OTP interface is explicitly a local demo and the displayed code is not an authentication mechanism. Do not enter real identity documents or sensitive data.

Before production transactions, implement server-side session management, authorization on every private operation, CSRF defenses where cookie-authenticated mutations are used, input validation, upload content/type/size checks, rate limits, secure secret management, audit logging, private object access, and privacy-conscious location disclosure. Payment/deposit/refund records must be append-only and reconciled with a legal provider before any payment is represented as real.
