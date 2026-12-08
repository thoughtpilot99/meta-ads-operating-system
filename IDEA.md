# Meta Ads Operating System

## The promise

Clone a GitHub repository, connect Claude Code to a Meta ad account, and run the complete B2B Meta Ads workflow from one place: research, audiences, offers, creative, campaign drafts, tracking checks, optimization proposals, and reporting. The system prepares work and explains its reasoning. A person approves launches and spend changes.

This is a proposed lead magnet for Frontal, not a finished product. It combines the practical ideas behind the existing Meta media-buyer skills, qualified-demo playbook, and Ads Engineering skills pack into one guided operating system.

## Who it serves and why

The primary user is a founder, growth lead, or paid-media manager at a B2B company already advertising on Meta or ready to start. Their problem is fragmentation: audience lists live in one tool, campaign decisions in Ads Manager, qualified-lead outcomes in a CRM, and reporting in spreadsheets. That makes it easy to optimize for cheap form fills while sales sees few good conversations.

The outcome is a reviewable campaign plan and a repeatable weekly decision process tied to qualified meetings and opportunities. The system must distinguish observed results from recommendations and never claim a campaign will produce a particular return.

## What the GitHub repo contains

- A guided setup that checks Claude Code, Meta access, the selected ad account, and optional CRM data before any account action.
- Reusable skills for account diagnosis, audience planning, offer and creative development, campaign drafting, tracking verification, performance analysis, and weekly reporting.
- Configuration templates for the company's offer, ideal customer, excluded audiences, budget boundaries, brand claims, and definition of a qualified lead.
- A decision log that records source data, recommendation, human approval, and observed result for every test.
- Example inputs and a synthetic sample account so someone can try the workflow before connecting a live ad account.

The repository supplies instructions and workflow code. It does not itself grant access to Meta. Users authenticate through Meta's official Ads MCP server where available. CRM integration or exports are required for qualified-outcome reporting.

## End-to-end user journey

1. **Connect and inspect.** The user selects the correct Meta ad account and grants appropriate access. The system inventories active campaigns, spend, objectives, creative, audiences, and available conversion events. It checks whether CRM stages can be matched to campaigns.
2. **Plan.** Claude uses the company's positioning and historical results to propose a target audience, one offer, distinct creative angles, a landing page or lead form, and a test budget. Each recommendation states the evidence and assumption behind it.
3. **Build drafts.** The system prepares campaign structure, ad copy, creative briefs, form or page copy, UTMs, and a measurement plan. When account capabilities permit, it creates **paused drafts** for review.
4. **Verify signals.** It checks that lead events, Pixel and Conversions API events, and available CRM qualified-lead feedback are mapped correctly. It reports missing or unverifiable signals instead of treating a form fill as a qualified lead.
5. **Operate.** On demand or each week, it compares spend with qualified outcomes, flags creative fatigue and audience or tracking issues, and proposes a short keep, change, or stop list. The user approves any edits that affect live campaigns or spend.

**Example:** A campaign has the lowest cost per lead but almost no qualified meetings. The system shows the Meta and CRM evidence, proposes a different offer and audience, drafts the replacement ads, and specifies the metric and review date for the test.

## Deliverables users can see

The first session ends with an account diagnosis, a campaign plan, reviewable campaign assets, and a tracking status. The weekly session ends with a one-page decision brief: results by qualified outcome, what changed, proposed actions, expected tradeoffs, and links to the underlying campaigns. If CRM data is absent, the report says that pipeline conclusions are unavailable.

## Product boundaries and first build

The first release should support one Meta ad account and one campaign goal at a time. Start with read access, diagnosis, and local draft generation; add paused campaign creation only after testing the official connection against a real account. Never publish, change budgets, pause live ads, upload customer lists, or send CRM events without an explicit user action and review of the exact change.

Success for the lead magnet means a user can complete setup, produce a useful campaign draft, understand how qualified outcomes will be measured, and run a weekly review without manual spreadsheet stitching. Measure setup completion, first useful draft, repeat use, and qualified Frontal conversations. Do not use leads or downloads alone as proof of value.

## Dependencies and feasibility checks

- Confirm the required Meta Ads MCP tools and account access in a live test; availability is in beta and may vary by account. [Meta Ads MCP server](https://secure.facebook.com/business/tools/ads-mcp-server?locale=en_GB).
- Confirm which campaign and insight reads are available, and which actions create paused drafts, before promising any one-command launch path.
- Test a real CRM export or connection and document how campaign IDs, UTMs, lead IDs, and qualified stages join. If they do not join, surface the gap.
- Verify that the recommended qualified-lead goal and event flow match Meta's current lead-ad and Conversions API guidance. [Meta lead ads](https://business-auth.facebook.com/business/ads/ad-objectives/lead-generation/lead-ads-with-forms), [Conversions API](https://secure.facebook.com/business/tools/conversions-api).

## Relationship to the second idea

This repository is the source of truth for the playbook, rules, and reusable assets. The **Meta Ads Daily Operator** is a separate Grok Bot experience that may reuse those materials after its Meta connection and scheduled workflow are tested. Neither product depends on the other being installed.
