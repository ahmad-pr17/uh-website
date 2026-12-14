import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-hosted (VPS) builds set BUILD_STANDALONE=1 to get a small, self-contained server in
  // .next/standalone. Vercel builds leave it unset and are unaffected.
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined,
  // The Union Town virtual tour (krpano) is hosted on uniondevelopers.com, which blocks
  // cross-origin framing. Proxying it under our own origin lets us embed it in an <iframe>.
  async rewrites() {
    return [
      {
        source: "/vtour/:path*",
        destination: "https://www.uniondevelopers.com/vtour/:path*",
      },
    ];
  },
};

export default nextConfig;
