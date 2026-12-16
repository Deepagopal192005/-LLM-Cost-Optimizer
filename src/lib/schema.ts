import { z } from 'zod';
export const lineSchema=z.object({id:z.string().min(1).max(80),provider:z.string().min(1),modelId:z.string().min(1),requestsPerMonth:z.number().int().min(0).max(1_000_000_000),inputTokens:z.number().int().min(0).max(10_000_000),outputTokens:z.number().int().min(0).max(10_000_000),taskType:z.enum(['chat','classification_extraction','summarisation','code_generation','rag_qa','agentic']),quality:z.enum(['must_stay_frontier','good_enough','cheapest_that_works']),repeatedPrefixPct:z.number().min(0).max(100),batchablePct:z.number().min(0).max(100)});
export const intakeSchema=z.object({lines:z.array(lineSchema).min(1).max(12),inferredFields:z.array(z.string().max(120)).max(200).optional()});
export type Intake=z.infer<typeof intakeSchema>;
