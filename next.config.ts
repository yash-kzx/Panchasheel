import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Restrict redirects to the two public aliases so branch previews stay accessible.
    return ["panchasheelgeoinfra.com", "panchasheel.vercel.app"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host.replaceAll(".", "\\.") }],
      destination: "https://www.panchasheelgeoinfra.com/:path*",
      permanent: true,
    }));
  },
};

export default nextConfig;
