import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain", </sitemap.xml>; rel="sitemap"',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Old Squarespace URLs
      { source: "/home", destination: "/", permanent: true },
      { source: "/blog", destination: "/writing", permanent: true },
      { source: "/blog/:path*", destination: "/writing", permanent: true },
      { source: "/projects-1", destination: "/", permanent: true },
      { source: "/projects", destination: "/", permanent: true },
      { source: "/contact", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
