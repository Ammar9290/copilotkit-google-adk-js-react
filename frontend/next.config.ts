import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ...your existing options
  // CHANGED: HARNESS: hide the dev "N Issues" badge (QA-RULES §1); real failures still show in the app and logs.
  devIndicators: false,
  // ADK uses Node-only packages that Next.js can't bundle.
  serverExternalPackages: ["@google/adk"],
};

export default nextConfig;
