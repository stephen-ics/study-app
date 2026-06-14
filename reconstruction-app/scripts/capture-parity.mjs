#!/usr/bin/env node

import { chromium } from '@playwright/test'
import { spawn } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')

const defaultConfig = {
  liveUrl: 'https://www.wonderspace.app/p',
  localUrl: 'http://127.0.0.1:5180/p',
  outDir: path.join(projectRoot, 'tests/parity-fixtures/latest'),
  headless: process.env.PARITY_HEADED !== '1',
  startLocal: process.env.PARITY_SKIP_LOCAL_SERVER !== '1',
  settleMs: Number.parseInt(process.env.PARITY_SETTLE_MS || '2500', 10),
}

const viewports = [
  {
    name: 'desktop-1280x720',
    context: {
      viewport: { width: 1280, height: 720 },
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
    },
  },
  {
    name: 'mobile-393x852',
    context: {
      viewport: { width: 393, height: 852 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    },
  },
]

const targetSelectors = [
  '#app',
  '#root',
  '.mainWorkspace',
  '.mainWorkspace.focus-mode-active',
  '.mainWorkspace.focus-mode-idle',
  'body.driver-active',
  '.workspace',
  '.workspaceContainer',
  '.workspaceContainer.container-fluid.show',
  '.mainRow',
  '.snowf-canvas',
  '.rain',
  '#focusModeBtn',
  '.focusModeButton',
  '.utilContainer',
  '.utilBar',
  '.topLeftContainer',
  '.datetimeWrapper',
  '.datetimeWrapper.mainLook',
  '.draggable.resizable.vdr',
  '.vdr',
  '.timerMenuContainer',
  '.timerMenuTopRow',
  '.timer-header',
  '.tabMenu',
  '.timerTab',
  '.timerTab.selected',
  '.timeInputRow',
  '.focus-time',
  '#timerStyleBtnId',
  '.timerStyleBtn',
  '.startTimerButton',
  '.timersContainer',
  '#pomoParent',
  '.timerProgressWrapper',
  '#pomoLarge',
  '.containerLarge',
  '.containerSmall',
  '.notch',
  '.timerElementsWrapper',
  '.timerStatus',
  '#timer-status-small',
  '.timerCountdown',
  '.time-large',
  'p.time',
  '.inner-bar-large',
  '.current-progress-large',
  '.percentage-large',
  '.progress-bar-wrapper',
  '.inner-bar',
  '.current-progress',
  '.percentage',
  '.expandedTitle',
  '.timeExpanded',
  '.button-wrapper',
  '.btnRow',
  '.dock.menuBarWrapper',
  '.menuBarWrapper',
  '.dockItem',
  '#bgCol',
  '#aniCol',
  '#musicCol',
  '#pomoCol',
  '#focusCol',
  '#taskCol',
  '#statsCol',
  '#journalCol',
  '.focusMenuContainer',
  '.ambienceMenu',
  '.backgroundMenu',
  '.statsMenu',
  '.journalMenu',
  '.el-message',
  '.vue-portal-target',
  '.OverlayWrap',
  '.ModalDialog__content',
  '.signupContainer',
  '.driver-popover',
  '.driver-overlay',
  '.driver-active-element',
  '.driver-popover-title',
  '.driver-popover-description',
  '.driver-popover-footer',
  '.timer-panel',
  '.clock-widget',
  '.spotify-widget',
  '.workspace-grid',
  '.workspace-dock',
]

function parseArgs() {
  const config = { ...defaultConfig }
  const args = process.argv.slice(2)

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index]
    const next = args[index + 1]

    if (arg === '--live' && next) {
      config.liveUrl = next
      index += 1
    } else if (arg === '--local' && next) {
      config.localUrl = next
      index += 1
    } else if (arg === '--out' && next) {
      config.outDir = path.resolve(projectRoot, next)
      index += 1
    } else if (arg === '--headed') {
      config.headless = false
    } else if (arg === '--no-start-local') {
      config.startLocal = false
    } else if (arg === '--help') {
      printHelp()
      process.exit(0)
    }
  }

  return config
}

function printHelp() {
  console.log(`
Usage: npm run parity:capture -- [options]

Options:
  --live <url>        Live WonderSpace URL. Default: ${defaultConfig.liveUrl}
  --local <url>       Local reconstruction URL. Default: ${defaultConfig.localUrl}
  --out <dir>         Output directory relative to reconstruction-app.
                      Default: tests/parity-fixtures/latest
  --headed            Run browser visibly.
  --no-start-local    Do not auto-start the local Vite server.

Environment:
  PARITY_HEADED=1              Same as --headed.
  PARITY_SKIP_LOCAL_SERVER=1   Same as --no-start-local.
  PARITY_SETTLE_MS=2500        Page settle wait after navigation and interactions.
`)
}

async function ensureOutputDir(outDir) {
  const normalized = path.normalize(outDir)
  if (!normalized.includes(path.normalize('tests/parity-fixtures'))) {
    throw new Error(`Refusing to overwrite non-fixture output directory: ${outDir}`)
  }

  await fs.rm(outDir, { recursive: true, force: true })
  await fs.mkdir(outDir, { recursive: true })
}

async function isReachable(url) {
  try {
    const response = await fetch(url, { method: 'HEAD' })
    return response.ok
  } catch {
    return false
  }
}

async function maybeStartLocalServer(config) {
  if (!config.startLocal || (await isReachable(config.localUrl))) {
    return null
  }

  const child = spawn('npm', ['run', 'dev', '--', '--host', '127.0.0.1', '--port', '5180'], {
    cwd: projectRoot,
    stdio: 'pipe',
    env: { ...process.env, BROWSER: 'none' },
  })

  child.stdout.on('data', (chunk) => {
    const text = chunk.toString()
    if (process.env.PARITY_VERBOSE === '1') {
      process.stdout.write(text)
    }
  })

  child.stderr.on('data', (chunk) => {
    const text = chunk.toString()
    if (process.env.PARITY_VERBOSE === '1') {
      process.stderr.write(text)
    }
  })

  const timeoutAt = Date.now() + 120_000
  while (Date.now() < timeoutAt) {
    if (await isReachable(config.localUrl)) {
      return child
    }
    await delay(500)
  }

  child.kill('SIGTERM')
  throw new Error(`Local server did not become reachable: ${config.localUrl}`)
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function sanitizeUrl(value) {
  try {
    const url = new URL(value)
    for (const key of [...url.searchParams.keys()]) {
      url.searchParams.set(key, '[REDACTED]')
    }
    return url.toString()
  } catch {
    return value
  }
}

function sanitizeString(value) {
  return value
    .replace(/data:([^;,]+)[^"]+/g, 'data:$1;base64,[REDACTED_DATA_URL]')
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[REDACTED_EMAIL]')
    .replace(/Bearer\s+[A-Za-z0-9._~+/=-]+/g, 'Bearer [REDACTED]')
    .replace(/([?&][^=]+)=([^&\s]+)/g, (match, key) => `${key}=[REDACTED]`)
    .slice(0, 6000)
}

function isSensitiveKey(key) {
  return /token|secret|password|passwd|pwd|auth|cookie|session|jwt|credential|email|phone/i.test(
    String(key),
  )
}

function sanitizeJson(value, key = '') {
  if (value == null) {
    return value
  }

  if (isSensitiveKey(key)) {
    return '[REDACTED]'
  }

  if (typeof value === 'string') {
    return sanitizeString(sanitizeUrl(value))
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeJson(item))
  }

  if (typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([entryKey, entryValue]) => [
        entryKey,
        sanitizeJson(entryValue, entryKey),
      ]),
    )
  }

  return value
}

function normalizeText(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 320)
}

async function openTargetPage(browser, target, viewport, config, collectors) {
  const context = await browser.newContext({
    ...viewport.context,
    ignoreHTTPSErrors: true,
  })

  const page = await context.newPage()
  page.on('console', (message) => {
    collectors.console.push({
      target: target.name,
      viewport: viewport.name,
      type: message.type(),
      text: sanitizeString(message.text()).slice(0, 1000),
    })
  })

  page.on('request', (request) => {
    collectors.requests.push({
      target: target.name,
      viewport: viewport.name,
      method: request.method(),
      resourceType: request.resourceType(),
      url: sanitizeUrl(request.url()),
    })
  })

  page.on('response', (response) => {
    collectors.responses.push({
      target: target.name,
      viewport: viewport.name,
      method: response.request().method(),
      resourceType: response.request().resourceType(),
      status: response.status(),
      url: sanitizeUrl(response.url()),
    })
  })

  await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 45_000 })
  await page.waitForTimeout(config.settleMs)

  return { context, page }
}

async function settleTarget(page, target, config) {
  if (target.name === 'local') {
    await clickByText(page, 'Enter Workspace')
  }

  await clickByText(page, 'Got It')
  await clickByText(page, 'No')
  await page.waitForTimeout(Math.min(config.settleMs, 1000))
}

async function clickByText(page, text) {
  const locator = page.getByText(text, { exact: true })
  const count = await locator.count().catch(() => 0)
  if (count < 1) {
    return false
  }

  await locator.first().click({ timeout: 3000 }).catch(() => {})
  return true
}

async function clickSelector(page, selector) {
  const locator = page.locator(selector)
  const count = await locator.count().catch(() => 0)
  if (count < 1) {
    return false
  }

  await locator
    .first()
    .click({ timeout: 3000 })
    .catch(() => locator.first().click({ force: true, timeout: 3000 }).catch(() => {}))
  return true
}

async function dismissOverlay(page) {
  await page.keyboard.press('Escape').catch(() => {})
  await page.waitForTimeout(150)
}

async function resetToSettledPage(page, target, config) {
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 45_000 })
  await page.waitForTimeout(config.settleMs)
  await settleTarget(page, target, config)
}

async function captureState(page, target, viewport, stateName, outDir) {
  const snapshot = await page.evaluate((selectors) => {
    const readStyle = (element) => {
      const style = window.getComputedStyle(element)
      return {
        display: style.display,
        visibility: style.visibility,
        opacity: style.opacity,
        position: style.position,
        top: style.top,
        right: style.right,
        bottom: style.bottom,
        left: style.left,
        zIndex: style.zIndex,
        transform: style.transform,
        transition: style.transition,
        animation: style.animation,
        backgroundColor: style.backgroundColor,
        color: style.color,
        fontFamily: style.fontFamily,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        lineHeight: style.lineHeight,
        borderRadius: style.borderRadius,
        boxShadow: style.boxShadow,
        width: style.width,
        height: style.height,
        margin: style.margin,
        padding: style.padding,
        pointerEvents: style.pointerEvents,
        filter: style.filter,
        backdropFilter: style.backdropFilter,
      }
    }

    const readRect = (element) => {
      const rect = element.getBoundingClientRect()
      return {
        x: Math.round(rect.x),
        y: Math.round(rect.y),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        top: Math.round(rect.top),
        right: Math.round(rect.right),
        bottom: Math.round(rect.bottom),
        left: Math.round(rect.left),
      }
    }

    const readElement = (element, selector, index) => {
      const attributes = {}
      for (const name of [
        'id',
        'class',
        'style',
        'role',
        'aria-label',
        'aria-modal',
        'aria-selected',
        'title',
        'type',
        'min',
        'max',
        'disabled',
        'value',
        'src',
        'href',
      ]) {
        const value = element.getAttribute(name)
        if (value != null) {
          attributes[name] = value
        }
      }

      if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
        attributes.value = element.value
        attributes.disabled = String(element.disabled)
      }

      const rect = readRect(element)
      return {
        selector,
        index,
        tag: element.tagName.toLowerCase(),
        id: element.id || '',
        className: element.className || '',
        attributes,
        dataset: { ...element.dataset },
        text: (element.innerText || '').slice(0, 1200),
        normalizedText: (element.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 320),
        visible: rect.width > 0 || rect.height > 0,
        rect,
        computedStyle: readStyle(element),
      }
    }

    const selectorMap = {}
    for (const selector of selectors) {
      selectorMap[selector] = [...document.querySelectorAll(selector)]
        .slice(0, 12)
        .map((element, index) => readElement(element, selector, index))
    }

    return {
      url: window.location.href,
      title: document.title,
      timestamp: new Date().toISOString(),
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight,
        devicePixelRatio: window.devicePixelRatio,
      },
      bodyText: document.body.innerText.slice(0, 2500),
      activeElement: document.activeElement
        ? {
            tag: document.activeElement.tagName.toLowerCase(),
            id: document.activeElement.id || '',
            className: document.activeElement.className || '',
            text: (document.activeElement.innerText || '').slice(0, 300),
          }
        : null,
      assets: {
        stylesheets: [...document.querySelectorAll('link[rel="stylesheet"][href]')]
          .map((element) => element.href)
          .slice(0, 80),
        scripts: [...document.querySelectorAll('script[src]')]
          .map((element) => element.src)
          .slice(0, 80),
        images: [...document.querySelectorAll('img[src]')]
          .map((element) => element.src)
          .slice(0, 80),
      },
      counts: {
        allElements: document.querySelectorAll('*').length,
        buttons: document.querySelectorAll('button,[role="button"]').length,
        inputs: document.querySelectorAll('input,textarea,select').length,
        canvases: document.querySelectorAll('canvas').length,
        dialogs: document.querySelectorAll('[role="dialog"],.el-dialog__wrapper').length,
      },
      selectors: selectorMap,
    }
  }, targetSelectors)

  const targetDir = path.join(outDir, target.name, viewport.name)
  await fs.mkdir(targetDir, { recursive: true })

  const safeSnapshot = sanitizeJson(snapshot)
  const jsonPath = path.join(targetDir, `${stateName}.json`)
  const screenshotPath = path.join(targetDir, `${stateName}.png`)

  await fs.writeFile(jsonPath, `${JSON.stringify(safeSnapshot, null, 2)}\n`)
  await page.screenshot({ path: screenshotPath, fullPage: false })

  return safeSnapshot
}

async function runTargetViewport(browser, target, viewport, config) {
  const collectors = { console: [], requests: [], responses: [] }
  const states = {}
  const session = await openTargetPage(browser, target, viewport, config, collectors)

  try {
    states.initial = await captureState(session.page, target, viewport, 'initial', config.outDir)

    await settleTarget(session.page, target, config)
    states.settled = await captureState(session.page, target, viewport, 'settled', config.outDir)

    await clickByText(session.page, 'Mode: Spotlight')
    await session.page.waitForTimeout(700)
    states.modeToggle = await captureState(session.page, target, viewport, 'mode-toggle', config.outDir)

    await clickByText(session.page, 'Start Timer')
    await session.page.waitForTimeout(1600)
    states.minimalTimerStarted = await captureState(
      session.page,
      target,
      viewport,
      'minimal-timer-started',
      config.outDir,
    )

    await session.page.locator('.containerSmall').first().hover({ timeout: 3000 }).catch(() => {})
    await session.page.waitForTimeout(400)
    states.minimalTimerHover = await captureState(
      session.page,
      target,
      viewport,
      'minimal-timer-hover',
      config.outDir,
    )

    await session.page.reload({ waitUntil: 'domcontentloaded', timeout: 45_000 })
    await session.page.waitForTimeout(config.settleMs)
    await settleTarget(session.page, target, config)
    await clickByText(session.page, 'Start Timer')
    await session.page.waitForTimeout(1600)
    states.timerStarted = await captureState(
      session.page,
      target,
      viewport,
      'timer-started',
      config.outDir,
    )

    await session.page.reload({ waitUntil: 'domcontentloaded', timeout: 45_000 })
    await session.page.waitForTimeout(config.settleMs)
    await settleTarget(session.page, target, config)
    await session.page.mouse.move(viewport.context.viewport.width / 2, viewport.context.viewport.height - 38)
    await session.page.waitForTimeout(900)
    states.dockHover = await captureState(session.page, target, viewport, 'dock-hover', config.outDir)

    await resetToSettledPage(session.page, target, config)
    await clickSelector(session.page, '#bgCol')
    await session.page.waitForTimeout(800)
    states.dockThemeClick = await captureState(
      session.page,
      target,
      viewport,
      'dock-theme-click',
      config.outDir,
    )

    await resetToSettledPage(session.page, target, config)
    await clickSelector(session.page, '#aniCol')
    await session.page.waitForTimeout(800)
    states.dockAmbienceClick = await captureState(
      session.page,
      target,
      viewport,
      'dock-ambience-click',
      config.outDir,
    )

    await resetToSettledPage(session.page, target, config)
    await clickSelector(session.page, '#musicCol')
    await session.page.waitForTimeout(800)
    states.dockMusicClick = await captureState(
      session.page,
      target,
      viewport,
      'dock-music-click',
      config.outDir,
    )

    await resetToSettledPage(session.page, target, config)
    await clickSelector(session.page, '#pomoCol')
    await session.page.waitForTimeout(800)
    states.dockPomoClick = await captureState(
      session.page,
      target,
      viewport,
      'dock-pomo-click',
      config.outDir,
    )

    await resetToSettledPage(session.page, target, config)
    await clickSelector(session.page, '#focusCol')
    await session.page.waitForTimeout(800)
    states.dockFocusClick = await captureState(
      session.page,
      target,
      viewport,
      'dock-focus-click',
      config.outDir,
    )

    await resetToSettledPage(session.page, target, config)
    await clickSelector(session.page, '#taskCol')
    await session.page.waitForTimeout(800)
    states.dockTaskClick = await captureState(
      session.page,
      target,
      viewport,
      'dock-task-click',
      config.outDir,
    )

    await resetToSettledPage(session.page, target, config)
    await clickSelector(session.page, '#statsCol')
    await session.page.waitForTimeout(800)
    states.dockStatsClick = await captureState(
      session.page,
      target,
      viewport,
      'dock-stats-click',
      config.outDir,
    )
    await dismissOverlay(session.page)

    await resetToSettledPage(session.page, target, config)
    await clickSelector(session.page, '#journalCol')
    await session.page.waitForTimeout(800)
    states.dockJournalClick = await captureState(
      session.page,
      target,
      viewport,
      'dock-journal-click',
      config.outDir,
    )

    await session.page.reload({ waitUntil: 'domcontentloaded', timeout: 45_000 })
    await session.page.waitForTimeout(config.settleMs)
    await settleTarget(session.page, target, config)
    await clickSelector(session.page, '#focusModeBtn')
    await session.page.waitForTimeout(2300)
    states.focusIdle = await captureState(
      session.page,
      target,
      viewport,
      'focus-idle',
      config.outDir,
    )

    await session.page.mouse.move(
      viewport.context.viewport.width / 2,
      viewport.context.viewport.height / 2,
    )
    await session.page.waitForTimeout(400)
    states.focusReveal = await captureState(
      session.page,
      target,
      viewport,
      'focus-reveal',
      config.outDir,
    )
  } finally {
    await fs.writeFile(
      path.join(config.outDir, target.name, viewport.name, 'network.json'),
      `${JSON.stringify(sanitizeJson({
        requests: collectors.requests.slice(0, 300),
        responses: collectors.responses.slice(0, 300),
      }), null, 2)}\n`,
    )
    await fs.writeFile(
      path.join(config.outDir, target.name, viewport.name, 'console.json'),
      `${JSON.stringify(sanitizeJson(collectors.console.slice(0, 200)), null, 2)}\n`,
    )
    await session.context.close()
  }

  return states
}

function summarizeElementList(list) {
  const first = list[0]
  return {
    count: list.length,
    visibleCount: list.filter((element) => element.visible).length,
    firstClass: first?.className || '',
    firstText: normalizeText(first?.text || ''),
    firstRect: first?.rect || null,
    firstDisplay: first?.computedStyle?.display || '',
    firstOpacity: first?.computedStyle?.opacity || '',
    firstTransform: first?.computedStyle?.transform || '',
  }
}

function compareSnapshots(liveSnapshot, localSnapshot) {
  const selectorComparisons = {}

  for (const selector of targetSelectors) {
    const live = summarizeElementList(liveSnapshot.selectors[selector] || [])
    const local = summarizeElementList(localSnapshot.selectors[selector] || [])

    selectorComparisons[selector] = {
      live,
      local,
      countDelta: local.count - live.count,
      visibleDelta: local.visibleCount - live.visibleCount,
      classMatches: live.firstClass === local.firstClass,
      textMatches: live.firstText === local.firstText,
      displayMatches: live.firstDisplay === local.firstDisplay,
      transformMatches: live.firstTransform === local.firstTransform,
    }
  }

  return {
    liveUrl: liveSnapshot.url,
    localUrl: localSnapshot.url,
    liveCounts: liveSnapshot.counts,
    localCounts: localSnapshot.counts,
    selectors: selectorComparisons,
  }
}

function checkpointSummary(label, comparison, selector) {
  const item = comparison.selectors[selector]
  const trimText = (value) => (value ? value.slice(0, 140) : '')

  return `- ${label} \`${selector}\`: live ${item.live.count}/${item.live.visibleCount} visible, local ${item.local.count}/${item.local.visibleCount} visible; live text \`${trimText(item.live.firstText) || 'none'}\`, local text \`${trimText(item.local.firstText) || 'none'}\`.`
}

async function writeComparison(results, config) {
  const comparison = {}
  const summaryLines = [
    '# Parity Capture Summary',
    '',
    `Generated: ${new Date().toISOString()}`,
    `Live URL: ${config.liveUrl}`,
    `Local URL: ${config.localUrl}`,
    '',
    '## High Signal Selector Gaps',
    '',
  ]

  for (const viewport of viewports) {
    comparison[viewport.name] = {}

    for (const stateName of Object.keys(results.live[viewport.name])) {
      const liveSnapshot = results.live[viewport.name][stateName]
      const localSnapshot = results.local[viewport.name][stateName]
      comparison[viewport.name][stateName] = compareSnapshots(liveSnapshot, localSnapshot)
    }

    const settled = comparison[viewport.name].settled
    summaryLines.push(`### ${viewport.name}`)
    for (const selector of targetSelectors) {
      const item = settled.selectors[selector]
      const important =
        selector.includes('timerMenuContainer') ||
        selector.includes('focusModeButton') ||
        selector.includes('menuBarWrapper') ||
        selector.includes('timersContainer') ||
        selector.includes('containerLarge') ||
        selector.includes('containerSmall') ||
        selector.includes('notch') ||
        selector.includes('snowf-canvas') ||
        selector.includes('vdr') ||
        selector.includes('timer-panel') ||
        selector.includes('clock-widget')

      if (!important) {
        continue
      }

      if (item.countDelta !== 0 || item.visibleDelta !== 0 || !item.classMatches) {
        summaryLines.push(
          `- \`${selector}\`: live ${item.live.count}/${item.live.visibleCount} visible, local ${item.local.count}/${item.local.visibleCount} visible; live class \`${item.live.firstClass || 'none'}\`, local class \`${item.local.firstClass || 'none'}\`.`,
        )
      }
    }
    summaryLines.push('')

    summaryLines.push('#### Interaction Checkpoints')
    summaryLines.push(
      checkpointSummary('Mode toggle', comparison[viewport.name].modeToggle, '.timerMenuContainer'),
    )
    summaryLines.push(
      checkpointSummary('Minimal timer start', comparison[viewport.name].minimalTimerStarted, '.containerSmall'),
    )
    summaryLines.push(
      checkpointSummary('Minimal notch hover', comparison[viewport.name].minimalTimerHover, '.notch'),
    )
    summaryLines.push(
      checkpointSummary('Timer start', comparison[viewport.name].timerStarted, '#pomoParent'),
    )
    summaryLines.push(
      checkpointSummary('Running countdown', comparison[viewport.name].timerStarted, '.time-large'),
    )
    summaryLines.push(
      checkpointSummary('Focus guide', comparison[viewport.name].timerStarted, '.driver-popover'),
    )
    summaryLines.push(
      checkpointSummary('Dock hover', comparison[viewport.name].dockHover, '.dock.menuBarWrapper'),
    )
    summaryLines.push(
      checkpointSummary('Theme dock menu', comparison[viewport.name].dockThemeClick, '.backgroundMenu'),
    )
    summaryLines.push(
      checkpointSummary('Ambience dock menu', comparison[viewport.name].dockAmbienceClick, '.ambienceMenu'),
    )
    summaryLines.push(
      checkpointSummary('Music dock item', comparison[viewport.name].dockMusicClick, '#musicCol'),
    )
    summaryLines.push(
      checkpointSummary('Pomo dock menu', comparison[viewport.name].dockPomoClick, '.timerMenuContainer'),
    )
    summaryLines.push(
      checkpointSummary('Focus dock menu', comparison[viewport.name].dockFocusClick, '.focusMenuContainer'),
    )
    summaryLines.push(
      checkpointSummary('Task dock item', comparison[viewport.name].dockTaskClick, '#taskCol'),
    )
    summaryLines.push(
      checkpointSummary('Todo auth toast', comparison[viewport.name].dockTaskClick, '.el-message'),
    )
    summaryLines.push(
      checkpointSummary('Stats auth modal', comparison[viewport.name].dockStatsClick, '.signupContainer'),
    )
    summaryLines.push(
      checkpointSummary('Journal auth modal', comparison[viewport.name].dockJournalClick, '.signupContainer'),
    )
    summaryLines.push(
      checkpointSummary('Focus idle dock', comparison[viewport.name].focusIdle, '.dock.menuBarWrapper'),
    )
    summaryLines.push(
      checkpointSummary('Focus idle timer menu', comparison[viewport.name].focusIdle, '.timerMenuContainer'),
    )
    summaryLines.push(
      checkpointSummary('Focus reveal dock', comparison[viewport.name].focusReveal, '.dock.menuBarWrapper'),
    )
    summaryLines.push('')
  }

  await fs.writeFile(
    path.join(config.outDir, 'comparison.json'),
    `${JSON.stringify(sanitizeJson(comparison), null, 2)}\n`,
  )
  await fs.writeFile(path.join(config.outDir, 'summary.md'), `${summaryLines.join('\n')}\n`)
}

async function main() {
  const config = parseArgs()
  await ensureOutputDir(config.outDir)

  const localServer = await maybeStartLocalServer(config)
  const browser = await chromium.launch({ headless: config.headless })
  const targets = [
    { name: 'live', url: config.liveUrl },
    { name: 'local', url: config.localUrl },
  ]
  const results = { live: {}, local: {} }

  try {
    for (const target of targets) {
      for (const viewport of viewports) {
        console.log(`Capturing ${target.name} ${viewport.name}`)
        results[target.name][viewport.name] = await runTargetViewport(
          browser,
          target,
          viewport,
          config,
        )
      }
    }

    await fs.writeFile(
      path.join(config.outDir, 'metadata.json'),
      `${JSON.stringify(sanitizeJson({
        generatedAt: new Date().toISOString(),
        liveUrl: config.liveUrl,
        localUrl: config.localUrl,
        viewports: viewports.map((viewport) => viewport.name),
        selectors: targetSelectors,
      }), null, 2)}\n`,
    )
    await writeComparison(results, config)
  } finally {
    await browser.close()
    if (localServer) {
      localServer.kill('SIGTERM')
    }
  }

  console.log(`Parity fixtures written to ${path.relative(projectRoot, config.outDir)}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
