# Frontend Reconstruction Capture

This is a local Phase 1 capture toolkit for browser-visible frontend artifacts. It captures screenshots, sanitized DOM, CSS, JS bundles, public/static assets, storage shape, route notes, and sanitized network request/response contracts.

It does not attempt to retrieve backend source code, bypass access controls, or store auth secrets.

## Install

```bash
npm install
```

If Chromium is not already installed for Playwright:

```bash
npm run install:browsers
```

## Run With A Cookie

Use a test or low-risk account when possible. Never paste a real cookie into a saved file.

```bash
TARGET_APP_ORIGIN="https://www.wonderspace.app/p" \
TARGET_APP_COOKIE="<cookie string>" \
TARGET_APP_START_PATH="/" \
npm run capture
```

`TARGET_APP_ORIGIN` may include an app scope path such as `/p`. When it does, `TARGET_APP_START_PATH="/"` means the scoped base path, so the start URL becomes `https://www.wonderspace.app/p`.

## Run With Interactive Login

This is the safest way for you to help sign in without sharing a cookie. The script opens a temporary headed Chromium session, you sign in manually, then you return to the terminal and press Enter. Cookies stay in memory and are not written to disk by this script.

```bash
TARGET_APP_ORIGIN="https://www.wonderspace.app/p" \
TARGET_APP_START_PATH="/" \
INTERACTIVE_LOGIN=1 \
npm run capture
```

## Optional Settings

```bash
CAPTURE_DIR="frontend-reconstruction-capture"
CRAWL_DEPTH=2
MAX_ROUTES=30
HEADLESS=1
MAX_RESPONSE_BYTES=262144
MAX_ASSET_BYTES=8388608
PRETTY_PRINT_MAX_BYTES=153600
EXTRACT_STRINGS_MAX_BYTES=524288
USE_JS_BEAUTIFY=0
PAGE_SETTLE_MS=750
SOURCE_MAP_FETCH=1
SOURCE_MAP_TIMEOUT_MS=3000
```

`HEADLESS=0` can be useful for watching the capture run. `INTERACTIVE_LOGIN=1` always uses a headed browser.
For a fast smoke test, set `SOURCE_MAP_FETCH=0` and a small `MAX_ROUTES` value.
Large JS bundles are still saved as originals, but pretty-printing/string extraction are skipped unless they fit these limits.
Set `USE_JS_BEAUTIFY=1` for slower, nicer JS formatting.
For authenticated apps with post-login splash screens, set `PAGE_SETTLE_MS=10000` or higher.

## Output

The capture is written to:

```text
frontend-reconstruction-capture/
```

Important generated files include:

- `00-notes/route-map.md`
- `00-notes/capture-log.md`
- `00-notes/redaction-report.md`
- `03-css/css-notes.md`
- `04-js/js-notes.md`
- `05-network/endpoints.md`
- `06-assets/asset-manifest.md`
- `07-storage/*.redacted.json`
- `09-reconstruction-context/phase-2-brief.md`

## Redaction Rules

The script redacts sensitive request/response headers, token-like query parameters, sensitive object fields, local/session storage values under sensitive keys, cookie values, and common email/phone/token/card-like text patterns. It also scans the generated capture directory for the exact `TARGET_APP_COOKIE` value when one is supplied and fails if it finds it.

Cookie values, bearer tokens, API keys, refresh tokens, CSRF tokens, and Set-Cookie values are never intentionally written to disk.

# study-app
