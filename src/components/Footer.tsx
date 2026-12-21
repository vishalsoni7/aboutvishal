import { footer, footerNote } from '../data/profile'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} data-redline="Footer">
      {footer.map((cell) => (
        <span key={cell} className={styles.cell}>
          {cell}
        </span>
      ))}
      <p className={styles.note}>
        <span className={styles.chip}>
          {footerNote.text}
          <span className={styles.paw}>{footerNote.paw}</span>
          <span className={styles.heart}>{footerNote.heart}</span>
        </span>
      </p>
    </footer>
  )
}
