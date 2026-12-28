"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const socials = [
  { name: "LinkedIn", handle: "in/dhruv-shah", href: "https://www.linkedin.com/in/dhruvshah-dev" },
  { name: "GitHub", handle: "github/Dhruv Shah", href: "https://github.com/Dhruvshah2046" },
  { name: "Instagram", handle: "@dhruv.creates", href: "#" },
  { name: "Email", handle: "dhruvshah0420@gmail.com", href: "mailto:dhruvshah0420@gmail.com" },
];

const steps = [
  {
    prompt: (data, set) => (
      <span>
        Hi, my name is{" "}
        <InlineInput
          placeholder="your name"
          value={data.name}
          onChange={(v) => set({ ...data, name: v })}
        />
        , my email is{" "}
        <InlineInput
          type="email"
          placeholder="your@email.com"
          maxLength={120}
          value={data.email}
          onChange={(v) => set({ ...data, email: v })}
        />
        {" "}and my contact number is{" "}
        <InlineInput
          type="tel"
          placeholder="+91 98765 43210"
          maxLength={30}
          value={data.phone}
          onChange={(v) => set({ ...data, phone: v })}
        />
      </span>
    ),
  },
  {
    prompt: (data, set) => (
      <span>
        I&apos;m looking for help with{" "}
        <InlineInput
          placeholder="what you're dealing with"
          maxLength={200}
          value={data.project}
          onChange={(v) => set({ ...data, project: v })}
        />
        {" "}and my budget is around{" "}
        <InlineInput
          placeholder="$5k–$15k"
          maxLength={60}
          value={data.budget}
          onChange={(v) => set({ ...data, budget: v })}
        />
      </span>
    ),
  },
];

function InlineInput({ placeholder, value, onChange, type = "text", maxLength = 100 }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      maxLength={maxLength}
      onChange={(e) => onChange(e.target.value)}
      style={{
        background: "transparent",
        border: "none",
        borderBottom: "1.5px solid rgba(255,255,255,0.2)",
        outline: "none",
        color: "white",
        fontFamily: "inherit",
        fontWeight: "inherit",
        fontSize: "inherit",
        letterSpacing: "inherit",
        padding: "0 6px 4px",
        width: `min(100%, ${Math.max(placeholder.length + 2, 12)}ch)`,
        maxWidth: "100%",
        boxSizing: "border-box",
        transition: "border-color 0.3s ease",
      }}
      onFocus={(e) => (e.currentTarget.style.borderColor = "#14b8a6")}
      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)")}
    />
  );
}

export default function Contact() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", project: "", budget: "", website: "" });
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const canNext = step === 0
    ? formData.name.trim() && formData.email.trim() && formData.phone.trim() && !isSubmitting
    : formData.project.trim() && formData.budget.trim() && !isSubmitting;

  const handleNext = async () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setIsSubmitting(true);
      setSubmitStatus(null);
      
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          setSent(true);
          setSubmitStatus("success");
        } else {
          const data = await response.json().catch(() => ({}));
          setSubmitStatus("error");
          alert(data.error || "Something went wrong. Please try again.");
        }
      } catch (error) {
        setSubmitStatus("error");
        alert("Failed to send message. Please check your connection.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        padding: "140px 48px 160px",
        overflow: "hidden",
      }}
    >
      {/* Rail — hidden on mobile via CSS class */}
      <div className="section-rail" style={{
        position: "absolute", left: "24px", top: 0, bottom: 0, width: "1px",
        background: "linear-gradient(transparent, rgba(255,255,255,0.06) 20%, rgba(255,255,255,0.06) 80%, transparent)",
      }} />
      <div className="section-rail" style={{
        position: "absolute", left: "20px", top: "140px", width: "9px", height: "9px",
        background: "#087f78", borderRadius: "50%", boxShadow: "0 0 16px #14b8a6",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "11px", letterSpacing: "0.2em",
            textTransform: "uppercase", color: "#14b8a6", marginBottom: "48px",
          }}
        >
          04 — Contact
        </motion.div>

        <div className="contact-grid">
          {/* Left — "Mad Libs" form */}
          <div>
            {!sent ? (
              <>
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }}
                />
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 800,
                    fontSize: "clamp(28px, 4.5vw, 68px)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.04em",
                    color: "white",
                    marginBottom: "60px",
                  }}
                >
                  {steps[step].prompt(formData, setFormData)}
                </motion.div>

                <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
                  <button
                    onClick={handleNext}
                    disabled={!canNext || isSubmitting}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "11px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "white",
                      background: canNext ? "#14b8a6" : "rgba(255,255,255,0.06)",
                      border: "none",
                      padding: "14px 32px",
                      borderRadius: "100px",
                      cursor: canNext && !isSubmitting ? "pointer" : "not-allowed",
                      opacity: canNext && !isSubmitting ? 1 : 0.5,
                      transition: "background 0.3s ease, opacity 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
                      boxShadow: canNext && !isSubmitting ? "0 12px 35px -8px rgba(20,184,166,0.55)" : "none",
                    }}
                    onMouseEnter={(e) => canNext && !isSubmitting && (e.currentTarget.style.transform = "translateY(-2px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                  >
                    {isSubmitting ? "Sending..." : step === steps.length - 1 ? "Send Message" : "Continue"}
                    <ArrowRight size={14} />
                  </button>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px", letterSpacing: "0.25em",
                    color: "rgba(255,255,255,0.2)", textTransform: "uppercase",
                  }}>
                    Step {step + 1} / {steps.length}
                  </span>
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <p style={{
                  fontFamily: "'Newsreader', serif",
                  fontStyle: "italic",
                  fontWeight: 300,
                  fontSize: "clamp(60px, 10vw, 120px)",
                  color: "#14b8a6",
                  letterSpacing: "-0.03em",
                  lineHeight: 0.95,
                  marginBottom: "32px",
                }}>
                  Sent.
                </p>
                <p style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "22px",
                  color: "rgba(255,255,255,0.45)",
                  fontWeight: 400,
                }}>
                  I'll be in touch within 24 hours.
                </p>
              </motion.div>
            )}
          </div>

          {/* Right — Social links */}
          <div style={{ paddingTop: "8px" }}>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "9px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
              marginBottom: "32px",
            }}>
              Find me
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {socials.map(({ name, handle, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                    color: "rgba(255,255,255,0.45)",
                    textDecoration: "none",
                    transition: "all 0.3s cubic-bezier(0.23, 1, 0.32, 1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "white";
                    e.currentTarget.style.borderBottomColor = "#14b8a6";
                    e.currentTarget.style.paddingLeft = "8px";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "rgba(255,255,255,0.45)";
                    e.currentTarget.style.borderBottomColor = "rgba(255,255,255,0.05)";
                    e.currentTarget.style.paddingLeft = "0px";
                  }}
                >
                  <span style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: "14px",
                    letterSpacing: "-0.01em",
                    color: "inherit",
                  }}>
                    {name}
                  </span>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "10px",
                    letterSpacing: "0.08em",
                    color: "rgba(255,255,255,0.25)",
                  }}>
                    {handle} /&gt;
                  </span>
                </a>
              ))}
            </div>

            <div style={{ marginTop: "40px" }}>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.15)",
                marginBottom: "8px",
              }}>
                Availability
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{
                  width: "6px", height: "6px", borderRadius: "50%",
                  background: "#27C93F", boxShadow: "0 0 8px #27C93F",
                  animation: "pulse 2s infinite",
                }} />
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.5)",
                  fontWeight: 500,
                }}>
                  Open to new projects
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
