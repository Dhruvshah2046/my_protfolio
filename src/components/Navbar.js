"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./PortfolioUI.module.css";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#projects" },
  { label: "Tools", href: "/#skills" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.brandMark} aria-hidden="true">DS</span> Dhruv Shah
        </Link>
        <button type="button" className={styles.menuButton} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          {open ? "Close menu" : "Menu"}
        </button>
        <nav id="site-menu" aria-label="Main navigation" className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
          {links.map(({ label, href }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className={`${styles.navLink} ${label === "Contact" ? styles.navContact : ""}`}
              aria-current={(href === "/" && pathname === "/") || (href === "/blog" && pathname.startsWith("/blog")) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
