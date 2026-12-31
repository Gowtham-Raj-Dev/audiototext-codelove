/** @type {import('next').NextConfig} */

const isProd = process.env.NODE_ENV === "production";

const nextConfig = {
  output: "export",
  // INSIDE_BASE_PATH is set only by codelove-parent-domain/scripts/build-inside.mjs, for the copy at codelove.in/products/audiototext/.
  basePath: process.env.INSIDE_BASE_PATH || undefined,
  reactStrictMode: true,
  trailingSlash: true,
  images: { unoptimized: true },
  // transformers.js has Node-only branches; the browser build never needs them
  turbopack: {
    resolveAlias: {
      sharp: { browser: "./src/lib/empty-module.ts" },
      "onnxruntime-node": { browser: "./src/lib/empty-module.ts" },
    },
  },
  env: {
    NEXT_PUBLIC_SITE_URL: isProd ? "https://audiototext.codelove.in" : "http://localhost:3000",
  },
};

export default nextConfig;
