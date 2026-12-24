import { fileURLToPath } from "node:url";

const nextConfig = {
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  distDir: process.env.NEXT_BUILD_DIR || ".next",
};

export default nextConfig;
