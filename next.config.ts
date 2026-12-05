import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Dragon and owner photos will live in Supabase Storage.
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co" }],
  },
};

export default nextConfig;
