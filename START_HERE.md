# START_HERE.md — follow this before submission

This archive is the complete starter implementation and the required documentation set. A few items must be completed with your own real-world evidence; see the red-flag list below.

## 1. Run on Windows

1. Install Node.js 22 LTS from https://nodejs.org/.
2. Extract `Tokenwise-LLM-Cost-Optimizer.zip` into a folder such as `C:\Projects\Tokenwise`.
3. Open that folder in VS Code.
4. Open Terminal → New Terminal (PowerShell) and run:

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

5. Open http://localhost:5173.
6. Manual form and calculations can be explored without API keys. AI intake, saved reports, lead storage and email need the setup below.

## 2. Configure Supabase

1. Create a Supabase project.
2. Open SQL Editor and run the full contents of `supabase/migrations/001_init.sql`.
3. Copy the Project URL and service-role key into `.env` as `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
4. Never put the service-role key in frontend code or commit `.env`.

## 3. Configure AI intake

Set `LLM_API_KEY`, `LLM_BASE_URL`, and `LLM_MODEL` in `.env`. The default base URL is OpenAI-compatible. The daily budget is hard-clamped to $5 by both application code and the SQL reservation function. Set `LLM_INPUT_PRICE_PER_MILLION` and `LLM_OUTPUT_PRICE_PER_MILLION` at or above the actual configured intake model's prices; defaults are conservative assumptions.

If you leave the AI key blank, manual form and calculations still work.

## 4. Configure email

Create a Resend account, verify a sending domain, and set `RESEND_API_KEY` and `EMAIL_FROM`. Without this, leads can be saved but no transactional email is sent.

## 5. Run quality checks

```powershell
npm run lint
npm run type-check
npm test
npm run build
```

Do not submit until all commands pass on your computer and GitHub Actions shows green checks.

## 6. Deploy

The included `render.yaml` is a starting blueprint for a single-origin Node deployment. Create a Render web service from your GitHub repository, apply the environment variables in `.env.example`, and confirm `/api/health` works. Set `APP_URL` to the real deployed URL and `CLIENT_ORIGIN` to that same origin. Apply the Supabase SQL migration before testing reports and leads.

## 7. Must-do before submission

- Re-verify every provider model ID and price against the official source pages in `PRICING_SOURCES.md` on submission day. DeepSeek currently has only two current model SKUs in the catalog, so the three-tier requirement is not yet satisfied for that provider. Add a third real current SKU only if DeepSeek publishes one; do not make up a model.
- Complete three real customer conversations (10–15 minutes each) and replace the templates in `CUSTOMER_CONVERSATIONS.md` with accurate 150–300-word notes and real direct quotes.
- Complete all six dated entries in `BUILD_LOG.md` honestly. Dates and work should match your Git history.
- Complete all five 150–400-word answers in `RETRO.md` based on your actual build and debugging experience.
- Capture three real application screenshots in `public/screenshots/` and record a real demo video. Update `README.md` with their links.
- Initialize a Git repository and make meaningful commits on at least five distinct calendar days within the six-day assignment window. Do not backdate or fabricate commits.
- Deploy the app, run Lighthouse on mobile, and record proof of Performance ≥85, Accessibility ≥90 and Best Practices ≥90.
- Submit the public GitHub URL and live deployed URL in the Google Form.

## 8. Git setup

```powershell
git init
git add .
git commit -m "feat: build initial Tokenwise cost optimizer"
git branch -M main
# Create an empty public GitHub repository, then use its URL below:
git remote add origin https://github.com/YOUR_USERNAME/tokenwise-llm-cost-optimizer.git
git push -u origin main
```

Continue with real, meaningful commits on the remaining workdays. Do not create empty commits just to satisfy the date count.
