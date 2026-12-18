<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## ITTS mandatory workflow

Before any frontend change, read WORKFLOW.md in this directory and follow it end-to-end. In particular: inspect Git status and current files first; reconcile the newest explicit user instruction with the newest approved screenshot; preserve every unsuperseded requirement; plan the smallest scoped change; review the diff; and distinguish build verification from visual verification.

Never overwrite unrelated work, use CSS hiding hacks to mask layout problems, or claim visual success without inspecting a fresh browser screenshot. Do not start/stop/restart the user's dev server, commit, push, or deploy unless explicitly requested.
