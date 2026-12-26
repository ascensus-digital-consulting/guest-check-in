'use client';

import { useState } from 'react';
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

  return (
    <div className="relative min-h-dvh">
      <CheckInJourney
        armScanner={() => scanner.arm()}
        disarmScanner={() => scanner.disarm()}
        subscribeToScan={(handler) => scanner.subscribe(handler)}
        subscribeToScanStart={(handler) =>
          scanner.subscribeToScanStart(handler)
        }
        readLicenceName={(payload) => parseUsDrivingLicenceName(payload)}
        recordWaiverAgreement={recordWaiverAgreement}
      />
      <HidScannerView scanner={scanner} />
    </div>
  );
}
