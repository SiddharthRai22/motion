import React, { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import chronosImg from '../../assets/images/project_chronos_cream_1795869859498.jpg'
import aeonImg from '../../assets/images/project_aeon_pavilion_1795869860532.jpg'
import nocturneImg from '../../assets/images/project_nocturne_atelier_1795869860538.jpg'
import luminaImg from '../../assets/images/project_lumina_sound_1795869860574.jpg'
import styles from './Work.module.css'

gsap.registerPlugin(ScrollTrigger)

const CATEGORIES = [
  'All Productions',
  'Spatial & Motion',
  'Immersive Web',
  'Brand Architecture',
]

const PROJECTS = [
  {
    id: '01',
    category: 'Spatial & Motion',
    client: 'Vacheron & Co.',
    title: 'Chronos Virtual Atelier',
    deliverables: ['Real-Time 3D', 'Creative Direction', 'WebGL Experience'],
    tech: ['Three.js', 'GLSL Shaders', 'GSAP'],
    year: '2025',
    accent: '#d99b26',
    image: chronosImg,
    imageAlt: 'Macro photograph of a skeletonized brass and gold mechanical tourbillon movement resting on warm travertine stone',
    fallbackBg: '#e7dfd1',
    summary:
      'A bespoke high-horology spatial showroom allowing collectors to deconstruct and examine tourbillon complications down to the micron in real-time WebGL.',
    challenge:
      'Translate the tactile weight and micro-mechanical intricacy of hand-finished haute horlogerie into a zero-install browser experience without sacrificing physical lighting fidelity.',
    craft:
      'Custom physically based brass and sapphire shaders running at 60fps across desktop and tablet viewports, paired with synchronized macro camera choreography.',
    metrics: [
      { value: '60 fps', label: 'Real-time PBR inspection' },
      { value: '4.2 min', label: 'Avg. collector session dwell' },
      { value: '+185%', label: 'Private salon appointment requests' },
    ],
  },
  {
    id: '02',
    category: 'Immersive Web',
    client: 'Aeon Automotive',
    title: 'Aura Kinetic Platform',
    deliverables: ['Generative Web', 'Interactive Configurator', 'Sound Design'],
    tech: ['WebGL', 'WebAudio API', 'React'],
    year: '2025',
    accent: '#2e7d5b',
    image: aeonImg,
    imageAlt: 'Matte charcoal electric grand tourer coupe inside a sunlit concrete and limestone architectural pavilion',
    fallbackBg: '#dce3de',
    summary:
      'Global digital reveal platform for an electric grand tourer, pairing procedural airflow simulations with sub-second material configuration.',
    challenge:
      'Replace static gallery car configurators with an atmospheric launch stage capable of handling worldwide premiere traffic spikes instantaneously.',
    craft:
      'Hybrid ray-traced studio reflections pre-baked into adaptive environment maps alongside responsive WebAudio spatial telemetry.',
    metrics: [
      { value: '0.7s', label: 'First meaningful visual frame' },
      { value: '1.4M', label: 'Launch-week interactive sessions' },
      { value: '38%', label: 'Reservation configurator completion' },
    ],
  },
  {
    id: '03',
    category: 'Brand Architecture',
    client: 'Nocturne House',
    title: 'Syndicate 09 Editorial',
    deliverables: ['Identity System', 'Campaign Film', 'Spatial Typography'],
    tech: ['Cinema 4D', 'Variable Type', 'GSAP'],
    year: '2024',
    accent: '#e14d3b',
    image: nocturneImg,
    imageAlt: 'Sculptural dark tailored wool coat silhouette in a sunlit limestone museum hall with crimson gallery wall',
    fallbackBg: '#e8dcd9',
    summary:
      'Complete brand ecosystem and 4K campaign film for an avant-garde tailoring house, premiering across digital flagships in Milan, Tokyo, and New York.',
    challenge:
      'Unify runway film storytelling and garment craftsmanship into an editorial commerce archive that preserves photographic stillness.',
    craft:
      'Variable serif-to-grotesque typographic choreography synchronized to 24fps film cuts and tactile lookbook transitions.',
    metrics: [
      { value: '3 Cities', label: 'Simultaneous flagship premiere' },
      { value: '4K / 24p', label: 'Adaptive cinema streaming' },
      { value: '+210%', label: 'Lookbook-to-atelier inquiries' },
    ],
  },
  {
    id: '04',
    category: 'Spatial & Motion',
    client: 'Sonos Labs',
    title: 'Lumina Generative Sound',
    deliverables: ['Spatial Audio', 'Haptic UI', 'WebGL Shaders'],
    tech: ['WebAudio', 'Custom GLSL', 'WebGPU'],
    year: '2024',
    accent: '#2b6cb0',
    image: luminaImg,
    imageAlt: 'Minimalist acoustic monolith with brushed aluminum and sapphire-blue fluted glass fins in a sunlit plaster room',
    fallbackBg: '#dce2ea',
    summary:
      'An interactive acoustic sculpture experience translating real-time frequency harmonics into luminous fluted glass refractions.',
    challenge:
      'Visualize spatial room acoustics in a way that feels architectural and serene rather than clinical or noisy.',
    craft:
      'Custom GLSL refraction shaders driven by live FFT frequency bands with low-latency haptic feedback on touch devices.',
    metrics: [
      { value: '120 Hz', label: 'Shader waveform responsiveness' },
      { value: '14 Days', label: 'Milan Design Week installation' },
      { value: 'FWA', label: 'Site of the Day recognition' },
    ],
  },
]

export default function Work() {
  const sectionRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('All Productions')
  const [selectedProject, setSelectedProject] = useState(null)
  const [failedImages, setFailedImages] = useState({})

  const filteredProjects =
    activeCategory === 'All Productions'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  // GSAP Image Reveal Animation on scroll / filter switch
  useEffect(() => {
    if (!sectionRef.current) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray(`.${styles.mediaFrame}`).forEach((frame) => {
        gsap.from(frame, {
          scale: 0.96,
          y: 28,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: frame,
            start: 'top 84%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [activeCategory])

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null)
      } else if (e.key === 'ArrowRight') {
        const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id)
        setSelectedProject(PROJECTS[(idx + 1) % PROJECTS.length])
      } else if (e.key === 'ArrowLeft') {
        const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id)
        setSelectedProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length])
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  const handleStepProject = (direction) => {
    if (!selectedProject) return
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id)
    const nextIdx = (idx + direction + PROJECTS.length) % PROJECTS.length
    setSelectedProject(PROJECTS[nextIdx])
  }

  return (
    <section id="work" ref={sectionRef} className={styles.workSection}>
      <div className={styles.workInner}>
        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className="section-kicker">Selected Projects</span>
            <h2 className={styles.sectionTitle}>
              Flagship <em className={styles.titleItalic}>productions</em> crafted for culture &amp;
              commerce.
            </h2>
          </div>

          <div className={styles.filters} role="tablist" aria-label="Filter productions by category">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.filterBtn} ${isActive ? styles.filterBtnActive : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Asymmetrical Alternating Editorial Project Spreads */}
        <div className={styles.spreadsList}>
          {filteredProjects.map((project, index) => {
            const isReversed = index % 2 === 1
            const hasFailed = Boolean(failedImages[project.id])

            return (
              <article
                key={project.id}
                className={`${styles.projectSpread} ${isReversed ? styles.spreadReversed : ''}`}
              >
                {/* Large Image Frame */}
                <button
                  type="button"
                  className={styles.mediaFrame}
                  style={{ backgroundColor: project.fallbackBg }}
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                >
                  {!hasFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className={styles.spreadImage}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                    />
                  ) : (
                    <div className={styles.imageFallback}>
                      <span>{project.title}</span>
                    </div>
                  )}
                </button>

                {/* Editorial Specification Column */}
                <div className={styles.specCol}>
                  <div className={styles.specTop}>
                    <span
                      className={`${styles.projectNumber} tabular-nums`}
                      style={{ color: project.accent }}
                    >
                      {project.id}
                    </span>
                    <div className={styles.metaLine}>
                      <span>{project.client}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>
                  </div>

                  <h3 className={styles.projectTitle}>{project.title}</h3>

                  <p className={styles.projectSummary}>{project.summary}</p>

                  <div className={styles.techRow}>
                    <span className={styles.techLabel}>Craft &amp; Stack</span>
                    <span className={styles.techList}>
                      {[...project.deliverables, ...project.tech].join(' · ')}
                    </span>
                  </div>

                  <button
                    type="button"
                    className={styles.caseStudyBtn}
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>Explore Case Study</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Editorial Case Study Lightbox Modal */}
      {selectedProject && (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} case study`}
          onClick={() => setSelectedProject(null)}
        >
          <div className={styles.lightboxPanel} onClick={(e) => e.stopPropagation()}>
            <div className={styles.lightboxHeader}>
              <div className={styles.lightboxMeta}>
                <span>{selectedProject.client}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedProject.year}</span>
              </div>

              <button
                type="button"
                className={styles.lightboxClose}
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
              >
                ✕
              </button>
            </div>

            <div className={styles.lightboxBody}>
              <div
                className={styles.lightboxMedia}
                style={{ backgroundColor: selectedProject.fallbackBg }}
              >
                {!failedImages[selectedProject.id] ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    className={styles.lightboxImg}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className={styles.imageFallback}>
                    <span>{selectedProject.title}</span>
                  </div>
                )}
              </div>

              <div className={styles.lightboxContent}>
                <h3 className={styles.lightboxTitle}>{selectedProject.title}</h3>
                <p className={styles.lightboxLead}>{selectedProject.summary}</p>

                <div className={styles.lightboxColumns}>
                  <div className={styles.lightboxBlock}>
                    <h4 className={styles.blockHeading}>The Challenge</h4>
                    <p className={styles.blockCopy}>{selectedProject.challenge}</p>
                  </div>
                  <div className={styles.lightboxBlock}>
                    <h4 className={styles.blockHeading}>Technical Craft</h4>
                    <p className={styles.blockCopy}>{selectedProject.craft}</p>
                  </div>
                </div>

                <div className={styles.outcomeRow}>
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label} className={styles.outcomeItem}>
                      <span className={`${styles.outcomeValue} tabular-nums`}>{m.value}</span>
                      <span className={styles.outcomeLabel}>{m.label}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.lightboxFooter}>
                  <div className={styles.stepButtons}>
                    <button
                      type="button"
                      className={styles.stepBtn}
                      onClick={() => handleStepProject(-1)}
                    >
                      ← Previous
                    </button>
                    <button
                      type="button"
                      className={styles.stepBtn}
                      onClick={() => handleStepProject(1)}
                    >
                      Next →
                    </button>
                  </div>

                  <a
                    href="#contact"
                    className={styles.inquireProjectBtn}
                    onClick={() => setSelectedProject(null)}
                  >
                    Commission Similar Work
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
