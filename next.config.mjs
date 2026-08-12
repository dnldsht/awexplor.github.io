/** @type {import('next').NextConfig} */
// preview only: serves the export from a subfolder, e.g. a fork's project page
const basePath = process.env.BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath: basePath || undefined,
  experimental: {
    optimizePackageImports: [
      "@mantine/core",
      "@mantine/hooks",
      "react-notion-x",
    ],
  },
  env: {
    NEXT_PUBLIC_WEBSITE: "https://awexplor.github.io",
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
