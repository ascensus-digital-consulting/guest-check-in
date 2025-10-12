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
}: {
  memberId?: string;
  onHash?: (h: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const startedRef = useRef(false); // <-- guard against double start
  const readerRef = useRef<BrowserMultiFormatReader | null>(null);
  const foundRef = useRef(false);

  const [hit, setHit] = useState(false);
  const [raw, setRaw] = useState<string | null>(null);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  const hints = useMemo(() => {
    const h = new Map();
    h.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.PDF_417]);
    h.set(DecodeHintType.TRY_HARDER, true);
    return h;
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (startedRef.current) return; // prevent re-init
    startedRef.current = true;

    const reader = new BrowserMultiFormatReader(hints);
    readerRef.current = reader;

    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1920 }, height: { ideal: 1080 } },
          audio: false,
        });
        if (cancelled || !videoRef.current) return;

        const v = videoRef.current;
        v.muted = true;
        v.setAttribute('playsinline', 'true');

        // set srcObject only if different
        if (v.srcObject !== stream) {
          v.srcObject = stream;
        }

        // only call play() if paused
        if (v.paused) {
          try {
            await v.play();
          } catch (e) {
            // autoplay can reject; ignore for prototype
            // console.warn('play() rejected', e);
          }
        }

        // Start continuous decode (will resolve after reset/stop)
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
            reader.reset(); // stop decoding loop

            // optional: POST to API
            if (onHash) {
              try {
                setSaveMsg('Saving…');
                const body: any = { rawData: text };
                if (memberId) body.memberId = memberId;
                const res = await fetch('/api/guest-id', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(body),
                });
                const json = await res.json().catch(() => ({}));
                if (!res.ok) throw new Error(json?.error || 'Failed to save');
                setSaveMsg('Saved (hash only).');
                if (json?.hash) onHash(json.hash);
              } catch (e: any) {
                setSaveMsg(e?.message || 'Save error');
              }
            }
          }
        );
      } catch (err) {
        console.error('getUserMedia error:', err);
      }
    })();

    return () => {
      cancelled = true;
      try {
        readerRef.current?.reset();
      } catch {}
      const tracks = (
        videoRef.current?.srcObject as MediaStream | null
      )?.getTracks?.();
      tracks?.forEach((t) => t.stop());
    };
  }, [hints, memberId, onHash]);

  return (
    <div className="space-y-3">
      <video
        ref={videoRef}
        className="w-full h-64 bg-black"
        autoPlay
        playsInline
        muted
      />
      {hit && (
        <div className="p-2 mt-2 bg-green-100 text-green-800 rounded">
          ✅ PDF417 detected
        </div>
      )}
      {raw && (
        <pre className="text-xs whitespace-pre-wrap break-all p-2 border rounded-md">
          {raw}
        </pre>
      )}
      {saveMsg && <p className="text-xs text-gray-600">{saveMsg}</p>}
    </div>
  );
}
