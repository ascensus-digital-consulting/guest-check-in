import * as React from 'react';
import { Input as BaseInput } from '@/design-system/base/input';

export type InputProps = React.ComponentProps<typeof BaseInput>;

export function Input(props: Readonly<InputProps>) {
  return <BaseInput {...props} />;
}
