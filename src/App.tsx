import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Check,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Zap
} from 'lucide-react';

import { MODELS, PROVIDERS } from './lib/catalog';
import { calculateAll } from './lib/costEngine';
import type { WorkloadLine } from './types';

const fresh = (): WorkloadLine => ({
  id: crypto.randomUUID(),
  provider: 'OpenAI',
  modelId: 'gpt-6.2-astra',
  requestsPerMonth: 40000,
  inputTokens: 1200,
  outputTokens: 350,
  taskType: 'chat',
  quality: 'good_enough',
  repeatedPrefixPct: 35,
  batchablePct: 20
});

const money = (n: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2
  }).format(n);

export default function App() {
  const [lines, setLines] = useState<WorkloadLine[]>(() => {
    try {
      const v = localStorage.getItem('tokenwise-workloads');
      return v ? JSON.parse(v) as WorkloadLine[] : [fresh()];
    } catch {
      return [fresh()];
    }
  });

  const [description, setDescription] = useState(
    'We run a customer support assistant on GPT-6.2 Astra, around 40,000 chats each month. Each request has a long shared system prompt and about 350 output tokens.'
  );

  const [message, setMessage] = useState('');

  const [reviewPending, setReviewPending] = useState(
    () => localStorage.getItem('tokenwise-review-pending') === 'true'
  );

  const [inferredFields, setInferredFields] = useState<string[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem('tokenwise-inferred-fields') ?? '[]'
      ) as string[];
    } catch {
      return [];
    }
  });

  const [busy, setBusy] = useState(false);
  const [reportId, setReportId] = useState('');
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem('tokenwise-workloads', JSON.stringify(lines));
  }, [lines]);

  useEffect(() => {
    localStorage.setItem(
      'tokenwise-review-pending',
      String(reviewPending)
    );
    localStorage.setItem(
      'tokenwise-inferred-fields',
      JSON.stringify(inferredFields)
    );
  }, [reviewPending, inferredFields]);

  const totals = useMemo(
    () => reviewPending ? undefined : calculateAll(lines),
    [lines, reviewPending]
  );

  function update(id: string, patch: Partial<WorkloadLine>) {
    setLines(old =>
      old.map(l => l.id === id ? { ...l, ...patch } : l)
    );

    setInferredFields(old =>
      old.filter(x =>
        !Object.keys(patch).some(k => x === `${id}.${k}`)
      )
    );
  }

  async function parseWithAI() {
    setBusy(true);
    setMessage('');

    try {
const r = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/intake`, {

        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description })
      });

      const j = await r.json() as {
        lines?: WorkloadLine[];
        inferredFields?: string[];
        error?: string;
        message?: string;
      };

      if (!r.ok || !j.lines) {
        throw new Error(j.error ?? 'AI intake unavailable.');
      }

      setLines(j.lines);
      setInferredFields(j.inferredFields ?? []);
      setReviewPending(true);

      setMessage(
        'AI extracted draft fields. Review every value before relying on the estimate; inferred fields are estimates.'
      );
    } catch (e) {
      setMessage(
        `${e instanceof Error ? e.message : 'AI intake failed'} Manual form remains available; no calculations depend on AI.`
      );
    } finally {
      setBusy(false);
    }
  }

  async function saveReport() {
    setBusy(true);
    setMessage('');

    try {
const r = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/reports`, {

        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lines, totals })
      });

      const j = await r.json() as {
        id?: string;
        error?: string;
      };

      if (!r.ok || !j.id) {
        throw new Error(j.error ?? 'Could not save report');
      }

      setReportId(j.id);
      setSaved(true);
      setMessage(
        'Shareable report created. Enter your email below to receive your report.'
      );
    } catch (e) {
      setMessage(
        e instanceof Error
          ? e.message
          : 'Report save failed. Configure Supabase to enable persistent reports.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function submitLead() {
    if (!reportId || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return;
    }

    setBusy(true);
    setMessage('');

    try {
const r = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/leads`, {

        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportId,
          email: email.trim()
        })
      });

      const j = await r.json() as {
        error?: string;
        emailSent?: boolean;
      };

      if (!r.ok) {
        throw new Error(j.error ?? 'Could not send your report.');
      }

      if (j.emailSent === false) {
        throw new Error(
          'Your report could not be emailed. Please check the SMTP configuration.'
        );
      }

      setMessage(
        'Your Tokenwise report has been sent successfully to your email!'
      );
      setEmail('');
    } catch (e) {
      setMessage(
        e instanceof Error ? e.message : 'Email delivery failed. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  }

  const high = Boolean(totals && totals.monthlySavings > 1000);
  const low = Boolean(totals && totals.monthlySavings < 50);

  return (
    <main className="shell">
      <header className="top">
        <a className="brand" href="#top">
          <span className="brand-icon"><BrainCircuit size={21} /></span>
          tokenwise
          <span className="beta">BETA</span>
        </a>

        <div className="top-right">
          <span className="secure">
            <ShieldCheck size={15} /> No login required
          </span>
          <a className="top-link" href="#how">
            How it works <ArrowRight size={14} />
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="eyebrow">
          <span className="pulse" /> THE LLM SPEND INTELLIGENCE TOOL
        </div>
        <h1>Your AI bill has<br /><em>room to breathe.</em></h1>
        <p className="hero-copy">
          Find the right model for every workload. Reveal the savings hidden
          in your prompts, pricing tiers and traffic — with transparent math
          you can inspect.
        </p>
        <div className="hero-proof">
          <span><Check size={15} /> No account needed</span>
          <span><Check size={15} /> Provider-linked prices</span>
          <span><Check size={15} /> Deterministic estimates</span>
        </div>
      </section>

      <section className="workspace">
        <div className="section-head">
          <div>
            <div className="step-label">01 / YOUR WORKLOAD</div>
            <h2>What are you running?</h2>
            <p>
              Describe it naturally or fill in the fields. Your entries stay
              in this browser after refresh.
            </p>
          </div>
          <button className="add-btn" onClick={() => setLines([...lines, fresh()])}>
            <Plus size={16} /> Add workload
          </button>
        </div>

        <div className="intake">
          <div className="intake-icon"><Sparkles size={18} /></div>
          <div className="intake-main">
            <div className="intake-title">
              Prefer plain English? <span>AI-assisted setup</span>
            </div>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              maxLength={5000}
              placeholder="Describe your AI workload..."
            />
            <div className="intake-bottom">
              <small>
                AI only extracts fields. You review them; code does all cost math.
              </small>
              <button
                className="ai-btn"
                disabled={busy || !description.trim()}
                onClick={parseWithAI}
              >
                {busy ? 'Working…' : 'Extract workload'} <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {message && <div className="notice" role="status">{message}</div>}

        <div className="lines">
          {lines.map((l, i) => (
            <article className="work-card" key={l.id}>
              <div className="card-top">
                <div className="card-number">0{i + 1}</div>
                <div className="card-heading">
                  <strong>Workload line</strong>
                  <span>Model, volume and quality requirements</span>
                </div>
                {lines.length > 1 && (
                  <button
                    className="icon-btn"
                    aria-label="Remove workload"
                    onClick={() => setLines(lines.filter(x => x.id !== l.id))}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className="fields">
                <label>
                  Provider {inferredFields.includes(`${l.id}.provider`) && (
                    <em className="inferred">AI estimate</em>
                  )}
                  <select
                    value={l.provider}
                    onChange={e => {
                      const provider = e.target.value;
                      const model = MODELS.find(m => m.provider === provider)!;
                      update(l.id, { provider, modelId: model.id });
                    }}
                  >
                    {PROVIDERS.map(p => <option key={p}>{p}</option>)}
                  </select>
                </label>

                <label>
                  Current model {inferredFields.includes(`${l.id}.modelId`) && (
                    <em className="inferred">AI estimate</em>
                  )}
                  <select
                    value={l.modelId}
                    onChange={e => update(l.id, { modelId: e.target.value })}
                  >
                    {MODELS.filter(m => m.provider === l.provider).map(m => (
                      <option key={m.id} value={m.id}>{m.name} · {m.tier}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Requests / month {inferredFields.includes(`${l.id}.requestsPerMonth`) && (
                    <em className="inferred">AI estimate</em>
                  )}
                  <input
                    type="number"
                    min="0"
                    value={l.requestsPerMonth}
                    onChange={e => update(l.id, { requestsPerMonth: Number(e.target.value) })}
                  />
                </label>

                <label>
                  Input tokens / request {inferredFields.includes(`${l.id}.inputTokens`) && (
                    <em className="inferred">AI estimate</em>
                  )}
                  <input
                    type="number"
                    min="0"
                    value={l.inputTokens}
                    onChange={e => update(l.id, { inputTokens: Number(e.target.value) })}
                  />
                </label>

                <label>
                  Output tokens / request {inferredFields.includes(`${l.id}.outputTokens`) && (
                    <em className="inferred">AI estimate</em>
                  )}
                  <input
                    type="number"
                    min="0"
                    value={l.outputTokens}
                    onChange={e => update(l.id, { outputTokens: Number(e.target.value) })}
                  />
                </label>

                <label>
                  Task type {inferredFields.includes(`${l.id}.taskType`) && (
                    <em className="inferred">AI estimate</em>
                  )}
                  <select
                    value={l.taskType}
                    onChange={e => update(l.id, { taskType: e.target.value as WorkloadLine['taskType'] })}
                  >
                    <option value="chat">Chat</option>
                    <option value="classification_extraction">Classification / extraction</option>
                    <option value="summarisation">Summarisation</option>
                    <option value="code_generation">Code generation</option>
                    <option value="rag_qa">RAG / Q&A</option>
                    <option value="agentic">Agentic / multi-step</option>
                  </select>
                </label>

                <label>
                  Quality requirement {inferredFields.includes(`${l.id}.quality`) && (
                    <em className="inferred">AI estimate</em>
                  )}
                  <select
                    value={l.quality}
                    onChange={e => update(l.id, { quality: e.target.value as WorkloadLine['quality'] })}
                  >
                    <option value="must_stay_frontier">Must stay frontier</option>
                    <option value="good_enough">Good enough is fine</option>
                    <option value="cheapest_that_works">Cheapest that works</option>
                  </select>
                </label>

                <label>
                  Repeated input prefix {inferredFields.includes(`${l.id}.repeatedPrefixPct`) && (
                    <em className="inferred">AI estimate</em>
                  )} <b>{l.repeatedPrefixPct}%</b>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={l.repeatedPrefixPct}
                    onChange={e => update(l.id, { repeatedPrefixPct: Number(e.target.value) })}
                  />
                </label>

                <label>
                  Requests batchable {inferredFields.includes(`${l.id}.batchablePct`) && (
                    <em className="inferred">AI estimate</em>
                  )} <b>{l.batchablePct}%</b>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={l.batchablePct}
                    onChange={e => update(l.id, { batchablePct: Number(e.target.value) })}
                  />
                </label>
              </div>
            </article>
          ))}
        </div>

        {reviewPending ? (
          <div className="review-gate">
            <div className="step-label">REVIEW REQUIRED / BEFORE COST CALCULATION</div>
            <h3>Check every AI-extracted value.</h3>
            <p>
              Fields marked <b>AI estimate</b> were inferred because the
              description did not include an exact value. Edit them above,
              then confirm to run the deterministic calculator.
            </p>
            <button className="primary" onClick={() => setReviewPending(false)}>
              Confirm workload & calculate <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="results-head">
              <div>
                <div className="step-label">02 / YOUR SAVINGS</div>
                <h2>The numbers, without the guesswork.</h2>
                <p>Estimates use the bundled pricing snapshot and documented assumptions.</p>
              </div>
              <button
                className="recalc"
                onClick={() => {
                  setSaved(false);
                  setReportId('');
                }}
              >
                <RefreshCw size={15} /> Recalculate
              </button>
            </div>

            <div className="metric-grid">
              <div className="metric">
                <span>Current monthly spend</span>
                <strong>{money(totals!.currentMonthly)}</strong>
                <small>Based on current model list prices</small>
              </div>
              <div className="metric metric-highlight">
                <span>Optimised monthly spend</span>
                <strong>{money(totals!.optimizedMonthly)}</strong>
                <small>After eligible levers and assumed 20% capacity discount</small>
              </div>
              <div className="metric">
                <span>Potential annual savings</span>
                <strong className="green">{money(totals!.annualSavings)}</strong>
                <small>{money(totals!.monthlySavings)} estimated each month</small>
              </div>
            </div>

            {high ? (
              <div className="meterline-call">
                <div>
                  <div className="step-label">METERLINE / COMMITTED CAPACITY</div>
                  <h3>Capture more of your {money(totals!.monthlySavings)} monthly opportunity.</h3>
                  <p>
                    Meterline is the assignment's fictional committed-use
                    capacity and routing provider. The 20% discount shown is
                    an explicit modelling assumption, not a quote.
                  </p>
                </div>
                <a
                  href={import.meta.env.VITE_METERLINE_BOOKING_URL || '#save-report'}
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore Meterline <ArrowRight size={16} />
                </a>
              </div>
            ) : low ? (
              <div className="honest">
                <ShieldCheck size={19} />
                <div>
                  <b>Your current setup looks relatively efficient.</b>
                  <p>
                    Estimated savings are below $50/month. We won't
                    manufacture savings. Sign up to hear when prices for your stack change.
                  </p>
                </div>
              </div>
            ) : null}

            <div className="breakdown">
              <div className="breakdown-title">
                <div>
                  <div className="step-label">03 / LINE-BY-LINE</div>
                  <h3>Where the savings come from</h3>
                </div>
                <span className="assumption">Routing assumption: 20% of eligible easy traffic</span>
              </div>

              {totals!.results.map((r, i) => (
                <div className="line-result" key={r.lineId}>
                  <div className="result-name">
                    <span>0{i + 1}</span>
                    <div>
                      <b>{MODELS.find(m => m.id === lines[i]?.modelId)?.name}</b>
                      <small>→ {r.recommended.name}</small>
                    </div>
                  </div>

                  <div className="result-cost">
                    <small>Current</small>
                    <b>{money(r.currentMonthly)}</b>
                  </div>
                  <div className="result-cost">
                    <small>Optimised</small>
                    <b>{money(r.optimizedMonthly)}</b>
                  </div>
                  <div className="result-saving">
                    <small>Monthly saving</small>
                    <b>{money(r.savings)}</b>
                  </div>

                  <p className="reason">{r.reason}</p>

                  <div className="model-table">
                    <div className="model-row model-header">
                      <span>Model option</span>
                      <span>Input / 1M</span>
                      <span>Output / 1M</span>
                      <span>Quality</span>
                      <span>Trade-off</span>
                    </div>

                    {r.topThree.map(m => (
                      <div className="model-row" key={m.id}>
                        <b>{m.name}</b>
                        <span>{money(m.inputPerMillion)}</span>
                        <span>{money(m.outputPerMillion)}</span>
                        <span>{m.tier}</span>
                        <span>
                          {m.id === r.recommended.id
                            ? 'Lowest eligible list cost'
                            : 'Higher estimated cost'}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="lever-grid">
                    {(Object.entries(r.levers) as [string, number][]).map(([k, v]) => (
                      <div key={k}>
                        <small>{k}</small>
                        <b>{money(v)}</b>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="chart-card">
              <div className="breakdown-title">
                <div>
                  <div className="step-label">04 / SAVINGS MIX</div>
                  <h3>Contribution by lever</h3>
                </div>
                <ChartNoAxesCombined size={19} />
              </div>

              {(['downgrade', 'caching', 'batch', 'routing'] as const).map(k => {
                const n = totals!.results.reduce((s, r) => s + r.levers[k], 0);
                const max = Math.max(
                  1,
                  ...totals!.results.flatMap(r => Object.values(r.levers))
                );

                return (
                  <div className="bar-row" key={k}>
                    <span>
                      {k === 'downgrade'
                        ? 'Model downgrade'
                        : k === 'batch'
                          ? 'Batch pricing'
                          : k[0].toUpperCase() + k.slice(1)}
                    </span>
                    <div className="bar-track">
                      <div className="bar-fill" style={{ width: `${n / max * 100}%` }} />
                    </div>
                    <b>{money(n)}</b>
                  </div>
                );
              })}

              <p className="chart-note">
                Committed capacity is shown separately in each line's lever
                breakdown. It is a flat 20% assumed discount on the
                post-optimization eligible subtotal.
              </p>
            </div>

            <div className="report-actions" id="save-report">
              <div>
                <div className="step-label">05 / SAVE & SHARE</div>
                <h3>Your report deserves a link.</h3>
                <p>
                  Save a privacy-safe report URL. Email and company name
                  are never included in its public view.
                </p>
              </div>
              <button className="primary" onClick={saveReport} disabled={busy}>
                {busy ? 'Saving…' : 'Create shareable report'} <ArrowRight size={16} />
              </button>
            </div>

            {reportId && (
              <div className="share-box">
                <b>Report created</b>
                <a href={`/report/${reportId}`} target="_blank" rel="noreferrer">
                  {window.location.origin}/report/{reportId}
                </a>
                <button
                  className="secondary"
                  onClick={() =>
                    navigator.clipboard.writeText(
                      `${window.location.origin}/report/${reportId}`
                    )
                  }
                >
                  Copy link
                </button>
              </div>
            )}

            {saved && (
              <div className="lead-card" id="lead">
                <div className="step-label">OPTIONAL / EMAIL YOUR REPORT</div>
                <h3>Send the PDF to your inbox.</h3>
                <p>
                  Enter your email address to receive your Tokenwise report.
                </p>

                <div className="lead-fields">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button
                  className="primary"
                  onClick={submitLead}
                  disabled={
                    busy ||
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
                  }
                >
                  {busy ? 'Sending…' : 'Send PDF to Email'} <ArrowRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <section className="how" id="how">
        <div className="step-label">BUILT FOR ENGINEERING TEAMS</div>
        <h2>Clarity before you change a model.</h2>

        <div className="how-grid">
          <div>
            <Zap />
            <b>Model choice</b>
            <p>
              Compare candidates against a task-specific quality floor,
              not just a low price.
            </p>
          </div>
          <div>
            <ShieldCheck />
            <b>Inspectable math</b>
            <p>
              See the assumptions and the contribution of every optimization lever.
            </p>
          </div>
          <div>
            <ChartNoAxesCombined />
            <b>Privacy-aware sharing</b>
            <p>
              Public reports omit email and company name. No account is required.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <span>
          tokenwise
          <small>Independent LLM spend analysis · Meterline assignment project</small>
        </span>
        <span>Prices are a dated reference snapshot, not a provider quote.</span>
      </footer>
    </main>
  );
}
