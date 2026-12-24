import HomePage from "@/components/HomePage";
import HomeBlog from "@/components/HomeBlog";

export const dynamic = "force-dynamic";

export default function Home() {
  return <HomePage blogSection={<HomeBlog />} />;
}
