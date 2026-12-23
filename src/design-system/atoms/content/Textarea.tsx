import * as React from 'react';
import { Textarea as BaseTextarea } from '@/design-system/base/textarea';

export type TextareaProps = React.ComponentProps<typeof BaseTextarea>;

export function Textarea(props: TextareaProps) {
  return <BaseTextarea {...props} />;
}
