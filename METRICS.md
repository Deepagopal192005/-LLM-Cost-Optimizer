# METRICS.md

## North Star metric

**Qualified, completed workload reports per week.** A report is qualified when it includes at least one real workload line, a plausible request volume and a target user in the intended engineering/technical buyer segment. This is more meaningful than daily active users because teams may review AI spend only when invoices change or during quarterly optimization. The metric measures delivered user value while remaining close to Meterline's lead-generation purpose.

## Three input metrics

1. **Qualified landing visits:** visitors from engineering communities, technical newsletters and relevant search queries who match the intended buyer profile.
2. **Workload completion rate:** percentage of visitors who finish a valid workload line and calculate results. A low rate suggests the form is too complex or users do not know token counts.
3. **Report-to-lead conversion:** percentage of completed reports that opt into email or request a Meterline conversation. Segment by savings band and traffic source; do not optimize for low-quality email volume.

## What to instrument first

Track privacy-conscious events: `landing_view`, `workload_started`, `workload_line_added`, `intake_ai_requested`, `intake_ai_failed`, `manual_fallback_used`, `calculation_completed`, `report_saved`, `lead_submitted`, and `meterline_cta_clicked`. Attach an anonymous session ID, source/medium, number of workload lines and savings band. Never send prompt text, email addresses or company names to general analytics. Track API latency, error rate, daily LLM reservation and email delivery separately on the server.

## Change-direction threshold

If fewer than 15% of qualified landing visitors complete a report after 200 qualified visits, conduct five usability sessions and simplify the intake before buying traffic or adding features. If users complete reports but fewer than 2% of high-savings reports become qualified conversations after 100 such reports, revisit the target persona and Meterline CTA. These thresholds are initial hypotheses; revise them using actual cohort evidence. Do not use daily active users as the North Star for an infrequent decision-support tool.
