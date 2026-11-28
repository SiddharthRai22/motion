import React, { useEffect, useState, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Hero.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const containerRef = useRef(null)
  const [timeState, setTimeState] = useState({
    nyc: '',
    ldn: '',
    tyo: '',
  })

  // Live World Clocks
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

  // Smooth Entry Animation on scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${styles.revealLine}`,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" ref={containerRef} className={styles.heroSection}>
      {/* Background Cinematic Atmosphere */}
      <div className={styles.ambientBurgundy} />
      <div className={styles.ambientGold} />

      <div className={styles.heroContent}>
        {/* Eyebrow */}
        <div className={styles.revealLine}>
          <div className="badge-gold">
            <span className="badge-dot" />
            <span>DISRUPTIVE DIGITAL ARCHITECTURE</span>
          </div>
        </div>

        {/* Hero Title */}
        <div className={styles.titleWrap}>
          <h1 className={styles.heroTitle}>
            <span className={styles.revealLine}>
              <span className={styles.displaySerif}>Where</span> CINEMATIC MOTION
            </span>
            <span className={styles.revealLine}>
              BECOMES <em className={styles.accentGold}>DIGITAL REALITY</em>
            </span>
          </h1>
        </div>

        {/* Subtitle & Value Proposition */}
        <div className={styles.revealLine}>
          <p className={styles.heroSubtitle}>
            A premier creative atelier operating at the nexus of film, spatial computation,
            and cutting-edge web technologies. We architect high-impact digital experiences
            for industry-defining brands worldwide.
          </p>
        </div>

        {/* Action Group */}
        <div className={`${styles.revealLine} ${styles.actionGroup}`}>
          <a href="#work" className={styles.primaryBtn}>
            <span>EXPLORE SELECTED WORK</span>
            <span className={styles.btnArrow}>↓</span>
          </a>
          <a href="#about" className={styles.secondaryBtn}>
            <span>OUR METHODOLOGY</span>
            <span className={styles.btnArrow}>→</span>
          </a>
        </div>
      </div>

      {/* Hero Bottom Bar: Live World Clocks & Metrics */}
      <div className={styles.heroFooter}>
        {/* World Clocks */}
        <div className={styles.worldClocks}>
          <div className={styles.clockItem}>
            <span className={styles.clockCity}>NEW YORK</span>
            <span className={styles.clockTime}>{timeState.nyc || '12:00:00'}</span>
          </div>
          <div className={styles.clockDivider} />
          <div className={styles.clockItem}>
            <span className={styles.clockCity}>LONDON</span>
            <span className={styles.clockTime}>{timeState.ldn || '17:00:00'}</span>
          </div>
          <div className={styles.clockDivider} />
          <div className={styles.clockItem}>
            <span className={styles.clockCity}>TOKYO</span>
            <span className={styles.clockTime}>{timeState.tyo || '02:00:00'}</span>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.metricsGroup}>
          <div className={styles.metric}>
            <span className={styles.metricNumber}>12+</span>
            <span className={styles.metricLabel}>YEARS OF EXCELLENCE</span>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricNumber}>240+</span>
            <span className={styles.metricLabel}>PRODUCTIONS LAUNCHED</span>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricNumber}>40+</span>
            <span className={styles.metricLabel}>INTERNATIONAL AWARDS</span>
          </div>
        </div>
      </div>
    </section>
  )
}
