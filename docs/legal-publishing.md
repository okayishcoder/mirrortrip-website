---
status: current
owner: legal-web
last_verified: 2026-12-04
---

# Legal publishing

## Prepared Privacy update — 4 December 2026

The user approved correcting the public-creator disclosure before publishing.
The prepared Privacy version is `2026-12-04`; its current public page and new
dated snapshot disclose public creator usernames/profile photos and published
itinerary content, while distinguishing private account details and documents.
Existing archives are unchanged. Terms remains `2026-07-20`.

This is a local preparation record, not a deployment confirmation. The user
will merge/push the website and publish it through the existing hosting setup.
Verify `/privacy` shows 4 December 2026 before activating
`CURRENT_PRIVACY_VERSION=2026-12-04` in the API. Do not change the Terms version.

## Branding and publication rules

The Reflected Peaks update changes only public logo/cache URLs, the Apple
touch-icon reference and theme metadata. Tests compare the complete legal main
body byte-for-byte with its active dated snapshot; only those specific branding
substitutions are allowed in the shell. Archived snapshots, legal text, version
dates and consent requirements are unchanged by this branding update.

Stable public legal documents are `public/terms.html` at `/terms` and `public/privacy.html` at `/privacy`. Historical snapshots are independent dated files under `legal-archive/` and are never deployed or linked publicly.

Materiality is a product/legal decision. A non-material correction keeps the active version and changes only the current public file. A meaningful update archives the outgoing document if needed, publishes a new current page with the new date, deploys and verifies the website, and only then activates the corresponding API version.

Terms and Privacy have independent versions and schedules. Never advance one merely because the other changed. Existing archived snapshots are immutable.

The complete operational checklist is in `legal-archive/README.md`. Website tests enforce the deployment boundary, archive layout/naming, absence of public archive routes, and canonical links. Immutability, materiality, exact outgoing-content comparison, deployment, and backend activation remain manual responsibilities.
