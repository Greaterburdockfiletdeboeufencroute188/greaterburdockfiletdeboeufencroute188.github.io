/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Build a fully static site into ./out so GitHub Pages can host it.
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
