# ARCHITECTURE.md

## System diagram

```mermaid
flowchart TD
  U[Visitor] --> FE[React + TypeScript]
  FE --> LS[Browser localStorage]
  FE --> API[Express API]
  API --> RL[IP rate limiter + input limits]
  RL --> LLM[LLM extraction only]
  LLM --> Z[Zod schema validation]
  Z --> FE
  FE --> CE[Deterministic cost engine]
  CE --> FE
  FE --> API
  API --> DB[(Supabase PostgreSQL)]
  API --> MAIL[Resend transactional email]
  API --> OG[Dynamic SVG Open Graph endpoint]
```

## Plain-English input to report

1. The browser stores manually entered workload lines in localStorage, so a refresh does not erase them.
2. Optional plain-English text is sent to `POST /api/intake`; the server enforces an IP request limit, 5,000-character maximum, 15-second timeout and a durable daily budget reservation capped at the lesser of configured budget and $5.
3. The server calls the configured OpenAI-compatible chat-completions endpoint. The LLM's only task is extraction. Zod validates the structured result. Errors, timeout, malformed JSON or schema mismatch return a clear error and leave the manual form available.
4. User edits are made in the browser. `calculateLine` is pure TypeScript; no LLM is called for arithmetic, quality filtering or recommendation ordering.
5. The browser sends workload fields to the server; the server validates provider/model pairs and recomputes all totals with the deterministic engine before saving. Client-supplied totals are ignored. Supabase stores report data separately from lead PII. A UUID provides the public report URL.
6. Email/company/role/spend band are stored only in the leads table. The public payload never includes email or company. Resend sends the report URL after lead submission.
7. Report HTML includes Open Graph and Twitter/X metadata. `/api/og/:id.svg` creates a per-report share image with its savings figure.

## Stack choices and trade-offs

- React + TypeScript + Vite: fast, accessible SPA with typed domain objects and simple deployment. Next.js could provide server-rendered metadata more naturally, but a separate Express API makes server-side secrets and database access explicit.
- Express: small Node API with clear middleware boundaries. It is deployed separately from the static frontend.
- Supabase/PostgreSQL: relational storage for reports, leads and a row-locked daily spend ledger. RLS is enabled and no public table policies are created; the service-role key stays server-side.
- Zod: runtime validation at untrusted boundaries, especially LLM output and lead/report payloads.
- Vitest: fast unit tests for arithmetic and schema validation.
- Resend: transactional email API; sending is optional in local development and should be configured for the deployed demo.

## Cost, abuse and latency bounds

- LLM calls are server-side only. No API key is shipped to the browser.
- Intake request body is capped at 32 KB; description is capped at 5,000 characters; endpoint rate limit is 8 requests/IP/minute.
- A PostgreSQL row lock reserves estimated daily LLM budget atomically. The cap is `min(LLM_DAILY_BUDGET_USD, 5)`. Each call reserves a worst-case estimate using the configured `LLM_INPUT_PRICE_PER_MILLION`, `LLM_OUTPUT_PRICE_PER_MILLION`, a 5,000-character input ceiling and a 1,200-token output ceiling. Set those price environment variables at or above the selected model’s actual rates. When reached, the endpoint refuses further LLM calls and the manual form still works.
- The API request times out after 15 seconds. The estimate deliberately reserves a conservative upper bound based on max input length; monitor actual provider usage and reconcile reservations in production.
- Lead form rate limit is 5/IP/minute. Input fields are length-limited and validated.
- This implementation uses in-memory IP rate limiting; use a shared Redis/Upstash store behind a load balancer for multi-instance production.

## Cost engine order and interaction policy

1. Compute baseline current-model input + output token spend.
2. Split the workload into disjoint traffic pools: 20% of easy traffic is considered for routing to the cheapest small model scoring at least 3/5 for that task; the remaining 80% uses the quality-floor recommendation.
3. Calculate downgrade savings only on the 80% main pool.
4. Apply caching only to that main pool, only where both cache-read and cache-write prices exist, and assume up to one cache warm-up per day (30/month). Provider TTLs vary, so this is a scenario assumption.
5. Apply batch discount only to the remaining main-pool cost and user-declared batchable share. Provider batch discount is used only where catalogued.
6. Add the routed small-model cost and remaining main-pool cost, then apply Meterline's assignment-mandated flat 20% discount to that combined eligible subtotal.

The UI labels the routing split and Meterline discount as assumptions. Before production use, replace aggregate approximations with a per-segment allocation ledger so each request portion belongs to exactly one route and one pricing mode. Unit tests reconcile lever totals to overall savings.

## Scaling to 10,000 reports/day

Use stateless API instances behind a load balancer; move rate limiting and spend reservation to Redis/Postgres atomic RPC; add queue-based email delivery; index report creation timestamps and lead/report foreign keys; configure retention and deletion; cache immutable report payloads and OG SVGs at the edge; add observability for latency, provider spend, failed extraction, and lead conversion; introduce idempotency keys; and run load tests before increasing traffic. Keep report IDs unguessable and add abuse monitoring.
