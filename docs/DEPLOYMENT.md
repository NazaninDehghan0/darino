# Deployment

## Netlify

The app uses Next.js App Router and can be connected to Netlify through the official Next.js integration. Build command: `npm run build`. Let the Netlify Next.js integration configure its runtime and routing. No publish directory override or secret environment variables are required for the current static MVP. Add environment variables from `.env.example` only when the corresponding backend is implemented.

To deploy: create/import the `NazaninDehghan0/darino` GitHub repository in Netlify, choose the `main` branch, then trigger a deploy. No Netlify site or deploy was created from this environment; account access and a public URL are not available here.

## Local production build

```bash
npm ci
npm run build
npm run start
```

The Google Fonts and Unsplash images use remote URLs at runtime. Provide network access in the browser or replace them with licensed local assets for a self-contained deployment.
