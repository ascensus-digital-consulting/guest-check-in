'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BrowserMultiFormatReader,
  BarcodeFormat,
  DecodeHintType,
  type Result,
} from '@zxing/library';

export function Pdf417DetectZXing({
  memberId,
  onHash,
}: Readonly<{
  memberId: string;
  onHash?: (hash: string) => void;
}>) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hit, setHit] = useState(false);
  const [raw, setRaw] = useState<string | null>(null);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const [apiResp, setApiResp] = useState<any>(null);
  const foundRef = useRef(false);
  const postedRef = useRef(false);

  const hints = useMemo(() => {
    const h = new Map();
    h.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.PDF_417]);
    h.set(DecodeHintType.TRY_HARDER, true);
    return h;
  }, []);

  useEffect(() => {
    let cancelled = false;
    const reader = new BrowserMultiFormatReader(hints);

    (async () => {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      });
      if (cancelled || !videoRef.current) return;
      const v = videoRef.current;
      v.muted = true;
      v.setAttribute('playsinline', 'true');
      v.srcObject = stream;
      await v.play();

      // Continuous decode; stop after first detection
      await reader.decodeFromVideoDevice(
        null,
        v,
        async (result: Result | null) => {
          if (!result || foundRef.current) return;
          const text = result.getText?.() || '';
          if (!text) return;

          foundRef.current = true;
          setHit(true);
          setRaw(text);
          reader.reset(); // stop scanning

          if (!postedRef.current) {
            postedRef.current = true;
            try {
              setSaveMsg('Saving…');
              const res = await fetch('/api/guest-id', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ memberId, rawData: text }),
              });
              const json = await res.json().catch(() => ({}));
              setApiResp(json);
              if (!res.ok) throw new Error(json?.error || 'Failed to save');
              setSaveMsg('Saved (hash only).');
              setApiResp(json);
              if (json?.hash && onHash) onHash(json.hash); // <— notify parent
            } catch (e: any) {
              setSaveMsg(e?.message || 'Save error');
            }
          }
        }
      );
    })().catch(console.error);

    return () => {
      cancelled = true;
      try {
        reader.reset();
      } catch {}
      const tracks = (
        videoRef.current?.srcObject as MediaStream | null
      )?.getTracks();
      tracks?.forEach((t) => t.stop());
    };
  }, [hints, memberId]);

  return (
    <div className="space-y-3">
      <video
        ref={videoRef}
        className="w-full h-64 bg-black"
        autoPlay
        playsInline
        muted
        width={400}
      />

      {hit && (
        <div className="p-2 mt-2 bg-green-100 text-green-800 rounded">
          ✅ PDF417 detected
        </div>
      )}

      {raw && (
        <div className="mt-2">
          <h3 className="text-sm font-medium mb-1">Raw PDF417 data</h3>
          <pre className="text-xs whitespace-pre-wrap break-all p-2 border rounded-md">
            {raw}
          </pre>
        </div>
      )}

      {saveMsg && <p className="text-xs text-gray-600">{saveMsg}</p>}

      {apiResp && (
        <div className="mt-2">
          <h3 className="text-sm font-medium mb-1">API response</h3>
          <pre className="text-xs whitespace-pre-wrap break-all p-2 border rounded-md">
            {JSON.stringify(apiResp, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
