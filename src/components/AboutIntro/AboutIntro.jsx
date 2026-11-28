import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './AboutIntro.module.css'

gsap.registerPlugin(ScrollTrigger)

const PRINCIPLES = [
  {
    color: 'var(--clr-coral)',
    title: 'Editorial Restraint',
    copy: 'Every screen earns its ink. Whitespace and typographic proportion carry as much meaning as motion.',
  },
  {
    color: 'var(--clr-blue)',
    title: 'Spatial Pacing',
    copy: 'Choreographed camera paths, custom shaders, and tactile scroll physics engineered for 60–120fps clarity.',
  },
  {
    color: 'var(--clr-green)',
    title: 'Enduring Craft',
    copy: 'Systems designed to outlive seasonal trends — combining print-grade rigor with modern web standards.',
  },
]

export default function AboutIntro() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.introReveal}`, {
        y: 30,
        duration: 0.85,
        stagger: 0.1,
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
    <section id="introduction" ref={sectionRef} className={styles.introSection}>
      <div className={styles.introInner}>
        <div className={styles.topRow}>
          <span className={`section-kicker ${styles.introReveal}`}>Studio Introduction</span>
          <span className={`${styles.editionNote} ${styles.introReveal}`}>
            Est. 2012 · Independent Practice
          </span>
        </div>

        <h2 className={`${styles.statement} ${styles.introReveal}`}>
          We do not build disposable templates. We shape{' '}
          <em className={styles.statementItalic}>living monographs</em> where craft, movement, and
          clarity converge.
        </h2>

        <div className={styles.editorialSplit}>
          <div className={`${styles.narrativeCol} ${styles.introReveal}`}>
            <p className={styles.leadText}>
              Born between architectural publishing and kinetic film direction, Studio operates as a
              focused collective of directors, engineers, and type designers.
            </p>
            <p className={styles.bodyText}>
              We limit our studio to six flagship commissions annually. That discipline keeps our
              principals hands-on from the earliest typographic sketch through final shader tuning.
            </p>
          </div>

          <div className={styles.principlesCol}>
            {PRINCIPLES.map((item) => (
              <div key={item.title} className={`${styles.principleRow} ${styles.introReveal}`}>
                <span
                  className={styles.colorMarker}
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <div className={styles.principleBody}>
                  <h3 className={styles.principleTitle}>{item.title}</h3>
                  <p className={styles.principleCopy}>{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
