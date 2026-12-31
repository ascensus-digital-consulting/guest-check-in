'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckInCompleteSurface } from './CheckInCompleteSurface';
import { GuestWaiverSurface } from './GuestWaiverSurface';
import { ReadingLicenceSurface } from './ReadingLicenceSurface';
import { WelcomeSurface } from './WelcomeSurface';

const COMPLETE_TIMEOUT_MS = 10_000;
const UNREADABLE_SCAN_MESSAGE =
  'That scan could not be read. Scan a US driving licence again.';

export type LicenceName = {
  firstName: string;
  lastName: string;
};

export type CheckInJourneyProps = {
  armScanner: () => void;
  disarmScanner: () => void;
  subscribeToScan: (handler: (payload: string) => void) => () => void;
  subscribeToScanStart: (handler: () => void) => () => void;
  readLicenceName: (payload: string) => LicenceName | undefined;
  recordWaiverAgreement?: (guestName: string) => void | Promise<void>;
};

export function CheckInJourney({
  armScanner,
  disarmScanner,
  subscribeToScan,
  subscribeToScanStart,
  readLicenceName,
  recordWaiverAgreement,
}: Readonly<CheckInJourneyProps>) {
  const [surface, setSurface] = useState<
    'welcome' | 'reading' | 'waiver' | 'complete'
  >('welcome');
  const [guestName, setGuestName] = useState<LicenceName>();
  const [scanError, setScanError] = useState<string>();
  const armedOnce = useRef(false);
  const surfaceRef = useRef(surface);

  function showSurface(next: 'welcome' | 'reading' | 'waiver' | 'complete') {
    surfaceRef.current = next;
    setSurface(next);
  }

  function handleArm() {
    armedOnce.current = true;
    armScanner();
  }

  function handleAgree() {
    if (guestName) {
      void recordWaiverAgreement?.(
        `${guestName.firstName} ${guestName.lastName}`,
      );
    }
    showSurface('complete');
  }

  function handleDone() {
    setGuestName(undefined);
    setScanError(undefined);
    showSurface('welcome');
  }

  useEffect(() => {
    return subscribeToScanStart(() => {
      if (surfaceRef.current !== 'welcome') {
        return;
      }

      setScanError(undefined);
      showSurface('reading');
    });
  }, [subscribeToScanStart]);

  useEffect(() => {
    return subscribeToScan((payload) => {
      if (
        surfaceRef.current !== 'welcome' &&
        surfaceRef.current !== 'reading'
      ) {
        return;
      }

      const name = readLicenceName(payload);
      if (!name) {
        setScanError(UNREADABLE_SCAN_MESSAGE);
        showSurface('welcome');
        return;
      }

      setScanError(undefined);
      setGuestName(name);
      showSurface('waiver');
    });
  }, [readLicenceName, subscribeToScan]);

  useEffect(() => {
    if (surface === 'welcome' || surface === 'reading') {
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
      showSurface('welcome');
    }, COMPLETE_TIMEOUT_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [surface]);

  if (surface === 'reading') {
    return <ReadingLicenceSurface />;
  }

  if (surface === 'waiver' && guestName) {
    return (
      <GuestWaiverSurface
        viewModel={{
          firstName: guestName.firstName,
          lastName: guestName.lastName,
          onFirstNameChange: (firstName) =>
            setGuestName((current) =>
              current ? { ...current, firstName } : current,
            ),
          onLastNameChange: (lastName) =>
            setGuestName((current) =>
              current ? { ...current, lastName } : current,
            ),
          onAgree: handleAgree,
        }}
      />
    );
  }

  if (surface === 'complete' && guestName) {
    return (
      <CheckInCompleteSurface
        viewModel={{
          guestName: `${guestName.firstName} ${guestName.lastName}`,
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
