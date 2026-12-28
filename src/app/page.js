import HomePage from "@/components/HomePage";
import HomeBlog from "@/components/HomeBlog";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <HomePage
      blogSection={
        <Suspense fallback={<p style={{ padding: "22px 24px" }}>Loading journal…</p>}>
          <HomeBlog />
        </Suspense>
      }
    />
  );
}
