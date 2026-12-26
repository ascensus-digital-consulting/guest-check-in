'use client';

import { useState } from 'react';
import { parseUsDrivingLicenceName } from '@/adapters/aamva/parseUsDrivingLicenceName';
import { createHidScanner } from '@/adapters/hid/createHidScanner';
import { DiagnosticHidCaptureView } from '@/adapters/hid/DiagnosticHidCaptureView';
import { HidScannerView } from '@/adapters/hid/HidScannerView';
import { CheckInJourney } from '@/design-system/organisms/CheckInJourney';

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
      />
      <HidScannerView scanner={scanner} />
      <DiagnosticHidCaptureView
        viewModel={{
          onFocus: () => scanner.disarm(),
        }}
      />
    </div>
  );
}
