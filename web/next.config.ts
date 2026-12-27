import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/library", destination: "/topics", permanent: false },
      { source: "/book", destination: "/story", permanent: false },
      { source: "/lectures", destination: "/story", permanent: false },
      { source: "/lectures/:slug", destination: "/story", permanent: false },
      { source: "/course", destination: "/simulation", permanent: false },
      { source: "/path", destination: "/", permanent: false },
      { source: "/pricing", destination: "/", permanent: false },
    ];
  },
  outputFileTracingIncludes: {
    "/api/catalog": ["./course-mirror/**/*"],
    "/api/lessons/[id]": ["./course-mirror/**/*"],
    "/api/files": ["./course-mirror/**/*"],
    "/api/work": ["./course-mirror/**/*"],
    "/api/solution": ["./course-mirror/**/*"],
    "/api/check": ["./course-mirror/**/*"],
    "/api/interview": ["./course-mirror/**/*"],
    "/api/prepare": ["./course-mirror/**/*"],
    "/api/steering": ["./course-mirror/**/*"],
    "/story": ["./story-mirror/**/*"],
    "/story/[slug]": ["./story-mirror/**/*"],
    "/topics": ["./topic-mirror/**/*"],
    "/topics/[slug]": ["./topic-mirror/**/*"],
  },
};

export default nextConfig;
