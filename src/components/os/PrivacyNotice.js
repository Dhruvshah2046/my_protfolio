"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function PrivacyNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try { setVisible(!localStorage.getItem("portfolio-privacy-seen")); } catch { setVisible(true); }
  }, []);

  if (!visible) return null;
  const dismiss = () => {
    try { localStorage.setItem("portfolio-privacy-seen", "1"); } catch {}
    setVisible(false);
  };

  return (
    <div className="privacy-notice" role="region" aria-label="Privacy notice">
      <span>This site saves your settings in your browser. <Link href="/privacy">Privacy details</Link></span>
      <button type="button" onClick={dismiss}>OK</button>
    </div>
  );
}
