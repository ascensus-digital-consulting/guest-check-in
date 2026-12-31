'use client';

import { useState } from 'react';
import { ensuresMillisecond } from '@internal/branded-types';
import { Empty } from '@internal/empty';
import { ResultKind } from '@internal/result';
import { parseUsDrivingLicenceName } from '@/adapters/aamva/parseUsDrivingLicenceName';
import { HidAdapter } from '@/adapters/hid/HidAdapter';
import { Container } from '@/design-system/atoms/layout/Container';
import { CheckInCompleteSurface } from '@/design-system/organisms/CheckInCompleteSurface';
import {
  GuestWaiverSurface,
  type GuestWaiverName,
} from '@/design-system/organisms/GuestWaiverSurface';
import { recordedWaiverText } from '@/design-system/organisms/waiverText';
import { agreeToWaiver } from './agreeToWaiver';

type Step = 'scan' | 'waiver' | 'complete';

export default function Home() {
  const [step, setStep] = useState<Step>('scan');
  const [defaultName, setDefaultName] = useState<GuestWaiverName>({
    firstName: Empty,
    lastName: Empty,
  });

  function onScanComplete(payload: string) {
    const licenceName = parseUsDrivingLicenceName(payload);
    if (!licenceName) {
      return;
    }

    setDefaultName(licenceName);
    setStep('waiver');
  }

  async function onWaiverAgree(guestName: GuestWaiverName) {
    const result = await agreeToWaiver({
      firstName: guestName.firstName,
      lastName: guestName.lastName,
      waiver: recordedWaiverText(),
      accepted: true,
    });

    if (result.kind === ResultKind.Ok) {
      setStep('complete');
    }
  }

  switch (step) {
    case 'scan':
      return (
        <Container>
          <HidAdapter
            completeAfterIdle={ensuresMillisecond(100)}
            onComplete={onScanComplete}
          />
        </Container>
      );
    case 'waiver':
      return (
        <Container>
          <GuestWaiverSurface
            licenceName={defaultName}
            onAgree={onWaiverAgree}
          />
        </Container>
      );
    case 'complete':
      return (
        <Container>
          <CheckInCompleteSurface
            onDone={() => {
              setDefaultName({ firstName: Empty, lastName: Empty });
              setStep('scan');
            }}
          />
        </Container>
      );
  }
}
