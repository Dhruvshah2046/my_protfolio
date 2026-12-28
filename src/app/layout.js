import "./globals.css";

const siteUrl = "https://dhruvdevelop.vercel.app";
const siteTitle = "Dhruv Shah | Full-Stack Developer & Creative Technologist";
const siteDescription = "Dhruv Shah is a full-stack developer and creative technologist. Explore web apps, interactive 3D experiences, and computer vision projects built with React, Next.js, and Python.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Dhruv Shah",
  },
  description: siteDescription,
  keywords: [
    "Dhruv Shah",
    "Dhruv Shah Portfolio",
    "Full-Stack Developer",
    "Creative Technologist",
    "Next.js Developer",
    "React Developer",
    "Three.js",
    "Computer Vision",
    "Web Development",
    "UI/UX Engineering",
  ],
  authors: [{ name: "Dhruv Shah", url: siteUrl }],
  creator: "Dhruv Shah",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Dhruv Shah Portfolio",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    images: [{ url: `${siteUrl}/portfolio-desktop-preview-v2.png`, width: 1200, height: 630, alt: "Dhruv Shah’s interactive portfolio desktop" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: `${siteUrl}/portfolio-desktop-preview-v2.png`, alt: "Dhruv Shah’s interactive portfolio desktop" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Dhruv Shah Portfolio",
      description: siteDescription,
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Dhruv Shah",
      url: siteUrl,
      email: "dhruvshah0420@gmail.com",
      jobTitle: "Full-Stack Developer & Creative Technologist",
      description: siteDescription,
      sameAs: [
        "https://github.com/Dhruvshah2046",
        "https://www.linkedin.com/in/dhruvshah-dev",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Python",
        "Three.js",
        "GSAP",
        "Framer Motion",
        "GraphQL",
        "PostgreSQL",
        "Computer Vision",
        "YOLOv8",
        "OpenCV",
      ],
    },
    {
      "@type": "ItemList",
      name: "Featured Projects by Dhruv Shah",
      itemListElement: [
        {
          "@type": "CreativeWork",
          position: 1,
          name: "Epic Eats Platform",
          url: "https://epiceats-flame.vercel.app/login.html",
          description: "Food delivery web application with 3D Juice Can interaction, GSAP motion design, and MySQL backend.",
        },
        {
          "@type": "CreativeWork",
          position: 2,
          name: "Sync Management Site",
          url: "https://frontend-seven-orpin-60.vercel.app/home",
          description: "Collaborative project management portal built with TypeScript, GraphQL, WebSockets, and PostgreSQL.",
        },
        {
          "@type": "CreativeWork",
          position: 3,
          name: "Trafix",
          description: "AI-driven proactive traffic management system using YOLOv8, Raspberry Pi, and MQTT.",
        },
        {
          "@type": "CreativeWork",
          position: 4,
          name: "Virtual Painter Project",
          description: "Real-time contactless webcam drawing application using Python, OpenCV, and MediaPipe.",
        },
        {
          "@type": "CreativeWork",
          position: 5,
          name: "Roronoa Zoro Legend Experience",
          url: "https://dogstudio-zoro-clone.vercel.app/",
          description: "Interactive 3D web storytelling experience built with Three.js, React, GSAP, and GLSL shaders.",
        },
      ],
    },
  ],
};

// This is CRITICAL for mobile — without this, phones render at ~980px desktop width
// and all CSS breakpoints are ignored
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body style={{ backgroundColor: "#0a0a0a" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
