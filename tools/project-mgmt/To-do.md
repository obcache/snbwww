# Task Backlog

## P0 / Launch Safety

- [ ] Review `privacy.html` and `terms.html` with the actual entity, jurisdiction, hosting, analytics, forms, commerce, licensing, and data flows.
- [ ] Confirm Google OAuth app branding and authorized redirect URIs after the portal subdomain is deployed.
- [ ] Keep `wp-config.php` out of Git and out of static deployment packages unless intentionally deploying WordPress.

## Deployment / Workflow

- [x] Add public `Team Portal` navigation path from `sorryneedboost.com`.
- [x] Add independent homepage repo version tracking.
- [x] Add static site smoke check script.
- [ ] Decide whether to keep tracking WordPress core files in this repository.
- [ ] Add a release packaging script if deployment becomes more than drag-and-drop upload.

## UX / Content

- [x] Point `Contact` navigation directly to the contact form anchor.
- [x] Restyle terms and privacy pages to match the portal legal-card treatment.
- [ ] Review footer contact links for the same `contact.html#start` behavior if desired.
- [ ] Confirm mobile navigation menu against production upload.

## P3 / Future

- [ ] Centralize repeated static header/footer markup if the site grows.
- [ ] Add a simple link crawler if more pages are added.
- [ ] Replace `mailto:` form with a server-side endpoint if needed.
