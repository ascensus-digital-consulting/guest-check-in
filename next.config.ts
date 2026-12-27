import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@internal/design-by-contract'],
};

export default nextConfig;
