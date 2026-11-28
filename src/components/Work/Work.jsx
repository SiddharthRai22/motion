import React, { useState } from 'react'
import styles from './Work.module.css'

const CATEGORIES = ['ALL PRODUCTIONS', 'SPATIAL & MOTION', 'IMMERSIVE WEB', 'BRAND ARCHITECTURE']

const PROJECTS = [
  {
    id: '01',
    category: 'SPATIAL & MOTION',
    client: 'VACHERON & CO.',
    title: 'CHRONOS VIRTUAL ATELIER',
    deliverables: ['Real-Time 3D', 'Creative Direction', 'WebGL Experience'],
    year: '2024',
    accent: '#d4af37',
    gradient: 'linear-gradient(135deg, #1f1610 0%, #0d0a08 60%, #170d10 100%)',
    summary: 'A bespoke high-horology spatial showroom allowing collectors to deconstruct and examine tourbillon complications down to the micron in real-time WebGL.',
  },
  {
    id: '02',
    category: 'IMMERSIVE WEB',
    client: 'AEON AUTOMOTIVE',
    title: 'AURA KINETIC PLATFORM',
    deliverables: ['Generative Web', 'Interactive Configurator', 'Sound Design'],
    year: '2024',
    accent: '#4ade80',
    gradient: 'linear-gradient(135deg, #0d1a14 0%, #080f0c 60%, #0a171c 100%)',
    summary: 'Global digital reveal platform for the next-generation electric grand tourer, pairing procedural particle simulations with sub-second responsive configuration.',
  },
  {
    id: '03',
    category: 'BRAND ARCHITECTURE',
    client: 'NOCTURNE STUDIO',
    title: 'SYNDICATE 09 EDITORIAL',
    deliverables: ['Identity System', 'Campaign Film', 'Spatial Typography'],
    year: '2023',
    accent: '#f43f5e',
    gradient: 'linear-gradient(135deg, #240d14 0%, #100609 60%, #1c0a1a 100%)',
    summary: 'Complete brand ecosystem and 4K cinematic narrative for an avant-garde apparel house, premiering across digital flagships in Milan, Tokyo, and New York.',
  },
  {
    id: '04',
    category: 'SPATIAL & MOTION',
    client: 'SONOS LABS',
    title: 'LUMINA GENERATIVE SOUND',
    deliverables: ['Spatial Audio', 'Haptic UI', 'WebGL Shaders'],
    year: '2023',
    accent: '#60a5fa',
    gradient: 'linear-gradient(135deg, #0d1527 0%, #070a14 60%, #150d24 100%)',
    summary: 'An interactive acoustic experience translating real-time microphone input into fluid chromatic waveforms and three-dimensional sound environments.',
  },
]

export default function Work() {
  const [activeCategory, setActiveCategory] = useState('ALL PRODUCTIONS')

  const filteredProjects =
    activeCategory === 'ALL PRODUCTIONS'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  return (
    <section id="work" className={styles.workSection}>
      {/* Section Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className="badge-gold">
            <span className="badge-dot" />
            <span>CURATED REPERTORY</span>
          </div>
          <h2 className={styles.sectionTitle}>
            ICONIC <span className={styles.goldTitle}>CREATIONS</span>
          </h2>
        </div>

        {/* Filter Pills */}
        <div className={styles.filters}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterBtnActive : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className={styles.grid}>
        {filteredProjects.map((project) => (
          <article key={project.id} className={styles.card}>
            {/* Visual Thumbnail Frame */}
            <div
              className={styles.visualContainer}
              style={{ background: project.gradient }}
            >
              <div
                className={styles.radialGlow}
                style={{
                  background: `radial-gradient(circle at 70% 30%, ${project.accent}25 0%, transparent 70%)`,
                }}
              />

              {/* Watermark Index */}
              <span className={styles.cardWatermark}>{project.id}</span>

              {/* Top Meta */}
              <div className={styles.cardTopMeta}>
                <span className={styles.clientLabel}>{project.client}</span>
                <span className={styles.yearLabel}>{project.year}</span>
              </div>

              {/* Center Holographic Title Preview */}
              <div className={styles.hologramWrap}>
                <span className={styles.hologramCategory}>{project.category}</span>
                <h3 className={styles.hologramTitle}>{project.title}</h3>
              </div>

              {/* Hover Trigger Overlay */}
              <div className={styles.hoverOverlay}>
                <span className={styles.hoverButton}>
                  <span>EXPLORE PRODUCTION</span>
                  <span className={styles.hoverArrow}>↗</span>
                </span>
              </div>
            </div>

            {/* Project Details Bottom Bar */}
            <div className={styles.cardInfo}>
              <div className={styles.infoTop}>
                <h4 className={styles.projectHeading}>{project.title}</h4>
                <div className={styles.tagGroup}>
                  {project.deliverables.map((d) => (
                    <span key={d} className={styles.deliverableTag}>
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <p className={styles.projectSummary}>{project.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
