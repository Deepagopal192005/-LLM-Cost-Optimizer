export type TaskType='chat'|'classification_extraction'|'summarisation'|'code_generation'|'rag_qa'|'agentic';
export type Quality='must_stay_frontier'|'good_enough'|'cheapest_that_works';
export interface WorkloadLine { id:string; provider:string; modelId:string; requestsPerMonth:number; inputTokens:number; outputTokens:number; taskType:TaskType; quality:Quality; repeatedPrefixPct:number; batchablePct:number; }
export interface Model { id:string; provider:string; name:string; tier:'frontier'|'mid'|'small'; inputPerMillion:number; outputPerMillion:number; cachedInputPerMillion?:number; cacheWritePerMillion?:number; batchDiscountPct?:number; quality:Partial<Record<TaskType,number>>; source:string; verifiedOn:string; }
export interface LineResult { lineId:string; currentMonthly:number; optimizedMonthly:number; savings:number; annualSavings:number; recommended:Model; topThree:Model[]; levers:{downgrade:number;caching:number;batch:number;routing:number;committed:number}; reason:string; }
