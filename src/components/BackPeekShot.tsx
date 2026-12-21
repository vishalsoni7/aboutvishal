import { backpeekShot as shot } from '../data/projects'
import styles from './BackPeekShot.module.css'

// BackPeek is a Mac app, so instead of a live demo it gets an annotated drawing: a screenshot of
// the library with numbered callouts, keyed to the list under it. The photos in it are samples.
export default function BackPeekShot() {
  return (
    <figure className={styles.panel}>
      <div className={styles.head}>
        <span>{shot.header}</span>
        <span className={styles.sample}>{shot.sample}</span>
      </div>
      <div className={styles.frame}>
        <img
          className={styles.image}
          src={shot.src}
          width={shot.width}
          height={shot.height}
          alt={shot.alt}
          loading="lazy"
          decoding="async"
        />
        {shot.callouts.map((c, i) => (
          <span
            key={c.text}
            className={styles.marker}
            style={{ left: `${c.x}%`, top: `${c.y}%` }}
            aria-hidden="true"
          >
            {i + 1}
          </span>
        ))}
      </div>
      <ol className={styles.key}>
        {shot.callouts.map((c, i) => (
          <li key={c.text}>
            <span className={styles.num} aria-hidden="true">
              {i + 1}
            </span>
            {c.text}
          </li>
        ))}
      </ol>
      <figcaption className={styles.caption}>{shot.caption}</figcaption>
    </figure>
  )
}
