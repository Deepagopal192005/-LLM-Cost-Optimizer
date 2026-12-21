# Tokenwise — LLM Cost Optimizer

Tokenwise is a free workload cost-analysis app for engineers, founders and engineering managers who need to understand LLM API spend. It compares task-appropriate model options, estimates caching, batch, routing and committed-capacity scenarios, and creates a shareable report without requiring a login.

> Meterline is fictional in this assignment. The flat 20% committed-capacity discount and routing split are clearly labelled modelling assumptions, not commercial offers.

## Features

- Six provider families: OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek and hosted open-weight Qwen via Together AI.
- Multiple workload lines and local persistence after browser refresh.
- Optional plain-English LLM intake with server-side API key, timeout, input cap, rate limit, JSON parsing and Zod validation. Manual entry works without an LLM key.
- Deterministic TypeScript cost engine; the LLM never calculates cost or chooses models.
- Per-line model shortlist, quality tier and lever breakdown.
- Supabase report/lead storage, Resend email and public report URL/OG SVG endpoints.
- Vitest suite and GitHub Actions CI.

## Screenshots and demo video

**Submission action required:** add at least three real screenshots to `public/screenshots/` after running the app and replace these placeholders with Markdown image embeds. Suggested captures: (1) workload input, (2) extracted/reviewed workload, (3) results dashboard and share link. Record a 3–5 minute walkthrough and paste the actual public video URL here. Do not submit fabricated screenshots or a placeholder video URL.

- Screenshot 1: `public/screenshots/01-workload.png` — capture required.
- Screenshot 2: `public/screenshots/02-review.png` — capture required.
- Screenshot 3: `public/screenshots/03-results.png` — capture required.
- Demo video: **ADD YOUR ACTUAL VIDEO LINK**.

## Quick start

Requirements: Node.js 22+, npm, a Supabase project for persistent reports/leads, and optional LLM/Resend credentials.

```bash
cp .env.example .env
npm install
# Fill .env values. Apply supabase/migrations/001_init.sql in Supabase SQL Editor.
npm run dev
```

Frontend: http://localhost:5173. API: http://localhost:8787/api/health.

Manual workload entry and cost calculation run without Supabase or an LLM key. Persistent reports and lead capture require Supabase. AI intake requires `LLM_API_KEY`, `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` so the daily budget cap is durable. Email delivery requires Resend and a verified sender domain.

## Environment variables

See `.env.example`. Never add `.env` to Git. `SUPABASE_SERVICE_ROLE_KEY`, `LLM_API_KEY` and `RESEND_API_KEY` are server-only secrets. `LLM_DAILY_BUDGET_USD` is clamped to a maximum of $5 by the server and SQL function.

## Tests and quality checks

```bash
npm run lint
npm run type-check
npm test
npm run build
```

See `TESTS.md` for the exact test inventory. GitHub Actions runs lint, type-check and tests on pushes and pull requests to `main`.

## Deploy

For the simplest same-origin deployment, deploy the complete Node app to Render or another Node host: build command `npm install && npm run build`; start command `npm run start`. Express serves the compiled `dist/` frontend and `/api` routes from one origin. Configure `APP_URL`, `CLIENT_ORIGIN`, Supabase, LLM and Resend environment variables in the host dashboard. Run the Supabase migration before enabling report/lead endpoints. A split frontend/API deployment needs a reverse proxy for `/api` and `/report` to the API service.

**Deployment is not completed by this source archive.** Add the real live URL below after you deploy and test it.

Live URL: **ADD YOUR DEPLOYED URL**

## Submission blockers to close

- Verify every provider/model price and model ID against official documentation on submission day. DeepSeek currently exposes only two current API model SKUs in this snapshot, so its required third tier remains a documented gap; do not invent a model.
- Capture three genuine screenshots and record the walkthrough video.
- Complete the three required real customer conversations and replace templates.
- Complete all six real dated BUILD_LOG entries and the five RETRO answers after the build.
- Initialize a Git repository and create meaningful commits on at least five distinct days in the assignment window.
- Configure Supabase, Resend, the LLM provider and deploy the app; then verify Lighthouse mobile scores (Performance ≥85, Accessibility ≥90, Best Practices ≥90).

## Decisions

1. **React + TypeScript + Vite instead of a website builder:** the assignment prohibits no-code builders and values typed, testable code. Vite keeps the client small; Express owns secrets and data operations.
2. **LLM only for intake:** prose-to-fields benefits from language understanding; pricing, filtering and savings must be deterministic and reproducible.
3. **Supabase with a Postgres row-locked budget ledger:** a browser-only counter can be reset and is unsafe. A server-side SQL reservation prevents concurrent requests from exceeding the $5 daily cap.
4. **Explicitly conservative lever order:** downgrade first, then cache/batch/routing on remaining eligible spend, then the assignment's 20% Meterline assumption. This avoids presenting independent discounts as if they all apply to the same token twice; production should use per-segment accounting.
5. **No login; email after results:** this follows the assignment's low-friction funnel and keeps lead capture after the user receives value. Public reports exclude lead PII.

## Documentation index

- `ARCHITECTURE.md` — system and data flow
- `BUILD_LOG.md` — six-day honest work log template; fill with actual daily progress
- `RETRO.md` — reflection prompts; complete with your real experience
- `TESTS.md` — test inventory
- `PRICING_SOURCES.md` — provider sources and verification caveats
- `MODEL_TIERS.md` — task-specific quality tiers and evidence
- `PROMPTS.md` — full intake prompt and schema
- `GTM.md`, `UNIT_ECONOMICS.md`, `CUSTOMER_CONVERSATIONS.md`, `LANDING_COPY.md`, `METRICS.md`

## Run history

Initialize Git and make meaningful commits as you work. The assignment expects commits on at least five distinct calendar days; this archive does not fabricate dates or commit history. Follow `BUILD_LOG.md` and record actual work.

## Screenshots

### 1. Tokenwise Dashboard
![Tokenwise Dashboard](screenshots/img1.png)
![Tokenwise Dashboard](screenshots/img2.png)
![Tokenwise Dashboard](screenshots/img3.png)
![Tokenwise Dashboard](screenshots/img4.png)
![Tokenwise Dashboard](screenshots/img5.png)
### 2. Mail Configuration
![Tokenwise Dashboard](screenshots/img6.png)

## Video Link

### 2. Demo
[▶ Watch Tokenwise Dashboard Demo](screenshots/Tokenwise.mp4)


