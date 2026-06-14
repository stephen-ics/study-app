import { useEffect, useRef } from 'react'
import type { CSSProperties, PropsWithChildren } from 'react'
import type { AmbienceAnimation, ThemeMode } from '../types/models'

interface WorkspaceSceneProps extends PropsWithChildren {
  backgroundUrl: string
  animationMode: AmbienceAnimation
  isDriverActive?: boolean
  isFocusModeActive?: boolean
  isFocusModeIdle?: boolean
  themeMode: ThemeMode
}

interface SnowFlake {
  opacity: number
  r: number
  swing: number
  velX: number
  velY: number
  x: number
  y: number
}

const snowSettings = {
  amount: 110,
  color: '#fff',
  opacity: 0.6,
  size: 5,
  speed: 0.5,
  swing: 1,
  wind: 0.5,
  zIndex: 1,
}

const rainSpeedMs = 100
const rainFadeMs = 3000
const rainBatchSize = 4

function randomBetween(min: number, max: number) {
  const range = max - min
  return max === min ? min : Math.random() * range + min
}

function colorToRgb(color: string) {
  if (color.startsWith('#')) {
    if (color.length === 4) {
      return color
        .slice(1)
        .split('')
        .map((part) => parseInt(part + part, 16))
        .join(',')
    }

    if (color.length === 7) {
      return [color.slice(1, 3), color.slice(3, 5), color.slice(5, 7)]
        .map((part) => parseInt(part, 16))
        .join(',')
    }

    return '255,255,255'
  }

  return color.startsWith('rgb(') ? color.slice(4, -1) : '255,255,255'
}

function resetSnowFlake(flake: SnowFlake, width: number, height: number) {
  const previousRadius = flake.r
  flake.r = randomBetween(snowSettings.size, snowSettings.size * 2) / 2

  if (flake.x > width + previousRadius) {
    flake.x = -flake.r
    flake.y = randomBetween(0, height)
  } else if (flake.x < -previousRadius) {
    flake.x = width + flake.r
    flake.y = randomBetween(0, height)
  } else {
    flake.x = randomBetween(0, width)
    flake.y = -flake.r
  }

  flake.velX = 0
  flake.velY = randomBetween(snowSettings.speed, snowSettings.speed * 2)
  flake.swing = randomBetween(0, 2 * Math.PI)
  flake.opacity = randomBetween(0, snowSettings.opacity)
}

function SnowfCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return
    }

    const snowCanvas = canvas
    const snowContext = context
    let frameId = 0
    let height = snowCanvas.offsetHeight
    let width = snowCanvas.offsetWidth
    const flakes: SnowFlake[] = []
    const rgbColor = colorToRgb(snowSettings.color)

    function resizeCanvas(scaleExistingFlakes: boolean) {
      const oldHeight = snowCanvas.height || height
      const oldWidth = snowCanvas.width || width
      height = snowCanvas.offsetHeight
      width = snowCanvas.offsetWidth
      snowCanvas.height = height
      snowCanvas.width = width

      if (scaleExistingFlakes && oldHeight && oldWidth) {
        flakes.forEach((flake) => {
          flake.x = (flake.x / oldWidth) * width
          flake.y = (flake.y / oldHeight) * height
        })
      }
    }

    function seedSnow() {
      flakes.length = 0
      for (let index = 0; index < snowSettings.amount; index += 1) {
        flakes.push({
          opacity: randomBetween(0, snowSettings.opacity),
          r: randomBetween(snowSettings.size, snowSettings.size * 2) / 2,
          swing: randomBetween(0, 2 * Math.PI),
          velX: 0,
          velY: randomBetween(snowSettings.speed, snowSettings.speed * 2),
          x: randomBetween(0, width),
          y: randomBetween(0, height),
        })
      }
    }

    function drawSnow() {
      snowContext.clearRect(0, 0, width, height)

      for (let index = 0; index < snowSettings.amount; index += 1) {
        const flake = flakes[index]
        snowContext.beginPath()
        snowContext.fillStyle = `rgba(${rgbColor},${flake.opacity})`
        snowContext.arc(flake.x, flake.y, flake.r, 2 * Math.PI, 0, false)
        snowContext.fill()
        snowContext.closePath()

        flake.velX =
          Math.abs(flake.velX) < Math.abs(snowSettings.wind)
            ? flake.velX + snowSettings.wind / 20
            : snowSettings.wind
        flake.y += 0.5 * flake.velY
        flake.x +=
          0.4 * Math.cos((flake.swing += 0.03)) * flake.opacity * snowSettings.swing +
          0.5 * flake.velX

        if (
          flake.x > width + flake.r ||
          flake.x < -flake.r ||
          flake.y > height + flake.r ||
          flake.y < -flake.r
        ) {
          resetSnowFlake(flake, width, height)
        }
      }

      frameId = window.requestAnimationFrame(drawSnow)
    }

    snowCanvas.style.zIndex = String(snowSettings.zIndex)
    resizeCanvas(false)
    snowContext.clearRect(0, 0, width, height)

    if (!active) {
      return () => {
        window.cancelAnimationFrame(frameId)
      }
    }

    seedSnow()
    drawSnow()

    function handleResize() {
      resizeCanvas(true)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', handleResize)
      snowContext.clearRect(0, 0, width, height)
    }
  }, [active])

  return <canvas className="snowf-canvas" ref={canvasRef} aria-hidden="true" />
}

function VueRain({ active }: { active: boolean }) {
  const intervalRef = useRef<number | null>(null)
  const rainDropsRef = useRef<HTMLElement[]>([])
  const timeoutRefs = useRef<number[]>([])

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current)
      }

      timeoutRefs.current.forEach((timeoutId) => window.clearTimeout(timeoutId))
      rainDropsRef.current.forEach((drop) => drop.remove())
      timeoutRefs.current = []
      rainDropsRef.current = []
    }
  }, [])

  useEffect(() => {
    function createRainDrop() {
      const rainDrop = document.createElement('div')
      rainDrop.classList.add('rain')
      rainDrop.dataset.generatedRain = 'true'
      rainDrop.style.left = `${Math.random() * 100}vw`
      rainDrop.style.animationDuration = `${Math.random() * 2 + 0.5}s`
      rainDrop.style.background =
        'linear-gradient(to bottom, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.25))'
      rainDrop.style.width = '1px'
      rainDrop.style.height = '120px'
      document.body.appendChild(rainDrop)
      rainDropsRef.current.push(rainDrop)

      return rainDrop
    }

    function createRainBatch() {
      const batch = Array.from({ length: rainBatchSize }, createRainDrop)
      const timeoutId = window.setTimeout(() => {
        batch.forEach((drop) => {
          drop.remove()
          rainDropsRef.current = rainDropsRef.current.filter((trackedDrop) => trackedDrop !== drop)
        })
        timeoutRefs.current = timeoutRefs.current.filter((trackedTimeout) => trackedTimeout !== timeoutId)
      }, rainFadeMs)

      timeoutRefs.current.push(timeoutId)
    }

    if (active) {
      intervalRef.current = window.setInterval(createRainBatch, rainSpeedMs)
    }

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [active])

  return <div className="rain" aria-hidden="true" />
}

export function WorkspaceScene({
  animationMode,
  backgroundUrl,
  children,
  isDriverActive = false,
  isFocusModeActive = false,
  isFocusModeIdle = false,
  themeMode,
}: WorkspaceSceneProps) {
  const workspaceClasses = [
    'mainWorkspace',
    `workspace--${animationMode}`,
    themeMode === 'live' ? 'workspace--live-theme' : '',
    isFocusModeActive ? 'focus-mode-active' : '',
    isFocusModeIdle ? 'focus-mode-idle' : '',
    isDriverActive ? 'driver-active driver-fade' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <main
      className={workspaceClasses}
      data-testid="workspace-root"
      style={{ '--workspace-bg': `url(${backgroundUrl})` } as CSSProperties}
    >
      <div className="workspace__image" />
      <div className="workspace__shade" />
      <SnowfCanvas active={animationMode === 'snow'} />
      <VueRain active={animationMode === 'rain'} />
      <div className="workspaceContainer container-fluid show">
        <div className="row mainRow">{children}</div>
      </div>
    </main>
  )
}
