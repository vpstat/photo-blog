import styles from './page.module.css';

export default function AboutPage() {
    return (
        <div className={`container ${styles.container}`}>
            <h1 className={styles.title}>About Shiny Earendel</h1>
            <div className={styles.content}>
                <p>
                    "Earendel" means "Morning Star" or "Ray of Light," and that is exactly what she is to us. This space is dedicated to capturing the fleeting moments of her childhood—the laughter, the discoveries, and the quiet wonder of growing up.
                </p>
                <p>
                    Here, we freeze time, preserving the sparkle in her eyes and the joy in her steps. Each photo is a memory, a chapter in the beautiful story of her life as she shines brighter with every passing day.
                </p>
                <p>
                    Welcome to our cherished collection of moments, a love letter to our daughter written in light and shadow.
                </p>
            </div>
        </div>
    );
}
