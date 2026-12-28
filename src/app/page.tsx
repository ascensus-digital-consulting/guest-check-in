'use client';

import { ensuresMillisecond } from '@internal/branded-types';
import { logger } from '@internal/observability';
import { HidAdapter } from '@/adapters/hid/HidAdapter';
import { Container } from '@/design-system/atoms/layout/Container';

const completeAfterIdle = ensuresMillisecond(100);

function logCapturedScan(payload: string) {
  logger.debug({
    event: 'hid.scan_complete',
    message: 'Scan completed',
    characterCount: payload.length,
    lineCount: payload.split('\n').length,
  });
}

export default function Home() {
  return (
    <Container>
      <HidAdapter
        completeAfterIdle={completeAfterIdle}
        onComplete={logCapturedScan}
      />
    </Container>
  );
}
