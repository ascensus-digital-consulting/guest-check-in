import type { ReactNode } from 'react';

export type PanelProps = {
  children: ReactNode;
};

export function Panel({ children }: Readonly<PanelProps>) {
  return (
    <div className="rounded-lg border border-border bg-card p-(--panel-padding) text-card-foreground shadow-sm">
      {children}
    </div>
  );
}
