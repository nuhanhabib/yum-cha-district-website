/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // style warnings shouldn't block a deploy
  eslint: { ignoreDuringBuilds: true },
  images: {
    formats: ["image/avif", "image/webp"],
    // dish photos are served from the restaurant's current image CDN
    // until `npm run images` copies them into /public
    remotePatterns: [{ protocol: "https", hostname: "static.wixstatic.com" }],
  },
};

export default nextConfig;
