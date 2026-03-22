# Build Tooling and Production Quality (Vite/React)

This document prepares you for “engineering” questions that interviewers may include alongside coding.

## What bundlers do (interview framing)

React apps are shipped as bundles:

- modules are transformed and bundled
- dead code is removed via tree shaking (when possible)
- assets are optimized (images/fonts)
- code splitting reduces initial payload

Your answer should mention:

- build-time vs runtime
- how environment variables differ between dev and production

## Vite/modern toolchain concepts

Common points:

- fast dev server with HMR
- build step produces static assets
- `import` statements drive code splitting and dependency graphs

### Environment variables

- Use a documented env prefix (tool-specific).
- Ensure secrets are not shipped to the client.

```tsx
// Vite: VITE_ prefix
import.meta.env.VITE_API_URL

// Never ship secrets to client - VITE_* is embedded at build time
```

### Source maps

- helpful for debugging
- can leak source if misconfigured; ensure appropriate strategy for your environment

## Performance budgets and bundle analysis

Interviewers may ask:

- “How would you detect if a change made the bundle bigger?”

Answer with:

- bundle analyzer tooling
- track changes to key metrics (initial JS size, number of chunks, gzip/brotli size)

## Deployment scenarios

1. **“Refreshing the page gives 404 for client-side routes.”**
   - cause: server not configured for SPA fallback
   - fix: configure rewrite rules to serve `index.html` for unknown paths

```nginx
# nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

2. **“HMR works locally but not in production.”**
   - cause: HMR is dev-only
   - fix: production uses full asset reload and caching strategy

3. **“App works in dev but fails in production build.”**
   - causes:
     - reliance on dev-only globals
     - incorrect env vars
     - dynamic import paths not resolved the same way
   - fix: reproduce locally with production build and inspect console/network

## React-specific production readiness

- Ensure error boundaries for critical UI sections
- Prevent unhandled promise rejections
- Ensure forms and navigation handle edge cases consistently

---
**<-** [Previous: Accessibility Security and UX Edge Cases](12-accessibility-security-and-ux-edge-cases.md) | [Docs Index](../README.md) | [Next: Scenario Bank and FAQ ->](99-scenario-bank-and-faq.md)
