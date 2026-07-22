# Dev Ledger

This ledger is the working changelog for the SorryNeedBoost main website. Use it for meaningful changes before they are committed, especially navigation, public OAuth-support pages, legal pages, deployment files, and static assets.

## How To Use

- Add one entry for each meaningful change.
- Mark unfinished work as `Draft`.
- Mark ready-to-commit work as `Complete`.
- Include commands that reproduced or verified the change.
- Include a rollback strategy for public navigation or legal-page changes.

## Entry Template

```text
### [YYYY-MM-DD] Title (Status: Planned | Draft | Complete)
Author: <name/initials>

Summary
- What changed and why.

Impact
- Areas: html | css | js | assets | deployment | docs | tooling
- Risk: Low | Medium | High

Commands/Steps
- Commands executed or manual deployment steps.

Verification
- Build/test/smoke checks performed.

Artifacts
- Files touched: <paths>
- Related notes/tickets: <refs>

Follow-ups
- [ ] Tasks to complete later.

Rollback Strategy
- How to revert or restore the previous state.
```

## Entries

### [2026-07-21] Establish main website baseline and portal navigation (Status: Complete)
Author: Codex

Summary
- Added the generated SorryNeedBoost main website to its own repository workflow.
- Updated global static navigation so `Contact` anchors directly to the contact form and the CTA opens the team portal login.
- Restyled main-site terms and privacy pages to match the higher-quality portal legal-card treatment.

Impact
- Areas: html, css, docs, tooling
- Risk: Low

Commands/Steps
- Served the site locally with `py.exe -m http.server 8088 --bind 127.0.0.1`.
- Ran Playwright smoke checks against `index.html`, `privacy.html`, and `terms.html`.
- Added a static repository workflow with independent version tracking.

Verification
- `npm run check`
- Local nav smoke test confirmed `Contact` -> `contact.html#start`.
- Local nav smoke test confirmed `Team Portal` -> `https://portal.sorryneedboost.com/login`.
- Legal page render checks confirmed `.legal-card` appears for both terms and privacy.

Artifacts
- Files touched: static HTML pages, `assets/css/site.css`, `README.md`, `package.json`, `version.txt`, `tools/project-mgmt/`

Follow-ups
- [ ] Review legal templates with the actual operating entity and jurisdiction before final launch.
- [ ] Decide whether WordPress core files should remain in this repo or be separated from the static site artifact.
- [ ] Confirm Google OAuth branding review accepts the main site plus portal subdomain structure.

Rollback Strategy
- Revert this commit or restore the previous static upload from hosting backups.
