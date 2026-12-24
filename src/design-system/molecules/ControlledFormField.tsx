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
import {
  FormField,
  type FormFieldControlProps,
  type FormFieldProps,
} from './FormField';

export type ControlledFormFieldControlProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = FormFieldControlProps & ControllerRenderProps<TFieldValues, TName>;

/** FormField props, with error supplied by react-hook-form. */
export type ControlledFormFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = Omit<FormFieldProps, 'children' | 'error'> & {
  name: TName;
  control: Control<TFieldValues>;
  /** Field-level react-hook-form rules. Prefer a form-level schema when one exists. */
  rules?: UseControllerProps<TFieldValues, TName>['rules'];
  /** Receives FormField wiring plus the react-hook-form field props. */
  children: (
    field: ControlledFormFieldControlProps<TFieldValues, TName>,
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
      description={description}
      label={label}
      optional={optional}
      error={fieldState.error?.message}
    >
      {(formControl) => children({ ...formControl, ...field })}
    </FormField>
  );
}
