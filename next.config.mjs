// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "onlineteachers1to1.com",
        pathname: "/media/**",
      },
    ],
  },

  // ✅ ESLint errors ko build ke waqt ignore karega
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
