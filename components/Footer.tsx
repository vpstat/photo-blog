import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <p className={styles.copyright}>
                    &copy; {new Date().getFullYear()} Vivek Pathak. All rights reserved.
                </p>
                <div className={styles.links}>
                    <a href="#" className={styles.link}>Twitter</a>
                    <a href="#" className={styles.link}>Instagram</a>
                </div>
            </div>
        </footer>
    );
}
