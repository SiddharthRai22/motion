import React, { useEffect, useState } from 'react'
import { useMagnetic } from '../../hooks/useMagnetic'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Introduction', href: '#introduction' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const ctaRef = useMagnetic(0.2)

  useEffect(() => {
    const checkVisibility = () => {
      const portfolioRoot = document.getElementById('portfolio-root')
      if (!portfolioRoot) {
        setIsVisible(window.scrollY > 100)
        return
      }
      const rect = portfolioRoot.getBoundingClientRect()
      setIsVisible(rect.top <= 110)
    }

    checkVisibility()
    window.addEventListener('scroll', checkVisibility, { passive: true })
    window.addEventListener('resize', checkVisibility, { passive: true })
    return () => {
      window.removeEventListener('scroll', checkVisibility)
      window.removeEventListener('resize', checkVisibility)
    }
  }, [])

  return (
    <header
      className={`${styles.header} ${isVisible ? styles.headerVisible : styles.headerHidden}`}
      aria-hidden={!isVisible}
    >
      <div className={styles.navInner}>
        {/* Left: Brand Wordmark */}
        <a href="#hero" className={styles.brand}>
          STUDIO<span className={styles.brandDot} aria-hidden="true">.</span>
        </a>

        {/* Right: Navigation Links + Premium Contact CTA */}
        <div className={styles.rightCluster}>
          <nav className={styles.desktopNav} aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className={styles.navLink}>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <a ref={ctaRef} href="#contact" className={styles.ctaButton}>
            Start a Project
          </a>

          <button
            type="button"
            className={`${styles.mobileToggle} ${mobileMenuOpen ? styles.mobileToggleActive : ''}`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.mobileDrawerOpen : ''}`}>
        <nav className={styles.mobileNavLinks} aria-label="Mobile navigation">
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
            Start a Project
          </a>
        </nav>
      </div>
    </header>
  )
}
