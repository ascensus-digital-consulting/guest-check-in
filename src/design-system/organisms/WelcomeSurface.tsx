'use client';

import Image from 'next/image';
import { Heading } from '@/design-system/atoms/content/Heading';
import { Text } from '@/design-system/atoms/content/Text';
import { Container } from '@/design-system/atoms/layout/Container';

export type WelcomeSurfaceViewModel = {
  error?: string;
  onArm?: () => void;
};

export function WelcomeSurface({
  viewModel,
}: Readonly<{
  viewModel?: WelcomeSurfaceViewModel;
}>) {
  return (
    <div className="relative min-h-dvh">
      <Container>
        <Image
          src="/brand/rrgc-logo.svg"
          alt="Richmond Rod and Gun Club"
          width={192}
          height={192}
          className="h-48 w-48"
          preload
          unoptimized
        />
        <Heading>Welcome to Richmond Rod and Gun Club</Heading>
        {viewModel?.error ? <Text>{viewModel.error}</Text> : null}
      </Container>
      {viewModel?.onArm ? (
        <button
          type="button"
          aria-label="Arm the scanner"
          className="absolute inset-0"
          onClick={viewModel.onArm}
        />
      ) : null}
    </div>
  );
}
