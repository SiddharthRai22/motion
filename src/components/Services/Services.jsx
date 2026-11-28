import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Services.module.css'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    num: '01.',
    title: 'Spatial Architecture & 3D',
    accent: '#e14d3b',
    description:
      'Real-time three-dimensional worlds, procedural product showcases, and custom PBR shaders engineered for effortless browser exploration.',
    capabilities: ['Three.js & WebGPU', 'Custom GLSL Shaders', 'Interactive Showrooms'],
    glyph: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <polygon points="22,4 40,14 40,30 22,40 4,30 4,14" stroke="#e14d3b" strokeWidth="1.75" />
        <line x1="22" y1="4" x2="22" y2="22" stroke="#141413" strokeWidth="1.5" />
        <line x1="40" y1="14" x2="22" y2="22" stroke="#141413" strokeWidth="1.5" />
        <line x1="4" y1="14" x2="22" y2="22" stroke="#141413" strokeWidth="1.5" />
        <circle cx="22" cy="22" r="3" fill="#e14d3b" />
      </svg>
    ),
  },
  {
    num: '02.',
    title: 'Narrative Cinematography',
    accent: '#2b6cb0',
    description:
      'Launch films, motion identities, and scroll-choreographed visual storytelling crafted with director-level color grading and pacing.',
    capabilities: ['Campaign Film', 'Camera Choreography', 'Sound Direction'],
    glyph: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <circle cx="22" cy="22" r="17" stroke="#2b6cb0" strokeWidth="1.75" />
        <circle cx="22" cy="22" r="9" stroke="#141413" strokeWidth="1.5" />
        <circle cx="22" cy="22" r="3" fill="#2b6cb0" />
      </svg>
    ),
  },
  {
    num: '03.',
    title: 'High-Frequency Interfaces',
    accent: '#2e7d5b',
    description:
      'Responsive digital flagships and tactile design systems built for sub-second speed, accessible semantics, and silky kinetic feedback.',
    capabilities: ['Design Systems', 'Micro-Interactions', 'Frontend Architecture'],
    glyph: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect x="6" y="8" width="32" height="28" rx="3" stroke="#2e7d5b" strokeWidth="1.75" />
        <line x1="6" y1="16" x2="38" y2="16" stroke="#141413" strokeWidth="1.5" />
        <rect x="12" y="22" width="9" height="8" fill="#2e7d5b" />
        <line x1="25" y1="24" x2="33" y2="24" stroke="#141413" strokeWidth="1.5" />
        <line x1="25" y1="29" x2="31" y2="29" stroke="#141413" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    num: '04.',
    title: 'Strategic Brand Atelier',
    accent: '#d99b26',
    description:
      'Enduring visual identities, custom typography pairings, and cohesive art direction spanning editorial print, packaging, and web.',
    capabilities: ['Identity Systems', 'Editorial Direction', 'Brand Guidelines'],
    glyph: (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <path d="M22 5L38 35H6L22 5Z" stroke="#d99b26" strokeWidth="1.75" />
        <circle cx="22" cy="25" r="5" fill="#d99b26" />
      </svg>
    ),
  },
]

export default function Services() {
  const sectionRef = useRef(null)
  const [hoveredNum, setHoveredNum] = useState(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.serviceRow}`, {
        y: 24,
        duration: 0.75,
        stagger: 0.09,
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
    <section id="services" ref={sectionRef} className={styles.servicesSection}>
      <div className={styles.servicesInner}>
        <div className={styles.headerRow}>
          <div className={styles.headerLeft}>
            <span className="section-kicker">Services &amp; Craft</span>
            <h2 className={styles.sectionTitle}>
              Disciplines tuned for <em className={styles.titleItalic}>singular impact.</em>
            </h2>
          </div>
          <p className={styles.headerCopy}>
            From early conceptual direction to production WebGL shaders, our practice bridges
            artistic sensibility and engineering precision.
          </p>
        </div>

        <div className={styles.servicesTable}>
          {SERVICES.map((service) => {
            const isHovered = hoveredNum === service.num
            return (
              <div
                key={service.num}
                className={`${styles.serviceRow} ${isHovered ? styles.serviceRowActive : ''}`}
                onMouseEnter={() => setHoveredNum(service.num)}
                onMouseLeave={() => setHoveredNum(null)}
              >
                <div className={styles.rowLeft}>
                  <span
                    className={`${styles.serviceNum} tabular-nums`}
                    style={{ color: service.accent }}
                  >
                    {service.num}
                  </span>
                  <div className={styles.glyphWrap}>{service.glyph}</div>
                </div>

                <div className={styles.rowCenter}>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>
                </div>

                <div className={styles.rowRight}>
                  <span className={styles.capText}>{service.capabilities.join(' · ')}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
