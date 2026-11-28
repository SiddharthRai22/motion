import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        {/* Top Tier: Massive Brand Monolith */}
        <div className={styles.brandRow}>
          <span className={styles.brandGiant}>STUDIO</span>
          <button className={styles.backToTopBtn} onClick={scrollToTop}>
            <span>RETURN TO SUMMIT</span>
            <span className={styles.topArrow}>↑</span>
          </button>
        </div>

        {/* Middle Tier: Directory Grid */}
        <div className={styles.directoryGrid}>
          <div className={styles.dirCol}>
            <span className={styles.colHeader}>ATELIER DIRECTORY</span>
            <a href="#work" className={styles.dirLink}>Selected Work</a>
            <a href="#about" className={styles.dirLink}>Studio Manifesto</a>
            <a href="#services" className={styles.dirLink}>Capabilities</a>
            <a href="#contact" className={styles.dirLink}>Commission Inquiries</a>
          </div>

          <div className={styles.dirCol}>
            <span className={styles.colHeader}>GLOBAL HUBS</span>
            <span className={styles.dirText}>New York · 520 Broadway</span>
            <span className={styles.dirText}>London · 14 Berkeley St</span>
            <span className={styles.dirText}>Tokyo · Minato City</span>
            <span className={styles.dirText}>Paris · 8 Rue de la Paix</span>
          </div>

          <div className={styles.dirCol}>
            <span className={styles.colHeader}>SOCIAL ARCHIVES</span>
            <a href="#" className={styles.dirLink}>Instagram ↗</a>
            <a href="#" className={styles.dirLink}>Behance Atelier ↗</a>
            <a href="#" className={styles.dirLink}>X / Twitter ↗</a>
            <a href="#" className={styles.dirLink}>LinkedIn ↗</a>
          </div>

          <div className={styles.dirCol}>
            <span className={styles.colHeader}>SECURITY & INTEGRITY</span>
            <span className={styles.dirText}>Encrypted Transmissions</span>
            <span className={styles.dirText}>WCAG 2.1 AA Compliant</span>
            <span className={styles.dirText}>ISO/IEC 27001 Certified</span>
          </div>
        </div>

        {/* Bottom Tier: Legal & Attribution */}
        <div className={styles.bottomBar}>
          <div className={styles.legalLinks}>
            <span>© {new Date().getFullYear()} STUDIO ATELIER. ALL RIGHTS RESERVED.</span>
            <a href="#" className={styles.legalLink}>PRIVACY POLICY</a>
            <a href="#" className={styles.legalLink}>TERMS OF ENGAGEMENT</a>
          </div>

          <span className={styles.craftedBadge}>
            DESIGNED & CRAFTED WITH MATHEMATICAL PRECISION
          </span>
        </div>
      </div>
    </footer>
  )
}
