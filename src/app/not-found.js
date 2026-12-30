import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100dvh", display: "grid", placeContent: "center", textAlign: "center", gap: "12px", color: "#ece9df", fontFamily: "monospace", padding: "20px" }}>
      <h1>404 &mdash; File not found</h1>
      <p>That page is not on this desktop.</p>
      <Link href="/" style={{ color: "#4ee1d6" }}>Back to the desktop</Link>
    </main>
  );
}
