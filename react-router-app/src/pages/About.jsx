import styles from './About.module.css'

function About() {
  return (
    <main className={styles.page}>

      <div className={styles.header}>
        <h1 className={styles.title}>About</h1>
      </div>

      <div className={styles.body}>

        <div className={styles.bio}>
          <p>
            I'm Simona, an Interactive Media student at TAMK in Tampere, Finland,
            originally from Slovakia.
          </p>
          <p>
            My bachelor's thesis examines FOMO-inducing dark patterns on e-commerce
            platforms, framed within the humane design movement. I'm building a Chrome
            extension that identifies and neutralises these patterns on Temu.
          </p>
          <p>
            Outside of screens I strength train, run, walk a lot, spend time with family.
          </p>
        </div>

        <div className={styles.details}>
          <div className={styles.row}>
            <span className={styles.label}>Based in</span>
            <span>Slovakia / Tampere</span>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>University</span>
            <span>TAMK</span>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>Program</span>
            <span>Interactive Media</span>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>Languages</span>
            <span>Slovak, Czech, English, Spanish</span>
          </div>
        </div>

      </div>
    </main>
  )
}

export default About