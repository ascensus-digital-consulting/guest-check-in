'use client';

import { useState } from 'react';

export type DiagnosticHidCaptureViewModel = {
  onFocus: () => void;
};

export function DiagnosticHidCaptureView({
  viewModel,
}: Readonly<{
  viewModel: DiagnosticHidCaptureViewModel;
}>) {
  const [length, setLength] = useState(0);

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 rounded-lg border border-border bg-background p-4 shadow-lg">
      <label className="flex flex-col gap-2 text-left text-base text-foreground">
        Diagnostic scan capture
        <textarea
          aria-label="Diagnostic scan capture"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          className="min-h-32 w-full resize-y rounded-md border border-input bg-background p-3 font-mono text-sm text-foreground"
          onFocus={viewModel.onFocus}
          onInput={(event) => {
            setLength(event.currentTarget.value.length);
          }}
          rows={6}
          spellCheck={false}
        />
      </label>
      <p className="mt-2 text-left text-sm text-muted-foreground">
        {length} characters
      </p>
    </div>
  );
}
