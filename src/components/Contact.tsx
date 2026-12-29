import { useEffect, useState } from 'react'
import { contact } from '../data/profile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { externalProps } from '../lib/links'
import styles from './Contact.module.css'

const HOP_MS = 4000
const buttons = [contact.email, ...contact.links.map((link) => ({ ...link, ariaLabel: undefined }))]

export default function Contact() {
  // One button is filled at a time. The fill starts on the email button (so the prerendered page
  // matches), then hops to a random other one. Pointing at or focusing a button fills that one.
  const [filled, setFilled] = useState(0)
  const [held, setHeld] = useState(false)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion || held) return
    const id = window.setInterval(() => {
      setFilled(
        (now) => (now + 1 + Math.floor(Math.random() * (buttons.length - 1))) % buttons.length,
      )
    }, HOP_MS)
    return () => window.clearInterval(id)
  }, [reducedMotion, held])

  const hold = (i: number) => {
    setHeld(true)
    if (!reducedMotion) setFilled(i)
  }
  const release = () => setHeld(false)

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <p className="label label-accent">{contact.label}</p>
      <h2 id="contact-title" className={styles.title} data-redline="Contact · h2">
        {contact.headline.map((line) => (
          <span key={line} className={styles.line}>
            {line}{' '}
          </span>
        ))}
      </h2>
      <div className={styles.actions} onMouseLeave={release} onBlur={release}>
        {buttons.map((button, i) => (
          <a
            key={button.href}
            href={button.href}
            className={`btn ${i === filled ? 'btn-primary' : 'btn-ghost'} ${styles.btn}`}
            aria-label={button.ariaLabel}
            title={button.ariaLabel}
            onMouseEnter={() => hold(i)}
            onFocus={() => hold(i)}
            {...externalProps(button.href)}
          >
            {button.label}
          </a>
        ))}
      </div>
    </section>
  )
}
