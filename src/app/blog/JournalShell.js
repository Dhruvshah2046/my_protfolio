import Link from "next/link";
import PixelWorldWallpaper from "@/components/os/PixelWorldWallpaper";
import styles from "./blog.module.css";

export default function JournalShell({ children, article = false }) {
  return (
    <div className={styles.shell}>
      <PixelWorldWallpaper />
      <header className={styles.systemBar}>
        <Link href="/" className={styles.systemBrand}><span /> Dhruv&apos;s OS <small>v2.6</small></Link>
        <nav aria-label="Portfolio navigation">
          <Link href="/">Portfolio</Link>
          <Link href="/blog" aria-current={article ? undefined : "page"}>Journal</Link>
        </nav>
      </header>
      <div className={styles.journalWindow} data-wallpaper-overlay>
        <div className={styles.windowBar}>
          <Link className={styles.windowBack} href={article ? "/blog" : "/"} aria-label={article ? "Back to journal" : "Back to portfolio"}>←</Link>
          <span className={styles.windowStripe} />
          <span>{article ? "Journal.app — Article" : "Journal.app — Field Notes"}</span>
          <span className={styles.windowStripe} />
        </div>
        {children}
      </div>
    </div>
  );
}
