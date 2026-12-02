# Elicitation Prompts & Probing Angles

Pick **only the 3–5 highest-leverage gaps**—never dump this whole list on a user or stakeholder.

## Core Angles for Sharpening a Need

| Angle | Sharp Question to Ask |
| :--- | :--- |
| **Pain & Frequency** | What breaks or wastes time today, how often does it happen, and what does it cost? |
| **Root Cause vs. Symptom** | Why does this keep happening today—is it missing data, manual handoff, tooling, or policy? |
| **Users & Impact** | Who deals with this daily, and what workaround are they using right now? |
| **Success Signal (`BO-xx`)** | Six months after launch, what concrete number or visible behavior proves this worked? |
| **Scope Edges** | What adjacent problem looks tempting to include but must explicitly stay out of v1? |
| **Transition / Cutover** | Is there legacy data, in-flight work, or an old tool that must be migrated or retired? |
| **Hard Constraints** | Any fixed deadlines, existing systems we must integrate with, or compliance rules? |
| **Decision Maker** | Who signs off that the requirements capture the right business value? |

## Quick Stakeholder Interview Outline (30 min)

When asked to prepare for a stakeholder interview, group **5–8 questions** into three short beats:
1. **Current reality (10 min):** Walk me through the last time `<pain>` happened end-to-end. Where did it stall?
2. **Desired outcome & edge cases (12 min):** What must be true for `<role>` to trust the new flow? What exceptions break the happy path?
3. **Priorities & numbers (8 min):** Which part matters most on day 1, and what threshold (speed, error rate, deadline) counts as acceptable?

### Question Craft Rules
- Ask open questions about behavior and evidence ("Walk me through..."), not leading yes/no questions ("Wouldn't a dashboard help?").
- Separate **solution wishes** from **underlying needs** ("You mentioned an Excel export—what decision are you trying to make with that data?").
- Attribute every constraint or metric to a named role so `Why / Source` stays verifiable downstream.
