# Zakhy Builds AI — Demo Landing Page

A responsive, front-end-only demo for the Zakhy Builds AI Creator OS experience. It uses **no external APIs, databases, CRM, payment, calendar, analytics, or automation integrations**. The booking dialog demonstrates the intended user journey locally and does not submit data.

## Local preview

```bash
pnpm install
pnpm dev
```

Run a production check with:

```bash
pnpm run check
pnpm run build
```

## Tenant-ready structure

`src/config.ts` holds Zakhy Builds AI's tenant-specific content and future-domain metadata (`zakhybuilds.ai`). A future hostname resolver in the shared Turbo Response / Creator OS application can select this configuration by domain while reusing the same Render application, backend, deployment pipeline, and shared modules.

## Future connections

The visual demo is intentionally isolated. Wire the booking modal to the shared Creator OS lead-capture endpoint, then connect CRM, scheduling, analytics, payments, and automation services only after the design and user experience are approved.
