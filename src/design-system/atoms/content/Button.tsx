import * as React from 'react';
import { cn } from 'cn';
import { Button as BaseButton } from '@/design-system/base/button';

export type ButtonProps = React.ComponentProps<typeof BaseButton>;

export function Button({
  className,
  variant = 'default',
  ...props
}: Readonly<ButtonProps>) {
  return (
    <BaseButton
      variant={variant}
      className={cn(
        variant !== 'outline' && 'bg-clip-border',
        'h-(--control-height) min-h-(--control-height) gap-2 px-6 text-base',
        className,
      )}
      {...props}
    />
  );
}
