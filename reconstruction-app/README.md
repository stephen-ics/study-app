# WonderSpace Local Reconstruction

This is a clean local React reconstruction of the captured WonderSpace `/p` frontend. It uses the Phase 1 dossier in `../frontend-reconstruction-capture/` as context, but does not copy recovered app source code or call production APIs.

## Stack

- React + Vite + TypeScript
- React Router
- MSW for local mocked API contracts
- Plain CSS using tokens inferred from the capture

## Run

```sh
npm install
npm run dev
```

Open the Vite URL and visit `/p`. In development, MSW handles the captured `/dev/*` endpoints with sanitized fixtures.

## Build

```sh
npm run build
```

## Test

```sh
npm run test:e2e
```

The Playwright suite starts Vite on `127.0.0.1:5180` and runs desktop plus mobile checks against local MSW-backed data.

The Phase 6 fallback test intentionally visits `/p?__phase6_error=1` in local development to verify that a render error is caught. React logs that forced local error during the test run; it is expected and does not call any external service.

## Implemented

- `/p` route and redirect fallback
- Full-screen lofi workspace with captured background, dark overlay, and dock
- Greeting overlay matching the authenticated capture state
- Spotify-style media widget with captured safe album art
- Pomodoro timer modes, start/pause/reset behavior, and settings modal
- Focus panel with stats, search, filter/sort popovers, add-goal validation, empty state, and new-session modal
- Bottom dock panels for Theme, Ambience, Music, Pomo, Focus, Todo, Stats, and Journal
- Phase 3 dock tools:
  - Theme picker with captured safe background assets
  - Ambience mixer with local volume/mute state
  - Music queue that updates the Spotify-style widget
  - Todo list with add/toggle behavior
  - Stats panel using focus metrics
  - Journal panel with local entry creation
- Phase 4 app polish:
  - Local state persistence with namespaced `localStorage` keys
  - Editable timer settings with reset/save behavior
  - Keyboard shortcuts for timer and dock navigation
  - Escape/backdrop modal dismissal
  - Local state reset from Reconstruction Notes
- Phase 5 QA harness:
  - Playwright desktop and mobile regression tests
  - External-network guard for the reconstructed route
  - Tests for theme persistence, timer settings, todo/journal forms, and modal behavior
- Phase 6 hardening:
  - Route-level error boundary with local reload/reset actions
  - Keyboard skip link into the settled workspace controls
  - Reduced-motion handling for decorative animation and hover motion
  - Timer display semantics for assistive technology
  - Playwright coverage for skip navigation, fallback rendering, and reduced motion
- Phase 7 focus workflow pass:
  - Functional tag filtering and sort modes in the focus panel
  - Safe local edit-goal modal for title, tag, duration, status, and notes
  - Complete/reopen status controls for focus items
  - Playwright coverage for focus filtering, sorting, editing, and status changes
- Phase 8 Pomodoro session lifecycle:
  - New focus session form for title, tag, duration, and notes
  - Active session card linked to the timer
  - Complete/cancel session actions with local focus item updates
  - Timer-expiry completion that moves into short-break state
  - Playwright coverage for starting and completing a local focus session
- Phase 9 media and ambience fidelity:
  - Spotify-style widget now supports local play/pause, next-track, volume, and progress state
  - Music dock panel controls the same local player state and updates the widget
  - Ambience mixer adds summary, mute-all, restore, and per-channel enable/mute behavior
  - Playwright coverage for music queue controls and ambience mixer state
- Phase 10 todo and journal workflow fidelity:
  - Todo panel supports open/done/archived filters, inline edit, archive, and restore
  - Journal panel supports mood selection, mood filters, inline edit, archive, and restore
  - All changes remain local persisted mock state with no production mutations
  - Playwright coverage for editing, archiving, and restoring local side-tool content
- Phase 11 screenshot fidelity pass:
  - Default workspace now matches the captured Pomodoro HUD layout more closely
  - Left profile rail, snow particles, right clock/music cluster, icon-only dock, and floating Pomodoro modal
  - Tool panels rise above the timer only when their dock item is active
  - Playwright coverage updated for the new default Pomodoro view
- MSW handlers for captured app endpoints such as `/dev/User`, `/dev/Stats`, `/dev/Tag`, `/dev/FocusEntry`, `/dev/Pref`, `/dev/Space`, and `/dev/LiveBg`

## Source Context

Key capture files used:

- `../frontend-reconstruction-capture/09-reconstruction-context/phase-2-brief.md`
- `../frontend-reconstruction-capture/00-notes/route-map.md`
- `../frontend-reconstruction-capture/05-network/endpoints.md`
- `../frontend-reconstruction-capture/09-reconstruction-context/component-inventory.md`
- `../frontend-reconstruction-capture/09-reconstruction-context/design-system-notes.md`
- `../frontend-reconstruction-capture/09-reconstruction-context/data-model-notes.md`
- `../frontend-reconstruction-capture/03-css/css-notes.md`
- `../frontend-reconstruction-capture/06-assets/asset-manifest.md`

## Important Boundary

All data is local sanitized mock data. Do not add real cookies, tokens, production credentials, or calls to `https://www.wonderspace.app` during reconstruction.

## Keyboard Shortcuts

- `Space`: start or pause the timer
- `R`: reset the current timer
- `1`-`8`: switch dock panels in order
- `Escape`: close the active modal
