# BUILD_LOG.md

> **Important:** This file is intentionally a truthful template. Fill each entry at the end of the actual workday. Do not claim hours, bugs, features or customer feedback that did not happen. The assignment compares these dates with Git history.

## Day 1 — 2026-12-15
**Hours worked:** Not separately tracked.

**Shipped today:** Established the React, TypeScript and Vite frontend and the Node.js / Express backend structure. Worked on the model catalogue, workload schema, deterministic cost engine, backend API and Supabase integration. Began the supporting assignment documentation.

**Learned:** Cost calculations should be deterministic and auditable. AI can translate plain-English descriptions into structured input, but should not decide prices or perform financial arithmetic.

**Stuck on:** Report persistence and the complete save/share flow still needed end-to-end verification.

**Tomorrow:** Continue report storage, database permission and email-delivery checks.

## Day 2 — 2026-12-16
**Hours worked:** Not separately tracked.

**Shipped today:** Continued reviewing report delivery and lead capture. Investigated transactional email configuration and sender-domain requirements. Kept report generation, lead capture and email delivery as separate backend responsibilities.

**Learned:** A successful lead-save response does not prove that an email was delivered. Provider credentials and sender configuration must be tested separately.

**Stuck on:** Production sender configuration and end-to-end email confirmation remained unresolved.

**Tomorrow:** Continue validating provider configuration and report delivery.

## Day 3 — 2026-12-17
**Hours worked:** Not separately tracked.

**Shipped today:** Reviewed the workload-to-report workflow and the boundaries between frontend, API, database and email components. No separate feature completion or deployment result for this date is recorded in the available evidence.

**Learned:** Testing each layer independently makes it easier to isolate frontend, API, database and provider failures.

**Stuck on:** No specific new blocker or verified production milestone is recorded for this date.

**Tomorrow:** Resume end-to-end debugging, beginning with the deployed API and report persistence.

## Day 4 — 2026-12-18
**Hours worked:** Not separately tracked.

**Shipped today:** Investigated production API routing and Vercel `404 NOT_FOUND` responses. Reviewed the backend entry point and Vercel routing configuration, along with the separation between frontend and backend deployments.

**Learned:** A route can work locally but fail in production if the hosting platform does not route requests to the Express entry point.

**Stuck on:** Production API routing and report endpoint availability still required verification.

**Tomorrow:** Verify the deployed health endpoint and test report creation and retrieval.

## Day 5 — 2026-12-19
**Hours worked:** Not separately tracked.

**Shipped today:** Continued frontend/backend integration work. Reviewed the Express backend, workload intake, Supabase report storage, lead capture, PDF generation and SMTP email flow. Investigated API and database configuration errors.

**Learned:** A health endpoint reporting that credentials are present does not prove that a database insert or public report retrieval succeeds.

**Stuck on:** Persistent report creation and deployed API behaviour required further testing.

**Tomorrow:** Correct production URL configuration and verify the report workflow.

## Day 6 — 2026-12-20
**Hours worked:** Not separately tracked.

**Shipped today:** Reviewed `APP_URL`, `API_URL` and `CLIENT_ORIGIN`. Identified that an `APP_URL` fallback pointing to `http://localhost:5173` would be wrong for a live deployment. Continued investigating Vercel environment-variable configuration.

**Learned:** The frontend origin and backend origin have different purposes and should be configured independently. Localhost must not be used as the production fallback.

**Stuck on:** Locating the correct Vercel environment settings and verifying the deployed values.

**Tomorrow:** Verify environment variables, redeploy and test a newly generated public report URL.

## Day 7 — 2026-12-21
**Hours worked:** Not separately tracked.

**Shipped today:** Continued investigating the public report link sent by email. Observed a Vercel `404 NOT_FOUND` when opening the report URL and reviewed whether the email was using the backend deployment and whether the public `/report/:id` route could retrieve a saved report.

**Learned:** A correctly formatted URL is not proof that the report exists or that the deployed route can retrieve it. Public report links need an end-to-end test using a newly saved report.

**Stuck on:** Public report retrieval and the email link remained unresolved in the available record.

**Tomorrow:** Verify the deployed `/report/:id` route, create a new report, open its link in a private browser session and confirm email delivery.
