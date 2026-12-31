'use client';

import { useState } from 'react';
import { ensuresMillisecond } from '@internal/branded-types';
import { parseUsDrivingLicenceName } from '@/adapters/aamva/parseUsDrivingLicenceName';
import { HidAdapter } from '@/adapters/hid/HidAdapter';
import { Container } from '@/design-system/atoms/layout/Container';
import { CheckInCompleteSurface } from '@/design-system/organisms/CheckInCompleteSurface';
import { GuestWaiverSurface } from '@/design-system/organisms/GuestWaiverSurface';
import { Empty } from '@internal/empty';

type Step = 'scan' | 'waiver' | 'complete';

export default function Home() {
  const [step, setStep] = useState<Step>('scan');
  const [name, setName] = useState<{ firstName: string; lastName: string }>({
    firstName: Empty,
    lastName: Empty,
  });

  function onScanComplete(payload: string) {
    const licenceName = parseUsDrivingLicenceName(payload);
    if (!licenceName) {
      return;
    }

    setName(licenceName);
    setStep('waiver');
  }

  function onWaiverAgree() {
    setStep('complete');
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
          <GuestWaiverSurface licenceName={name} onAgree={onWaiverAgree} />
        </Container>
      );
    case 'complete':
      return (
        <Container>
          <CheckInCompleteSurface
            onDone={() => {
              setName({ firstName: Empty, lastName: Empty });
              setStep('scan');
            }}
          />
        </Container>
      );
  }
}
