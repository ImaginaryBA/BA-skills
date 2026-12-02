# Need: Automated Incident Triage

**Status:** Clarified | **Stakeholders:** Head of IT Ops (Sponsor), Service Desk Lead
**Notes:** `notes/2026-10-12-sd-workshop.md`

## Problem & Goal
Service desk agents manually re-key critical monitoring alerts into an unsupported legacy ticketing tool and assign priorities inconsistently, leaving SLA breaches invisible until after they occur. We need automated alert intake, deterministic priority assignment, pre-breach warnings, and clean migration off the legacy tool.

## Business Objectives
- **BO-01:** Reduce resolution SLA breaches below `[Proposed: 5%]` within 6 months of go-live *(Head of IT Ops)*.
- **BO-02:** Retire the unsupported legacy ticketing tool before vendor and security risk escalates *(Head of IT Ops)*.
- **BO-03:** Eliminate manual alert-to-incident re-keying by service desk agents *(SD workshop 12-Oct)*.

## Scope
- **In:** Critical alert-to-incident intake, Impact × Urgency prioritization, pre-breach warnings, historical incident search, legacy ticket migration.
- **Out:** Problem and change management, replacing the monitoring platform, hardware asset inventory.

## Constraints
- Must integrate with the existing monitoring platform webhook (`alertId` and CI code payload).
- Open legacy tickets and 3 years of closed ticket history must migrate cleanly before cutover.

## Open Questions
- [ ] **BO-01 (Head of IT Ops):** Confirm target SLA breach rate (`5%`) and legacy retirement target date (`BO-02`).
- [ ] **Service Desk Lead:** Confirm pre-breach warning trigger and acceptable search latency under peak load.
