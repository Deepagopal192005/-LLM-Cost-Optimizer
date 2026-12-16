Tokenwise – Development Log
Project Overview
Project Name: Tokenwise – LLM Cost Optimizer
Project Type: Web Development Assignment
Purpose: Help businesses estimate and optimize their Large Language Model (LLM) usage costs.

Tokenwise helps users compare LLM providers and models, estimate monthly AI expenses, and identify potential cost-saving opportunities through intelligent model selection, prompt caching, batch processing, and workload optimization.
Development Progress
Phase 1: Project Setup
- Created the Tokenwise project structure.
- Set up the frontend using React, TypeScript, and Vite.
- Set up the backend using Node.js and Express.
- Integrated Supabase for persistent data storage.
- Configured environment variables using a .env file.
- Organized reusable components and application logic.
Phase 2: Frontend Development
- Developed the Tokenwise user interface.
- Created workload input forms.
- Implemented model and provider selection.
- Added cost estimation and optimization dashboards.
- Added report generation and lead capture interfaces.
- Worked on responsive layouts and user experience.
Phase 3: Backend Development
- Created Express API endpoints.
- Implemented workload processing and validation using Zod.
- Integrated the deterministic cost calculation engine.
- Configured Supabase database connectivity.
- Implemented report storage and public report retrieval.
- Added API rate limiting and security middleware.
Phase 4: AI Integration
- Designed an AI-powered workload intake feature.
- Configured an OpenAI-compatible API integration.
- Added environment variables for AI provider configuration.
- Implemented structured JSON output validation.
- Ensured that AI-generated workload information is reviewed before cost calculations.
- Kept all cost calculations within the deterministic calculation engine.
Phase 5: Database Integration
- Created the Supabase project.
- Configured the reports table.
- Added Supabase project URL and service role key to environment configuration.
- Executed the database SQL migration successfully.
- Verified backend database configuration through the health endpoint.
Bugs Encountered and Fixes
Issue 1: Missing Environment Configuration
Problem: The backend initially returned:

Configure Supabase to save persistent public reports.

Investigation: Checked the .env file and verified the required Supabase environment variable names.

Fix: Corrected the backend startup process and restarted the server so that it loaded the environment variables.

Status: Backend health check confirmed databaseConfigured: true.
Issue 2: Port Already in Use
Problem: The backend returned:

EADDRINUSE: address already in use :::8787

Cause: Another Node.js process was already using port 8787.

Fix: Identified the process using lsof, stopped the old process, and restarted the development server.

Status: Resolved during development.
Issue 3: Supabase Report Saving Error
Problem: Clicking Create Shareable Report returned:

Invalid path specified in request URL

Investigation:
- Verified the Supabase URL format.
- Checked the backend Supabase client configuration.
- Added backend error logging to identify the actual failure.
- Confirmed that the backend detected the Supabase credentials.
Status: Under investigation. Persistent report creation still requires successful end-to-end verification.
Testing Log
Test	Current Result
Frontend development server	Started
Backend development server	Started after resolving port conflict
Environment variable detection	Passed
Supabase URL format	Verified
Backend health endpoint	Passed
AI configuration detection	Passed after restart
Supabase database connection detection	Passed after restart
Cost calculation	Requires final verification
Persistent report creation	Pending
Public report retrieval	Pending
Email delivery	Pending
Backend Health Check
Endpoint:

GET /api/health

Verified response:
{
  "ok": true,
  "aiConfigured": true,
  "databaseConfigured": true
}
This confirms that the backend detects the AI and database configurations. It does not by itself confirm that report insertion works.
Technical Stack
Technology	Purpose
React	Frontend user interface
TypeScript	Type-safe development
Vite	Frontend development and build
Node.js	Backend runtime
Express.js	API development
Supabase	Database and persistent storage
Zod	Input validation
Resend	Transactional email integration
Git	Version control
Development Decisions
1. AI is used for workload understanding, not financial calculations.
2. Cost calculations are performed using deterministic application logic.
3. User inputs are validated before processing.
4. Public reports store only the workload information and calculated totals needed to display the report.
5. Environment variables are used to protect API credentials.
6. API rate limiting is used to reduce abuse.
7. AI usage is designed around a maximum daily budget of $5.
Current Status
The main frontend and backend development environments have been configured. Supabase credentials are detected by the backend, and the health endpoint confirms successful configuration detection.

The persistent report-saving workflow is still being debugged. Final database insertion, public report retrieval, email delivery, and deployment tests must be completed before considering the project production-ready.
Next Steps
- [ ] Fix the Supabase report insertion error.
- [ ] Successfully create a shareable report.
- [ ] Verify the saved report in Supabase Table Editor.
- [ ] Test public report links in an incognito browser.
- [ ] Verify report privacy.
- [ ] Test AI workload intake.
- [ ] Test email delivery.
- [ ] Run automated tests.
- [ ] Run TypeScript checks and production build.
- [ ] Complete deployment.
- [ ] Perform Lighthouse testing.
- [ ] Capture final screenshots and demonstration video.
- [ ] Update this development log with final results.
Project: Tokenwise – LLM Cost Optimizer
Documentation: Development Log
Status: Development and debugging in progress.