import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@internal/branded-types',
    '@internal/design-by-contract',
    '@internal/empty',
    '@internal/maybe',
  ],
};

export default nextConfig;
