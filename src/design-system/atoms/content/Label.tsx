import * as React from 'react';
import { cn } from 'cn';
import { Label as BaseLabel } from '@/design-system/base/label';

export type LabelProps = React.ComponentProps<typeof BaseLabel>;

export function Label({ className, ...props }: Readonly<LabelProps>) {
  return <BaseLabel className={cn('text-base', className)} {...props} />;
}
