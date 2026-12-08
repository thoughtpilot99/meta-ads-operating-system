# Meta Ads Operating System

Help a B2B team operate one Meta instant-form funnel using evidence from its ad account and CRM. This repository supplies local analysis, creative rendering, review packages, and workflow skills. Meta actions are performed through tools actually exposed by the authenticated Meta MCP connection.

## Start here

- For a new user, run `/meta-setup`. For an account-free demonstration, run `node bin/meta.js demo --workspace .meta/demo`.
- Read the command help before selecting CLI options. Treat `IDEA.md` as product intent; runnable code and current help define implemented behavior.
- Use the skills in `.claude/skills/` for setup, audit, planning, creative, campaign review, tracking, and weekly review.
- Keep account data in the selected local workspace. Never put credentials, customer data, or live account exports in tracked examples.

## Evidence and attribution

Select the account, currency, timezone, and reporting window before analyzing. Distinguish Meta conversion counts from CRM qualification outcomes. Join only on explicit IDs or verified mappings. Unknown campaign association stays unmatched; missing outcomes are not zero outcomes. Report coverage and freshness with recommendations. A low CPL does not establish pipeline success; one early result does not establish a winner.

## Meta integration

Authenticate interactively through `/mcp`. Discover the current Meta tool list and argument schemas; no guessed endpoint or tool name. Record which required reads and writes exist for this account. If unavailable, produce the local review package and mark the external step incomplete. Never fabricate remote IDs, event receipt, approval, or live verification.

## Changes to accounts

Before any write, display the exact account, objects, proposed fields, budget impact, and intended status. Prepare a local action record and obtain explicit human approval of that revision. New campaign work should remain paused. Activation, budget edits, live pausing, contact uploads, and event transmission require their own clear authorization. A local approval record documents consent; it does not enforce remote MCP permissions.

After a write, read back the affected objects and record actual IDs and results. When a write times out or returns an ambiguous response, do not retry blindly: search for the intended object or inspect state first. Record partial results and ask for a fresh decision when reconciliation is not possible. Changed proposals need renewed approval.
