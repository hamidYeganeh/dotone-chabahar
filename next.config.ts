import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: false,
  partialPrefetching: false,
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
