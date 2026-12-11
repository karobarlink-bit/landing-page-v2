import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Hosts allowed through next/image. Sanity images are resized by
    // Sanity's own CDN via RemoteImage's loader.
    remotePatterns: [
      new URL('https://cdn.sanity.io/images/**'),
      new URL('https://i.ytimg.com/vi/**'), // YouTube video posters
    ],
  },
};

export default nextConfig;
