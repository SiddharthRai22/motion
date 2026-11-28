import React, { useEffect, useState, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import heroArtworkImg from '../../assets/images/editorial_hero_artwork_1795869859277.jpg'
import { useMagnetic } from '../../hooks/useMagnetic'
import styles from './Hero.module.css'

gsap.registerPlugin(ScrollTrigger)

const REEL_TOTAL_FRAMES = 300
const padFrame = (n) => String(n).padStart(3, '0')

export default function Hero() {
  const sectionRef = useRef(null)
  const artworkParallaxRef = useRef(null)
  const primaryBtnRef = useMagnetic(0.22)
  const secondaryBtnRef = useMagnetic(0.18)

  const [timeState, setTimeState] = useState({
    nyc: '12:00:00',
    ldn: '17:00:00',
    tyo: '02:00:00',
  })
  const [imgError, setImgError] = useState(false)
  const [reelOpen, setReelOpen] = useState(false)
  const [reelFrame, setReelFrame] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)
  const timerRef = useRef(null)

  // Live Studio World Clocks
  useEffect(() => {
    const updateTimes = () => {
      const now = new Date()
      const format = (tz) =>
        now.toLocaleTimeString('en-US', {
          timeZone: tz,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })

      setTimeState({
        nyc: format('America/New_York'),
        ldn: format('Europe/London'),
        tyo: format('Asia/Tokyo'),
      })
    }

    updateTimes()
    const interval = setInterval(updateTimes, 1000)
    return () => clearInterval(interval)
  }, [])

  // Subtle GSAP Entrance & Artwork Parallax (compositor-only, zero-latency text)
  useEffect(() => {
    if (!sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.heroStagger}`, {
        y: 26,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      if (artworkParallaxRef.current) {
        gsap.to(artworkParallaxRef.current, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Showreel Modal Keyboard & Playback
  useEffect(() => {
    if (!reelOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setReelOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [reelOpen])

  useEffect(() => {
    if (!reelOpen || !isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current)
      return
    }
    timerRef.current = setInterval(() => {
      setReelFrame((prev) => (prev >= REEL_TOTAL_FRAMES ? 1 : prev + 1))
    }, 45)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [reelOpen, isPlaying])

  const handleReplayScrollIntro = () => {
    setReelOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section id="hero" ref={sectionRef} className={styles.heroSection}>
      <div className={styles.heroContainer}>
        {/* Split-Screen Editorial Hero */}
        <div className={styles.heroSplit}>
          {/* Left Column: Oversized Typographic Hierarchy */}
          <div className={styles.heroLeft}>
            <span className={`section-kicker ${styles.heroStagger}`}>
              Creative Direction &amp; Motion Atelier
            </span>

            <h1 className={`${styles.heroTitle} ${styles.heroStagger}`}>
              We make <em className={styles.displayItalic}>visual stories</em> that move culture.
            </h1>

            <p className={`${styles.heroSubtitle} ${styles.heroStagger}`}>
              An independent creative studio uniting film direction, spatial computation, and
              editorial web craft for visionary cultural houses and modern brands.
            </p>

            <div className={`${styles.actionGroup} ${styles.heroStagger}`}>
              <a ref={primaryBtnRef} href="#work" className={styles.primaryBtn}>
                <span>Explore Selected Work</span>
                <span aria-hidden="true">↓</span>
              </a>
              <button
                ref={secondaryBtnRef}
                type="button"
                className={styles.secondaryBtn}
                onClick={() => {
                  setReelFrame(1)
                  setIsPlaying(true)
                  setReelOpen(true)
                }}
              >
                <span className={styles.playTriangle} aria-hidden="true">▶</span>
                <span>Watch 2026 Reel</span>
              </button>
            </div>
          </div>

          {/* Right Column: Bespoke Art-Directed Illustration Plate */}
          <div className={`${styles.heroRight} ${styles.heroStagger}`}>
            <button
              type="button"
              className={styles.artworkCard}
              onClick={() => {
                setReelFrame(1)
                setIsPlaying(true)
                setReelOpen(true)
              }}
              aria-label="Open Studio 2026 Motion Showreel"
            >
              <div className={styles.artworkMediaWrap}>
                {!imgError ? (
                  <img
                    ref={artworkParallaxRef}
                    src={heroArtworkImg}
                    alt="Art-directed geometric editorial collage with coral aperture, cerulean waves, and architectural arches"
                    className={styles.artworkImage}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className={styles.artworkFallback}>
                    <span>Studio 2026 Anthology</span>
                  </div>
                )}
              </div>

              <div className={styles.artworkCaptionBar}>
                <div className={styles.captionMeta}>
                  <span className={styles.captionTitle}>2026 Motion Anthology</span>
                  <span className={styles.captionSub}>Film · Spatial Web · Brand Craft</span>
                </div>
                <span className={styles.captionAction}>Preview Reel ↗</span>
              </div>
            </button>
          </div>
        </div>

        {/* Full-Width Proof & Studio Clocks Strip */}
        <div className={styles.heroFooter}>
          <div className={styles.worldClocks} aria-label="Studio office local times">
            <div className={styles.clockItem}>
              <span className={styles.clockCity}>New York</span>
              <span className={`${styles.clockTime} tabular-nums`}>{timeState.nyc}</span>
            </div>
            <div className={styles.clockDivider} aria-hidden="true" />
            <div className={styles.clockItem}>
              <span className={styles.clockCity}>London</span>
              <span className={`${styles.clockTime} tabular-nums`}>{timeState.ldn}</span>
            </div>
            <div className={styles.clockDivider} aria-hidden="true" />
            <div className={styles.clockItem}>
              <span className={styles.clockCity}>Tokyo</span>
              <span className={`${styles.clockTime} tabular-nums`}>{timeState.tyo}</span>
            </div>
          </div>

          <div className={styles.metricsGroup}>
            <div className={styles.metric}>
              <span className={`${styles.metricNumber} tabular-nums`}>12+</span>
              <span className={styles.metricLabel}>Years in Practice</span>
            </div>
            <div className={styles.metric}>
              <span className={`${styles.metricNumber} tabular-nums`}>240+</span>
              <span className={styles.metricLabel}>Productions Shipped</span>
            </div>
            <div className={styles.metric}>
              <span className={`${styles.metricNumber} tabular-nums`}>40+</span>
              <span className={styles.metricLabel}>International Honors</span>
            </div>
          </div>
        </div>
      </div>

      {/* Showreel Preview Modal */}
      {reelOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Studio 2026 Motion Anthology"
          onClick={() => setReelOpen(false)}
        >
          <div className={styles.modalPanel} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <h2 className={styles.modalTitle}>Studio 2026 Motion Anthology</h2>
                <p className={styles.modalSub}>
                  300-Frame Interactive Sequence · Frame {padFrame(reelFrame)} of {REEL_TOTAL_FRAMES}
                </p>
              </div>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setReelOpen(false)}
                aria-label="Close showreel preview"
              >
                ✕
              </button>
            </div>

            <div className={styles.modalViewport}>
              <img
                src={`/frames/ezgif-frame-${padFrame(reelFrame)}.jpg`}
                alt={`Studio motion reel frame ${reelFrame}`}
                className={styles.modalFrameImg}
                referrerPolicy="no-referrer"
              />
            </div>

            <div className={styles.modalControls}>
              <button
                type="button"
                className={styles.controlBtn}
                onClick={() => setIsPlaying((p) => !p)}
              >
                {isPlaying ? 'Pause' : 'Play'}
              </button>

              <input
                type="range"
                min={1}
                max={REEL_TOTAL_FRAMES}
                value={reelFrame}
                onChange={(e) => {
                  setIsPlaying(false)
                  setReelFrame(Number(e.target.value))
                }}
                aria-label="Scrub showreel frame"
                className={styles.scrubber}
              />

              <button
                type="button"
                className={styles.replayScrollBtn}
                onClick={handleReplayScrollIntro}
              >
                Replay Scroll Intro ↑
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
