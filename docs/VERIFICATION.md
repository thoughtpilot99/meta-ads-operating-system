# Verification and release gates

Record the date, environment, inputs, and actual result for each gate. Do not mark a gate passed because a prompt or configuration exists.

## Local release gate

Run the automated tests and full synthetic demo on the supported Node version. Confirm imports reject malformed records, handle duplicates, and preserve unmatched CRM records. Check cost calculations with known fixtures, including zero denominators and absent outcomes. Verify rendered square and portrait files visually, including long copy and the supplied logo or screenshot. Confirm reports distinguish demo data, missing joins, and unverified external behavior.

## Simulated integration gate

Exercise pagination, rate limits, rejected credentials, incomplete responses, and read failures. Verify that action records preserve approvals and object IDs, and that changed proposals require fresh review. Include a partial creation and ambiguous write response; reconciliation must happen before retry. Simulated success is not a live account pass.

## Live Meta and CRM gate — pending account access

- Confirm the selected Meta account, currency, timezone, and supported tools.
- Reconcile a reporting window with Ads Manager and the corresponding HubSpot or CSV records.
- Create a paused campaign, ad set, creative, ad, and instant form through available tools, then inspect each in Meta.
- Confirm images, form fields, privacy URL, budget, optimization settings, and tracking references.
- Obtain approval before any launch, live pause, budget change, customer-data upload, or event transmission; verify readback and action history.
- Verify qualified-lead feedback with event receipt evidence and check event deduplication.

The initial release can establish local functionality while this gate remains pending. Clearly state that limitation in demonstrations and release notes. No live account was provided during the initial build.
