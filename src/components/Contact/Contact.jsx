import React, { useState } from 'react'
import styles from './Contact.module.css'

const BUDGET_OPTIONS = ['$25,000 – $50,000', '$50,000 – $100,000', '$100,000 – $250,000', '$250,000+']

const SCOPE_TAGS = [
  'Spatial 3D & WebGL',
  'Brand Architecture',
  'Narrative Film & Direction',
  'Flagship Web Experience',
  'Generative Audio & Sound',
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    budget: '$50,000 – $100,000',
    selectedScopes: ['Spatial 3D & WebGL'],
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const toggleScope = (scope) => {
    setFormData((prev) => {
      const exists = prev.selectedScopes.includes(scope)
      return {
        ...prev,
        selectedScopes: exists
          ? prev.selectedScopes.filter((s) => s !== scope)
          : [...prev.selectedScopes, scope],
      }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.contactWrapper}>
        {/* Left Side: Editorial Pitch & Direct Coordinates */}
        <div className={styles.pitchCol}>
          <div className="badge-gold">
            <span className="badge-dot" />
            <span>COMMISSION INQUIRY</span>
          </div>

          <h2 className={styles.pitchTitle}>
            LET'S ARCHITECT YOUR NEXT <span className={styles.goldText}>MONUMENT</span>
          </h2>

          <p className={styles.pitchBody}>
            We partner with discerning leaders and visionary teams ready to redefine their industry's digital benchmarks.
          </p>

          <div className={styles.coordinatesList}>
            <div className={styles.coordItem}>
              <span className={styles.coordLabel}>DIRECT COMMISSIONS</span>
              <a href="mailto:commissions@studio.atelier" className={styles.coordValue}>
                commissions@studio.atelier
              </a>
            </div>

            <div className={styles.coordItem}>
              <span className={styles.coordLabel}>GLOBAL ATELIER HUBS</span>
              <span className={styles.coordValue}>NEW YORK · LONDON · TOKYO</span>
            </div>

            <div className={styles.coordItem}>
              <span className={styles.coordLabel}>PRESS & SPEAKING</span>
              <a href="mailto:press@studio.atelier" className={styles.coordValue}>
                press@studio.atelier
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Commission Builder Form */}
        <div className={styles.formCol}>
          {isSubmitted ? (
            <div className={styles.successCard}>
              <div className={styles.successIcon}>✓</div>
              <h3 className={styles.successHeading}>INQUIRY TRANSMITTED</h3>
              <p className={styles.successText}>
                Our partners have received your project briefing. We review each commission carefully and will respond within 24 hours.
              </p>
              <button
                className={styles.resetBtn}
                onClick={() => setIsSubmitted(false)}
              >
                SUBMIT ANOTHER INQUIRY
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.commissionForm}>
              {/* Scope Multi-Select */}
              <div className={styles.fieldSection}>
                <label className={styles.sectionLabel}>PROJECT SCOPE</label>
                <div className={styles.scopeGrid}>
                  {SCOPE_TAGS.map((scope) => {
                    const isSelected = formData.selectedScopes.includes(scope)
                    return (
                      <button
                        key={scope}
                        type="button"
                        className={`${styles.scopeChip} ${isSelected ? styles.scopeChipActive : ''}`}
                        onClick={() => toggleScope(scope)}
                      >
                        {isSelected && <span className={styles.chipCheck}>✓</span>}
                        <span>{scope}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Budget Radios */}
              <div className={styles.fieldSection}>
                <label className={styles.sectionLabel}>ANTICIPATED INVESTMENT</label>
                <div className={styles.budgetGrid}>
                  {BUDGET_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`${styles.budgetChip} ${formData.budget === opt ? styles.budgetChipActive : ''}`}
                      onClick={() => setFormData((p) => ({ ...p, budget: opt }))}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inputs */}
              <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    className={styles.textInput}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.inputLabel}>EMAIL</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className={styles.textInput}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>ORGANIZATION / BRAND</label>
                <input
                  type="text"
                  placeholder="Company or Studio Name"
                  className={styles.textInput}
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>PROJECT VISION & OBJECTIVES</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Outline your vision, timeline, target deliverables, or challenges..."
                  className={styles.textArea}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                <span>TRANSMIT COMMISSION BRIEF</span>
                <span className={styles.submitArrow}>→</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
