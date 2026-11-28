import React, { useState, useEffect } from 'react'
import { useMagnetic } from '../../hooks/useMagnetic'
import styles from './Footer.module.css'

const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective January 2026',
    paragraphs: [
      'Studio Atelier collects only the project briefing details you voluntarily submit through our commission form or direct electronic correspondence.',
      'Submitted commission materials, architectural specifications, and contact coordinates are kept strictly confidential and are never shared with third-party data brokers or marketing networks.',
      'To request deletion or amendment of any submitted brief, write to commissions@studio.atelier.',
    ],
  },
  terms: {
    title: 'Terms of Engagement',
    updated: 'Effective January 2026',
    paragraphs: [
      'All creative direction, 3D shaders, campaign films, and bespoke web architecture showcased on this site remain the intellectual property of Studio Atelier and respective commissioning partners.',
      'New studio commissions operate on milestone-based statements of work with dedicated director oversight and bounded annual intake.',
    ],
  },
  channels: {
    title: 'Press & Studio Channels',
    updated: 'Direct Access',
    paragraphs: [
      'Press & Monograph Requests: press@studio.atelier',
      'New Commission Inquiries: commissions@studio.atelier',
      'Studios: 520 Broadway (New York) · 14 Berkeley St (London) · Minato City (Tokyo) · 8 Rue de la Paix (Paris).',
    ],
  },
}

export default function Footer() {
  const [activeDoc, setActiveDoc] = useState(null)
  const topBtnRef = useMagnetic(0.2)

  useEffect(() => {
    if (!activeDoc) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveDoc(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeDoc])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        {/* Top Row: Large Editorial Brand & Magnetic Return Action */}
        <div className={styles.brandRow}>
          <span className={styles.brandGiant}>
            STUDIO<span className={styles.brandDot} aria-hidden="true">.</span>
          </span>
          <button
            ref={topBtnRef}
            type="button"
            className={styles.backToTopBtn}
            onClick={scrollToTop}
          >
            <span>Back to Top</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>

        {/* Organized 4-Column Directory */}
        <div className={styles.directoryGrid}>
          <div className={styles.dirCol}>
            <span className={styles.colHeader}>Navigation</span>
            <a href="#work" className={styles.dirLink}>Selected Work</a>
            <a href="#introduction" className={styles.dirLink}>Introduction</a>
            <a href="#services" className={styles.dirLink}>Services</a>
            <a href="#experience" className={styles.dirLink}>About &amp; Experience</a>
            <a href="#contact" className={styles.dirLink}>Contact</a>
          </div>

          <div className={styles.dirCol}>
            <span className={styles.colHeader}>Studios</span>
            <span className={styles.dirText}>New York · 520 Broadway</span>
            <span className={styles.dirText}>London · 14 Berkeley St</span>
            <span className={styles.dirText}>Tokyo · Minato City</span>
            <span className={styles.dirText}>Paris · 8 Rue de la Paix</span>
          </div>

          <div className={styles.dirCol}>
            <span className={styles.colHeader}>Channels</span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className={styles.dirLink}
            >
              Instagram ↗
            </a>
            <a
              href="https://www.behance.net"
              target="_blank"
              rel="noreferrer"
              className={styles.dirLink}
            >
              Behance ↗
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className={styles.dirLink}
            >
              LinkedIn ↗
            </a>
            <button
              type="button"
              className={styles.dirBtn}
              onClick={() => setActiveDoc('channels')}
            >
              Press Kit &amp; Coordinates
            </button>
          </div>

          <div className={styles.dirCol}>
            <span className={styles.colHeader}>Direct</span>
            <a href="mailto:commissions@studio.atelier" className={styles.dirLink}>
              commissions@studio.atelier
            </a>
            <a href="mailto:press@studio.atelier" className={styles.dirLink}>
              press@studio.atelier
            </a>
            <span className={styles.dirText}>Six Commissions Annually</span>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className={styles.bottomBar}>
          <span className={styles.copyright}>
            © {new Date().getFullYear()} Studio Atelier. All rights reserved.
          </span>

          <div className={styles.legalLinks}>
            <button
              type="button"
              className={styles.legalBtn}
              onClick={() => setActiveDoc('privacy')}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className={styles.legalBtn}
              onClick={() => setActiveDoc('terms')}
            >
              Terms of Engagement
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Info Modal */}
      {activeDoc && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={LEGAL_DOCS[activeDoc].title}
          onClick={() => setActiveDoc(null)}
        >
          <div className={styles.modalPanel} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <h3 className={styles.modalTitle}>{LEGAL_DOCS[activeDoc].title}</h3>
                <p className={styles.modalSub}>{LEGAL_DOCS[activeDoc].updated}</p>
              </div>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setActiveDoc(null)}
                aria-label="Close dialog"
              >
                ✕
              </button>
            </div>
            <div className={styles.modalBody}>
              {LEGAL_DOCS[activeDoc].paragraphs.map((p, i) => (
                <p key={i} className={styles.modalPara}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}
