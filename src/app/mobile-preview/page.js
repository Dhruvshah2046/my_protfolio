export const metadata = {
  title: "Mobile Preview",
  robots: { index: false, follow: false },
};

export default function MobilePreviewPage() {
  return (
    <main style={{ minHeight: "100dvh", display: "grid", placeItems: "center", background: "#151613", padding: "12px" }}>
      <iframe
        src="/?preview=day"
        title="Interactive mobile portfolio preview"
        style={{
          display: "block",
          width: "min(390px, calc(100vw - 24px))",
          height: "min(844px, calc(100dvh - 24px))",
          border: "7px solid #34362e",
          borderRadius: "32px",
          background: "#20251e",
          boxShadow: "0 18px 50px rgba(0,0,0,.45)",
        }}
      />
    </main>
  );
}
