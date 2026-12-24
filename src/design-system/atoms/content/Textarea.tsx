import * as React from 'react';
import { cn } from 'cn';
import { Textarea as BaseTextarea } from '@/design-system/base/textarea';

export type TextareaProps = React.ComponentProps<typeof BaseTextarea>;

export function Textarea({ className, ...props }: Readonly<TextareaProps>) {
  return (
    <BaseTextarea
      className={cn(
        'min-h-24 px-(--field-inset) py-(--field-inset) text-base',
        className,
      )}
      {...props}
    />
  );
}
