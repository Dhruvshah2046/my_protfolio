"use client";

import { useState } from "react";
import styles from "./blog.module.css";

export default function ShareArticle({ url, title }) {
  const [status, setStatus] = useState("");
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied.");
    } catch {
      setStatus("Copy the address from your browser.");
    }
  }
  const linkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const email = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;
  return (
    <div className={styles.share} aria-label="Share article">
      <button type="button" className={styles.pill} onClick={copyLink}>Copy link</button>
      <a className={styles.pill} href={linkedIn} target="_blank" rel="noopener noreferrer">Share on LinkedIn</a>
      <a className={styles.pill} href={email}>Share by email</a>
      <span role="status" style={{ color: "#c4a4ff", fontSize: 14 }}>{status}</span>
    </div>
  );
}
