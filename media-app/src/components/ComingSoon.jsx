import styles from './ComingSoon.module.css';

const MAIN_SITE_URL = process.env.NEXT_PUBLIC_MAIN_SITE_URL || 'https://www.scalomatrix.com';

export default function ComingSoon({ name }) {
  return (
    <div className={styles.page}>
      <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap" precedence="default" />

      <header className={styles.header}>
        <a href={MAIN_SITE_URL} className={styles.brand}>
          <img src="/icon.png" alt="scaloMATRIX logo" width={34} height={34} className={styles.logo} />
          <span><span className={styles.accent}>scalo</span>MATRIX</span>
        </a>
      </header>

      <main className={styles.main}>
        <p className={styles.tag}>Coming soon</p>
        <h1 className={styles.title}>
          scaloMATRIX {name} <span className={styles.accent}>is coming soon</span>
        </h1>
        <p className={styles.about}>
          scaloMATRIX is a Shopify website design, development and CRO agency in India. We build
          high-converting Shopify stores and growth systems that help D2C brands sell more.
        </p>
        <a href={MAIN_SITE_URL} className={styles.button}>
          Visit scalomatrix.com <span aria-hidden="true">→</span>
        </a>
      </main>

      <footer className={styles.footer}>scaloMATRIX is a brand of Kraffic Enterprises.</footer>
    </div>
  );
}
