---
status: current
owner: web-platform
last_verified: 2026-12-27
---

# Website architecture

The site is plain HTML, CSS, and JavaScript deployed from `public/` to Cloudflare Pages. There is no framework, build step, CMS, database, or trip-data API integration.

Canonical pages are `/`, `/terms`, `/privacy`, `/support`, and `/delete-account`. Cloudflare clean URLs handle legacy `.html` redirects. A checked-in `404.html` prevents unknown paths from becoming an accidental SPA fallback.

`public/_worker.js` runs in Pages advanced mode. It serves Apple and Android association files and handles the `/t` share and `/invite` invitation fallback routes. It delegates static pages, including the unversioned Delete Account guide, to the Pages `ASSETS` binding. See [public sharing](public-sharing.md) and [legal publishing](legal-publishing.md) for release checks.

Only `public/` may be deployed. Tests, scripts, `.dev.vars`, logs, package metadata, documentation, and `legal-archive/` are repository-only. Moving or broadening the output directory is a security-sensitive deployment change.

## Account deletion

The homepage and Support link to the public guide at `/delete-account`. Its email link opens a draft with only the subject filled in. The visible support address also works with webmail. No sign-in, installation, JavaScript or public deletion endpoint is needed. Support sends a separate confirmation to the verified account address and checks the reply within the 24-hour window before scheduling deletion. The 15-day grace period starts at scheduling. Keep these instructions aligned with the in-app option and the support runbook. The existing Terms and Privacy pages link to the guide.

## Invitation page

The Worker renders a generic invitation with the website header, local store icons and the collaboration illustration in `public/assets/collaborative-planning.webp`. The page uses system font fallbacks and permits only same-origin styles, scripts and images. Its layout stacks on phones and places the illustration beside the instructions on wider screens. The store download comes first, followed by instructions to reopen the email. On mobile, a separate outlined button opens an existing installation. [Public sharing](public-sharing.md) describes platform selection and the separate invitation and public trip flows.

## Homepage app downloads

The homepage hero and closing download panel offer accessible App Store and
Google Play links with locally served platform icons. The links work without
JavaScript and use the public listing destinations supplied in the existing
local website configuration when prepared on 14 December 2026. Only these public
destinations are embedded in HTML; configuration files remain outside `public/`.
The buttons use website styling, rather than claiming to be official store
badge artwork. Homepage downloads do not change the Worker's environment-driven
shared-trip fallback, redirects, or app association responses.
The Google Play icon uses a rounded outer contour shared by both download groups.

If a listing destination changes, update both homepage button groups and the
corresponding Worker deployment configuration. Check layout and keyboard access
locally; store availability and deployed configuration require user-owned online
verification.
