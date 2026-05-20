import styles from './Home.module.css'

function Home() {
  return (
    <main className={styles.page}>

      <div className={styles.topRow}>
        <span className={styles.tag}>Interactive Media · TAMK</span>
        <span className={styles.tag}>Slovakia → Finland</span>
      </div>

      <div className={styles.hero}>
        <h1 className={styles.name}>Simona</h1>
        <p className={styles.role}>Interactive Media Student</p>
        <p className={styles.desc}>
          Studying at TAMK in Tampere, Finland. Working in Customer Success at a SaaS company. Building a Chrome extension for my bachelor's thesis on dark patterns in e-commerce.
        </p>
        <div className={styles.stack}>
          <span>Customer Success</span>
          <span>Graphic Design</span>
          <span>IT & Technology</span>
        </div>
      </div>

    </main>
  )
}

export default Home