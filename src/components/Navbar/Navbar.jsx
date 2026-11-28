import React, { useEffect, useState } from 'react'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'SELECTED WORK', href: '#work' },
  { label: 'PHILOSOPHY', href: '#about' },
  { label: 'CAPABILITIES', href: '#services' },
  { label: 'INQUIRE', href: '#contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}>
      <div className={styles.navInner}>
        {/* Brand */}
        <a href="#hero" className={styles.brand}>
          <span className={styles.brandSymbol}>◈</span>
          <span className={styles.brandName}>STUDIO</span>
        </a>

        {/* Live Availability Status */}
        <div className={styles.statusPill}>
          <span className={styles.statusDot} />
          <span className={styles.statusText}>COMMISSIONS OPEN · 2025</span>
        </div>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <a href="#contact" className={styles.ctaButton}>
          <span>GET IN TOUCH</span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </a>

        {/* Mobile Hamburger Toggle */}
        <button
          className={`${styles.mobileToggle} ${mobileMenuOpen ? styles.mobileToggleActive : ''}`}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.mobileDrawerOpen : ''}`}>
        <div className={styles.mobileNavLinks}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={styles.mobileNavLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className={styles.mobileCta}
            onClick={() => setMobileMenuOpen(false)}
          >
            START A PROJECT ↗
          </a>
        </div>
      </div>
    </header>
  )
}
