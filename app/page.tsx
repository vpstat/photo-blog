import { photos } from "@/lib/data";
import PhotoGrid from "@/components/PhotoGrid";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={`container ${styles.container}`}>
      <section className={styles.hero}>
        <h1 className={`${styles.title} glitter`}>Shiny Earendel</h1>
        <p className={styles.subtitle}>
          A timeless collection of memories, capturing the light of our little star as she grows.
        </p>
      </section>

      <PhotoGrid photos={photos} />
    </div>
  );
}

