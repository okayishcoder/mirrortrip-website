---
status: current
owner: web-platform
last_verified: 2026-12-04
---

# Website branding — Reflected Peaks

The user selected Reflected Peaks on 1 December 2026. Website headers,
error/shared-trip fallbacks, favicon and social metadata use that same artwork.
The canonical vector and deterministic generator are in the separate
`mirrortrip-app` repository at
`docs/product-design/launch-branding-v02/README.md`. This is a cross-repository
reference, not a local website link; the website checkout and its CI checks do
not require the app repository beside it.

| File | Purpose |
| --- | --- |
| [mt.png](../public/assets/mt.png) | 1024px transparent header/shared-link mark |
| [favicon.png](../public/assets/favicon.png) | 64px transparent browser icon |
| [apple-touch-icon.png](../public/assets/apple-touch-icon.png) | 180px opaque Apple touch icon |

Public HTML and the shared-link Worker use cache-versioned branding URLs
(`v=20261201`). Theme metadata uses existing Lagoon700. Link resolution,
redirects, app associations and legal content/version dates retain their
contracts. Historical Terms/Privacy snapshots are immutable: tests compare the
complete legal main bodies exactly and allow only the specific approved
logo/cache/touch-icon/theme substitutions in the shell.

The previous images are preserved byte-for-byte outside deployment in
[the rollback archive](../assets-archive/pre-reflected-peaks-2026-12-01/README.md),
with a SHA-256 manifest. Only `public/` is deployable. No archived image,
generator or design document belongs under `public/`. Restore old artwork only
through explicit rollback, then redeploy and change cache versions.

Verification: 24 website tests pass; local browser checks decode the new logo on
all six public HTML pages at desktop/mobile widths. Image dimensions/alpha and
archive checksums are verified by the shared branding verifier. External browser
requests are blocked during checks. No Cloudflare, store or OAuth-console
deployment/upload is performed by this source change.
