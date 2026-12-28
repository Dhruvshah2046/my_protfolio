import Home from "../page";

const origin = "https://dhruvdevelop.vercel.app";
const title = "Dhruv Shah | Full-Stack Developer & Creative Technologist";
const description = "Explore Dhruv Shah’s interactive portfolio, web applications and creative technology projects.";

export const metadata = {
  robots: { index: false, follow: true },
  alternates: { canonical: origin },
  openGraph: {
    type: "website",
    url: origin + "/portfolio-preview",
    title,
    description,
    images: [{ url: origin + "/portfolio-desktop-preview-v2.png", width: 1200, height: 630, alt: "Dhruv Shah’s interactive portfolio desktop" }],
  },
};

export default function PortfolioPreview() {
  return <Home />;
}
