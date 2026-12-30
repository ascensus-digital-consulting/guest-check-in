import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@internal/branded-types',
    '@internal/clock',
    '@internal/design-by-contract',
    '@internal/empty',
    '@internal/maybe',
    '@internal/observability',
    '@internal/result',
  ],
};

export default nextConfig;
