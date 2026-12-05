/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    // Keep prefetched routes warm so nav clicks reuse the client cache
    staleTimes: {
      dynamic: 30,
      static: 180,
    },
    optimizePackageImports: ["@reduxjs/toolkit", "react-redux"],
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
