---
name: meta-setup
description: Initialize local business context and verify Meta and CRM access.
---

# meta-setup

Run commands from the project root using `node bin/meta.js`. Select the user's local workspace explicitly. Read CLAUDE.md for shared evidence and approval rules.

Run `node bin/meta.js --help`. For demo run `node bin/meta.js demo --workspace .meta-os/demo`; identify its synthetic records. For real work use init with a separate workspace. Read docs/SETUP.md and fill config.json with business inputs. Authenticate via /mcp and inspect the selected account and actual available tools. Missing access is incomplete setup, not a passed connection. Finish with workspace path and missing prerequisites.
