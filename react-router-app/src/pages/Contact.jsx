import styles from './Contact.module.css'

function Contact() {
  return (
    <main className={styles.page}>

      <div className={styles.header}>
        <h1 className={styles.title}>Contact</h1>
        <p className={styles.sub}>Reach out — always happy to connect.</p>
      </div>

      <div className={styles.list}>
        <a href="mailto:simona@student.tamk.fi" className={styles.item}>
          <span className={styles.num}>01</span>
          <span className={styles.itemLabel}>Email</span>
          <span className={styles.itemValue}>simona@student.tamk.fi</span>
          <span className={styles.arrow}>↗</span>
        </a>

        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={styles.item}>
          <span className={styles.num}>02</span>
          <span className={styles.itemLabel}>LinkedIn</span>
          <span className={styles.itemValue}>https://www.linkedin.com/in/simona-khulova/</span>
          <span className={styles.arrow}>↗</span>
        </a>

        <a href="https://github.com" target="_blank" rel="noreferrer" className={styles.item}>
          <span className={styles.num}>03</span>
          <span className={styles.itemLabel}>GitHub</span>
          <span className={styles.itemValue}>https://github.com/simiiis6504</span>
          <span className={styles.arrow}>↗</span>
        </a>

        <div className={styles.item}>
          <span className={styles.num}>04</span>
          <span className={styles.itemLabel}>Location</span>
          <span className={styles.itemValue}>Slovakia · Tampere, Finland</span>
          <span className={styles.arrow}></span>
        </div>
      </div>

    </main>
  )
}

export default Contact