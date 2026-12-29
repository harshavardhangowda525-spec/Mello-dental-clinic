import type { NextConfig } from "next";

// Fully static: the build in ./out is served as Cloudflare Workers static assets.
export default { output: "export", images: { unoptimized: true }, reactStrictMode: true } satisfies NextConfig;
