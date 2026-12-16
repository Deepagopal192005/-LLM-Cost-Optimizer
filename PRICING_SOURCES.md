# PRICING_SOURCES.md

**Snapshot date in the catalog: 2026-12-15.** Prices are USD per 1 million text tokens unless provider docs specify otherwise. Provider prices can change; re-check immediately before submission and record the actual date. The application catalog is a snapshot, not a live price feed. Where model variants or tiers are not explicitly listed by a provider, the model mapping is an engineering assumption and must not be represented as provider-endorsed.

| Provider / models in catalog | Input / output reference prices | Official source | Notes |
|---|---:|---|---|
| OpenAI GPT-6.2 Astra | $8 / $40 | https://developers.openai.com/api/docs/pricing | Catalog uses the current pricing table; verify model availability and standard-vs-batch columns before final submission. |
| OpenAI GPT-6.2 Sol | $2 / $10 | https://developers.openai.com/api/docs/pricing | Same source; cached input is documented in source table. |
| OpenAI GPT-6 Luna | $0.10 / $0.50 | https://developers.openai.com/api/docs/pricing | Confirm exact model ID and tier before production. |
| Anthropic Claude Opus 5.5 | $4 / $20 | https://platform.claude.com/docs/en/about-claude/pricing | Cache write/read and Batch API pricing are separately documented. |
| Anthropic Claude Sonnet 5.5 | $2 / $10 | https://platform.claude.com/docs/en/about-claude/pricing | Cache write/read and Batch API pricing are separately documented. |
| Anthropic Claude Haiku 5.5 | $0.10 / $0.50 for prompts up to 100k | https://platform.claude.com/docs/en/about-claude/pricing | Higher prompt-length pricing applies above 100k; current calculator does not model that threshold. |
| Google Gemini 4 Carbon | $4 / $20; implicit cache $0.20 | https://aistudio.google.com/docs/pricing | Paid tier; explicit caching is not supported for this model in the current page. Batch price $2 / $10. |
| Google Gemini 4 Neon | $3 / $15; implicit cache $0.15 | https://aistudio.google.com/docs/pricing | Paid tier; Batch price $1.50 / $7.50. |
| Google Gemini 4 Hydrogen | $1.50 / $7.50; implicit cache $0.075 | https://aistudio.google.com/docs/pricing | Batch price $0.75 / $3.75. |
| Mistral Large 4 | $0.70 / $2.10 | https://docs.mistral.ai/inference/pricing | Cached input listed separately. |
| Mistral Small 4 | $0.15 / $0.60 | https://docs.mistral.ai/inference/pricing | Cached input listed separately. |
| Ministral 3 3B | $0.10 / $0.10 | https://docs.mistral.ai/inference/pricing | Small hosted model tier. |
| DeepSeek V4 Pro | $0.66 off-peak / $1.32 peak input; $1.98 off-peak / $3.96 peak output | https://api-docs.deepseek.com/quick_start/pricing/ | DeepSeek has peak/off-peak and cache-hit/cache-miss rates. The simple single-rate catalog uses off-peak prices; peak hours are more expensive and the calculator does not yet model time-of-day. Do not claim exactness for peak-time traffic. |
| DeepSeek V4.1 Flash 1214 (API ID `deepseek-flash`) | $0.15 off-peak cache-miss / $0.30 peak; output $0.60 off-peak / $1.20 peak | https://api-docs.deepseek.com/quick_start/pricing/ | Model updated to 1214 on 2026-12-14 with pricing unchanged: https://api-docs.deepseek.com/updates/. Flash off-peak cache-miss input is $0.15; cache-hit is $0.003; output $0.60 off-peak. |
| Together AI hosted Qwen3.5 397B A17B | $5.60 / $14.00 | https://www.together.ai/pricing | Open-weight family served through Together serverless inference. |
| Together AI hosted Qwen3.5 27B | $1.05 / $2.62 | https://www.together.ai/pricing | Open-weight family served through Together serverless inference. |
| Together AI hosted Qwen3.5 4B | $0.34 / $0.84 | https://www.together.ai/pricing | Open-weight family served through Together serverless inference. |

## Prompt caching and batch

- Anthropic documents 5-minute writes at 1.25× base input, 1-hour writes at 2×, and cache reads at 0.1× for most models; model-specific prices can differ. The provider documents 50% Batch API discount on input and output tokens. Source: https://platform.claude.com/docs/en/about-claude/pricing
- OpenAI documents cached input prices and Batch/Flex processing in the pricing table. Source: https://developers.openai.com/api/docs/pricing
- DeepSeek has explicit cache hit/miss prices and peak/off-peak price windows. Source: https://api-docs.deepseek.com/quick_start/pricing/
- Mistral pricing page lists cached-input prices for supported models. Source: https://docs.mistral.ai/inference/pricing
- Google documents 50% Batch pricing for paid tier in the current Gemini pricing page. For providers without a documented batch discount in the selected API tier, the engine assumes zero batch discount rather than inventing one.

## Required pre-submission verification

1. Open every official URL on the day you submit.
2. Verify exact model IDs and model availability in API documentation.
3. Copy exact standard input, output, cached input, cache-write and batch prices into `src/lib/catalog.ts`.
4. Record date, tier/context caveats, and the exact price basis here.
5. Run `npm test` after changing the catalog.

**Known limitations:** DeepSeek publishes two current model SKUs in this snapshot, not three tiers. Its pricing changes by peak/off-peak time; the calculator uses off-peak reference prices and does not model peak traffic. Google Gemini caching is implicit and model-specific; the calculator uses a conservative one-cache-warmup-per-day scenario. Re-check every model ID, tier and price on submission day.
