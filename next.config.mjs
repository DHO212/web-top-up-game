/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: {
    // GitHub Pages serves static files; next/image optimization needs a server.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
  // When deploying under a project page (https://<user>.github.io/<repo>/),
  // set NEXT_PUBLIC_BASE_PATH=/<repo> at build time.
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
