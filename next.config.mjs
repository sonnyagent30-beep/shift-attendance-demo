/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static: this demo has no server, no terminals and no auth.
  output: "export",
  // GitHub Pages serves the site from /shift-demo/
  basePath: "/shift-demo",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
