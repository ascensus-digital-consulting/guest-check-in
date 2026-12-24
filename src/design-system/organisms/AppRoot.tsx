'use client';

import { CheckInCompleteSurface } from './CheckInCompleteSurface';
import { WaiverSurface } from './WaiverSurface';
import { WelcomeSurface } from './WelcomeSurface';

export function AppRoot() {
  return (
    <>
      <WelcomeSurface />
      <CheckInCompleteSurface
        viewModel={{
          guestName: 'John Doe',
          waiverSignedOn: '2026-01-01',
          onDone: () => {},
        }}
      />
      <WaiverSurface
        viewModel={{
          guestName: 'John Doe',
          onAgree: () => {},
        }}
      />
    </>
  );
}
