import React, { useEffect, useState } from 'react'
import styles from './Portfolio.module.css'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import Marquee from '../Marquee/Marquee'
import Work from '../Work/Work'
import About from '../About/About'
import Contact from '../Contact/Contact'
import Footer from '../Footer/Footer'

export default function Portfolio() {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div id="portfolio-root" className={styles.portfolioContainer}>
      {/* Ambient Mouse Spotlight Effect */}
      <div
        className={styles.ambientGlow}
        style={{
          transform: `translate3d(${cursorPos.x - 300}px, ${cursorPos.y - 300}px, 0)`,
        }}
      />

      <Navbar />
      <Hero />
      <Marquee />
      <Work />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}
