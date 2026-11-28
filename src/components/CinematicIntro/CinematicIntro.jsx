import React, { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './CinematicIntro.module.css'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 300
const FRAME_PREFIX = '/frames/ezgif-frame-'
const FRAME_EXT = '.jpg'
const SCROLL_DISTANCE = 5 // Viewport heights for the cinematic sequence

const padNumber = (n) => String(n).padStart(3, '0')
const getFrameSrc = (index) => `${FRAME_PREFIX}${padNumber(index + 1)}${FRAME_EXT}`

export default function CinematicIntro() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const imagesRef = useRef(new Array(TOTAL_FRAMES))

  const targetFrameRef = useRef(0)
  const drawnFrameRef = useRef(-1)
  const rafRef = useRef(null)
  const ctxRef = useRef(null)
  const dprRef = useRef(1)
  const dimsRef = useRef({ width: 0, height: 0 })

  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)

  // ── High Performance Canvas Drawing (No Blanking) ────────────────────────
  const drawFrame = useCallback((frameIdx) => {
    const ctx = ctxRef.current
    if (!ctx) return

    const clampedIdx = Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIdx))
    const img = imagesRef.current[clampedIdx]

    // Only draw if image is valid and decoded
    if (!img || !img.complete || img.naturalWidth === 0) return

    const { width, height } = dimsRef.current
    const dpr = dprRef.current
    const cw = width * dpr
    const ch = height * dpr
    const iw = img.naturalWidth
    const ih = img.naturalHeight

    if (!cw || !ch || !iw || !ih) return

    // Precise cover-fit calculation
    const scale = Math.max(cw / iw, ch / ih)
    const sw = iw * scale
    const sh = ih * scale
    const sx = (cw - sw) / 2
    const sy = (ch - sh) / 2

    // Draw directly over previous contents (zero black flicker)
    ctx.drawImage(img, sx, sy, sw, sh)
  }, [])

  // ── Responsive Resize Handler with DPR ────────────────────────────────────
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
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctxRef.current = ctx

    // Immediately re-render current frame after resize
    if (drawnFrameRef.current >= 0) {
      drawFrame(drawnFrameRef.current)
    } else {
      drawFrame(0)
    }
  }, [drawFrame])

  // ── Preload ALL 300 Frames with Controlled Concurrency ────────────────────
  useEffect(() => {
    let isCancelled = false
    handleResize()
    window.addEventListener('resize', handleResize, { passive: true })

    const images = new Array(TOTAL_FRAMES)
    imagesRef.current = images
    let loadedCount = 0

    // Load in concurrent batches to avoid saturating browser network sockets
    const BATCH_SIZE = 16
    let currentIndex = 0

    const loadNext = () => {
      if (isCancelled || currentIndex >= TOTAL_FRAMES) return

      const idx = currentIndex++
      const img = new Image()

      const onImageLoaded = () => {
        if (isCancelled) return
        loadedCount++
        const pct = Math.floor((loadedCount / TOTAL_FRAMES) * 100)
        setLoadingProgress(pct)

        // Draw frame 0 as soon as it is available
        if (idx === 0) {
          drawFrame(0)
        }

        if (loadedCount >= TOTAL_FRAMES) {
          setIsLoaded(true)
          drawFrame(0)
        } else {
          loadNext()
        }
      }

      img.onload = onImageLoaded
      img.onerror = () => {
        console.warn(`Frame ${idx + 1} failed to load, continuing...`)
        onImageLoaded()
      }
      img.src = getFrameSrc(idx)
      images[idx] = img
    }

    // Start initial batch
    for (let i = 0; i < BATCH_SIZE; i++) {
      loadNext()
    }

    return () => {
      isCancelled = true
      window.removeEventListener('resize', handleResize)
    }
  }, [handleResize, drawFrame])

  // ── Continuous Dedicated Render Loop (Guarantees zero dropped draws) ──────
  useEffect(() => {
    let animId

    const renderLoop = () => {
      if (targetFrameRef.current !== drawnFrameRef.current) {
        drawFrame(targetFrameRef.current)
        drawnFrameRef.current = targetFrameRef.current
      }
      animId = requestAnimationFrame(renderLoop)
    }

    animId = requestAnimationFrame(renderLoop)

    return () => {
      cancelAnimationFrame(animId)
    }
  }, [drawFrame])

  // ── GSAP ScrollTrigger Integration ────────────────────────────────────────
  useEffect(() => {
    if (!isLoaded || !containerRef.current) return

    const proxy = { frame: 0 }

    const tween = gsap.to(proxy, {
      frame: TOTAL_FRAMES - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: `+=${window.innerHeight * SCROLL_DISTANCE}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onUpdate: () => {
          const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(proxy.frame)))
          targetFrameRef.current = idx

          if (idx > 5 && !hasStarted) {
            setHasStarted(true)
          }
        },
        // Boundary guarantees — prevent black screen when leaving or re-entering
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
        onEnter: () => {
          targetFrameRef.current = 0
          drawFrame(0)
        },
      },
    })

    return () => {
      tween.kill()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === containerRef.current) {
          st.kill()
        }
      })
    }
  }, [isLoaded, drawFrame, hasStarted])

  return (
    <section ref={containerRef} className={styles.introContainer}>
      {/* Canvas */}
      <canvas ref={canvasRef} className={styles.canvas} />

      {/* Cinematic Vignette Overlay */}
      <div className={styles.vignette} />

      {/* Interactive Top HUD */}
      {isLoaded && (
        <div className={styles.hudTop}>
          <div className={styles.hudBadge}>
            <span className={styles.hudDot} />
            <span>CINEMATIC INTRO</span>
          </div>
          <div className={styles.hudFrameIndicator}>
            FRAME {padNumber(Math.max(1, targetFrameRef.current + 1))} / {TOTAL_FRAMES}
          </div>
        </div>
      )}

      {/* Scroll Down Prompt */}
      {isLoaded && !hasStarted && (
        <div className={styles.scrollPrompt}>
          <div className={styles.scrollMouse}>
            <div className={styles.scrollWheel} />
          </div>
          <span className={styles.scrollLabel}>SCROLL TO ENTER</span>
          <div className={styles.scrollLine} />
        </div>
      )}

      {/* Preloading Screen */}
      <div
        className={`${styles.loaderOverlay} ${isLoaded ? styles.loaderHidden : ''}`}
        aria-hidden={isLoaded}
      >
        <div className={styles.loaderContent}>
          <div className={styles.loaderEye}>CREATIVE PORTFOLIO EXPERIENCE</div>
          <h1 className={styles.loaderBrand}>STUDIO</h1>

          <div className={styles.loaderBarContainer}>
            <div
              className={styles.loaderBarFill}
              style={{ width: `${loadingProgress}%` }}
            />
          </div>

          <div className={styles.loaderStatus}>
            <span>PREPARING ASSETS</span>
            <span className={styles.loaderPercent}>{loadingProgress}%</span>
          </div>
        </div>
      </div>
    </section>
  )
}
