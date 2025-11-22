import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <Link href="/" className={styles.logo}>
          Shiny Earendel
        </Link>
        <nav className={styles.nav}>
          <Link href="/" className={styles.link}>
            Feed
          </Link>
          <Link href="/blog" className={styles.link}>
            Blog
          </Link>
          <Link href="/create" className={styles.link}>
            Create
          </Link>
          <Link href="/about" className={styles.link}>
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
