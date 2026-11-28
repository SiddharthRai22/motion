import React from 'react'
import styles from './Marquee.module.css'

const HONORS = [
  'Awwwards Site of the Year Nominee',
  'Cannes Lions Gold — Digital Craft',
  'FWA of the Day × 14',
  'Red Dot Best of the Best',
  'D&AD Yellow Pencil — Spatial Web',
  'Webby Winner — Visual Design',
]

export default function Marquee() {
  const repeated = [...HONORS, ...HONORS]

  return (
    <div className={styles.marqueeTrack} aria-label="Selected studio honors">
      <div className={styles.marqueeContent}>
        {repeated.map((honor, idx) => (
          <div key={idx} className={styles.honorItem}>
            <span className={styles.honorSep} aria-hidden="true">·</span>
            <span className={styles.honorText}>{honor}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
