"use client";

import { ENV } from "@lib/env";
import { preload } from "react-dom";

export function NeshanMapResourceHints() {
  if (ENV.neshan.apiKey) {
    preload(ENV.neshan.styleUrl, { as: "fetch", crossOrigin: "anonymous" });
  }
  return null;
}
