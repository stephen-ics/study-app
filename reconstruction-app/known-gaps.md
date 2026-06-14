# Known Gaps

The Phase 1 authenticated capture is useful but incomplete. The latest screenshots show a greeting overlay, while the full settled workspace is inferred from DOM, assets, route notes, and the earlier public capture.

## Missing Or Approximate

- Authenticated create/edit flows were not fully captured after the app settled.
- Billing, logout, profile, upload, and destructive actions were intentionally not exercised.
- The exact persistence shape for created focus entries is approximated from sanitized endpoint names and UI text.
- The captured `/dev/[REDACTED]` endpoint could not be named safely, so it is not represented as a first-class model.
- Spotify integration is reconstructed as a local visual widget with play/pause, next-track, volume, and progress state, not a real embed or remote playback session.
- Audio/ambience controls expose local mixer state, mute-all, and restore behavior, but do not play captured audio or remote media.
- Stats, theme, and ambience dock panels are functional local reconstructions, but their exact original copy and transitions need a deeper settled capture.
- Todo and journal panels now include local edit/archive/restore behavior, but original mutation payloads and server validation remain uncaptured.
- Error/loading/empty states are implemented for the local reconstruction, but the original app's exact copies and transitions were not fully observed.
- Local persistence uses browser `localStorage`, not a server-backed data model.
- The Phase 6 error boundary is a local resilience layer, not production observability or source-level fault analysis.
- The reduced-motion behavior is inferred from accessibility expectations because the original app's reduced-motion treatment was not captured.
- Phase 7 focus edits are local approximations; original create/edit mutation payloads were not captured deeply enough to model server-side validation.
- Phase 8 session lifecycle behavior is inferred from UI affordances; original server session start/complete contracts remain unknown.
- Phase 9 media controls are a client-local behavioral approximation; original Spotify/audio integration contracts were not captured.
- Phase 10 todo/journal archive behavior is intentionally reversible local state, not evidence of the original app's deletion semantics.
- Phase 11 improves screenshot-level Pomodoro HUD fidelity, but exact pixel matching still depends on deeper settled captures for all responsive states and animations.

## Recommended Next Capture

Run an authenticated Phase 1 pass after dismissing the greeting overlay and waiting for the workspace to settle. Manually exercise:

- New focus session
- Add/edit/delete-safe focus goals
- Timer settings
- Theme picker
- Ambience controls
- Music player drawer
- Todo, stats, and journal dock panels
- Mobile dock interactions
