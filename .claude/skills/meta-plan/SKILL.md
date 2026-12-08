---
name: meta-plan
description: Prepare a B2B instant-form campaign plan and validate approved claims.
---

# meta-plan

Run commands from the project root using `node bin/meta.js`. Select the user's local workspace explicitly. Read CLAUDE.md for shared evidence and approval rules.

Read config.json, analysis.json if available, and docs/DATA.md. Draft plan JSON with audience, offer, hypothesis, form, privacy URL, budget, success metric, review date and distinct creative concepts. Every factual creative claim must be listed in claims and approvedClaims; do not conceal claims in unchecked prose. Run plan --workspace <path> --file <plan-file>. Explain evidence and assumptions. Output a reviewable plan, not a launched campaign.
