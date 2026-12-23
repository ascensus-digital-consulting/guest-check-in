import * as React from 'react';
import { cn } from 'cn';
import { Checkbox as BaseCheckbox } from '@/design-system/base/checkbox';

export type CheckboxProps = React.ComponentProps<typeof BaseCheckbox>;

export function Checkbox({ className, ...props }: Readonly<CheckboxProps>) {
  return <BaseCheckbox className={cn('size-6', className)} {...props} />;
}
