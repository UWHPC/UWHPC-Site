import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/onboarding",
        destination: "/join",
        permanent: false,
      },
      {
        source: "/apply",
        destination: "/join",
        permanent: false,
      },
      {
        source: "/contact",
        destination: "/join",
        permanent: false,
      },
      // Until there is a first post.
      {
        source: "/blog",
        destination: "/projects",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
