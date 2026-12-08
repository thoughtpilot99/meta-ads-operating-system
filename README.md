# Meta Ads Operating System

<p align="center"><img src="public/brand/frontal-logo-on-light.svg#gh-light-mode-only" alt="Frontal" width="230"><img src="public/brand/frontal-logo-on-dark.svg#gh-dark-mode-only" alt="Frontal" width="230"></p>

<p align="center"><strong>A Frontal open-source lead magnet for running B2B Meta Ads with Claude Code.</strong><br>Plan campaigns, prepare creative, inspect lead quality, and review pipeline with a human approving account changes.</p>

<p align="center"><a href="https://frontal.so">Frontal</a> · <a href="https://frontal.so/services/paid-media">Paid media</a> · <a href="IDEA.md">Product brief</a></p>

---

This repository packages a practical Meta Ads workflow into a GitHub project. Frontal works with B2B teams on paid media, account-based marketing, and qualified pipeline. The operating system combines audience planning, offer and creative development, tracking review, campaign analysis, and weekly decisions in one Claude Code workflow.

It is a working local prototype. The demo, data processing, image renderer, HubSpot read, and reports run locally. Live Meta actions depend on the tools and permissions available in the user's authenticated Meta connection. No live ad account was available to verify those actions during this build.

## What you can do

- Run a complete synthetic demo without connecting any ad account.
- Import Meta campaign-result CSVs and mapped CRM lead CSVs.
- Compare spend and leads with matched qualified leads, meetings, and opportunities.
- Validate a campaign plan against a configured account, budget cap, privacy URL, and approved claims.
- Render square and portrait PNG ad concepts with brand colors, a logo, and an optional screenshot.
- Generate HTML and Markdown performance reports.
- Fetch contacts and deals from HubSpot using a read-only private-app token. HubSpot data is saved as a raw snapshot; account-specific mapping is still needed before it can feed the normalized lead analysis.
- Use Claude Code skills for setup, audits, planning, creative, tracking, campaign review, and weekly reporting.

## Requirements

- Node.js 22 or later and npm.
- Claude Code for the guided assistant workflows.
- A Meta ad account with permission to manage it for live account testing.
- Optional: a HubSpot private-app token with read access to contacts and deals.

## API keys and credentials

There are **no API keys required** to run the local demo, import CSVs, render creatives, analyze results, or create reports. This project does not need an OpenAI key or a Meta developer token.

| Connection | Credential needed | Where to get it | Where it goes |
|---|---|---|---|
| Meta Ads | No key. Sign in with Facebook through Meta's official MCP OAuth flow. | Meta Ads MCP connection in Claude Code | `/mcp` login and authorization. Do not put a Meta access token in `.env`, `.mcp.json`, or `config.json`. |
| HubSpot | Optional private-app access token with read scopes for contacts and deals. | HubSpot Settings → Integrations → Private Apps. Create a private app for this workflow and grant the required read access. | Set `HUBSPOT_ACCESS_TOKEN` in the shell before fetching. Never commit it or paste it into a command argument. |
| CSV workflow | None | Export reports from Meta Ads Manager and your CRM. | Pass file paths to `import`; no external API connection is used. |

### Set the optional HubSpot token safely

The HubSpot connection is optional. Keep its token out of Git and screenshots. In Windows PowerShell, prompt for the value so it is not written into shell history:

```powershell
$env:HUBSPOT_ACCESS_TOKEN = Read-Host "HubSpot private app token"
node bin/meta.js hubspot --workspace "$env:USERPROFILE\meta-workspaces\client-a"
Remove-Item Env:HUBSPOT_ACCESS_TOKEN
```

On macOS or Linux, read it without echoing and use it only for the current terminal session:

```sh
read -s HUBSPOT_ACCESS_TOKEN
export HUBSPOT_ACCESS_TOKEN
node bin/meta.js hubspot --workspace "$HOME/meta-workspaces/client-a"
unset HUBSPOT_ACCESS_TOKEN
```

The fetch is read-only and saves a raw HubSpot snapshot in the private workspace. HubSpot records are not yet mapped into qualified-lead analysis automatically; use mapped CRM CSVs for the supported analysis flow.

### Connect Meta without copying a key

Meta access uses its Facebook login and consent screen; credentials are not stored in this repository. Open the project in Claude Code, approve `.mcp.json` if prompted, run `/mcp`, sign in, and select the correct business and ad account. Confirm the account with an available read tool. The official MCP server is `https://mcp.facebook.com/ads`; available tools depend on Meta's rollout and your account permissions.

## 1. Install and run the demo

From this repository root:

```sh
npm ci
node bin/meta.js demo --workspace .meta/demo
```

The command creates a complete synthetic workspace under `.meta/demo`, including `config.json`, sample ad and CRM data, a validated campaign plan, rendered images, and `report.html` and `report.md`. Open the HTML report and inspect both PNGs in `.meta/demo/creatives/`. All records are marked as demo data. No API calls, campaigns, or spend are involved.

Run the local checks with:

```sh
npm run check
npm test
```

## 2. Connect Claude Code to Meta

The project includes a remote MCP entry in `.mcp.json` for Meta's official server at `https://mcp.facebook.com/ads`.

1. Open this repository in Claude Code.
2. Review and approve the repository MCP configuration when Claude Code asks.
3. Run `/mcp` and complete Meta's Facebook login flow. You do not create or paste a Meta API key.
4. Ask Claude to list the tools available for the selected account and confirm the business, ad account ID, currency, and timezone using an actual read tool.
5. Run `/meta-setup` and follow the prompts. If the Meta tools are unavailable, retain the local CSV and draft workflow and record live setup as incomplete.

Meta access and tool availability vary by account and supported host. Never paste access tokens into Git, project config, prompts, or screenshots. See [Meta's Ads MCP guide](https://secure.facebook.com/business/tools/ads-mcp-server?locale=en_GB) and [Claude Code MCP documentation](https://code.claude.com/docs/en/mcp).

## 3. Create a client workspace

Keep each client's data outside the repository and out of Git. Initialize a private local workspace:

```sh
node bin/meta.js init --workspace "$HOME/meta-workspaces/client-a"
```

On Windows PowerShell, replace the path with a private location, for example:

```powershell
node bin/meta.js init --workspace "$env:USERPROFILE\meta-workspaces\client-a"
```

Edit that workspace's `config.json` and provide:

- `company`, `offer`, and `icp`.
- The exact Meta `accountId`, three-letter `currency`, and IANA `timezone`.
- `dailyBudgetLimit` and the CRM stage names for qualified leads, meetings, and opportunities.
- `approvedClaims` containing only claims the company can substantiate.
- `privacyUrl` and `brand.color`, `brand.accent`, optional logo and screenshot paths.

Use absolute paths for the logo and screenshot. Keep personal data and exports in the workspace; `.meta-os/` workspaces are git-ignored by default.

## 4. Import and analyze CSV data

Ad CSVs must map to these canonical fields: `account_id`, `campaign_id`, `campaign_name`, `date` (`YYYY-MM-DD`), `currency`, `timezone`, `spend`, `leads`, `impressions`, and `clicks`.

CRM CSVs must map to `lead_id`, `campaign_id`, `stage`, and `created_date` (`YYYY-MM-DD`). Use a campaign ID or verified UTM-to-campaign mapping. The tool does not guess campaign joins from names.

Create mapping files as JSON, where each canonical field points to the source CSV header. For example, `ads-map.json`:

```json
{"account_id":"Account ID","campaign_id":"Campaign ID","campaign_name":"Campaign Name","date":"Date","currency":"Currency","timezone":"Timezone","spend":"Amount Spent","leads":"Leads","impressions":"Impressions","clicks":"Link Clicks"}
```

Import and analyze:

```sh
node bin/meta.js import --workspace "$env:USERPROFILE\meta-workspaces\client-a" --type ads --file .\exports\ads.csv --mapping .\exports\ads-map.json
node bin/meta.js import --workspace "$env:USERPROFILE\meta-workspaces\client-a" --type crm --file .\exports\crm.csv --mapping .\exports\crm-map.json
node bin/meta.js analyze --workspace "$env:USERPROFILE\meta-workspaces\client-a" --from 2026-11-01 --to 2026-11-30
node bin/meta.js report --workspace "$env:USERPROFILE\meta-workspaces\client-a"
```

Imports replace that workspace's current snapshot. Identical campaign/day rows are deduplicated; conflicting breakdown rows are rejected, so aggregate them to campaign/day first. Check account ID, currency, timezone, reporting period, conversion lag, and unmatched CRM coverage before interpreting cost per qualified outcome. Missing CRM data is reported as unavailable, not zero.

## 5. Fetch HubSpot data (optional)

Set the private-app token only in your shell environment. Never commit it or type it directly in a shared command transcript.

```powershell
$env:HUBSPOT_ACCESS_TOKEN = Read-Host "HubSpot private app token"
node bin/meta.js hubspot --workspace "$env:USERPROFILE\meta-workspaces\client-a"
Remove-Item Env:HUBSPOT_ACCESS_TOKEN
```

The connector performs read-only contact and deal requests. It writes `hubspot-raw.json`; HubSpot lifecycle/deal stages do not by themselves identify the campaign or define Frontal's qualified-lead rules. Map the account's CRM properties explicitly before joining these records to Meta campaign results. For a first analysis, use a CRM CSV with canonical campaign IDs.

## 6. Plan and render a campaign

A plan JSON must include `name`, `accountId`, `currency`, `dailyBudget`, `offer`, `audience`, `hypothesis`, `privacyUrl`, `creatives`, `form.questions`, `form.thankYou`, `successMetric`, and `reviewDate`. Each creative includes unique lowercase `id`, `headline` (70 characters max), `body` (240 max), `cta` (32 max), and a `claims` list drawn only from `config.json`'s approved claims.

Save the plan to a private JSON file, then run:

```sh
node bin/meta.js plan --workspace "$env:USERPROFILE\meta-workspaces\client-a" --file .\campaign-plan.json
node bin/meta.js render --workspace "$env:USERPROFILE\meta-workspaces\client-a"
```

Rendered assets are saved under `creatives/` inside the workspace at 1080×1080 and 1080×1350. Review copy, claims, image crop, contrast, privacy language, and mobile readability before using the assets.

## 7. Use Claude Code skills

Start Claude Code in the repository and invoke the relevant skill:

| Skill | Use it for |
|---|---|
| `/meta-setup` | Set up the workspace and check access |
| `/meta-audit` | Review imported account and CRM data |
| `/meta-plan` | Prepare audience, offer, form, budget, and hypothesis |
| `/meta-creative` | Draft and render creative concepts |
| `/meta-tracking` | Inspect lead-stage and event evidence |
| `/meta-campaign` | Review an exact campaign change and record its result |
| `/meta-review` | Produce a weekly decision brief |

Example requests: “Audit this workspace and show match coverage”; “Plan an instant-form test using only approved claims”; “Prepare paused campaign drafts, show every field and budget, and wait for my approval”; “Review the last four weeks by qualified meetings.”

The CLI records action approvals and results locally. It does not call Meta to create or launch campaigns. Claude must discover the real MCP tool schemas, show the exact account and proposed changes, receive approval for each consequential action, and read back remote state. A timeout or partial create must be reconciled before retrying.

## Branding and Frontal assets

The README switches between Frontal's official light and dark SVG wordmarks to stay legible with GitHub's selected theme. Both variants and the Frontal icon are in `public/brand/`. Keep these files intact when redistributing the lead magnet. Demo workspaces are generated locally under the ignored `.meta/` directory and are not committed. The rendered ad images use each client's workspace brand settings, not Frontal branding by default; add a client's approved logo and color palette in that client's private config before rendering.

Frontal provides B2B paid media and account-based marketing services. This lead magnet is a practical demonstration of the campaign planning and qualified-pipeline workflow, not a guarantee of campaign performance. See [Frontal Paid Media](https://frontal.so/services/paid-media) and [Frontal](https://frontal.so).

## Current limits and verification status

- Local analysis is a cohort comparison based on explicit campaign IDs and lead created dates. It does not reconcile Meta attribution windows or prove that ads caused pipeline.
- HubSpot records are fetched as raw data; complete CRM-to-campaign mapping is not automated.
- Meta campaign creation, instant forms, live campaign changes, and Conversions API event receipt have not been verified on a real account.
- `/meta-campaign` provides the review workflow; it does not independently execute Meta actions.
- Do not describe the product as live-ready until the [verification gates](docs/VERIFICATION.md) pass against real Meta and CRM accounts.

Read [setup](docs/SETUP.md), [operations](docs/OPERATIONS.md), [data fields](docs/DATA.md), and [verification](docs/VERIFICATION.md) for more detail.
