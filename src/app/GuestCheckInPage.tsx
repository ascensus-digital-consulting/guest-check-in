'use client';

import { useState } from 'react';
import { parseUsDrivingLicenceName } from '@/adapters/aamva/parseUsDrivingLicenceName';
import { createHidScanner } from '@/adapters/hid/createHidScanner';
import { HidScannerView } from '@/adapters/hid/HidScannerView';
import { AppRoot } from '@/design-system/organisms/AppRoot';

export function GuestCheckInPage() {
  const [scanner] = useState(() => createHidScanner());

  return (
    <div className="relative min-h-dvh">
      <AppRoot
        armScanner={() => scanner.arm()}
        disarmScanner={() => scanner.disarm()}
        subscribeToScan={(handler) => scanner.subscribe(handler)}
        readLicenceName={(payload) => parseUsDrivingLicenceName(payload)}
      />
      <HidScannerView scanner={scanner} />
    </div>
  );
}
