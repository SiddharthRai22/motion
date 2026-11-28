import React from 'react'
import styles from './Marquee.module.css'

const HONORS = [
  'AWWWARDS SITE OF THE YEAR NOMINEE',
  'CANNES LIONS GOLD — DIGITAL CRAFT',
  'FWA OF THE DAY × 14',
  'RED DOT BEST OF THE BEST 2024',
  'D&AD YELLOW PENCIL — SPATIAL WEB',
  'WEBBY WINNER — BEST VISUAL DESIGN',
]

export default function Marquee() {
  const repeated = [...HONORS, ...HONORS]

  return (
    <div className={styles.marqueeTrack}>
      <div className={styles.marqueeContent}>
        {repeated.map((honor, idx) => (
          <div key={idx} className={styles.honorItem}>
            <span className={styles.honorStar}>✦</span>
            <span className={styles.honorText}>{honor}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
