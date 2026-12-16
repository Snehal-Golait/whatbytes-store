/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Product art is local SVG, which next/image serves as-is.
  images: { unoptimized: true },
};
export default nextConfig;
