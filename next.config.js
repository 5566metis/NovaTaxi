/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // For Vercel deployment, comment out 'output: export' and use:
  // output: 'standalone',
};

module.exports = nextConfig;