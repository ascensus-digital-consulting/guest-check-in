'use client';

import * as React from 'react';
import {
  useController,
  type Control,
  type ControllerRenderProps,
  type FieldPath,
  type FieldValues,
  type UseControllerProps,
} from 'react-hook-form';
import { FormField, type FormFieldControlProps } from './FormField';

export type ControlledFormFieldControlProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = FormFieldControlProps & ControllerRenderProps<TFieldValues, TName>;

export type ControlledFormFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  name: TName;
  control: Control<TFieldValues>;
  label: string;
  description?: string;
  /** Fields are required unless marked optional. */
  optional?: boolean;
  /** Field-level react-hook-form rules. Prefer a form-level schema when one exists. */
  rules?: UseControllerProps<TFieldValues, TName>['rules'];
  /** Receives FormField wiring plus the react-hook-form field props. */
  children: (
    control: ControlledFormFieldControlProps<TFieldValues, TName>,
  ) => React.ReactNode;
};

export function ControlledFormField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  name,
  control,
  label,
  description,
  optional = false,
  rules,
  children,
}: Readonly<ControlledFormFieldProps<TFieldValues, TName>>) {
  const { field, fieldState } = useController({ name, control, rules });

  return (
    <FormField
      label={label}
      description={description}
      error={fieldState.error?.message}
      optional={optional}
    >
      {(formControl) => children({ ...formControl, ...field })}
    </FormField>
  );
}
