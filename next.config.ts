import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";

// Publish the package's worker unchanged so its URL is independent of chunks.
const require = createRequire(import.meta.url);
const worker = readFileSync(
  require.resolve("maplibre-gl/dist/maplibre-gl-worker.mjs"),
);
const publicWorker = resolve("public/maplibre-gl-worker.mjs");
if (!existsSync(publicWorker) || !readFileSync(publicWorker).equals(worker)) {
  writeFileSync(publicWorker, worker);
}

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin({
  experimental: {
    createMessagesDeclaration: [
      "./messages/fa/common.json",
      "./src/features/auth/messages/fa.json",
      "./src/features/home/messages/fa.json",
      "./src/features/trip/messages/fa.json",
    ],
  },
});

export default withNextIntl(nextConfig);
