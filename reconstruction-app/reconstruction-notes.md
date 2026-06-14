# Reconstruction Notes

## Implementation Plan Used

1. Scaffold React/Vite/TypeScript and install React Router, MSW, and lucide-react.
2. Create the requested `src/` structure.
3. Copy safe captured assets into `src/assets`.
4. Define TypeScript models from the route, endpoint, and data-model notes.
5. Build sanitized fixtures and MSW handlers for captured `/dev/*` endpoints.
6. Recreate the `/p` route as a full-screen workspace rather than a marketing page.
7. Implement captured controls and likely states: greeting, timer, focus list, modals, dock, toasts, loading, validation, and empty state.
8. Add docs and known gaps.
9. Phase 3: expand dock buttons into functional local tool panels for theme, ambience, music, todo, stats, and journal.
10. Phase 4: add local persistence, editable timer settings, keyboard shortcuts, modal dismissal polish, and a local reset path.
11. Phase 5: add Playwright regression coverage for desktop/mobile reconstructed flows.
12. Phase 6: add accessibility and resilience hardening with a route fallback, skip navigation, reduced-motion CSS, and expanded tests.
13. Phase 7: deepen local focus workflow fidelity with real filter/sort controls, an edit-goal modal, status toggles, and tests.
14. Phase 8: model the local Pomodoro session lifecycle with session drafts, active timer state, completion/cancel actions, and tests.
15. Phase 9: refine local media and ambience fidelity with shared player state, mixer summaries, mute/restore controls, and tests.
16. Phase 10: deepen todo and journal side-tool fidelity with local edit, archive, restore, mood filters, and tests.
17. Phase 11: tune the default workspace toward the reference Pomodoro HUD screenshots with profile rail, particles, music strip, and floating timer modal.

## Design Translation

- Colors use captured variables: `#121212`, `#17181c`, `#ffb86c`, muted white text, and subtle white borders.
- Surfaces use dark translucent panels with blur, 8-12px radii, and soft black shadows.
- Typography uses captured Geist font files from the asset manifest.
- The full-screen captured lofi room image is used as the primary visual asset.
- The greeting overlay mirrors the captured black grid paper state with a multicolor border.

## API Translation

The original capture includes many analytics, auth, and third-party endpoints. The reconstruction only models app-relevant endpoints:

- `GET /dev/User`
- `GET /dev/Stats`
- `GET /dev/Tag`
- `GET /dev/FocusStats`
- `GET /dev/FocusEntry`
- `GET /dev/Pref`
- `GET /dev/Space`
- `GET /dev/LiveBg`
- `GET /dev/EmoScore`
- `GET /dev/EmoJournal`
- `GET /dev/NotifSeenState`
- `GET /dev/s3`

Analytics endpoints are represented as harmless no-op handlers only where useful.

## Security Notes

- No production auth, cookies, bearer tokens, API keys, refresh tokens, or private user data are present.
- IDs are fake local placeholders such as `user_1`, `space_1`, and `focus_1`.
- The app fetches only relative local paths and falls back to fixtures if MSW is not active.

## Phase 3 Notes

- Theme selection swaps between safe captured background assets copied into `src/assets`.
- Music selection changes the local Spotify-style widget without embedding or contacting Spotify.
- Todo and journal forms mutate in-memory sanitized state only.
- Ambience sliders model the likely UI behavior but intentionally do not play captured audio files.
- The right-side panel now reflects the active dock item, while the central Pomodoro timer remains available as the main workspace control.

## Phase 4 Notes

- Persisted state is namespaced under `wonderspace:*` keys in browser `localStorage`.
- Timer settings can be edited locally and saved without contacting any backend.
- Keyboard shortcuts mimic productivity-app behavior while avoiding input and textarea conflicts.
- The Reconstruction Notes modal includes a reset action that clears local reconstruction state and restores sanitized fixtures.

## Phase 5 Notes

- Playwright tests live in `tests/reconstruction.spec.ts`.
- `playwright.config.ts` starts the local app on `127.0.0.1:5180` for tests.
- Tests cover route load, no external network calls, theme persistence, timer settings, keyboard controls, todo/journal creation, and modal dismissal.
- The suite runs against desktop Chromium and a mobile Chrome profile.

## Phase 6 Notes

- `ErrorBoundary` wraps the local route tree and catches render failures before the app blanks.
- The fallback screen can reload the app or clear only `wonderspace:*` local reconstruction state.
- `/p?__phase6_error=1` is a local-only test probe for the fallback path.
- A skip link appears on keyboard focus after the welcome overlay is dismissed and moves focus to the primary workspace controls.
- Reduced-motion preferences disable decorative transforms and collapse animation/transition durations.
- The timer display now exposes `role="timer"` with a concise remaining-time label.

## Phase 7 Notes

- Focus filter and sort popovers now update the visible local focus list.
- Focus items can be marked complete or reopened without destructive actions.
- The edit-goal modal updates title, tag, duration, status, and notes in sanitized local state.
- These interactions remain client-local and do not call production mutation endpoints.
- Playwright now covers the focus filter/sort and edit/status flows on desktop and mobile.

## Phase 8 Notes

- The New Focus Session modal now creates a local active session with title, tag, minutes, and notes.
- The Pomodoro timer displays an active-session card with complete/cancel actions.
- Completing a session marks the linked local focus item complete and moves the timer to short break.
- Timer expiry follows the same local completion path when a session is active.
- No session mutation requests are sent to production; the flow only updates sanitized local React state.

## Phase 9 Notes

- Music selection, play/pause, next-track, volume, and progress are modeled as shared local React state.
- The Spotify-style widget and Music dock panel stay synchronized without embedding Spotify or calling a remote playback API.
- The Ambience panel now includes a readable active-mix summary plus mute-all and restore controls.
- Per-channel ambience buttons preserve the local mixer shape while avoiding real audio playback or private media capture.
- Playwright now covers the local music player and ambience mixer controls.

## Phase 10 Notes

- Todo items can now be filtered by open, done, or archived state.
- Todo edit, archive, and restore actions mutate only namespaced local reconstruction state.
- Journal entries now include mood selection, mood filters, inline editing, archive, and restore behavior.
- Archive actions are reversible local affordances rather than destructive production deletes.
- Playwright now covers the todo and journal edit/archive/restore side-tool workflows.

## Phase 11 Notes

- The default dock panel is now Pomodoro to match the provided reference screenshots.
- The page composition now uses a left profile rail, snow-like particle layer, right-side clock/music HUD, icon-only dock, and lower floating Pomodoro modal.
- The timer display uses the captured hour/minute visual format while keeping the local timer state and controls intact.
- Non-Pomodoro dock panels temporarily rise above the timer so local reconstruction workflows remain usable.
- The profile avatar is copied from the sanitized Phase 1 asset capture.
