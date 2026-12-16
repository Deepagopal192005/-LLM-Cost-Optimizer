import type { WorkloadLine, Model, LineResult } from '../types'; import { MODELS } from './catalog';
const usd=(n:number)=>Math.max(0,n);
const rawCost=(l:WorkloadLine,m:Model)=>l.requestsPerMonth*(l.inputTokens*m.inputPerMillion+l.outputTokens*m.outputPerMillion)/1_000_000;
function minQuality(l:WorkloadLine){return l.quality==='must_stay_frontier'?5:l.quality==='good_enough'?3:1;}
export function calculateLine(l:WorkloadLine):LineResult {
 const current=MODELS.find(m=>m.id===l.modelId); if(!current) throw new Error(`Unknown model: ${l.modelId}`);
 const baseline=rawCost(l,current);
 const eligible=MODELS.filter(m=>(m.quality[l.taskType]??0)>=minQuality(l));
 const topThree=eligible.sort((a,b)=>rawCost(l,a)-rawCost(l,b)).slice(0,3);
 const recommended=topThree[0]??current;
 // Disjoint traffic pools avoid counting the same request in both downgrade and routing.
 // Scenario assumption: route 20% of easy requests to the cheapest small model scoring >=3;
 // run the remaining 80% on the quality-floor recommendation.
 const routeModel=MODELS.filter(m=>m.tier==='small'&&(m.quality[l.taskType]??0)>=3).sort((a,b)=>rawCost(l,a)-rawCost(l,b))[0];
 const routeShare=.2, mainShare=.8;
 const routeBaseline=baseline*routeShare;
 const routeCost=routeModel?rawCost(l,routeModel)*routeShare:routeBaseline;
 const routing=usd(routeBaseline-routeCost);
 const mainBaseline=baseline*mainShare;
 let remaining=rawCost(l,recommended)*mainShare;
 const downgrade=usd(mainBaseline-remaining);
 let caching=0;
 if(recommended.cachedInputPerMillion!==undefined && recommended.cacheWritePerMillion!==undefined && l.repeatedPrefixPct>0){
   const prefixTokens=l.requestsPerMonth*mainShare*l.inputTokens*(l.repeatedPrefixPct/100);
   const normalPrefix=prefixTokens*recommended.inputPerMillion/1_000_000;
   const cacheReads=prefixTokens*recommended.cachedInputPerMillion/1_000_000;
   const prefixTokensPerRequest=l.inputTokens*(l.repeatedPrefixPct/100);
   const cacheWriteEvents=Math.min(l.requestsPerMonth*mainShare,30); // assume one cache warm-up per day; provider TTLs differ
   const cacheWrite=prefixTokensPerRequest*cacheWriteEvents*recommended.cacheWritePerMillion/1_000_000;
   caching=usd(Math.min(remaining,normalPrefix-cacheReads-cacheWrite)); remaining=usd(remaining-caching);
 }
 const batchDiscount=recommended.batchDiscountPct??(recommended.provider==='OpenAI'?50:0);
 const batch=usd(Math.min(remaining,remaining*(l.batchablePct/100)*(batchDiscount/100))); remaining=usd(remaining-batch);
 const preCommit=routeCost+remaining;
 const committed=preCommit*.2; // assignment-mandated flat 20% off list price assumption
 const optimized=usd(preCommit-committed);
 return {lineId:l.id,currentMonthly:baseline,optimizedMonthly:optimized,savings:usd(baseline-optimized),annualSavings:usd(baseline-optimized)*12,recommended,topThree,levers:{downgrade,caching,batch,routing,committed},reason:`${recommended.name} is the lowest-cost catalog option meeting the configured quality floor (${minQuality(l)}/5) for the 80% main traffic share. The routing scenario sends 20% of easy traffic to ${routeModel?.name??'no eligible small model'}; validate with representative prompts before production.`};
}
export function calculateAll(lines:WorkloadLine[]){const results=lines.map(calculateLine);return {results,currentMonthly:results.reduce((s,r)=>s+r.currentMonthly,0),optimizedMonthly:results.reduce((s,r)=>s+r.optimizedMonthly,0),monthlySavings:results.reduce((s,r)=>s+r.savings,0),annualSavings:results.reduce((s,r)=>s+r.annualSavings,0)};}
