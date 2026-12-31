'use client';

import { Button } from '@/design-system/atoms/content/Button';
import { Heading } from '@/design-system/atoms/content/Heading';
import { Container } from '@/design-system/atoms/layout/Container';

export function CheckInCompleteSurface({
  onDone,
}: Readonly<{ onDone: () => void }>) {
  return (
    <Container>
      <Heading>Guest is now checked in</Heading>
      <Button type="button" onClick={onDone}>
        Done
      </Button>
    </Container>
  );
}
