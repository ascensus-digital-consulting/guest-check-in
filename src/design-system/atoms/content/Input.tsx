import * as React from 'react';
import { cn } from 'cn';
import { Input as BaseInput } from '@/design-system/base/input';

export type InputProps = React.ComponentProps<typeof BaseInput>;

export function Input({ className, ...props }: Readonly<InputProps>) {
  return (
    <BaseInput
      className={cn(
        'h-(--control-height) px-(--field-inset) text-base [text-box-trim:none]',
        className,
      )}
      {...props}
    />
  );
}
