'use client';
import React from 'react';
import UnifiedIdScanner, { type RawScan } from './UnifiedIdScanner';
import { Button } from '@/src/components/ui/button';
import { Card } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/src/components/ui/dialog';

export function GuestIdFlow({ memberId }: { memberId: string }) {
  const [consented, setConsented] = React.useState(false);
  const [scan, setScan] = React.useState<RawScan | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitMsg, setSubmitMsg] = React.useState<string | null>(null);

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      <ConsentDialog open={!consented} onAccept={() => setConsented(true)} />

      <Card className="p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Guest ID Capture</h2>
        </div>

        <div className="mt-4">
          <UnifiedIdScanner
            onComplete={(data) => {
              setScan(data);
              setSubmitMsg(null);
            }}
          />
        </div>

        {scan && (
          <div className="mt-4 space-y-3">
            <Badge>Ready to save</Badge>
            <Card className="p-3">
              <p className="text-xs text-muted-foreground mb-2">
                Source: {scan.source}
              </p>
              <pre className="text-xs whitespace-pre-wrap break-all max-h-56 overflow-auto">
                {scan.rawData}
              </pre>
            </Card>
            <div className="flex gap-2">
              <Button
                disabled={submitting}
                onClick={async () => {
                  try {
                    setSubmitting(true);
                    const res = await fetch('/api/guest-id', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ memberId, rawData: scan.rawData }),
                    });
                    const json = await res.json();
                    if (!res.ok)
                      throw new Error(json?.error || 'Failed to save');
                    setSubmitMsg('Saved (hash only).');
                    // optional: kick waiver flow
                    await fetch('/api/waiver', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ guestId: json.guestId }),
                    });
                  } catch (e: any) {
                    setSubmitMsg(e.message || 'Error');
                  } finally {
                    setSubmitting(false);
                  }
                }}
              >
                Save & Continue
              </Button>
            </div>
            {submitMsg && (
              <p className="text-sm text-muted-foreground">{submitMsg}</p>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}

function ConsentDialog({
  open,
  onAccept,
}: {
  open: boolean;
  onAccept: () => void;
}) {
  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>ID Scan Consent</DialogTitle>
        </DialogHeader>
        <div className="space-y-3 text-sm">
          <p>
            We capture the raw barcode/MRZ string from your ID solely to compute
            a salted one-way hash that links your waiver. We do not parse or
            store the underlying identity fields or keep images.
          </p>
        </div>
        <DialogFooter>
          <button
            className="inline-flex items-center rounded-md px-3 py-2 bg-black text-white"
            onClick={onAccept}
          >
            I Agree
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
