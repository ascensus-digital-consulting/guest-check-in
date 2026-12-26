'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckInCompleteSurface } from './CheckInCompleteSurface';
import { WaiverSurface } from './WaiverSurface';
import { WelcomeSurface } from './WelcomeSurface';

const COMPLETE_TIMEOUT_MS = 10_000;
const UNREADABLE_SCAN_MESSAGE =
  'That scan could not be read. Scan a US driving licence again.';

export type LicenceName = {
  firstName: string;
  lastName: string;
};

export type AppRootProps = {
  armScanner: () => void;
  disarmScanner: () => void;
  subscribeToScan: (handler: (payload: string) => void) => () => void;
  readLicenceName: (payload: string) => LicenceName | undefined;
};

export function AppRoot({
  armScanner,
  disarmScanner,
  subscribeToScan,
  readLicenceName,
}: Readonly<AppRootProps>) {
  const [surface, setSurface] = useState<'welcome' | 'waiver' | 'complete'>(
    'welcome',
  );
  const [guestName, setGuestName] = useState<string>();
  const [scanError, setScanError] = useState<string>();
  const armedOnce = useRef(false);

  function handleArm() {
    armedOnce.current = true;
    armScanner();
  }

  function handleAgree() {
    setSurface('complete');
  }

  function handleDone() {
    setGuestName(undefined);
    setScanError(undefined);
    setSurface('welcome');
  }

  useEffect(() => {
    return subscribeToScan((payload) => {
      if (surface !== 'welcome') {
        return;
      }

      const name = readLicenceName(payload);
      if (!name) {
        setScanError(UNREADABLE_SCAN_MESSAGE);
        return;
      }

      setScanError(undefined);
      setGuestName(`${name.firstName} ${name.lastName}`);
      setSurface('waiver');
    });
  }, [readLicenceName, subscribeToScan, surface]);

  useEffect(() => {
    if (surface === 'welcome') {
      if (armedOnce.current) {
        armScanner();
      }
      return;
    }

    disarmScanner();
  }, [armScanner, disarmScanner, surface]);

  useEffect(() => {
    if (surface !== 'complete') {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setGuestName(undefined);
      setScanError(undefined);
      setSurface('welcome');
    }, COMPLETE_TIMEOUT_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [surface]);

  if (surface === 'waiver' && guestName) {
    return (
      <WaiverSurface
        viewModel={{
          guestName,
          onAgree: handleAgree,
        }}
      />
    );
  }

  if (surface === 'complete' && guestName) {
    return (
      <CheckInCompleteSurface
        viewModel={{
          guestName,
          onDone: handleDone,
        }}
      />
    );
  }

  return (
    <WelcomeSurface
      viewModel={{
        error: scanError,
        onArm: handleArm,
      }}
    />
  );
}
