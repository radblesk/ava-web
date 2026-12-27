import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.99"],
  crossOrigin: "anonymous",
  generateBuildId: async () => {
    return process.env.GIT_HASH || null;
  },
  agentRules: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    localPatterns: [
      {
        pathname: "/**",
        search: "",
      },
    ],
  },
  reactCompiler: true,
  experimental: {
    agentUpgrade: false,
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
