import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // El proyecto vive anidado en una carpeta padre con otro package-lock.json.
  // Fijar la raíz de tracing evita que Next elija la carpeta padre por error.
  outputFileTracingRoot: __dirname,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
