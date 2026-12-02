import type { NextConfig } from "next";

// The site is served under a sub-path of idmasoft.com (e.g. https://idmasoft.com/water-saver),
// so the base path comes from the pathname of NEXT_PUBLIC_APP_URL. Locally it stays empty.
// BASE_PATH overrides it if ever needed. It is inlined at build time: change it and rebuild.
const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
const basePath = (process.env.BASE_PATH ?? new URL(appUrl).pathname).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  experimental: {
    // Needed because the root layout lives in app/[locale]
    globalNotFound: true,
  },
};

export default nextConfig;
