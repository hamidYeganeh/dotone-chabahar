const config = {
  "*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}": [
    "eslint --max-warnings=0",
    "prettier --write",
  ],
  "*.{css,json,md,mdx,yaml,yml}": "prettier --write",
};

export default config;
