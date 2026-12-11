if (process.env.NODE_ENV === 'production') {
  throw new Error('API_ORIGIN is not set. On Vercel, add it under Settings -> Environment Variables, then redeploy.');
}

/** @type {import('next').NextConfig} */
const API_ORIGIN = process.env.API_ORIGIN || 'http://localhost:4000';
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,

  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${API_ORIGIN}/api/:path*`,
      },
    ];
  },

  images: {
    remotePatterns: [new URL('https://www.artic.edu/iiif/2/**')]
  }
};



export default nextConfig;
