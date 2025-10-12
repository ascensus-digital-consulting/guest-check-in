'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BrowserMultiFormatReader,
  BarcodeFormat,
  DecodeHintType,
  Result,
} from '@zxing/library';
import Tesseract from 'tesseract.js';
// Add these helpers near the top of UnifiedIdScanner.tsx
function isLikelyAAMVA(text: string) {
  // Most US DL/ID PDF417 start with @ and contain ANSI/AAMVA header.
  // Fallback to length guard if header isn't present (some jurisdictions differ).
  if (!text) return false;
  const header =
    /(ANSI|AAMVA)\s*\d{6}[A-Z]{2}/.test(text) || text.startsWith('@');
  const minLen = text.length >= 80; // typical AAMVA payloads are 100–400+ chars
  return header || minLen;
}

function isLikelyMRZBlock(text: string) {
  if (!text) return false;
  const lines = text
    .toUpperCase()
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);
  const okChars = (s: string) => /^[A-Z0-9<]+$/.test(s);
  // TD3 passport: 2 lines x 44 chars
  if (lines.length === 2 && lines.every((l) => okChars(l) && l.length === 44))
    return true;
  // TD1 ID card: 3 lines x 30 chars
  if (lines.length === 3 && lines.every((l) => okChars(l) && l.length === 30))
    return true;
  return false;
}

export type RawScan = { source: 'PDF417' | 'MRZ'; rawData: string };

export default function UnifiedIdScanner({
  onComplete,
}: {
  onComplete?: (data: RawScan) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [note, setNote] = useState<string>('Initializing camera…');

  const hints = useMemo(() => {
    const h = new Map();
    h.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.PDF_417]);
    return h;
  }, []);

  useEffect(() => {
    let stop = false;
    let reader: BrowserMultiFormatReader | null = null;

    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        });
        if (!videoRef.current) return;
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setNote('Point the barcode at the camera…');

        // Try PDF417 first
        reader = new BrowserMultiFormatReader(hints);
        const res: Result = await Promise.race([
          reader.decodeOnceFromVideoDevice(undefined, videoRef.current),
          new Promise((_, rej) =>
            setTimeout(() => rej(new Error('PDF417 timeout')), 9000)
          ) as any,
        ]);
        if (stop) return;
        const text = (res as any)?.text as string | undefined;

        // after you get: const text = (res as any)?.text as string | undefined;
        if (
          text &&
          isLikelyAAMVA(text) &&
          (res as any)?.getBarcodeFormat?.() === BarcodeFormat.PDF_417
        ) {
          onComplete?.({ source: 'PDF417', rawData: text });
          return;
        }

        // if (text) {
        //   onComplete?.({ source: 'PDF417', rawData: text });
        //   return;
        // }
        throw new Error('No PDF417 found');
      } catch {
        // Fallback to MRZ OCR
        try {
          setNote('Switching to MRZ OCR… Hold the FRONT steady.');
          const dataUrl = await captureFrame(
            videoRef.current,
            canvasRef.current
          );
          if (!dataUrl) throw new Error('No frame');
          const mrzText = await ocrMrz(dataUrl);
          if (!isLikelyMRZBlock(mrzText)) {
            throw new Error('Not an MRZ block');
          }
          onComplete?.({ source: 'MRZ', rawData: mrzText });
        } catch (err) {
          console.error(err);
          setNote(
            'Could not read barcode or MRZ. Try better lighting or move closer.'
          );
        }
      }
    })();

    return () => {
      stop = true;
      try {
        reader?.reset();
        const tracks = (
          videoRef.current?.srcObject as MediaStream | undefined
        )?.getTracks();
        tracks?.forEach((t) => t.stop());
      } catch {}
    };
  }, [hints, onComplete]);

  return (
    <div className="w-full max-w-2xl mx-auto p-4 space-y-3">
      <video
        ref={videoRef}
        className="w-full h-64 object-cover bg-black rounded-xl border"
        playsInline
        muted
      />
      <p className="text-xs text-gray-500">{note}</p>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}

async function captureFrame(
  video?: HTMLVideoElement | null,
  canvas?: HTMLCanvasElement | null
) {
  if (!video || !canvas) return null;
  const w = video.videoWidth || 1280,
    h = video.videoHeight || 720;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.drawImage(video, 0, 0, w, h);
  // Crop lower third where MRZ usually is (for passports/ID cards)
  const y = Math.floor(h * 0.65),
    ch = Math.floor(h * 0.35);
  const img = ctx.getImageData(0, y, w, ch);
  const c2 = document.createElement('canvas');
  c2.width = w;
  c2.height = ch;
  const ctx2 = c2.getContext('2d');
  if (!ctx2) return null;
  ctx2.putImageData(img, 0, 0);
  return c2.toDataURL('image/png');
}

async function ocrMrz(dataUrl: string) {
  const { data } = await Tesseract.recognize(dataUrl, 'eng', {
    tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<',
    preserve_interword_spaces: '1',
    user_defined_dpi: '300',
  } as any);

  const raw = (data.text || '').toUpperCase().replace(/[^A-Z0-9<\n]/g, '');
  const lines = raw
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);
  const td3 = lines.filter((l) => l.length >= 40 && l.length <= 44);
  const td1 = lines.filter((l) => l.length >= 28 && l.length <= 30);
  if (td3.length >= 2)
    return td3
      .slice(-2)
      .map((s) => s.padEnd(44, '<').slice(0, 44))
      .join('\n');
  if (td1.length >= 3)
    return td1
      .slice(-3)
      .map((s) => s.padEnd(30, '<').slice(0, 30))
      .join('\n');
  return lines.slice(-3).join('\n');
}
