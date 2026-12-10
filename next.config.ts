import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build a fully static site into `out/`
  output: "export",
  images: {
    // Image optimisation needs a server, which a static export doesn't have
    unoptimized: true,
  },
};

export default nextConfig;
