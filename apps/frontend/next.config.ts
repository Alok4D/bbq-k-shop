import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@bbq-k-shop/shared-types",
    "@bbq-k-shop/shared-validation",
    "@bbq-k-shop/shared-utils",
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
