# Service Desk Workshop (2026-10-12)

**Participants (roles):** Service Desk Lead, Senior Service Desk Agent, Monitoring Engineer

## Key Facts & Pain Points
- **Senior Service Desk Agent:** Agents manually copy critical alerts from the monitoring dashboard into the legacy ticketing tool, causing slow intake and frequent configuration-item (CI) typos.
- **Service Desk Lead:** Priority is picked manually per agent, so identical outages get different priorities across shifts.
- **Service Desk Lead:** SLA breaches are discovered only in weekly reports after the breach has already happened; leads need an earlier warning.
- **Monitoring Engineer:** The monitoring platform already supports outbound JSON webhooks with a stable `alertId` and CI code on critical alerts.
- **Service Desk Lead:** Searching historical tickets during live calls feels disruptive whenever results take longer than ~3 seconds.

## Decisions & Numbers Stated
- Priority is derived from the agreed 3×3 Impact × Urgency matrix (manual override allowed only with a logged reason).
- Open legacy tickets and 3 years of closed ticket history must move to the new system before cutover.

## Follow-ups
- [ ] **Service Desk Lead:** Confirm exact pre-breach warning threshold (percentage of SLA vs. fixed minutes) and peak-load search target.
- [ ] **Head of IT Ops:** Confirm target SLA breach reduction percentage and legacy tool retirement date.
