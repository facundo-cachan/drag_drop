import type { NextConfig } from "next";

const nodeEnv = process.env.NODE_ENV === "production";

const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.gstatic.com https://www.googleapis.com https://cdn.pushalert.co;
    connect-src 'self' http://localhost:* http://127.0.0.1:* http://192.168.0.5:* https://*.googleapis.com;
    img-src 'self' data: https:;
    style-src 'self' 'unsafe-inline';
    font-src 'self' data:;
    worker-src 'self' blob:;
  `
  .replaceAll(/\s{2,}/g, " ")
  .trim();

const nextConfig: NextConfig = {
  devIndicators: false,
  reactStrictMode: true,
  cacheComponents: nodeEnv,
  productionBrowserSourceMaps: true,
  poweredByHeader: false,
  output: "standalone",
  experimental: {
    useCache: nodeEnv,
    viewTransition: true,
    useLightningcss: true,
  },
  cacheMaxMemorySize: 0, // 0 to disable in-memory caching
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  // transpilePackages: ["@repo/ui", "@repo/assets"],
  typescript: {
    ignoreBuildErrors: true,
  },
  allowedDevOrigins: ["*"],
  images: {
    qualities: [75, 100],
    unoptimized: !nodeEnv,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "mockmind-api.uifaces.co",
      },
      {
        protocol: "https",
        hostname: "cdn-icons-png.flaticon.com",
      },
    ],
  },
  compiler: {
    removeConsole: nodeEnv,
    reactRemoveProperties: { properties: ["^data-testid$"] },
  },
  headers: async () => [
    {
      source: "/((?!_next/static|static|favicon.ico).*)",
      headers: [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
        {
          key: "X-Content-Type-Options",
          value: "nosniff",
        },
        {
          key: "X-Frame-Options",
          value: "DENY",
        },
        {
          key: "Referrer-Policy",
          value: "strict-origin-when-cross-origin",
        },
        {
          key: "Access-Control-Allow-Origin",
          value: "*",
        },
        {
          key: "Access-Control-Allow-Methods",
          value: "GET, POST, PUT, DELETE, PATCH, OPTIONS",
        },
        {
          key: "Access-Control-Allow-Headers",
          value: "Content-Type, Authorization",
        },
        {
          key: "Content-Security-Policy",
          value: cspHeader,
        },
      ],
    },
    {
      source: "/sw.js",
      headers: [
        {
          key: "Content-Type",
          value: "application/javascript; charset=utf-8",
        },
        {
          key: "Cache-Control",
          value: "no-cache, no-store, must-revalidate",
        },
      ],
    },
  ],
};

export default nextConfig;
