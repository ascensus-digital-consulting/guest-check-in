import * as React from 'react';
import { Label as BaseLabel } from '@/design-system/base/label';

export type LabelProps = React.ComponentProps<typeof BaseLabel>;

export function Label(props: LabelProps) {
  return <BaseLabel {...props} />;
}
