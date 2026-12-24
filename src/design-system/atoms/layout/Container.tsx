import type { ReactNode } from 'react';

export type ContainerProps = {
  children: ReactNode;
};

export function Container({ children }: Readonly<ContainerProps>) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-(--canvas-width) flex-col items-center justify-center gap-8 px-(--page-gutter-x) py-(--page-gutter-y)">
      {children}
    </main>
  );
}
