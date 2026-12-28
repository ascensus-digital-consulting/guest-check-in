'use client';

import { ensuresMillisecond } from '@internal/branded-types';
import { HidAdapter } from '@/adapters/hid/HidAdapter';
import { Container } from '@/design-system/atoms/layout/Container';

const completeAfterIdle = ensuresMillisecond(500);

export default function Home() {
  return (
    <Container>
      <HidAdapter completeAfterIdle={completeAfterIdle} onComplete={() => {}} />
    </Container>
  );
}
