import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build a fully static site into `out/`
  output: "export",
  // GitHub Pages serves the site from /ztm-landing; the deploy workflow sets
  // this. Left empty locally so `npm run dev` stays at localhost:3000/.
  basePath: process.env.PAGES_BASE_PATH ?? "",
  images: {
    // Image optimisation needs a server, which a static export doesn't have
    unoptimized: true,
  },
};

export default nextConfig;
