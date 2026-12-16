# MODEL_TIERS.md

## Method

Quality is represented as a task-specific 1–5 suitability score in `src/lib/catalog.ts`. The user setting maps to a minimum score: `must_stay_frontier` = 5, `good_enough` = 3, `cheapest_that_works` = 1. The engine filters by task score, then sorts eligible models by estimated list cost. This is a transparent heuristic, not a claim that a public benchmark score directly equals production quality. Run an evaluation on representative prompts before switching a live workload.

## Source-backed model families

| Provider / family | Catalog role | Task-type reasoning and evidence | Judgment |
|---|---|---|---|
| OpenAI GPT-6.2 Astra / Sol / Luna | Frontier / mid / small | Provider pricing and model documentation: https://developers.openai.com/api/docs/pricing | Tiers reflect provider's family positioning and price bands; task scores are our own estimates pending benchmark evaluation. |
| Anthropic Claude Opus 5.5 / Sonnet 5.5 / Haiku 5.5 | Frontier / mid / small | Anthropic pricing describes Opus for demanding reasoning/agentic work, Sonnet as balanced, Haiku for high-volume classification/extraction/routing: https://platform.claude.com/docs/en/about-claude/pricing | This is provider positioning, not independent proof. Validate task-specific quality with a test set. |
| Google Gemini 4 Carbon / Neon / Hydrogen | Frontier / mid / small | Provider pricing and model capability docs: https://aistudio.google.com/docs/pricing and https://aistudio.google.com/docs/choosing-a-model | Relative tiers follow product family positioning; numerical task scores are engineering judgment. |
| Mistral Large 4 / Small 4 / Ministral 3 3B | Frontier / mid / small | Official family and pricing descriptions: https://docs.mistral.ai/inference/pricing | Tier order follows model size and positioning; quality scores are estimates, not leaderboard claims. The three model sizes are a tiering heuristic; validate task-level performance with a representative evaluation set. |
| DeepSeek V4 Pro / V4.1 Flash 1214 | Frontier / mid | Official model capability and pricing details: https://api-docs.deepseek.com/quick_start/pricing/; 1214 model update: https://api-docs.deepseek.com/updates/ | DeepSeek currently publishes two API model SKUs in the pricing snapshot, so this provider does not yet meet the assignment’s three-tier model-list requirement. No third SKU is fabricated. |
| Qwen3.5 397B A17B / 27B / 4B on Together AI | Frontier / mid / small | Together AI pricing and hosted model catalogue: https://www.together.ai/pricing; Qwen model cards: https://huggingface.co/Qwen | Hosting provider affects price/availability; model quality still requires task-specific benchmark testing. |

## Public benchmark references for validation

- LMSYS Chatbot Arena: https://lmarena.ai/ — preference-based comparisons; not a substitute for workload-specific evaluation.
- Artificial Analysis: https://artificialanalysis.ai/ — model intelligence, speed and price comparisons; check methodology and model versions.
- LiveBench: https://livebench.ai/ — contamination-resistant benchmark tasks.
- SWE-bench Verified: https://www.swebench.com/ — software engineering task evaluation; relevant to code-generation comparisons only.
- MTEB: https://github.com/embeddings-benchmark/mteb — embedding benchmark; relevant only if the workload includes embedding models (not currently priced by this text-only calculator).

## Explicit judgment notes

The per-task 1–5 scores are authored heuristics for demonstrating deterministic ranking. They are not scraped benchmark scores and should not be represented as scientific rankings. Some provider model variants in the catalog need exact-ID verification. The safe production recommendation is to compare a top-three shortlist, then run a representative evaluation set and human review before routing live traffic.
