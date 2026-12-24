import Image from 'next/image';
import { Heading } from '@/design-system/atoms/content/Heading';
import { Container } from '@/design-system/atoms/layout/Container';

export function WelcomeSurface() {
  return (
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
    </Container>
  );
}
