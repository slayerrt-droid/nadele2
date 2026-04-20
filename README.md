# RunPro Dual GPS Watch MVP

Web MVP for a premium running watch concept focused on route accuracy and post-run clarity.

## Implemented MVP scope

- Landing page for core value proposition (`/`)
- Live run dashboard with dual-GPS performance and running metrics (`/run`)
- Post-run report with session summary and rule-based insights (`/report`)
- Minimal light/dark visual system and reusable UI primitives
- Basic analytics event utility for WAU and feature-usage instrumentation scaffolding

## Local development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project notes

- Data is mocked in `app/lib/mock-run-session.ts` and follows contracts in `app/lib/run-contract.ts`.
- Replace `trackEvent` implementation in `app/lib/analytics.ts` with a production analytics provider when needed.
