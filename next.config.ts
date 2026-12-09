import type { NextConfig } from "next";
import path from "node:path";


const config: NextConfig = {
  turbopack: { root: path.resolve(__dirname) },
  reactStrictMode: true,
  // bundle data files read via fs into the serverless function on Vercel
  outputFileTracingIncludes: { "/api/chat": ["./data/**/*"] },
};
export default config;