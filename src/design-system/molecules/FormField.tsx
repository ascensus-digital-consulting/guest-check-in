import * as React from 'react';
import { Label } from '@/design-system/atoms/content/Label';

export type FormFieldControlProps = {
  id: string;
  'aria-describedby': string | undefined;
  'aria-invalid': boolean;
  required: boolean;
};

export type FormFieldProps = {
  label: string;
  description?: string;
  error?: string;
  /** Fields are required unless marked optional. */
  optional?: boolean;
  /** Receives the wiring the field control needs. Any compatible control can be used. */
  children: (field: FormFieldControlProps) => React.ReactNode;
};

export function FormField({
  label,
  description,
  error,
  optional = false,
  children,
}: Readonly<FormFieldProps>) {
  const id = React.useId();
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy =
    [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="grid gap-3">
      <Label htmlFor={id}>
        <span>
          {label}
          {optional && (
            <span className="font-normal text-muted-foreground">
              {' '}
              (optional)
            </span>
          )}
        </span>
      </Label>
      {children({
        id,
        'aria-describedby': describedBy,
        'aria-invalid': Boolean(error),
        required: !optional,
      })}
      {description && (
        <p id={descriptionId} className="text-base text-muted-foreground">
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-base text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
