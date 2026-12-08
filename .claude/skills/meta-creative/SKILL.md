---
name: meta-creative
description: Render and inspect branded Meta ad images from a validated plan.
---

# meta-creative

Run commands from the project root using `node bin/meta.js`. Select the user's local workspace explicitly. Read CLAUDE.md for shared evidence and approval rules.

Run render --workspace <path> against validated plan.json. Use approved logo and screenshot paths. Inspect every square and portrait image in creatives/ for clipping, readability, factual claims and branding. If text does not fit, shorten it without changing approved meaning, validate the revised plan and rerender. Only call assets complete when the image files exist and have been inspected.
