# Frontend Parity Plan

Date: 2026-06-07

## Current Finding

The current React app is a styled reconstruction, not a behavior clone. The live public app at `https://www.wonderspace.app/p` redirects to `/` and exposes enough frontend surface to clone the browser-visible experience without backend internals.

Live evidence confirmed these target surfaces:

- Root workspace: `#app > .mainWorkspace`, with `.workspaceContainer.container-fluid.show`, `.row.mainRow`, `.snowf-canvas`, `.rain`.
- Top focus toggle: `#focusModeBtn.focusModeButton`.
- Clock: `.datetimeWrapper.mainLook`, text like `08:08:31`, `AM`, `Sunday | 7 Jun '26`.
- Spotify widget: `.draggable.resizable.vdr`, inline `transform`, `width`, and `height`, matching VueDraggableResizable behavior.
- Dock: `.dock.menuBarWrapper`, items with IDs `bgCol`, `aniCol`, `musicCol`, `pomoCol`, `focusCol`, `taskCol`, `statsCol`, `journalCol`; selected state is `dockItem selected`.
- Pomodoro menu: `.timerMenuContainer.menuContainer`, `.timerMenuTopRow`, `.timerTab.selected`, `.timeInputRow`, `.focus-time`, `#timerStyleBtnId.timerStyleBtn.secondaryButton`, `.primaryButton.startTimerButton`.
- Running spotlight timer: `.timersContainer`, `#pomoParent.timerProgressWrapper`, `#pomoLarge.containerLarge`, `.timerStatus`, `.time-large`, `.current-progress-large`, `.percentage-large`, `.btnRow`.
- First-run guide: `.driver-popover`, `.driver-overlay`, `driver-active-element`, with "Focus Mode Activated" copy.

The local app currently uses mostly invented React names (`.timer-panel`, `.clock-widget`, `.workspace`, custom dock buttons), and Start Timer does not enter the live running spotlight state.

## Source Artifacts We Have

- Live browser runtime: public `https://www.wonderspace.app/p` route, verified on 2026-06-07.
- Captured DOM: `frontend-reconstruction-capture/02-dom/pages/p-00d74baf.outerHTML.html`.
- Captured CSS: `frontend-reconstruction-capture-smoke-20260606-164322/03-css/stylesheets/app.671f634c-e1ff7e8b52.css`.
- Captured JS bundles and strings: `frontend-reconstruction-capture/04-js/`.
- Captured network boundary samples: `frontend-reconstruction-capture/05-network/request-response-samples/`.
- Local app route: `http://127.0.0.1:5180/p`.

## Implementation Plan

1. Build a parity evidence harness.
   - Add a script that records live and local DOM maps for the selectors above: text, classes, inline style, computed display, opacity, transform, transition, rects, and screenshots.
   - Store sanitized baselines under `tests/parity-fixtures/`.
   - Stop treating the existing e2e tests as proof of parity; they currently validate the invented React UX.

2. Rebuild the route shell around live class/state names.
   - Render `.mainWorkspace`, `.workspaceContainer.container-fluid.show`, `.mainRow`, `.snowf-canvas`, `.rain`, `.topLeftContainer`, `.utilContainer`, `.datetimeWrapper.mainLook`, `.dock.menuBarWrapper`.
   - Keep React internally, but make the rendered DOM match the live browser-visible component tree where it matters.
   - Use the public live app's default unauthenticated state first: Sign Up/Login, Login To Track, Today's Focus, Add Goal.

3. Replace `TimerPanel` with a live-compatible Pomodoro state machine.
   - Idle menu: `.timerMenuContainer.menuContainer` with the exact tabs, inputs, `Mode: Spotlight`, and `Start Timer`.
   - Default values: focus `00:25`, short break `00:05`, long break `00:15`.
   - Start flow: hide `.timerMenuContainer`, show `#pomoParent.timerProgressWrapper` and `#pomoLarge.containerLarge`.
   - Running state: status `Focus Session - Focusing`, countdown like `24:56`, progress bar width and percentage, hover-revealed controls.
   - Mode toggle: implement Spotlight vs Minimalist by switching `.containerLarge` and `.containerSmall` behavior, not just changing label text.
   - Finish flow: show the captured break/extend/start-focus affordances.

4. Implement focus mode behavior.
   - `#focusModeBtn.focusModeButton` toggles focus mode.
   - Starting timer activates focus mode and the driver-style guide.
   - In focus mode, workspace UI hides after idle and returns on interaction with the live 2s transition behavior.
   - Add the visible exit affordance through the focus icon.

5. Rebuild dock behavior and panels.
   - Dock item IDs and selected classes must match live.
   - Hover magnification should follow the observed transforms: hovered item about `1.5x`, neighbors about `1.3x`, using `1.5s cubic-bezier(0.075, 0.82, 0.165, 1)`.
   - Clicking dock items should show/hide the same menu containers and modals.
   - For unauthenticated-only features, show the captured signup modal/toast rather than invented local panels.

6. Port exact visual CSS for core components.
   - Port the relevant blocks from `app.671f634c.css`: timer menu, timer progress large/small, dock, driver popover, focus button, background menu, ambience menu.
   - Preserve exact timing/keyframes for `.containerSmall` notch expansion, `.current-progress-large`, `.percentage-large`, `.btnRow`, and dock hover.

7. Rebuild widgets.
   - Use a React draggable/resizable wrapper equivalent to live `.draggable.resizable.vdr` for Spotify.
   - Match the clock/date formatting and opacity from `.datetimeWrapper.mainLook`.
   - Render the actual canvas snow layer instead of a decorative CSS-only substitute.

8. Keep backend boundaries mocked.
   - Treat `/dev/User`, `/dev/Pref`, `/dev/LiveBg`, `/dev/FocusEntry`, `/dev/FocusStats`, `/dev/Space`, `/dev/Tag`, `/dev/Stats`, `/dev/EmoJournal`, and related routes as mocked data boundaries.
   - Do not call production mutation endpoints or store real auth data.
   - Anything browser-visible and frontend-only gets cloned locally.

9. Replace tests with parity tests.
   - Initial route: live-compatible DOM selectors exist and match layout tolerances at 1280x720.
   - Timer start: `timerMenuContainer` becomes `display: none`, `timerProgressWrapper` becomes visible, `.time-large` counts down, progress width changes.
   - Mode toggle: switches Spotlight/Minimalist surfaces.
   - Focus mode: guide appears, idle hide/show works, focus icon exits.
   - Dock: selected classes, hover transforms, panel visibility, auth-gated modal behavior.
   - Visual checks: desktop and mobile screenshots with tolerances against saved baselines.
   - Security: keep strict token/secret scan.

## Execution Order

1. Parity harness and fixtures.
2. Route shell and CSS class migration.
3. Timer and focus-mode state machine.
4. Dock and auth-gated panel behavior.
5. Widgets, snow canvas, draggable/resizable Spotify.
6. Pixel/animation polish and test replacement.
7. Lint, build, e2e parity, visual screenshots, secret scan.

## Parity Harness

Item 1 is implemented as `scripts/capture-parity.mjs`.

Run it from `reconstruction-app`:

```bash
npm run parity:capture
```

The script captures the live public route and the local reconstruction across desktop and mobile viewports, then writes sanitized screenshots, DOM/style selector maps, network samples, console logs, metadata, and a comparison summary under `tests/parity-fixtures/latest/`.

Useful options:

```bash
npm run parity:capture -- --headed
npm run parity:capture -- --live https://www.wonderspace.app/p --local http://127.0.0.1:5180/p
PARITY_SETTLE_MS=4000 npm run parity:capture
```

## Blockers And Non-Blockers

- Non-blocker: backend internals. The browser-visible frontend and captured network boundaries are enough for local mock behavior.
- Non-blocker: Vue source code. We can implement matching DOM/CSS/behavior in React.
- Potential blocker: authenticated-only flows beyond public/default state. If exact authenticated behavior is required, we need a live signed-in capture pass for those flows. Public timer, dock, focus mode, widgets, and unauthenticated gating are already inspectable.
