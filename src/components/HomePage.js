import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import styles from "@/components/PortfolioUI.module.css";

export default function HomePage({ blogSection }) {
  return (
    <main>
      <Hero />
      <Projects />
      <section id="about" className={styles.section}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>About me</p>
          <h2 className={styles.heading}>Dhruv Shah</h2>
          <div className={styles.aboutLayout}>
            <p className={styles.aboutLead}>I’m a full-stack developer and creative technologist working across web applications, interactive 3D and computer vision.</p>
            <div className={styles.focusCard}>
              <h3>What I work on</h3>
              <p>My projects include Epic Eats, a food delivery platform, Sync, a collaborative project management app, and Trafix, an edge AI traffic management project.</p>
              <p>I also build creative web experiences with Three.js and computer vision tools with Python.</p>
            </div>
          </div>
        </div>
      </section>
      <Skills />
      {blogSection}
      <Contact />
      <Footer />
    </main>
  );
}
