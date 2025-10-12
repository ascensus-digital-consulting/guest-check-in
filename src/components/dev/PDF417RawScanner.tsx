'use client';
import React, { useRef, useState } from 'react';

export default function PDF417RawScanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [note, setNote] = useState('Camera idle…');
  const [stream, setStream] = useState<MediaStream | null>(null);

  async function startCamera() {
    try {
      setNote('Requesting camera…');

      // Prefer front-facing; if not available, fall back to default video
      const s =
        (await getStream({
          video: { facingMode: { exact: 'user' } },
          audio: false,
        })) ?? (await getStream({ video: true, audio: false }));

      if (!s) throw new Error('No camera found');
      setStream(s);

      if (videoRef.current) {
        videoRef.current.srcObject = s;
        await videoRef.current.play();
      }
      setNote('Camera active.');
    } catch (e) {
      console.error(e);
      setNote('Could not access camera.');
    }
  }

  function stopCamera() {
    stream?.getTracks().forEach((t) => t.stop());
    setStream(null);
    setNote('Camera stopped.');
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-3">
      <div className="rounded-xl border overflow-hidden">
        <video
          ref={videoRef}
          className="w-full h-64 object-cover bg-black"
          playsInline
          muted
        />
      </div>

      <p className="text-xs text-gray-600">{note}</p>

      <div className="mt-3">
        <h3 className="text-sm font-medium mb-1">Raw PDF417 data</h3>
        <pre className="text-xs whitespace-pre-wrap break-all p-2 border rounded-md min-h-[4rem]">
          (add decoding later…)
        </pre>
      </div>

      <div className="flex gap-2 pt-2">
        <button
          onClick={startCamera}
          className="rounded-md px-3 py-2 border hover:bg-gray-100"
        >
          Start
        </button>
        <button
          onClick={stopCamera}
          className="rounded-md px-3 py-2 border hover:bg-gray-100"
        >
          Stop
        </button>
      </div>
    </div>
  );
}

async function getStream(constraints: MediaStreamConstraints) {
  try {
    return await navigator.mediaDevices.getUserMedia(constraints);
  } catch {
    return null;
  }
}
