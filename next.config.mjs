import { fileURLToPath } from "node:url";

const nextConfig = {
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  distDir: process.env.NEXT_BUILD_DIR || ".next",
  async redirects() {
    return ["raspberry-pi", "virtual-painter", "zoro-project"].map((name) => ({
      source: `/images/${name}.png`,
      destination: `/images/${name}.webp`,
      permanent: true,
    }));
  },
};

export default nextConfig;
