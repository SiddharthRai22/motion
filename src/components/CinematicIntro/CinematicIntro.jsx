import React, { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './CinematicIntro.module.css'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 300
const FRAME_PREFIX = '/frames/ezgif-frame-'
const FRAME_EXT = '.jpg'
const SCROLL_DISTANCE = 4.2 // Viewport heights for smooth scrubbed sequence

const padNumber = (n) => String(n).padStart(3, '0')
const getFrameSrc = (index) => `${FRAME_PREFIX}${padNumber(index + 1)}${FRAME_EXT}`

export default function CinematicIntro() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const imagesRef = useRef(new Array(TOTAL_FRAMES))
  const progressBarRef = useRef(null)

  const targetFrameRef = useRef(0)
  const drawnFrameRef = useRef(-1)
  const hasStartedRef = useRef(false)
  const ctxRef = useRef(null)
  const dprRef = useRef(1)
  const dimsRef = useRef({ width: 0, height: 0 })

  const [isFirstFrameReady, setIsFirstFrameReady] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)

  // Find nearest decoded frame if user scrubs ahead of background download
  const findBestAvailableFrame = useCallback((desiredIdx) => {
    const images = imagesRef.current
    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, desiredIdx))
    const exact = images[clamped]
    if (exact && exact.complete && exact.naturalWidth > 0) return exact

    for (let offset = 1; offset <= 24; offset++) {
      const prev = images[clamped - offset]
      if (prev && prev.complete && prev.naturalWidth > 0) return prev
      const next = images[clamped + offset]
      if (next && next.complete && next.naturalWidth > 0) return next
    }
    return images[0]
  }, [])

  // High-performance canvas drawing without black flicker
  const drawFrame = useCallback(
    (frameIdx) => {
      const ctx = ctxRef.current
      if (!ctx) return

      const img = findBestAvailableFrame(frameIdx)
      if (!img || !img.complete || img.naturalWidth === 0) return

      const { width, height } = dimsRef.current
      const dpr = dprRef.current
      const cw = width * dpr
      const ch = height * dpr
      const iw = img.naturalWidth
      const ih = img.naturalHeight

      if (!cw || !ch || !iw || !ih) return

      const scale = Math.max(cw / iw, ch / ih)
      const sw = iw * scale
      const sh = ih * scale
      const sx = (cw - sw) / 2
      const sy = (ch - sh) / 2

      ctx.drawImage(img, sx, sy, sw, sh)
    },
    [findBestAvailableFrame]
  )

  // Responsive resize handler with DPR scaling
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    dprRef.current = dpr

    const w = window.innerWidth
    const h = window.innerHeight
    dimsRef.current = { width: w, height: h }

    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`

    const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: false })
    if (!ctx) return
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctxRef.current = ctx

    drawFrame(drawnFrameRef.current >= 0 ? drawnFrameRef.current : 0)
  }, [drawFrame])

  // Stream frames: unlock immediately on Frame 0, load remainder in background
  useEffect(() => {
    let isCancelled = false
    handleResize()
    window.addEventListener('resize', handleResize, { passive: true })

    const images = new Array(TOTAL_FRAMES)
    imagesRef.current = images
    let loadedCount = 0

    // Safety unlock so slow networks never stall the entrance
    const safetyTimer = setTimeout(() => {
      if (!isCancelled) setIsFirstFrameReady(true)
    }, 1200)

    const BATCH_SIZE = 12
    let currentIndex = 0

    const loadNext = () => {
      if (isCancelled || currentIndex >= TOTAL_FRAMES) return

      const idx = currentIndex++
      const img = new Image()

      const onDone = () => {
        if (isCancelled) return
        loadedCount++
        setLoadingProgress(Math.floor((loadedCount / TOTAL_FRAMES) * 100))

        if (idx === 0) {
          clearTimeout(safetyTimer)
          drawFrame(0)
          drawnFrameRef.current = 0
          setIsFirstFrameReady(true)
        }

        if (loadedCount < TOTAL_FRAMES) {
          loadNext()
        }
      }

      img.onload = onDone
      img.onerror = onDone
      img.src = getFrameSrc(idx)
      images[idx] = img
    }

    // Prioritize Frame 0 first, then batch remaining frames
    loadNext()
    for (let i = 1; i < BATCH_SIZE; i++) {
      loadNext()
    }

    return () => {
      isCancelled = true
      clearTimeout(safetyTimer)
      window.removeEventListener('resize', handleResize)
    }
  }, [handleResize, drawFrame])

  // Dedicated 60fps render & HUD update loop (zero React state thrash)
  useEffect(() => {
    let animId

    const renderLoop = () => {
      const target = targetFrameRef.current
      if (target !== drawnFrameRef.current) {
        drawFrame(target)
        drawnFrameRef.current = target

        if (progressBarRef.current) {
          const pct = (target / (TOTAL_FRAMES - 1)) * 100
          progressBarRef.current.style.transform = `scaleX(${pct / 100})`
        }
      }
      animId = requestAnimationFrame(renderLoop)
    }

    animId = requestAnimationFrame(renderLoop)
    return () => cancelAnimationFrame(animId)
  }, [drawFrame])

  // GSAP ScrollTrigger — never depends on `hasStarted` so it never resets mid-scroll
  useEffect(() => {
    if (!isFirstFrameReady || !containerRef.current) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const proxy = { frame: 0 }

    const tween = gsap.to(proxy, {
      frame: TOTAL_FRAMES - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * SCROLL_DISTANCE}`,
        pin: true,
        scrub: 0.45,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: () => {
          const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(proxy.frame)))
          targetFrameRef.current = idx

          if (idx > 4 && !hasStartedRef.current) {
            hasStartedRef.current = true
            setHasStarted(true)
          } else if (idx <= 2 && hasStartedRef.current) {
            hasStartedRef.current = false
            setHasStarted(false)
          }
        },
        onLeave: () => {
          targetFrameRef.current = TOTAL_FRAMES - 1
          drawFrame(TOTAL_FRAMES - 1)
        },
        onLeaveBack: () => {
          targetFrameRef.current = 0
          drawFrame(0)
        },
        onEnterBack: () => {
          targetFrameRef.current = TOTAL_FRAMES - 1
          drawFrame(TOTAL_FRAMES - 1)
        },
      },
    })

    ScrollTrigger.refresh()

    return () => {
      tween.kill()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === containerRef.current) {
          st.kill()
        }
      })
    }
  }, [isFirstFrameReady, drawFrame])

  return (
    <section
      ref={containerRef}
      className={styles.introContainer}
      aria-label="Interactive motion reel introduction"
    >
      <canvas ref={canvasRef} className={styles.canvas} />

      {/* Measured contrast scrim for bottom scroll prompt */}
      <div className={styles.bottomScrim} aria-hidden="true" />

      {/* Scroll Prompt (fades gracefully once scrubbing begins) */}
      <div
        className={`${styles.scrollPrompt} ${hasStarted ? styles.scrollPromptHidden : ''}`}
        aria-hidden={hasStarted}
      >
        <span className={styles.scrollLabel}>SCROLL</span>
        <div className={styles.scrollLine} />
      </div>

      {/* Bottom Scrub Progress Track */}
      <div className={styles.scrubTrack} aria-hidden="true">
        <div ref={progressBarRef} className={styles.scrubFill} />
      </div>

      {/* Brief Initial Frame-0 Veil */}
      <div
        className={`${styles.loaderOverlay} ${isFirstFrameReady ? styles.loaderHidden : ''}`}
        aria-hidden={isFirstFrameReady}
      >
        <div className={styles.loaderContent}>
          <span className={styles.loaderEye}>Creative Direction &amp; Motion</span>
          <h1 className={styles.loaderBrand}>STUDIO</h1>
          <div className={styles.loaderBarContainer}>
            <div
              className={styles.loaderBarFill}
              style={{ width: `${Math.max(12, loadingProgress)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
