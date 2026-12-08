---
name: meta-campaign
description: Review and record authorized Meta campaign changes through available MCP tools.
---

# meta-campaign

Run commands from the project root using `node bin/meta.js`. Select the user's local workspace explicitly. Read CLAUDE.md for shared evidence and approval rules.

Read docs/OPERATIONS.md and docs/DATA.md. Discover actual Meta tools and their schemas. Prepare exact changes using action --stage prepare --file <action-file> with selected --workspace. Show account, objects, fields, intended state and budget impact. Only after explicit approval run --stage approve --id <id> --hash <hash>. Execute using an available MCP tool. The CLI records consent; it does not execute or enforce remote writes. Read back object state and record actual IDs using --stage record --id <id> --file <result-file>. On partial creation or ambiguous response preserve IDs and record uncertain; reconcile remote state before retry. Use --stage reconcile only with evidence. Changed proposals need renewed approval. Unsupported operations remain incomplete.
