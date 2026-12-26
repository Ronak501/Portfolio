# AGENTS.md

## Repository overview
- This repository is a multi-page personal portfolio built with Next.js App Router.
- Main routes are in `app/`; shared UI components are in `components/`.
- Static assets are in `public/`, including `public/Ronak.jpeg` and `public/Ronak.pdf`.

## Tech stack
- Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS.
- Package manager: npm (`package-lock.json`).
- No test suite is currently configured.

## CI/build context
- GitHub Actions runs `npm ci` and `npm run build` on pushes and pull requests to `main`.
- The README documents Vercel deployment with `npm run build`.

## Contribution guidance for agents
- Keep changes minimal and targeted.
- Edit route files under `app/` and section components under `components/` for UI/content updates.
- Preserve existing visual style and section structure unless explicitly asked to redesign.
- Use absolute repository paths in tooling operations when possible.
- Avoid adding new dependencies or tooling unless explicitly requested.

## Validation guidance
- For documentation-only changes: no build is required.
- For application changes, prefer `npm run build` when validation is requested or appropriate.
- Keep metadata and external links consistent, and verify referenced assets exist.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
