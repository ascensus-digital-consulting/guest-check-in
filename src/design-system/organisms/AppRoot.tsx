'use client';

import { CheckInJourney, type LicenceName } from './CheckInJourney';

export type { LicenceName };

export type AppRootProps = {
  armScanner: () => void;
  disarmScanner: () => void;
  subscribeToScan: (handler: (payload: string) => void) => () => void;
  readLicenceName: (payload: string) => LicenceName | undefined;
};

function ignoreScanStart() {
  return () => {};
}

export function AppRoot(props: Readonly<AppRootProps>) {
  return <CheckInJourney {...props} subscribeToScanStart={ignoreScanStart} />;
}
