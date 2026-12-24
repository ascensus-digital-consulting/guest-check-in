import type { ReactNode } from 'react';

export type HeadingProps = {
  children: ReactNode;
};

export function Heading({ children }: Readonly<HeadingProps>) {
  return <h1 className="text-center text-4xl font-semibold">{children}</h1>;
}
