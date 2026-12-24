"use client";

import { useState } from "react";
import styles from "./PortfolioUI.module.css";

const fields = [
  { name: "name", label: "Name", autoComplete: "name", max: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", max: 120 },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", max: 30 },
  { name: "budget", label: "Estimated budget", max: 60 },
];

export default function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Message could not be sent.");
      form.reset();
      setStatus("Message sent. Thank you for getting in touch.");
    } catch {
      setStatus("Message could not be sent. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  }
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Contact</p>
        <h2 className={styles.heading}>Let’s work together</h2>
        <p className={styles.muted}>Tell me about your project or opportunity.</p>
        <div className={styles.contactLayout}>
          <form className={styles.formGrid} onSubmit={submit}>
            {fields.map(({ name, label, type = "text", autoComplete, max }) => (
              <label key={name} className={styles.field}>
                {label}
                <input name={name} type={type} autoComplete={autoComplete} maxLength={max} required />
              </label>
            ))}
            <label className={`${styles.field} ${styles.full}`}>
              Project details
              <textarea name="project" maxLength={200} required />
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.trap} />
            <div className={styles.full}>
              <button className={styles.primary} type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"}</button>
              <p role="status" className={styles.muted} style={{ marginTop: 12 }}>{status}</p>
            </div>
          </form>
          <aside className={styles.focusCard}>
            <h3>Elsewhere</h3>
            <p><a href="mailto:dhruvshah0420@gmail.com">dhruvshah0420@gmail.com</a></p>
            <p><a href="https://github.com/Dhruvshah2046">GitHub</a></p>
            <p><a href="https://www.linkedin.com/in/dhruvshah-dev">LinkedIn</a></p>
          </aside>
        </div>
      </div>
    </section>
  );
}
