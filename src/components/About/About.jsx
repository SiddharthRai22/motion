import React from 'react'
import styles from './About.module.css'

const PILLARS = [
  {
    num: '01',
    title: 'SPATIAL ARCHITECTURE & 3D',
    description:
      'We construct bespoke real-time three-dimensional environments, utilizing procedural geometry, custom PBR shaders, and physical lighting to blur the boundary between virtuality and physical reality.',
    tags: ['Real-Time WebGL', 'Three.js / WebGPU', 'Unreal Engine', 'Houdini Pipelines'],
  },
  {
    num: '02',
    title: 'NARRATIVE CINEMATOGRAPHY',
    description:
      'Every interaction tells a story. We write, direct, and produce full cinematic films, commercial trailers, and interactive camera choreography tailored for next-generation web browsers.',
    tags: ['Cinematic Direction', 'Color Grading', 'Sound Architecture', 'Camera Choreography'],
  },
  {
    num: '03',
    title: 'HIGH-FREQUENCY INTERFACES',
    description:
      'Zero-lag, 120fps responsive digital products designed with obsessive mathematical rigor. Micro-interactions and spring physics engineered to deliver physical tactile delight on every gesture.',
    tags: ['Design Systems', 'Micro-Interactions', 'Native Performance', 'Accessibility'],
  },
  {
    num: '04',
    title: 'STRATEGIC BRAND ATELIER',
    description:
      'We sculpt enduring brand identities for visionary tech, luxury, and cultural icons. Comprehensive visual universes that scale seamlessly from digital billboards to mobile viewports.',
    tags: ['Brand Identity', 'Custom Typography', 'Brand Guidelines', 'Packaging Systems'],
  },
]

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      {/* Manifesto Headline */}
      <div className={styles.manifestoWrap}>
        <div className="badge-gold">
          <span className="badge-dot" />
          <span>MANIFESTO & PHILOSOPHY</span>
        </div>
        <h2 className={styles.manifestoHeading}>
          "WE DO NOT BUILD WEBSITES. WE ARCHITECT DIGITAL SANCTUARIES WHERE STORIES BECOME <span className={styles.italicGold}>IMMORTAL</span>."
        </h2>
      </div>

      {/* Narrative Split */}
      <div className={styles.narrativeGrid}>
        <div className={styles.leftCol}>
          <h3 className={styles.colTitle}>THE ATELIER ETHOS</h3>
          <p className={styles.leadPara}>
            Established in 2012, Studio was forged on an uncompromising belief: digital craft should carry the same permanence, sensory reverence, and emotional gravity as haute couture or physical architecture.
          </p>
          <p className={styles.bodyPara}>
            Today, our multi-disciplinary collective spans digital architects, film directors, creative technologists, and sound composers. We intentionally restrict our intake to six commissions annually, ensuring every partner receives our undivided obsessive craftsmanship.
          </p>

          <div className={styles.quoteBlock}>
            <p className={styles.quoteText}>
              "True luxury in the digital age is not complexity — it is intentionality, frictionless kinetic grace, and absolute visual transcendence."
            </p>
            <span className={styles.quoteAuthor}>— ELIZABETH VANCE, PRINCIPAL & CREATIVE DIRECTOR</span>
          </div>
        </div>

        {/* Pillars / Services Grid */}
        <div className={styles.rightCol} id="services">
          <div className={styles.pillarsList}>
            {PILLARS.map((pillar) => (
              <div key={pillar.num} className={styles.pillarCard}>
                <div className={styles.pillarHeader}>
                  <span className={styles.pillarNum}>{pillar.num}</span>
                  <h4 className={styles.pillarTitle}>{pillar.title}</h4>
                </div>
                <p className={styles.pillarDesc}>{pillar.description}</p>
                <div className={styles.pillarTags}>
                  {pillar.tags.map((tag) => (
                    <span key={tag} className={styles.pillarTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
