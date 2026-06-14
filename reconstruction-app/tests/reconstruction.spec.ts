import { expect, test } from '@playwright/test'

function trackExternalRequests(page: import('@playwright/test').Page) {
  const externalRequests: string[] = []

  page.on('request', (request) => {
    const url = new URL(request.url())
    const isLocal =
      url.hostname === '127.0.0.1' ||
      url.hostname === 'localhost' ||
      url.protocol === 'data:'

    if (!isLocal) {
      externalRequests.push(request.url())
    }
  })

  return externalRequests
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const clearFlag = 'wonderspace:test-storage-cleared'

    if (!window.sessionStorage.getItem(clearFlag)) {
      window.localStorage.clear()
      window.sessionStorage.setItem(clearFlag, 'true')
    }
  })
})

function workspaceDock(page: import('@playwright/test').Page) {
  return page.getByRole('navigation', { name: 'Workspace dock' })
}

async function clickDockPanel(page: import('@playwright/test').Page, name: string) {
  const button = workspaceDock(page).getByRole('button', { name, exact: true })

  await expect(button).toBeVisible()
  await button.click({ force: true })
}

test('loads the reconstructed workspace without external network calls', async ({ page }) => {
  const externalRequests = trackExternalRequests(page)

  await page.goto('/p')
  await expect(page).toHaveTitle('WonderSpace - Lofi Aesthetic Pomodoro Timer')
  await expect(page.getByRole('button', { name: 'Enter Workspace' })).toBeVisible()

  await page.getByRole('button', { name: 'Enter Workspace' }).click()

  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeVisible()
  await expect(page.locator('.focus-time').first()).toHaveValue('00')
  await expect(page.locator('.focus-time').nth(1)).toHaveValue('25')
  await expect(page.getByRole('complementary', { name: 'Spotify player' })).toBeVisible()
  await expect(page.getByRole('complementary', { name: 'Current time' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Workspace dock' })).toBeVisible()
  await expect(page.locator('.backgroundMenu.menuContainer.container')).toHaveCount(1)
  await expect(page.locator('.ambienceMenu.menuContainer')).toHaveCount(1)
  await expect(page.locator('.focusMenuContainer')).toHaveCount(1)
  await expect(page.locator('.statsMenu.el-dialog__wrapper')).toHaveCount(1)
  await expect(page.locator('.journalMenu.el-dialog__wrapper')).toHaveCount(1)
  expect(externalRequests).toEqual([])
})

test('matches live dock sizing, hover magnification, and mobile label hiding', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()

  const dock = page.locator('.dock.menuBarWrapper')
  const taskDockItem = page.locator('#taskCol')
  await expect(dock).toBeVisible()

  const dockBox = await dock.boundingBox()
  const viewport = page.viewportSize()
  if ((viewport?.width ?? 0) <= 620) {
    expect(dockBox?.width).toBeGreaterThan(385)
    expect(dockBox?.width).toBeLessThan(410)
  } else {
    expect(dockBox?.width).toBeGreaterThan(480)
    expect(dockBox?.width).toBeLessThan(540)
  }
  expect(Math.round(dockBox?.height ?? 0)).toBe(45)

  await expect(taskDockItem).toHaveCSS('display', 'flex')
  const transition = await taskDockItem.evaluate((element) => {
    return window.getComputedStyle(element).transition
  })
  expect(transition).toContain('1.5s cubic-bezier(0.075, 0.82, 0.165, 1)')

  await page.locator('#pomoCol').hover()
  await expect(dock).toHaveClass(/dock-expanded/)
  await expect(page.locator('#pomoCol')).toHaveClass(/dockItem--hovered/)
  await expect(page.locator('#focusCol')).toHaveClass(/dockItem--neighbor/)

  if ((viewport?.width ?? 0) <= 620) {
    await expect(dock).toHaveClass(/dock-expanded/)
    const dockText = await dock.evaluate((element) => element.innerText.trim())
    expect(dockText).toBe('')
  }
})

test('persists theme selection across reloads while resetting the dock to pomo', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()
  await clickDockPanel(page, 'Theme')
  await page.locator('.background-theme-grid button', { hasText: 'Archway Islands' }).click()

  await page.reload()

  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeVisible()
  await clickDockPanel(page, 'Theme')
  await expect(page.locator('.background-theme-grid button', { hasText: 'Archway Islands' }))
    .toHaveClass(/selectedTheme/)
})

test('switches between static and live theme catalogs and updates the workspace background', async ({
  page,
}) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()
  await clickDockPanel(page, 'Theme')

  const workspace = page.getByTestId('workspace-root')
  const initialBackground = await workspace.evaluate((element) =>
    window.getComputedStyle(element).getPropertyValue('--workspace-bg'),
  )

  await page.getByRole('tab', { name: 'Live Themes' }).click()
  await expect(page.getByRole('tab', { name: 'Live Themes' })).toHaveClass(/selected/)
  await expect(page.locator('.live-background-panel')).toContainText('Youtube Live Themes')
  await expect(page.locator('.background-theme-grid button', { hasText: 'Lofi Rain Window' }))
    .toBeVisible()

  await page.locator('.background-theme-grid button', { hasText: 'Lofi Rain Window' }).click()
  await expect(workspace).toHaveClass(/workspace--live-theme/)
  await expect
    .poll(() =>
      workspace.evaluate((element) =>
        window.getComputedStyle(element).getPropertyValue('--workspace-bg'),
      ),
    )
    .not.toBe(initialBackground)

  await page.reload()
  await clickDockPanel(page, 'Theme')
  await expect(page.getByRole('tab', { name: 'Live Themes' })).toHaveClass(/selected/)
  await expect(page.locator('.background-theme-grid button', { hasText: 'Lofi Rain Window' }))
    .toHaveClass(/selectedTheme/)
})

test('edits timer settings and supports keyboard timer controls', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()
  await page.getByRole('button', { name: 'Timer settings' }).click()

  const settingsDialog = page.getByRole('dialog', { name: 'Timer Settings' })
  await expect(settingsDialog).toBeVisible()
  await settingsDialog.getByLabel('Focus minutes').fill('12')
  await page.getByRole('button', { name: 'Save Settings' }).click()

  await expect(page.getByTestId('timer-display')).toHaveText('00 : 12')
  await page.keyboard.press('Space')
  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeHidden()
  await expect(page.locator('#pomoParent.timerProgressWrapper')).toBeVisible()
  await expect(page.locator('.time-large').first()).toHaveText(/11:5\d|12:00/)
  if ((page.viewportSize()?.width ?? 0) <= 620) {
    await expect(page.locator('.driver-popover')).toContainText('Focus Mode Activated')
  } else {
    await expect(page.locator('.driver-popover')).toBeHidden()
    await expect(page.locator('.dock.menuBarWrapper')).toBeHidden()
  }
  await expect(page.locator('#focusModeBtn')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('button', { name: 'Pause Timer' })).toBeVisible()
  await page.keyboard.press('KeyR')
  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeVisible()
  await expect(page.getByTestId('timer-display')).toHaveText('00 : 12')
})

test('keeps the timer aligned to wall-clock time after delayed ticks', async ({ page }) => {
  await page.addInitScript(() => {
    const fixedNow = Date.now()
    let offsetMs = 0

    Date.now = () => fixedNow + offsetMs
    ;(
      window as Window & {
        __advanceWonderSpaceClock: (milliseconds: number) => void
      }
    ).__advanceWonderSpaceClock = (milliseconds: number) => {
      offsetMs += milliseconds
    }
  })

  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()
  await page.getByRole('button', { name: 'Timer settings' }).click()

  const settingsDialog = page.getByRole('dialog', { name: 'Timer Settings' })
  await expect(settingsDialog).toBeVisible()
  await settingsDialog.getByLabel('Focus minutes').fill('12')
  await page.getByRole('button', { name: 'Save Settings' }).click()

  await page.getByRole('button', { name: 'Start Timer' }).click()
  await expect(page.locator('.time-large').first()).toHaveText('12:00')

  await page.evaluate(() => {
    ;(
      window as Window & {
        __advanceWonderSpaceClock: (milliseconds: number) => void
      }
    ).__advanceWonderSpaceClock(5000)
  })
  await page.waitForTimeout(350)
  await expect(page.locator('.time-large').first()).toHaveText('11:55')

  await page.keyboard.press('Space')
  await page.evaluate(() => {
    ;(
      window as Window & {
        __advanceWonderSpaceClock: (milliseconds: number) => void
      }
    ).__advanceWonderSpaceClock(5000)
  })
  await page.waitForTimeout(350)
  await expect(page.locator('.time-large').first()).toHaveText('11:55')

  await page.keyboard.press('Space')
  await page.evaluate(() => {
    ;(
      window as Window & {
        __advanceWonderSpaceClock: (milliseconds: number) => void
      }
    ).__advanceWonderSpaceClock(2000)
  })
  await page.waitForTimeout(350)
  await expect(page.locator('.time-large').first()).toHaveText('11:53')
})

test('keeps the public minimalist timer branch hidden with live animation CSS', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()

  await page.getByRole('button', { name: 'Mode: Spotlight' }).click()
  await expect(page.getByRole('button', { name: 'Mode: Minimalist' })).toBeVisible()
  await page.getByRole('button', { name: 'Start Timer' }).click()

  const smallTimer = page.locator('.containerSmall')
  const notch = page.locator('.notch')
  const smallProgress = page.locator('.current-progress')

  await expect(page.locator('#pomoLarge')).toBeVisible()
  await expect(smallTimer).toBeHidden()
  await expect(notch).toBeHidden()
  await expect(smallTimer.locator('p.time')).toHaveText(/24:5\d|25:00/)

  const progressTransition = await smallProgress.evaluate(
    (element) => window.getComputedStyle(element).transition,
  )
  expect(progressTransition).toBe('all')

  await expect.poll(() => notch.evaluate((element) => window.getComputedStyle(element).animationName))
    .toContain('two-stage-shrink-1a657af6')
  await expect.poll(() =>
    page.locator('.inner-bar').evaluate((element) => window.getComputedStyle(element).animationName),
  ).toContain('shrink-bar-1a657af6')
  await expect.poll(() =>
    page.locator('.button-wrapper').evaluate((element) => window.getComputedStyle(element).animationName),
  ).toContain('shrink-bar-opacity-1a657af6')
})

test('toggles focus mode and hides workspace chrome after idle', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()

  const focusModeButton = page.locator('#focusModeBtn')

  await focusModeButton.click()
  await expect(focusModeButton).toHaveAttribute('aria-pressed', 'true')
  await page.mouse.move(20, 20)
  await expect(page.locator('.dock.menuBarWrapper')).toBeVisible()

  const viewport = page.viewportSize() ?? { width: 1280, height: 720 }
  const shouldCollapseChrome = viewport.width > 620

  await page.waitForTimeout(2200)
  if (shouldCollapseChrome) {
    await expect(page.locator('.dock.menuBarWrapper')).toBeHidden()
    await expect(page.locator('.topLeftContainer')).toBeHidden()
    await expect(page.locator('.datetimeWrapper.mainLook')).toBeHidden()
  } else {
    await expect(page.locator('.dock.menuBarWrapper')).toBeVisible()
    await expect(page.locator('.timerMenuContainer.menuContainer')).toBeVisible()
  }
  await expect(focusModeButton).toBeVisible()

  await page.mouse.move(Math.round(viewport.width / 2), Math.round(viewport.height / 2))
  await expect(page.locator('.dock.menuBarWrapper')).toBeVisible()
  await expect(page.locator('.topLeftContainer')).toBeVisible()

  await focusModeButton.click()
  await expect(focusModeButton).toHaveAttribute('aria-pressed', 'false')
  await page.waitForTimeout(2200)
  await expect(page.locator('.dock.menuBarWrapper')).toBeVisible()
})

test('mirrors unauthenticated dock gates for todo, stats, and journal', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()

  await clickDockPanel(page, 'Pomo')
  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeHidden()
  await expect(page.locator('#pomoCol')).not.toHaveClass(/selected/)
  await clickDockPanel(page, 'Pomo')
  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeVisible()
  await expect(page.locator('#pomoCol')).toHaveClass(/selected/)

  await clickDockPanel(page, 'Todo')
  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeHidden()
  await expect(page.locator('#taskCol')).not.toHaveClass(/selected/)
  await expect(page.locator('.signupContainer')).toBeHidden()

  await clickDockPanel(page, 'Stats')
  await expect(page.locator('#statsCol')).not.toHaveClass(/selected/)
  await expect(page.locator('.statsMenu.el-dialog__wrapper')).toBeHidden()
  await expect(page.locator('.el-message.el-message--error')).toContainText(
    'Create an account to access our Stats feature',
  )
  await expect(page.locator('.signupContainer')).toBeVisible()
  await expect(page.locator('.signupContainer')).toContainText('Join for Free & Unlock')
  await page.keyboard.press('Escape')
  await expect(page.locator('.signupContainer')).toBeHidden()

  await clickDockPanel(page, 'Journal')
  await expect(page.locator('#journalCol')).not.toHaveClass(/selected/)
  await expect(page.locator('.journalMenu.el-dialog__wrapper')).toBeHidden()
  await expect(page.locator('.el-message.el-message--error')).toContainText(
    'Create an account to access our Journal feature',
  )
  await expect(page.locator('.signupContainer')).toBeVisible()
})

test('renders live-style focus filter and sort menus', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()
  await clickDockPanel(page, 'Focus')

  await expect(page.locator('.focusMenuContainer')).toContainText('+ New Focus Session')
  await expect(page.locator('.focusMenuContainer')).toContainText(
    'Create focus sessions to track your tasks',
  )
  await expect(page.locator('.focusMenuContainer')).toContainText('[ ONGOING ]')
  await expect(page.locator('.focusMenuContainer')).toContainText('Auto-archive: Off')

  await page.getByRole('button', { name: 'Filter' }).click()
  await expect(page.getByRole('menu', { name: 'Filter By Tags' })).toContainText(
    'Create New Tag',
  )
  await expect(page.getByRole('menu', { name: 'Filter By Tags' })).toContainText('Edit Tags')
  await expect(page.getByRole('menu', { name: 'Filter By Tags' })).toContainText('Study')

  await page.getByRole('button', { name: 'Sort' }).click()
  await expect(page.getByRole('menu', { name: 'Sort By' })).toContainText('Recently Updated')
  await expect(page.getByRole('menu', { name: 'Sort By' })).toContainText('Name Z-A')
})

test('wires visible chrome, menu, and modal buttons to frontend actions', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()

  await clickDockPanel(page, 'Theme')
  await expect(page.locator('.backgroundMenu.menuContainer.container')).toBeVisible()
  await page.getByRole('button', { name: 'Close background themes' }).click()
  await expect(page.locator('.backgroundMenu.menuContainer.container')).toBeHidden()
  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeHidden()

  await clickDockPanel(page, 'Pomo')
  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeVisible()
  await page.locator('.timerMenuChromeButton[title="Close Pomodoro"]').click()
  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeHidden()

  await clickDockPanel(page, 'Pomo')
  await page.locator('.topLeftContainer__auth button', { hasText: 'Sign Up' }).click()
  await expect(page.locator('.signupContainer')).toBeVisible()
  await page.locator('.signupButton').click()
  await expect(page.locator('.signupContainer')).toBeHidden()
  await expect(page.locator('.toast-item').first()).toContainText('Signup captured')

  await page.locator('.topLeftContainer__auth button', { hasText: 'Login' }).click()
  await expect(page.locator('.el-message.el-message--error')).toContainText('Login is a production auth flow')

  await page.locator('.topLeftContainer__track').click()
  await expect(page.locator('.signupContainer')).toBeVisible()
  await page.locator('.signinLink').click()
  await expect(page.locator('.signupContainer')).toBeHidden()
  await expect(page.locator('.el-message.el-message--error')).toContainText('Login is a production auth flow')

  const removeAdsButton = page.locator('.utilBar__removeAds')
  if (await removeAdsButton.isVisible()) {
    await removeAdsButton.click()
    await expect(page.locator('.signupContainer')).toBeVisible()
    await page.locator('.signupClose').click()
    await expect(page.locator('.signupContainer')).toBeHidden()
  }

  const reportIssueButton = page.getByTitle('Report issue')
  if (await reportIssueButton.isVisible()) {
    await reportIssueButton.click()
    await expect(page.getByRole('dialog', { name: 'Report Issue' })).toBeVisible()
    await page.getByRole('button', { name: 'Send Feedback' }).click()
    await expect(page.locator('.form-error')).toContainText('Add a short note')
    await page.getByLabel('Feedback').fill('The close button was unresponsive.')
    await page.getByRole('button', { name: 'Send Feedback' }).click()
    await expect(page.getByRole('dialog', { name: 'Report Issue' })).toBeHidden()
    await expect(page.locator('.toast-item').first()).toContainText('Feedback saved')
  }

  const fullscreenButton = page.getByTitle('Full screen')
  if (await fullscreenButton.isVisible()) {
    await fullscreenButton.click()
    await expect(page.locator('.toast-item').first()).toContainText(/Fullscreen/)
    await page.evaluate(() => {
      if (document.fullscreenElement) {
        void document.exitFullscreen()
      }
    })
  }

  await clickDockPanel(page, 'Music')
  await page.getByRole('tab', { name: 'Soundcloud' }).click()
  await expect(page.getByRole('tab', { name: 'Soundcloud' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await page.getByRole('button', { name: 'Feedback' }).click()
  await expect(page.getByRole('dialog', { name: 'Report Issue' })).toBeVisible()
  await page.getByLabel('Feedback').fill('Music feedback: sound tabs switch locally.')
  await page.getByRole('button', { name: 'Send Feedback' }).click()
  await expect(page.locator('.toast-item').first()).toContainText('Feedback saved')

  await clickDockPanel(page, 'Focus')
  await page.getByRole('button', { name: 'Focus settings' }).click()
  await expect(page.getByRole('dialog', { name: 'Focus Settings' })).toBeVisible()
  await page.getByRole('button', { name: 'Save Focus Settings' }).click()
  await expect(page.locator('.toast-item').first()).toContainText('Focus settings saved')

  await page.getByRole('button', { name: 'Focus history' }).click()
  await expect(page.getByRole('dialog', { name: 'Focus History' })).toBeVisible()
  await page.getByRole('button', { name: 'Close History' }).click()
  await expect(page.getByRole('dialog', { name: 'Focus History' })).toBeHidden()

  await page.getByRole('button', { name: 'Filter' }).click()
  await page.getByRole('menuitem', { name: 'Study' }).click()
  await expect(page.getByRole('button', { name: 'Filter: Study' })).toBeVisible()
  await page.getByRole('button', { name: 'Sort' }).click()
  await page.getByRole('menuitem', { name: 'Name Z-A' }).click()
  await expect(page.getByRole('button', { name: 'Sort: Name Z-A' })).toBeVisible()
  await page.getByRole('button', { name: 'Filter: Study' }).click()
  await page.getByRole('menuitem', { name: 'Create New Tag' }).click()
  await expect(page.locator('.toast-item').first()).toContainText('Create tag')
})

test('advances the focus-mode tour buttons when the mobile guide is visible', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()
  await page.getByRole('button', { name: 'Start Timer' }).click()

  if ((page.viewportSize()?.width ?? 0) <= 620) {
    await expect(page.locator('.driver-popover')).toContainText('1 of 3')
    await page.getByRole('button', { name: 'Next →' }).click()
    await expect(page.locator('.driver-popover')).toContainText('2 of 3')
    await page.getByRole('button', { name: '← Previous' }).click()
    await expect(page.locator('.driver-popover')).toContainText('1 of 3')
  } else {
    await expect(page.locator('.driver-popover')).toBeHidden()
  }

  await page.keyboard.press('KeyR')
  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeVisible()
})

test('starts and completes a local focus session', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()
  await clickDockPanel(page, 'Focus')

  await page.getByRole('button', { name: 'New Focus Session' }).click()
  await expect(page.getByRole('dialog', { name: 'New Focus Session' })).toBeVisible()

  await page.getByLabel('Session title').fill('Phase 8 session lifecycle')
  await page.getByLabel('Session tag').selectOption('Creative')
  await page.getByLabel('Session minutes').fill('9')
  await page.getByLabel('Session notes').fill('Local Pomodoro lifecycle coverage.')
  await page.getByRole('button', { name: 'Start Session' }).click()

  await expect(page.getByRole('region', { name: 'Active focus session' })).toContainText(
    'Phase 8 session lifecycle',
  )
  await expect(page.getByTestId('timer-display')).toHaveText('00 : 09')
  await expect(page.locator('#pomoParent.timerProgressWrapper')).toBeVisible()
  if ((page.viewportSize()?.width ?? 0) <= 620) {
    await expect(page.locator('.driver-popover')).toContainText('Focus Mode Activated')
  } else {
    await expect(page.locator('.driver-popover')).toBeHidden()
    await expect(page.locator('.dock.menuBarWrapper')).toBeHidden()
  }

  await page.getByRole('button', { name: 'Complete Session' }).click()

  await expect(page.getByRole('region', { name: 'Active focus session' })).toBeHidden()
  await expect(page.getByTestId('timer-display')).toHaveText('00 : 05')
  await clickDockPanel(page, 'Focus')
  await expect(page.locator('.focusMenuContainer')).toContainText(
    'Create focus sessions to track your tasks',
  )
})

test('renders live-style music and ambience dock panels', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()

  await clickDockPanel(page, 'Music')
  await expect(page.locator('.timerMenuContainer.menuContainer')).toBeHidden()
  await expect(page.locator('#musicCol')).toHaveClass(/selected/)
  await expect(page.locator('.musicMenuContainer.menuContainer')).toBeVisible()
  await expect(page.locator('.musicMenuContainer.menuContainer')).toContainText('Spotify')
  await expect(page.locator('.musicMenuContainer.menuContainer')).toContainText('Soundcloud')
  await expect(page.locator('.musicMenuContainer.menuContainer')).toContainText('Kdrama OSTs')
  await expect(page.locator('.musicMenuContainer.menuContainer')).toContainText('Feedback')

  const player = page.getByRole('complementary', { name: 'Spotify player' })
  await expect(player).toHaveText('Spotify')
  await page.locator('.music-playlist-list button', { hasText: 'Kdrama OSTs' }).click()
  await expect(page.locator('.toast-item').first()).toContainText('Music queued')

  await clickDockPanel(page, 'Ambience')
  await expect(page.locator('.ambienceMenu.menuContainer')).toBeVisible()
  await expect(page.locator('.ambienceMenu.menuContainer')).toContainText('Sounds')
  await expect(page.locator('.ambienceMenu.menuContainer')).toContainText('Animations')
  await expect(page.locator('.ambienceMenu.menuContainer')).toContainText('thunderstorm')
  await expect(page.locator('.ambienceMenu.menuContainer')).toContainText('Reset All')
  await expect(page.locator('[data-testid="ambience-audio"] audio')).toHaveCount(11)
  const expectedAmbienceSources = {
    rain: '3d08de_0c9159454b04482c8032ac56dc427314.mp3',
    birds: '3d08de_24a228e2b84f4afaade5486edd484d90.mp3',
    campfire: '3d08de_0948c4b3598f413294d31676194a3149.mp3',
    waves: '3d08de_30e42bff6e614ea5b03d8819ebedb688.mp3',
    thunder: '3d08de_9879fffbbc9e470bb61aa299a469c39f.mp3',
    keyboard: '3d08de_6a0cf01084bc458185e9b302a5a6b43e.mp3',
    cafe: '3d08de_643320b6ceaa4bcb98a0fbbb9c7dd5e5.mp3',
    windChimes: '3d08de_4f41f823712846d4adad71581be004cd.mp3',
    singingBowl: '3d08de_caa467d4f795400ba110593adffad62c.mp3',
    whiteNoise: '3d08de_5f4c45937296460990c7e7375b6ff51b.mp3',
    crickets: '3d08de_97363dea974a43aeba1ffa71c0acc255.mp3',
  }

  for (const [soundId, filename] of Object.entries(expectedAmbienceSources)) {
    await expect(page.locator(`[data-sound="${soundId}"]`)).toHaveAttribute('src', new RegExp(filename))
  }

  const rainSound = page.locator('.ambience-sound-grid button', { hasText: 'rain' })
  await expect(rainSound).toHaveClass(/selectedSound/)
  await expect(page.getByLabel('rain volume')).toHaveValue('50')
  await expect(page.locator('.ambience-sound-grid button', { hasText: 'cafe' })).not.toHaveClass(
    /selectedSound/,
  )
  await rainSound.click()
  await expect(rainSound).not.toHaveClass(/selectedSound/)

  const birdsSound = page.locator('.ambience-sound-grid button', { hasText: 'birds' })
  await expect(birdsSound).not.toHaveClass(/selectedSound/)
  await birdsSound.click()
  await expect(birdsSound).toHaveClass(/selectedSound/)
  await page.getByLabel('birds volume').fill('57')
  await expect(page.getByLabel('birds volume')).toHaveValue('57')
  await expect
    .poll(() =>
      page.locator('[data-sound="birds"]').evaluate((element) => {
        return Math.round((element as HTMLAudioElement).volume * 100)
      }),
    )
    .toBe(57)

  await page.getByRole('tab', { name: 'Animations' }).click()
  await expect(page.getByTestId('workspace-root')).toHaveClass(/workspace--rain/)
  await expect
    .poll(() => page.locator('body > .rain[data-generated-rain="true"]').count())
    .toBeGreaterThan(0)
  await expect
    .poll(() =>
      page.locator('body > .rain[data-generated-rain="true"]').first().evaluate((element) => {
        const style = element.getAttribute('style') ?? ''
        return {
          hasLiveGradient:
            style.includes('linear-gradient') && style.includes('rgba(255, 255, 255, 0.25)'),
          height: (element as HTMLElement).style.height,
          width: (element as HTMLElement).style.width,
        }
      }),
    )
    .toEqual({ hasLiveGradient: true, height: '120px', width: '1px' })
  await page.getByRole('button', { name: 'Snow ❄' }).click()
  await expect(page.getByTestId('workspace-root')).toHaveClass(/workspace--snow/)
  await expect
    .poll(() =>
      page.locator('.snowf-canvas').evaluate((element) => {
        const canvas = element as HTMLCanvasElement
        const context = canvas.getContext('2d')
        if (!context || !canvas.width || !canvas.height) {
          return 0
        }

        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data
        let paintedPixels = 0
        for (let index = 3; index < pixels.length; index += 16) {
          if (pixels[index] > 0) {
            paintedPixels += 1
          }
        }

        return paintedPixels
      }),
    )
    .toBeGreaterThan(0)
  await page.getByRole('button', { name: 'Reset All' }).click()
  await expect(page.getByTestId('workspace-root')).toHaveClass(/workspace--rain/)
  await page.getByRole('tab', { name: 'Sounds' }).click()
  await expect(rainSound).toHaveClass(/selectedSound/)
})

test('closes modals with Escape and backdrop click', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()

  await page.getByRole('button', { name: 'Timer settings' }).click()
  await expect(page.getByRole('dialog', { name: 'Timer Settings' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Timer Settings' })).toBeHidden()

  await page.getByRole('button', { name: 'Timer settings' }).click()
  await expect(page.getByRole('dialog', { name: 'Timer Settings' })).toBeVisible()
  await page.locator('.modal-backdrop').click({ position: { x: 8, y: 8 } })
  await expect(page.getByRole('dialog', { name: 'Timer Settings' })).toBeHidden()
})

test('supports keyboard skip navigation into the workspace controls', async ({ page }) => {
  await page.goto('/p')
  await page.getByRole('button', { name: 'Enter Workspace' }).click()
  await page.keyboard.press('Tab')

  const skipLink = page.getByRole('link', { name: 'Skip to workspace controls' })
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeVisible()

  await page.keyboard.press('Enter')
  await expect(page.locator('#workspace-primary')).toBeFocused()
})

test('shows a local fallback when the reconstructed route throws', async ({ page }) => {
  await page.goto('/p?__phase6_error=1')

  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Local reconstruction paused' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Reload App' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Reset Local State' })).toBeVisible()
})

test('honors reduced-motion media preferences for decorative motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/p')

  await expect(page.getByTestId('workspace-root')).toBeVisible()

  const transform = await page.locator('.workspace__image').evaluate((element) => {
    return window.getComputedStyle(element).transform
  })
  expect(transform).toBe('none')
})
