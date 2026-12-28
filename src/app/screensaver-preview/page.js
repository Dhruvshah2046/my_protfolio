import { notFound, redirect } from "next/navigation";

export const metadata = { title: "Screensaver Preview", robots: { index: false, follow: false } };

export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  redirect("/?screensaver=preview");
}
