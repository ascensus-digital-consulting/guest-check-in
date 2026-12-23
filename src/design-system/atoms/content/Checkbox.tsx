import * as React from 'react';
import { Checkbox as BaseCheckbox } from '@/design-system/base/checkbox';

export type CheckboxProps = React.ComponentProps<typeof BaseCheckbox>;

export function Checkbox(props: CheckboxProps) {
  return <BaseCheckbox {...props} />;
}
