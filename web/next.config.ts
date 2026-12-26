import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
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
    "/lectures": ["./lecture-mirror/**/*"],
    "/lectures/[slug]": ["./lecture-mirror/**/*"],
  },
};

export default nextConfig;
