'use client';

import { useEffect, useState } from 'react';
import { ensuresMillisecond } from '@internal/branded-types';
import { ResultKind } from '@internal/result';
import { parseUsDrivingLicenceName } from '@/adapters/aamva/parseUsDrivingLicenceName';
import { HidAdapter } from '@/adapters/hid/HidAdapter';
import { Container } from '@/design-system/atoms/layout/Container';
import { CheckInCompleteSurface } from '@/design-system/organisms/CheckInCompleteSurface';
import {
  GuestWaiverSurface,
  type GuestWaiverSurfaceViewModel,
} from '@/design-system/organisms/GuestWaiverSurface';
import { recordedWaiverText } from '@/design-system/organisms/waiverText';
import { agreeToWaiver } from './agreeToWaiver';

type GuestName = {
  firstName: string;
  lastName: string;
};

type GuestCheckInPageViewModel = {
  scanCapture?: {
    completeAfterIdle: ReturnType<typeof ensuresMillisecond>;
    onComplete: (payload: string) => void;
  };
  waiver?: GuestWaiverSurfaceViewModel;
  complete?: {
    guestName: string;
    onDone: () => void;
  };
};

const completeAfterIdle = ensuresMillisecond(100);

function guestDisplayName(name: GuestName) {
  return `${name.firstName} ${name.lastName}`;
}

function guestCheckInPageViewModel({
  checkedIn,
  guestName,
  onAgree,
  onDone,
  onFirstNameChange,
  onLastNameChange,
  onScan,
}: {
  checkedIn: boolean;
  guestName: GuestName | undefined;
  onAgree: () => void;
  onDone: () => void;
  onFirstNameChange: (firstName: string) => void;
  onLastNameChange: (lastName: string) => void;
  onScan: (payload: string) => void;
}): GuestCheckInPageViewModel {
  if (checkedIn && guestName) {
    return {
      complete: {
        guestName: guestDisplayName(guestName),
        onDone,
      },
    };
  }

  if (guestName) {
    return {
      waiver: {
        firstName: guestName.firstName,
        lastName: guestName.lastName,
        onFirstNameChange,
        onLastNameChange,
        onAgree,
      },
    };
  }

  return {
    scanCapture: {
      completeAfterIdle,
      onComplete: onScan,
    },
  };
}

function GuestCheckInPage({
  viewModel,
}: Readonly<{
  viewModel: GuestCheckInPageViewModel;
}>) {
  if (viewModel.complete) {
    return <CheckInCompleteSurface viewModel={viewModel.complete} />;
  }

  if (viewModel.waiver) {
    return <GuestWaiverSurface viewModel={viewModel.waiver} />;
  }

  if (viewModel.scanCapture) {
    return (
      <Container>
        <HidAdapter
          completeAfterIdle={viewModel.scanCapture.completeAfterIdle}
          onComplete={viewModel.scanCapture.onComplete}
        />
      </Container>
    );
  }

  return null;
}

export default function Home() {
  const [guestName, setGuestName] = useState<GuestName>();
  const [checkedIn, setCheckedIn] = useState(false);

  function handleScan(payload: string) {
    const name = parseUsDrivingLicenceName(payload);
    if (!name) {
      return;
    }

    setGuestName(name);
    setCheckedIn(false);
  }

  async function handleAgree() {
    if (!guestName) {
      return;
    }

    const result = await agreeToWaiver({
      firstName: guestName.firstName,
      lastName: guestName.lastName,
      waiver: recordedWaiverText(),
      accepted: true,
    });

    if (result.kind === ResultKind.Ok) {
      setCheckedIn(true);
    }
  }

  function handleDone() {
    setGuestName(undefined);
    setCheckedIn(false);
  }

  useEffect(() => {
    if (guestName) {
      return;
    }

    const field = document.querySelector<HTMLTextAreaElement>(
      'textarea[aria-label="Scan capture"]',
    );
    field?.focus();
  }, [guestName]);

  const viewModel = guestCheckInPageViewModel({
    checkedIn,
    guestName,
    onAgree: () => {
      void handleAgree();
    },
    onDone: handleDone,
    onFirstNameChange: (firstName) =>
      setGuestName((current) =>
        current ? { ...current, firstName } : current,
      ),
    onLastNameChange: (lastName) =>
      setGuestName((current) => (current ? { ...current, lastName } : current)),
    onScan: handleScan,
  });

  return <GuestCheckInPage viewModel={viewModel} />;
}
