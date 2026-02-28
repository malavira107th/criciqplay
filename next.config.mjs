/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: false,
  },

  experimental: {
    missingSuspenseWithCSRBailout: false,
    // Disable pages router to prevent pages/_error prerendering issues
    appDir: true,
  },

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
