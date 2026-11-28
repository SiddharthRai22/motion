import React from 'react'
import styles from './Portfolio.module.css'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import AboutIntro from '../AboutIntro/AboutIntro'
import Marquee from '../Marquee/Marquee'
import Work from '../Work/Work'
import Services from '../Services/Services'
import Experience from '../Experience/Experience'
import Contact from '../Contact/Contact'
import Footer from '../Footer/Footer'

export default function Portfolio() {
  return (
    <main id="portfolio-root" className={styles.portfolioContainer}>
      <Navbar />
      <Hero />
      <AboutIntro />
      <Marquee />
      <Work />
      <Services />
      <Experience />
      <Contact />
      <Footer />
    </main>
  )
}
