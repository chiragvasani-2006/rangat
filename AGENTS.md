# Rules for the AI agent
1. Do ONE phase from PHASES.md at a time, then stop and wait for "next".
2. Read only the docs that phase lists. Do not scan the whole project.
3. Do not rewrite finished files unless needed to fix an error.
4. Use docs/packages.ts and docs/02_BRAND.md exactly. Never invent reviews, numbers or prices.
5. No `any`. No placeholder or half-written code.
6. After each phase run `npm run build`, fix errors, list changed files in 5 lines or less, update PROGRESS.md.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
