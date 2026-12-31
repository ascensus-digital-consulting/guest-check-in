'use client';

import { useState } from 'react';
import { ensuresMillisecond } from '@internal/branded-types';
import { logger } from '@internal/observability';
import {
  parseUsDrivingLicenceName as parseUsDrivingLicence,
  type UsDrivingLicenceIdentity,
} from '@/adapters/aamva/parseUsDrivingLicence';
import { HidAdapter } from '@/adapters/hid/HidAdapter';
import { Text } from '@/design-system/atoms/content/Text';
import { Container } from '@/design-system/atoms/layout/Container';
import { Empty } from '@internal/empty';

export default function Home() {
  const [identity, setIdentity] = useState<UsDrivingLicenceIdentity>();

  const completeAfterIdle = ensuresMillisecond(100);

  function logCapturedScan(payload: string) {
    setIdentity(parseUsDrivingLicence(payload));

    logger.debug({
      event: 'hid.scan_complete',
      message: 'Scan completed',
      characterCount: payload.length,
      lineCount: payload.split('\n').length,
    });
  }

  return (
    <Container>
      <HidAdapter
        completeAfterIdle={completeAfterIdle}
        onComplete={logCapturedScan}
      />
      {identity ? (
        <>
          <Text>
            {identity.firstName}{' '}
            {identity.middleName ? `${identity.middleName} ` : Empty}
            {identity.lastName}
          </Text>
          <Text>{identity.dateOfBirth}</Text>
          <Text>{identity.licenceId}</Text>
        </>
      ) : null}
    </Container>
  );
}
