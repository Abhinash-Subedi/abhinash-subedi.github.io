import type { NextConfig } from "next";
import { basePath } from "./src/data/site";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: process.env.NODE_ENV === "production",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
