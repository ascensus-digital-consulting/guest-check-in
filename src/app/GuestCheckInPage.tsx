'use client';

import { useCallback, useState } from 'react';
import { parseUsDrivingLicenceName } from '@/adapters/aamva/parseUsDrivingLicenceName';
import { createHidScanner } from '@/adapters/hid/createHidScanner';
import { HidScannerView } from '@/adapters/hid/HidScannerView';
import { CheckInJourney } from '@/design-system/organisms/CheckInJourney';

async function recordWaiverAgreement(guestName: string) {
  try {
    await fetch('/api/waiver-agreements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ guestName }),
    });
  } catch {
    // Check-in continues even if the agreement record cannot be saved.
  }
}

export function GuestCheckInPage() {
  const [scanner] = useState(() => createHidScanner());
  const armScanner = useCallback(() => scanner.arm(), [scanner]);
  const disarmScanner = useCallback(() => scanner.disarm(), [scanner]);
  const subscribeToScan = useCallback(
    (handler: (payload: string) => void) => scanner.subscribe(handler),
    [scanner],
  );
  const subscribeToScanStart = useCallback(
    (handler: () => void) => scanner.subscribeToScanStart(handler),
    [scanner],
  );
  const readLicenceName = useCallback(
    (payload: string) => parseUsDrivingLicenceName(payload),
    [],
  );

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <CheckInJourney
        armScanner={armScanner}
        disarmScanner={disarmScanner}
        subscribeToScan={subscribeToScan}
        subscribeToScanStart={subscribeToScanStart}
        readLicenceName={readLicenceName}
        recordWaiverAgreement={recordWaiverAgreement}
      />
      <HidScannerView scanner={scanner} />
    </div>
  );
}
