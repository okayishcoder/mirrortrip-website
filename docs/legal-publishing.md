---
status: current
owner: legal-web
last_verified: 2026-12-26
---

# Legal publishing

## Planned publication on 26 December 2026

The approved Terms and Privacy changes cover shared trips, invitations,
publication, profiles, document access, blocking, retention and account
deletion. The Delete Account guide explains the 15-day grace period and
what happens to owned trips and contributions. It has no separate API version.

| Page | Previous snapshot | Prepared snapshot | API setting after live verification |
| --- | --- | --- | --- |
| `/terms` | `2026-07-20.html` | `2026-12-26.html` | `CURRENT_TERMS_VERSION=2026-12-26` |
| `/privacy` | `2026-12-04.html` | `2026-12-26.html` | `CURRENT_PRIVACY_VERSION=2026-12-26` |

1. Check the intended publication date before merging. If publication moves,
   update both displayed dates, prepare matching snapshots for the actual date
   and update tests, this table and the planned API settings. Preserve all
   previously committed snapshots.
2. Pause signup, sign-in and consent writes and drain outstanding requests
   before the production website deployment. A merge to the automatic
   production branch starts this deployment.
3. Verify the live content and dates on both stable URLs and check
   `/delete-account`. Confirm dated archive paths return 404. Hold writes
   if any page is stale.
4. Activate the verified versions in the API, check the legal metadata and
   complete the API release checks before reopening writes. Test signup and
   returning-user acceptance on the currently distributed app. Repeat on the
   new builds. Store availability is a separate release step.

## Publication rules

Stable public legal documents are `public/terms.html` at `/terms` and `public/privacy.html` at `/privacy`. Historical snapshots are independent dated files under `legal-archive/` and are never deployed or linked publicly.

Materiality is a product/legal decision. A non-material correction keeps the active version and changes only the current public file. A meaningful update archives the outgoing document if needed, publishes a new current page with the new date, deploys and verifies the website, and only then activates the corresponding API version.

Terms and Privacy have independent versions and schedules. Never advance one merely because the other changed. Existing archived snapshots are immutable.

The complete operational checklist is in `legal-archive/README.md`. Website tests enforce the deployment boundary, archive layout/naming, absence of public archive routes, and canonical links. Immutability, materiality, exact outgoing-content comparison, deployment, and backend activation remain manual responsibilities.
