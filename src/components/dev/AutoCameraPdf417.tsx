'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BrowserMultiFormatReader,
  BarcodeFormat,
  DecodeHintType,
} from '@zxing/library';

export default function AutoCameraPdf417() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readerRef = useRef<BrowserMultiFormatReader | null>(null);

  const [note, setNote] = useState('starting…');
  const [raw, setRaw] = useState<string | null>(null);

  // PDF417-only hints
  const hints = useMemo(() => {
    const h = new Map();
    h.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.PDF_417]);
    h.set(DecodeHintType.TRY_HARDER, true);
    return h;
  }, []);

  // 1) Auto-start camera (front preferred; fallback to default)
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setNote('requesting front camera…');
        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { exact: 'user' } },
            audio: false,
          });
        } catch {
          setNote('front camera not available, using default webcam…');
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false,
          });
        }

        if (cancelled || !videoRef.current) return;
        videoRef.current.muted = true;
        videoRef.current.setAttribute('playsinline', 'true');
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        if (!cancelled) setNote('camera live');
      } catch (err: any) {
        console.error('Camera error:', err);
        if (!cancelled)
          setNote(
            `camera error: ${err?.name ?? ''} ${err?.message ?? ''}`.trim()
          );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // 2) Set up ZXing reader once
  useEffect(() => {
    readerRef.current = new BrowserMultiFormatReader(hints);
    return () => {
      try {
        readerRef.current?.reset();
      } catch {}
    };
  }, [hints]);

  // 3) Every 2s: draw a frame to canvas, then try a single decode from <video>
  useEffect(() => {
    if (!videoRef.current) return;
    let stopped = false;

    const id = setInterval(async () => {
      if (stopped || !videoRef.current || !canvasRef.current || raw) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video.readyState < 2) return; // need current data

      // keep canvas sized to the video
      const w = video.videoWidth || 640;
      const h = video.videoHeight || 360;
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, w, h);

      try {
        setNote('scanning…');
        const result = await readerRef.current!.decodeFromVideoElement(video);
        const text = result.getText?.() || '';
        if (text) {
          setRaw(text);
          setNote('scan complete');
        } else {
          setNote('no barcode yet…');
        }
      } catch {
        // no code in this frame; keep trying
        setNote('no barcode yet…');
      }
    }, 2000);

    return () => {
      stopped = true;
      clearInterval(id);
    };
  }, [raw]);

  return (
    <div className="space-y-3">
      <div className="rounded-xl border overflow-hidden">
        <video
          ref={videoRef}
          className="w-full h-64 object-cover bg-black"
          autoPlay
          playsInline
          muted
        />
      </div>
      <p className="text-xs text-gray-600">{note}</p>

      <div className="rounded-xl border overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-64 bg-black" />
      </div>
      <p className="text-xs text-gray-600">Canvas preview (updated every 2s)</p>

      <div className="mt-2">
        <h3 className="text-sm font-medium mb-1">Raw PDF417 data</h3>
        <pre className="text-xs whitespace-pre-wrap break-all p-2 border rounded-md min-h-[4rem]">
          {raw ?? '(waiting for scan…)'}
        </pre>
      </div>
    </div>
  );
}
