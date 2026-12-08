# Setup

## Local first run

Install Node.js 22+ and Claude Code. From the project directory, run `npm install`, then `node bin/meta.js demo --workspace .meta/demo`. Review the synthetic report and rendered images before connecting anything. Use `node bin/meta.js --help` for the installed command contract.

Start a separate workspace for your account with `node bin/meta.js init --workspace .meta/client`. Fill in company context, the ideal customer, approved proof, excluded audiences, currency, timezone, qualification definitions, and budget boundaries. Do not use sample claims for a real business.

## Meta

The project includes a remote HTTP MCP configuration. In Claude Code, approve the project configuration and open `/mcp` to complete Meta authentication. Select the intended business and ad account; verify them with an available read tool. Ask Claude to inventory available campaign, creative, form, insights, and tracking tools.

Meta authentication is separate from cloning this repository. There is no Meta token to paste into the repo. Some tools or accounts may not be available. If connection fails, CSV-based analysis and local draft generation still work; remote campaign steps remain incomplete.

## HubSpot and CSV

Use a HubSpot private-app token scoped to read the contacts and deals required by the integration, supplied as `HUBSPOT_ACCESS_TOKEN` in the process environment. Keep tokens out of command arguments, screenshots, committed configuration, and output. The integration reads CRM data; it does not change contact or deal records.

For CSV inputs, export ad results and CRM records with explicit campaign IDs wherever possible. Use mappings for source column names. Run:

```sh
node bin/meta.js import --workspace .meta/client --type ads --file path/to/ads.csv
node bin/meta.js import --workspace .meta/client --type crm --file path/to/crm.csv
node bin/meta.js analyze --workspace .meta/client
node bin/meta.js report --workspace .meta/client
```

Inspect accepted and rejected records, duplicate handling, reporting periods, and unmatched CRM records before making recommendations. Campaign names alone can be ambiguous; provide explicit mappings rather than guessing. CRM conversion lag can make recent campaigns look worse than older ones.

## Reference documentation

- [Meta Ads MCP](https://secure.facebook.com/business/tools/ads-mcp-server?locale=en_GB)
- [Claude Code MCP configuration and authentication](https://code.claude.com/docs/en/mcp)
- [Meta lead ads](https://business-auth.facebook.com/business/ads/ad-objectives/lead-generation/lead-ads-with-forms)
- [Meta Conversions API](https://secure.facebook.com/business/tools/conversions-api)

Check the current tool schemas in the user's account before any remote action. Documentation describes capabilities; only live responses establish that they work for this account.
