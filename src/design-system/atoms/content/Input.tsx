import * as React from 'react';
import { cn } from 'cn';
import { Input as BaseInput } from '@/design-system/base/input';

export type InputProps = React.ComponentProps<typeof BaseInput>;

export function Input({ className, ...props }: Readonly<InputProps>) {
  return (
    <BaseInput className={cn('h-12 px-3 text-base', className)} {...props} />
  );
}
