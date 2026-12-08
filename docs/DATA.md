# Local data contract

Default workspace: `.meta-os`. Use `--workspace` for a separate client or demo. Records here do not prove that a remote action occurred.

## Configuration

config.json contains company, offer, icp, accountId, currency, timezone, dailyBudgetLimit, qualifiedStages, meetingStages, opportunityStages, approvedClaims, privacyUrl, and brand. Currency is a three-letter code; timezone is an IANA timezone. Stage lists contain lower-case CRM values. Brand fields are color, accent, logo, and screenshot. Budget limits apply to individual plans, not total account commitments.

## Imports

Ads CSV columns: `account_id,campaign_id,campaign_name,date,currency,timezone,spend,leads,impressions,clicks`. Dates use YYYY-MM-DD. Supply one aggregate row per campaign/day. Exact duplicates collapse; conflicting rows fail. Aggregate breakdown exports first.

CRM CSV columns: `lead_id,campaign_id,stage,created_date`. Supply one current stage per lead. Missing campaign IDs stay unmatched. Stage normalization is lower case. Reports count leads at configured stages, not unique deal objects or pipeline dollars.

Analysis uses leads created within the reporting window and their current stage. This cohort view differs from Meta attribution windows. Several leads associated with one deal must not be interpreted as several unique opportunities. No campaign name or identity inference is performed.

## Plan JSON

Required fields: name, accountId, currency, offer, audience, hypothesis, dailyBudget, privacyUrl, creatives, form, successMetric, reviewDate. Each creative requires id, headline, body, cta, claims. IDs use lower-case letters, digits, hyphens. Headline/body/CTA limits are 70/240/32 characters. Each declared claim must be in config.approvedClaims; the human reviewer must also verify the prose contains no undeclared claims. Form requires questions (nonempty array) and thankYou. privacyUrl uses HTTPS; reviewDate uses YYYY-MM-DD.

## Action records

Prepare JSON with kind (create_paused, launch, pause, budget), accountId, and details describing the exact change. Budget actions require details.dailyBudget. Put object IDs and intended state in details; verify them against the real account.

```sh
node bin/meta.js action --workspace .meta-os --stage prepare --file action.json
node bin/meta.js action --workspace .meta-os --stage approve --id <id> --hash <hash>
node bin/meta.js action --workspace .meta-os --stage record --id <id> --file result.json
```

Result status is succeeded, failed, or uncertain. Success requires verified objectIds. An uncertain action may be reconciled using --stage reconcile with a terminal status, evidence, and objectIds for success. Changed proposals need a new prepared action and fresh approval. Local records do not enforce remote MCP permissions.

## Outputs

Workspace records include config.json, ads.json, crm.json, analysis.json, plan.json, and actions.json. Rendering creates creatives/. Reporting creates report.html and report.md. HubSpot fetch saves a raw snapshot; map it into normalized CRM columns before analysis. A raw fetch alone does not establish a complete CRM integration.
