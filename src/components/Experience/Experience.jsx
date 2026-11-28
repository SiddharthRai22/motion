import React, { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import directorPortraitImg from '../../assets/images/director_editorial_portrait_1795869861689.jpg'
import styles from './Experience.module.css'

gsap.registerPlugin(ScrollTrigger)

const MILESTONES = [
  {
    year: '2012',
    color: 'var(--clr-coral)',
    title: 'Founding in New York',
    detail:
      'Established as a boutique editorial and motion title practice crafting bespoke print monographs and kinetic film titles.',
  },
  {
    year: '2016',
    color: 'var(--clr-blue)',
    title: 'London & Real-Time WebGL Lab',
    detail:
      'Expanded into interactive spatial computing, uniting cinema camera language with custom browser-native GLSL shaders.',
  },
  {
    year: '2021',
    color: 'var(--clr-green)',
    title: 'Tokyo Atelier & Acoustic Design',
    detail:
      'Opened our Asia-Pacific direction studio in Minato City alongside Cannes Lions Gold and D&AD Yellow Pencil honors.',
  },
  {
    year: '2026',
    color: 'var(--clr-yellow)',
    title: 'Selected Annual Commissions',
    detail:
      'Operating worldwide across New York, London, Tokyo, and Paris — partnering with six visionary houses each year.',
  },
]

export default function Experience() {
  const sectionRef = useRef(null)
  const [activeYear, setActiveYear] = useState('2026')
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.expReveal}`, {
        y: 26,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className={styles.expSection}>
      <div className={styles.expInner}>
        {/* Left: Editorial Portrait */}
        <div className={`${styles.portraitCol} ${styles.expReveal}`}>
          <div className={styles.portraitFrame}>
            {!imgError ? (
              <img
                src={directorPortraitImg}
                alt="Elizabeth Vance, Principal and Creative Director, standing beside a sunlit studio window"
                className={styles.portraitImg}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className={styles.portraitFallback}>
                <span>Elizabeth Vance · Studio</span>
              </div>
            )}
          </div>
          <div className={styles.portraitCaption}>
            <span className={styles.captionName}>Elizabeth Vance</span>
            <span className={styles.captionRole}>Founder &amp; Principal Creative Director</span>
          </div>
        </div>

        {/* Right: Personal Narrative & Interactive Studio Milestones */}
        <div className={styles.storyCol}>
          <span className={`section-kicker ${styles.expReveal}`}>About &amp; Experience</span>

          <h2 className={`${styles.expTitle} ${styles.expReveal}`}>
            Twelve years directing <em className={styles.titleItalic}>motion, type,</em> and
            spatial craft.
          </h2>

          <p className={`${styles.expLead} ${styles.expReveal}`}>
            Before founding Studio, I spent a decade bridging architectural publication design and
            title-sequence cinematography. That dual training shapes everything we produce:
            patient composition paired with unmistakable kinetic momentum.
          </p>

          <blockquote className={`${styles.quoteBlock} ${styles.expReveal}`}>
            <p className={styles.quoteText}>
              “Great interactive work never shouts for attention — it invites the viewer closer
              through rhythm, material honesty, and human warmth.”
            </p>
          </blockquote>

          {/* Interactive Timeline Chapters */}
          <div className={styles.milestonesWrap}>
            <span className={styles.milestonesHeading}>Practice Milestones</span>
            <div className={styles.milestonesList}>
              {MILESTONES.map((item) => {
                const isOpen = activeYear === item.year
                return (
                  <div
                    key={item.year}
                    className={`${styles.milestoneItem} ${isOpen ? styles.milestoneActive : ''}`}
                  >
                    <button
                      type="button"
                      className={styles.milestoneTrigger}
                      onClick={() => setActiveYear(item.year)}
                      aria-expanded={isOpen}
                    >
                      <div className={styles.milestoneLeft}>
                        <span
                          className={styles.yearDot}
                          style={{ backgroundColor: item.color }}
                          aria-hidden="true"
                        />
                        <span className={`${styles.milestoneYear} tabular-nums`}>{item.year}</span>
                        <span className={styles.milestoneTitle}>{item.title}</span>
                      </div>
                      <span className={styles.milestoneToggle} aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <p className={styles.milestoneDetail}>{item.detail}</p>}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
