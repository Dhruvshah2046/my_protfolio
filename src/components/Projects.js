"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import styles from "./PortfolioUI.module.css";

export default function Projects() {
  const [extra, setExtra] = useState([]);
  useEffect(() => {
    let active = true;
    fetch("/api/projects").then((res) => res.ok ? res.json() : null).then((data) => {
      if (active && Array.isArray(data?.projects)) setExtra(data.projects);
    }).catch(() => {});
    return () => { active = false; };
  }, []);
  const additions = extra.map((item) => ({
    title: item.title || "Project",
    img: item.img || "/images/sync-cover.png",
    overview: item.overview || "",
    tech: Array.isArray(item.tech) ? item.tech : [],
    demoUrl: item.demo_url,
  }));
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Selected work</p>
        <h2 className={styles.heading}>Projects</h2>
        <p className={styles.muted}>Explore the applications, experiments and case studies behind my work.</p>
        <div className={styles.projectGrid}>
          {[...projects, ...additions].map((project, index) => (
            <article className={styles.projectCard} key={project.slug || `${project.title}-${index}`}>
              <img className={styles.projectImage} src={project.img} alt={project.title.replace(/\n/g, " ") + " cover"} loading="lazy" decoding="async" width="640" height="400" />
              <div className={styles.projectBody}>
                <h3>{project.title.replace(/\n/g, " ")}</h3>
                <p className={styles.muted}>{project.overview || project.briefSections?.[0]?.body}</p>
                <div className={styles.tags}>{project.tech.slice(0, 4).map((tag) => <span className={styles.tag} key={tag}>{tag}</span>)}</div>
                <div className={styles.actions}>
                  {project.slug && <Link className={styles.primary} href={`/projects/${project.slug}`}>Case study</Link>}
                  {project.demoUrl && <a className={styles.secondary} href={project.demoUrl} target="_blank" rel="noopener noreferrer">Open project ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
