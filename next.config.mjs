/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: deployable to Vercel, any CDN, or wrapped by Shopify headless.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
