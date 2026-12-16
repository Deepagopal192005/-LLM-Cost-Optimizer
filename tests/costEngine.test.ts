import {describe,it,expect} from 'vitest';import {calculateLine} from '../src/lib/costEngine';import type {WorkloadLine} from '../src/types';
const base:WorkloadLine={id:'a',provider:'OpenAI',modelId:'gpt-6.2-astra',requestsPerMonth:10000,inputTokens:1000,outputTokens:500,taskType:'classification_extraction',quality:'good_enough',repeatedPrefixPct:0,batchablePct:0};
describe('cost engine',()=>{
it('calculates current input and output monthly cost',()=>{const r=calculateLine(base);expect(r.currentMonthly).toBeCloseTo(280)});
it('never returns negative costs',()=>{const r=calculateLine({...base,requestsPerMonth:0});expect(r.currentMonthly).toBe(0);expect(r.optimizedMonthly).toBeGreaterThanOrEqual(0)});
it('finds a model meeting quality floor',()=>{const r=calculateLine(base);expect(r.recommended.quality.classification_extraction).toBeGreaterThanOrEqual(3)});
it('does not claim caching when repeated prefix is zero',()=>{const r=calculateLine(base);expect(r.levers.caching).toBe(0)});
it('caching savings are zero when model has no cache price',()=>{const r=calculateLine({...base,modelId:'gemini-2.5-pro',repeatedPrefixPct:90});expect(r.levers.caching).toBe(0)});
it('does not double count: total savings equal baseline less optimized cost',()=>{const r=calculateLine({...base,repeatedPrefixPct:80,batchablePct:50});expect(r.savings).toBeCloseTo(r.currentMonthly-r.optimizedMonthly);expect(Object.values(r.levers).reduce((a,b)=>a+b,0)).toBeCloseTo(r.savings)});
it('batch discount is bounded by remaining subtotal',()=>{const r=calculateLine({...base,batchablePct:100});expect(r.levers.batch).toBeLessThanOrEqual(r.currentMonthly)});
it('routing is zero for agentic tasks',()=>{const r=calculateLine({...base,taskType:'agentic'});expect(r.levers.routing).toBe(0)});
});
