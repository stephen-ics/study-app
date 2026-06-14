# Phase 2 Brief

## What The App Does

The captured app exposes 1 route(s) under /p with the visible titles and controls listed in the route map.

## Main Route Map

- /p: WonderSpace - Lofi Aesthetic Pomodoro Timer

## Main Components

- App shell, route content, controls, and state components are summarized in `component-inventory.md`.

## Design System Summary

- Use `design-system-notes.md`, `03-css/css-notes.md`, route screenshots, and computed style snapshots.

## API Endpoints

- POST /g/collect
- POST /api/[REDACTED]/envelope/
- POST /el/path_11
- GET /
- POST /el/path_13
- POST /gabo-receiver-service/public/v3/events
- GET /getconfig/sodar
- POST /el/path_17
- POST /
- POST /el/path_18
- GET /json/
- GET /dev/User
- GET /dev/Stats
- GET /dev/Tag
- GET /dev/EmoScore
- GET /dev/NotifSeenState
- POST /el/path_20
- GET /pagead/gen_204
- POST /el/path_24
- GET /dev/EmoJournal
- GET /dev/[REDACTED]
- GET /dev/FocusStats
- GET /dev/Pref
- POST /el/path_25
- POST /el/path_27
- POST /el/path_31
- GET /dev/FocusEntry
- GET /dev/Space
- GET /dev/LiveBg
- GET /dev/s3
- POST /el/path_33
- POST /el/path_35
- POST /el/path_39
- POST /el/path_40
- POST /el/path_42
- POST /el/path_46

## Mock Data Needed

- Build mocks from `05-network/request-response-samples/` and `09-reconstruction-context/data-model-notes.md`.
- Keep IDs fake and preserve response shapes.

## Hardest Interactions

- Authenticated-only states and create/edit flows may need an interactive login capture pass.
- Manual flows in `08-interactions/flows/` should be run for modals, validation, uploads, drag/drop, keyboard shortcuts, and error states.

## Missing Information

- Any route not linked from the crawled pages may require manual navigation.

## Recommended Local Reconstruction Stack

- React or Next.js for route/component reconstruction.
- Playwright for visual regression and interaction replay.
- MSW or a small local API server for mocked endpoint contracts.

## Suggested Implementation Order

1. Build app shell, routing, and design tokens.
2. Implement static route views from screenshots and DOM inventory.
3. Add mocked API data models from sanitized schemas.
4. Rebuild core interactions and state handling.
5. Add responsive behavior and visual regression checks.

