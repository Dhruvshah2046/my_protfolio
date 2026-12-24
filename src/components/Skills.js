import styles from "./PortfolioUI.module.css";

const groups = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Framer Motion", "Three.js"] },
  { title: "Backend", items: ["Node.js", "PostgreSQL", "MongoDB", "REST"] },
  { title: "Design", items: ["Figma", "Design Systems"] },
  { title: "Tools", items: ["Git", "Vercel", "Docker", "CI/CD"] },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>My stack</p>
        <h2 className={styles.heading}>Tools &amp; technologies</h2>
        <p className={styles.muted}>The technologies I use to design, build and ship projects.</p>
        <div className={styles.skillGrid}>
          {groups.map((group) => (
            <div key={group.title} className={styles.skillCard}>
              <h3>{group.title}</h3>
              <div className={styles.tags}>{group.items.map((item) => <span key={item} className={styles.tag}>{item}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
