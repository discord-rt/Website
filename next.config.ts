import type { NextConfig } from "next";

const config: NextConfig = {
  // Plain files in `out`, so that any web server can have them.
  output: "export",
  reactStrictMode: true,
};

export default config;
