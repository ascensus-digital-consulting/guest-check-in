'use client';

import { useState } from 'react';
import { diagnoseUsDrivingLicencePayload } from '@/adapters/aamva/parseUsDrivingLicenceName';
import { createHidScanner } from '@/adapters/hid/createHidScanner';
import { HidScannerView } from '@/adapters/hid/HidScannerView';
import { CheckInJourney } from '@/design-system/organisms/CheckInJourney';

function readLicenceName(payload: string) {
  const { name, ...facts } = diagnoseUsDrivingLicencePayload(payload);
  if (name) {
    console.info('[kiosk:aamva]', 'readable', facts);
  } else {
    console.warn('[kiosk:aamva]', 'unreadable', facts);
  }
  return name;
}

async function recordWaiverAgreement(guestName: string) {
  console.info('[kiosk:waiver]', 'saving');
  try {
    const response = await fetch('/api/waiver-agreements', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ guestName }),
    });
    if (response.ok) {
      console.info('[kiosk:waiver]', 'saved', { status: response.status });
      return;
    }
    console.warn('[kiosk:waiver]', 'save-failed', { status: response.status });
  } catch {
    console.warn('[kiosk:waiver]', 'save-failed', { status: 'network' });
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
        readLicenceName={readLicenceName}
        recordWaiverAgreement={recordWaiverAgreement}
      />
      <HidScannerView scanner={scanner} />
    </div>
  );
}
