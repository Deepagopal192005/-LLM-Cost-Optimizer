# TESTS.md

Run `npm test` (Vitest). The tests are executable, not illustrative.

| File | Test | What it verifies |
|---|---|---|
| `tests/costEngine.test.ts` | 1 | Input + output token cost arithmetic |
| `tests/costEngine.test.ts` | 2 | Zero volume never creates a negative cost |
| `tests/costEngine.test.ts` | 3 | Recommendation meets the task quality floor |
| `tests/costEngine.test.ts` | 4 | No caching saving when repeated-prefix share is zero |
| `tests/costEngine.test.ts` | 5 | No caching discount where no cached price exists |
| `tests/costEngine.test.ts` | 6 | Savings reconciliation proves levers are not double-counted |
| `tests/costEngine.test.ts` | 7 | Batch savings bounded by remaining cost |
| `tests/costEngine.test.ts` | 8 | Routing excluded for agentic tasks |
| `tests/schema.test.ts` | 9 | Valid LLM structured output accepted |
| `tests/schema.test.ts` | 10 | Negative request count rejected |
| `tests/schema.test.ts` | 11 | Unknown task type rejected |
| `tests/schema.test.ts` | 12 | Percentage above 100 rejected |

`npm run type-check` also checks TypeScript. The CI workflow runs lint, type-check and tests on pushes to `main`.
