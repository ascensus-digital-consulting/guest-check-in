'use client';

import { Button } from '@/design-system/atoms/content/Button';
import { Heading } from '@/design-system/atoms/content/Heading';
import { Text } from '@/design-system/atoms/content/Text';
import { Container } from '@/design-system/atoms/layout/Container';

export type CheckInCompleteSurfaceViewModel = {
  guestName: string;
  note?: string;
  onDone: () => void;
};

export function CheckInCompleteSurface({
  viewModel,
}: Readonly<{
  viewModel: CheckInCompleteSurfaceViewModel;
}>) {
  return (
    <Container>
      <Heading>Check-in complete</Heading>
      <Text variant="emphasis">{viewModel.guestName}</Text>
      {viewModel.note ? <Text>{viewModel.note}</Text> : null}
      <Button type="button" onClick={viewModel.onDone}>
        Done
      </Button>
    </Container>
  );
}
