# SMART Requirements: Bad → Good Reference Examples

Use these contrast pairs silently while drafting. Concrete rewrites outperform abstract prose rules.

## 1. Eliminating Vague Performance Words (Measurable + Time-bound)
- **Bad:** The incident search should be fast and responsive for agents.
- **Good (`NFR-01`):** **Performance:** Return historical incident search results fast enough to avoid disrupting live calls. | *Acceptance / Measure:* `95% of searches return in ≤ [Proposed: 2s] at peak shift load.`

## 2. Splitting Bundled / Compound Requirements (Specific + Atomic)
- **Bad:** The system shall ingest alerts, set priorities automatically, and warn team leads before breaches.
- **Good:** Split into three atomic rows:
  - `REQ-01`: Create an incident automatically from each critical monitoring alert...
  - `REQ-02`: Derive incident priority automatically from recorded Impact and Urgency...
  - `REQ-03`: Warn the responsible team lead when an open incident reaches `[Proposed: 75%]` of its resolution SLA...

## 3. Making Behavior Testable Without Prescribing UI/Implementation (Specific + Achievable)
- **Bad:** Add a red banner widget in React using WebSockets to notify managers when tickets are at risk.
- **Good (`REQ-03`):** Warn the responsible team lead when an open incident reaches `[Proposed: 75%]` of its resolution SLA without closure. | *Acceptance / Measure:* `Warning fires once per incident at threshold, naming incident ID, assignee, and time left.`

## 4. Surfacing Missing Thresholds Explicitly Instead of Guessing Silently
- **Bad:** Reduce SLA breaches significantly after launch *(invents no target, or silently invents "5%" as if confirmed)*.
- **Good (`BO-01` / `REQ-03`):** Tag unconfirmed numbers as `[Proposed: 5%]` or `[TBD]`, keep Status `Draft`, and add a matching `- [ ]` Open Question naming the decision owner.

## 5. Catching Missing Transition Requirements & Forced Traces (Relevant)
- **Bad:** Leaving *"migrate open legacy tickets before cutover"* buried in `need.md`—or tracing an alert-intake requirement to `BO-02 (retire legacy tool)` when its true driver is eliminating manual re-keying.
- **Good:** Capture cutover/migration explicitly as `TR-01`, and verify every `Why / Source` cell genuinely supports its cited `BO-xx` (or add a missing `BO-xx` to `need.md`).

---

## Vague-Word Red Flags (Replace Before Finishing)

Avoid unqualified terms: `fast`, `quick`, `easy`, `simple`, `intuitive`, `user-friendly`, `robust`, `scalable`, `flexible`, `efficient`, `seamless`, `appropriate`, `adequate`, `sufficient`, `as needed`, `etc.`, `and/or`, `handle`, `support` (without a concrete object/condition).
