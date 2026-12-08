import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_SERVER } from "next/constants.js";

const REQUIRED_ENV = ["DATABASE_URL", "JWT_SECRET", "NEXTAUTH_URL"];

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default function config(phase: string): NextConfig {
  // Checked when the server starts (next dev / next start), not during next build.
  if (phase === PHASE_DEVELOPMENT_SERVER || phase === PHASE_PRODUCTION_SERVER) {
    const missing = REQUIRED_ENV.filter((name) => !process.env[name]?.trim());
    if (missing.length > 0) {
      throw new Error(
        `Missing required environment variables: ${missing.join(", ")}. ` +
          "Set them in apps/user-app/.env or the process environment (see apps/user-app/.env.example).",
      );
    }
  }
  return nextConfig;
}
