# Operating the workflow

## Daily decisions

Start with account, window, timezone, currency, data freshness, and qualification coverage. Prioritize a few findings with evidence, not a list of every metric movement. Keep platform leads, qualified CRM records, meetings, and opportunities distinct. Report missing joins and delayed conversions before interpreting performance.

## Planning a campaign

Read the business configuration and available results. Specify the target audience, offer, hypothesis, distinct concepts, form questions, privacy-policy URL, thank-you message, follow-up owner, budget, measurement event, and review date. Verify every claim with the user. Plan forms around business qualification without collecting unnecessary data. Supply finished template creative or ask the user for the asset needed to complete it.

## Recording a Meta action

Use the CLI action workflow to prepare an action from a JSON file, approve the reviewed revision, and record the result. Read command help for the exact schema and flags. The CLI records actions locally; it never implies a Meta write occurred.

For every external change:

1. Show the proposed account, object IDs, fields, budget impact, and current versus intended state.
2. Record explicit user approval against the exact proposal revision.
3. Use only an available authenticated MCP tool, with its actual schema.
4. Read back the resulting state, then record actual object IDs and verified outcome.

New campaigns remain paused until launch is separately approved. Bulk edits require an explicit object list. If part of a creation succeeds, preserve the IDs and continue from known state only. After timeout or lost connection, search and reconcile before retrying. If a user changes the approved plan, prepare and approve the new revision.

## Tracking review

Lead retrieval into a CRM and CRM outcome feedback to Meta are separate flows. Verify each independently. Collect evidence of event names, event IDs, timestamps, deduplication behavior, qualified-stage mapping, permitted identifiers, and test-event receipt. A mapping document alone is not a working integration. A test event does not prove production coverage.

## Weekly review

Compare consistent periods and report campaign age. Explain spend, qualification counts, opportunities, coverage, and cost per available outcome. Show the prior hypothesis, what actually happened, and the next keep/change/stop recommendation. Do not add pipeline dollars across duplicate opportunities or imply causation from observed attribution.

## Troubleshooting

| Symptom | Next step |
|---|---|
| Meta tools unavailable | Authenticate in `/mcp`, confirm account role, rediscover tools |
| CRM join coverage low | Inspect campaign IDs and mapping; retain unmatched records |
| No qualified outcomes | Check missing stages and lag before treating them as zero |
| Write response unclear | Read current remote state; do not repeat the write blindly |
| Creative clipped | Shorten the text or change the template; rerender and inspect |
| HubSpot access denied | Check private-app scopes and token status without printing it |
