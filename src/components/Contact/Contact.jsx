import React, { useState } from 'react'
import { useMagnetic } from '../../hooks/useMagnetic'
import styles from './Contact.module.css'

const BUDGET_OPTIONS = [
  '$25k – $50k',
  '$50k – $100k',
  '$100k – $250k',
  '$250k+',
]

const SCOPE_TAGS = [
  'Spatial 3D & WebGL',
  'Brand Architecture',
  'Narrative Film',
  'Flagship Web Experience',
  'Generative Audio',
]

export default function Contact() {
  const submitRef = useMagnetic(0.18)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    budget: '$50k – $100k',
    selectedScopes: ['Spatial 3D & WebGL'],
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const toggleScope = (scope) => {
    setFormData((prev) => {
      const exists = prev.selectedScopes.includes(scope)
      if (exists && prev.selectedScopes.length === 1) return prev
      return {
        ...prev,
        selectedScopes: exists
          ? prev.selectedScopes.filter((s) => s !== scope)
          : [...prev.selectedScopes, scope],
      }
    })
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('commissions@studio.atelier')
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.contactWrapper}>
        {/* Left Pitch Column */}
        <div className={styles.pitchCol}>
          <span className="section-kicker">Commission Inquiry</span>

          <h2 className={styles.pitchTitle}>
            Let’s shape your next <em className={styles.coralText}>landmark piece.</em>
          </h2>

          <p className={styles.pitchBody}>
            We partner with founders, creative directors, and cultural teams ready to establish new
            benchmarks across film, spatial web, and brand identity.
          </p>

          <div className={styles.coordinatesList}>
            <div className={styles.coordItem}>
              <span className={styles.coordLabel}>Direct Commissions</span>
              <div className={styles.emailActionRow}>
                <a href="mailto:commissions@studio.atelier" className={styles.coordValue}>
                  commissions@studio.atelier
                </a>
                <button type="button" onClick={handleCopyEmail} className={styles.copyBtn}>
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className={styles.coordItem}>
              <span className={styles.coordLabel}>Studios</span>
              <span className={styles.coordStatic}>New York · London · Tokyo · Paris</span>
            </div>

            <div className={styles.coordItem}>
              <span className={styles.coordLabel}>Social &amp; Channels</span>
              <div className={styles.socialRow}>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialLink}
                >
                  Instagram ↗
                </a>
                <a
                  href="https://www.behance.net"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialLink}
                >
                  Behance ↗
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialLink}
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialLink}
                >
                  X ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Commission Form */}
        <div className={styles.formCol}>
          {isSubmitted ? (
            <div className={styles.successCard} role="status" aria-live="polite">
              <div className={styles.successIcon} aria-hidden="true">✓</div>
              <h3 className={styles.successHeading}>Commission Brief Received</h3>
              <p className={styles.successText}>
                Thank you, {formData.name || 'partner'}. Our directors have logged your{' '}
                <strong>{formData.budget}</strong> brief covering{' '}
                <strong>{formData.selectedScopes.join(', ')}</strong> and will reply to{' '}
                <strong>{formData.email}</strong> within 24 hours.
              </p>
              <button
                type="button"
                className={styles.resetBtn}
                onClick={() => setIsSubmitted(false)}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.commissionForm}>
              <div className={styles.fieldSection}>
                <span className={styles.sectionLabel}>Project Scope</span>
                <div className={styles.scopeGrid} role="group" aria-label="Select project disciplines">
                  {SCOPE_TAGS.map((scope) => {
                    const isSelected = formData.selectedScopes.includes(scope)
                    return (
                      <button
                        key={scope}
                        type="button"
                        aria-pressed={isSelected}
                        className={`${styles.scopeChip} ${isSelected ? styles.scopeChipActive : ''}`}
                        onClick={() => toggleScope(scope)}
                      >
                        {scope}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className={styles.fieldSection}>
                <span className={styles.sectionLabel}>Anticipated Investment</span>
                <div
                  className={styles.budgetGrid}
                  role="radiogroup"
                  aria-label="Anticipated investment"
                >
                  {BUDGET_OPTIONS.map((opt) => {
                    const isActive = formData.budget === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        className={`${styles.budgetChip} ${isActive ? styles.budgetChipActive : ''} tabular-nums`}
                        onClick={() => setFormData((p) => ({ ...p, budget: opt }))}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className={styles.inputRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="contact-name" className={styles.inputLabel}>
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Claire Moreau"
                    className={styles.textInput}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="contact-email" className={styles.inputLabel}>
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="claire@maison.com"
                    className={styles.textInput}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="contact-company" className={styles.inputLabel}>
                  Organization or Studio
                </label>
                <input
                  id="contact-company"
                  type="text"
                  placeholder="Maison or Organization Name"
                  className={styles.textInput}
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="contact-message" className={styles.inputLabel}>
                  Project Vision &amp; Timeline
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Share your launch window, creative goals, and key deliverables..."
                  className={styles.textArea}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button ref={submitRef} type="submit" className={styles.submitBtn}>
                <span>Send Commission Brief</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
