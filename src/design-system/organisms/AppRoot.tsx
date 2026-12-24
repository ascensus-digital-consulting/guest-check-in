'use client';

import { CheckInCompleteScreen } from './CheckInCompleteScreen';
import { WelcomeScreen } from './WelcomeScreen';

export function AppRoot() {
  return (
    <>
      <WelcomeScreen />
      <CheckInCompleteScreen
        viewModel={{
          guestName: 'John Doe',
          waiverSignedOn: '2026-01-01',
          onDone: () => {},
        }}
      />
    </>
  );
}
