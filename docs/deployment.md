---
status: current
owner: web-platform
last_verified: 2026-12-04
---

# Website deployment

Cloudflare Pages settings:

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | Blank |
| Output directory | `public` |
| Root directory | Repository root |

Before deployment, run `npm run docs:check`, `npm test`, and `npm run verify:config` in an environment containing the required variable names. Do not print configuration values.

Verify canonical pages, legacy redirects, static assets, unknown routes, both association files, valid and malformed trip links, and crawler behavior on the Pages preview URL before production. The exact `mirrortrips.com` association hostname must not redirect to another host.

For a meaningful legal update, deploy and verify the website before changing the backend version. For identity/signing changes, coordinate with the mobile release and verify real installed builds rather than relying only on HTTP responses.

## Reflected Peaks and Privacy release

The prepared website uses Reflected Peaks for public page logos, favicon,
Apple touch icon and the Worker's generic shared-trip fallback. Branding URLs
use `v=20261201` to separate the new images from cached older assets. The
Worker's routing, association identities, store destinations and generic
trip-preview behavior are unchanged; there is no new API lookup at the edge.

Deploy only `public/`. Branding rollback assets and legal snapshots remain
outside that directory. After publication, the user should verify the new
artwork on canonical pages, the 404 page and a valid shared-trip fallback,
and confirm both association endpoints still return production JSON without
redirecting. External preview caches may refresh separately from the website.

Privacy version `2026-12-04` corrects the public-creator disclosure. Verify the
live `/privacy` date and wording before activating that version in the API;
Terms remains `2026-07-20`. Online deployment and verification are user-owned.
Local tests and PR documentation checks do not establish a production pass.
