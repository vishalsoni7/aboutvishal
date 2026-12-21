import type { CSSProperties } from 'react'
import { caseStudyCopy as copy, type CaseStudy as Study } from '../data/projects'
import styles from './CaseStudy.module.css'

// The longer write-up on a project's own page: problem, flow, decisions, hard parts, more
// screenshots, status and what's next. Every part is numbered like a sheet in a drawing set.
export default function CaseStudy({ id, study }: { id: string; study: Study }) {
  const parts = [
    { key: 'problem', title: copy.problem },
    { key: 'steps', title: copy.steps },
    { key: 'decisions', title: copy.decisions },
    { key: 'challenges', title: copy.challenges },
    { key: 'gallery', title: copy.gallery },
    { key: 'facts', title: copy.facts },
    { key: 'next', title: copy.next },
  ] as const

  const body = (key: (typeof parts)[number]['key']) => {
    switch (key) {
      case 'problem':
        return (
          <div className={styles.prose}>
            {study.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        )
      case 'steps':
        return (
          <ol className={styles.flow} style={{ '--steps': study.steps?.length } as CSSProperties}>
            {study.steps?.map((s, i) => (
              <li key={s.title} className={styles.step}>
                <span className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        )
      case 'decisions':
      case 'challenges':
        return (
          <ul className={styles.cards}>
            {study[key]?.map((c) => (
              <li key={c.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        )
      case 'gallery':
        return (
          <>
            <div className={styles.gallery}>
              {study.gallery?.map((g) => (
                <figure key={g.src} className={styles.shot}>
                  <img
                    src={g.src}
                    width={g.width}
                    height={g.height}
                    alt={g.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{g.caption}</figcaption>
                </figure>
              ))}
            </div>
            {study.galleryNote && <p className={styles.note}>{study.galleryNote}</p>}
          </>
        )
      case 'facts':
        return (
          <dl className={styles.facts}>
            {study.facts?.map((f) => (
              <div key={f.label} className={styles.fact}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )
      case 'next':
        return (
          <ul className={styles.next}>
            {study.next?.map((n) => (
              <li key={n}>
                <span aria-hidden="true">[ ]</span> {n}
              </li>
            ))}
          </ul>
        )
    }
  }

  return (
    <div className={styles.study}>
      {parts
        .filter((p) => (study[p.key]?.length ?? 0) > 0)
        .map((p, i) => (
          <section key={p.key} className={styles.part} aria-labelledby={`${id}-${p.key}`}>
            <h2 id={`${id}-${p.key}`} className={`label ${styles.head}`}>
              <span className={styles.num}>§ {String(i + 1).padStart(2, '0')}</span> {p.title}
            </h2>
            <div className={styles.body}>{body(p.key)}</div>
          </section>
        ))}
    </div>
  )
}
