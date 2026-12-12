"use client";

import { ENV } from "@lib/env";
import { useEffect } from "react";
import { preconnect, preload } from "react-dom";

export function NeshanMapResourceHints() {
  useEffect(() => {
    if (ENV.neshan.apiKey) {
      // Start downloading the SDK while rider access is being resolved.
      void import("@neshan-maps-platform/maplibre-sdk").catch(() => {
        // The map handles import failures and retries on mount.
      });
    }
  }, []);
  if (ENV.neshan.apiKey) {
    preconnect("https://api.neshan.org", { crossOrigin: "anonymous" });
    preload(ENV.neshan.styleUrl, { as: "fetch", crossOrigin: "anonymous" });
  }
  return null;
}
