import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ['images.ctfassets.net', 'downloads.ctfassets.net'], // Contentful image domains
  },
};

export default nextConfig;
