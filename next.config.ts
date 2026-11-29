import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable clean static/image handling for local placeholder SVGs and photos
  images: {
    unoptimized: false,
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
