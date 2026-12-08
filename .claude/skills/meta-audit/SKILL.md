---
name: meta-audit
description: Analyze Meta campaigns against imported CRM qualification outcomes.
---

# meta-audit

Run commands from the project root using `node bin/meta.js`. Select the user's local workspace explicitly. Read CLAUDE.md for shared evidence and approval rules.

Read docs/DATA.md. Import ads and CRM CSV files in separate import calls with --type ads or crm and --file. Run analyze then report with the selected --workspace. Read analysis.json and show window, currency, timezone, coverage, unmatched records, and current-stage cohort rule. Missing CRM is not zero qualified results. Recommend at most three tests grounded in the actual numbers. Do not infer causality or count current-stage leads as unique deals.
