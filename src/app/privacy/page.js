import Link from "next/link";

export const metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: "680px", margin: "0 auto", padding: "48px 20px", color: "#ece9df", lineHeight: 1.7 }}>
      <Link href="/" style={{ color: "#4ee1d6" }}>&larr; Back to the desktop</Link>
      <h1>Privacy</h1>
      <h2>Contact form</h2>
      <p>If you send a message, I receive your name, email address, phone number, project details and budget. I use them only to reply to you. Depending on how the site is set up, the message is stored or delivered through Supabase, Resend and Telegram. Your IP address is checked briefly to limit spam.</p>
      <h2>Browser storage</h2>
      <p>Your desktop settings, game high score and notice choice are saved in your browser. You can remove them by clearing this site&rsquo;s data.</p>
      <h2>Other services</h2>
      <p>The site is hosted on Vercel and loads fonts from Google Fonts. Project previews open other websites, which have their own privacy practices.</p>
      <h2>Your requests</h2>
      <p>To see, correct or delete what you sent, email <a href="mailto:dhruvshah0420@gmail.com" style={{ color: "#4ee1d6" }}>dhruvshah0420@gmail.com</a>.</p>
    </main>
  );
}
