import Link from "next/link";
import styles from "./PortfolioUI.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroInner}>
        <div>
          <p className={styles.eyebrow}>Portfolio / Dhruv Shah</p>
          <h1 id="hero-title" className={styles.heroTitle}>Full-stack developer &amp; creative technologist.</h1>
          <p className={styles.heroText}>I build web applications, interactive 3D experiences and computer vision projects with a focus on clear design and practical engineering.</p>
          <div className={styles.actions}>
            <Link href="/#projects" className={styles.primary}>Explore my work</Link>
            <Link href="/#contact" className={styles.secondary}>Get in touch</Link>
          </div>
        </div>
        <aside className={styles.focusCard} aria-label="Core technologies">
          <p className={styles.eyebrow}>Core technologies</p>
          <p>Tools I use across product development and creative projects.</p>
          <div className={styles.tags}>
            {["Next.js", "React", "TypeScript", "Python", "Three.js"].map((tag) => <span key={tag} className={styles.tag}>{tag}</span>)}
          </div>
        </aside>
      </div>
    </section>
  );
}
