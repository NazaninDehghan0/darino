# Testing status

Verified locally: ESLint (`npm run lint`), TypeScript (`npx tsc --noEmit`), and production build (`npm run build`). The first build attempt hit the sandbox loopback restriction in Turbopack; removing the unnecessary CSS plugin/utility import resolved it. A later build required elevated filesystem permission to write `.next` output and succeeded.

There are no unit, integration, or Playwright tests yet. Search/filter/favorite and demo OTP behavior are manual client interactions. Booking, payment, messaging, identity, and admin flows cannot be tested because they are not implemented. Add automated tests alongside those features before representing them as operational.
