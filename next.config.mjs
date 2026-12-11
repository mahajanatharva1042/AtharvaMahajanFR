/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Required if you use the Next.js <Image> component
  images: {
    unoptimized: true,
  },
  // Add basePath ONLY if your URL is username.github.io/repo-name
  // Omit this if deploying to username.github.io
  basePath: '/AtharvaMahajanFR', 
};

export default nextConfig;
