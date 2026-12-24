'use client';

import { Button } from '@/design-system/atoms/content/Button';

export type CheckInCompleteScreenViewModel = {
  guestName: string;
  waiverSignedOn: string;
  onDone: () => void;
};

export function CheckInCompleteScreen({
  viewModel,
}: Readonly<{
  viewModel: CheckInCompleteScreenViewModel;
}>) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-(--canvas-width) flex-col items-center justify-center gap-8 px-(--page-gutter-x) py-(--page-gutter-y)">
      <h1 className="text-center text-4xl font-semibold">Check-in complete</h1>
      <p className="text-center text-3xl font-semibold">
        {viewModel.guestName}
      </p>
      <p className="text-center text-xl">
        Waiver previously signed on {viewModel.waiverSignedOn}.
      </p>
      <Button type="button" onClick={viewModel.onDone}>
        Done
      </Button>
    </main>
  );
}
