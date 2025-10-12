'use client';
import { useEffect, useRef, useState } from 'react';

export default function AutoCamera() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [note, setNote] = useState('starting…');

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setNote('requesting front camera…');
        let stream: MediaStream | null = null;

        // 1) try front (phones/tablets)
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { exact: 'user' } },
            audio: false,
          });
        } catch {
          // 2) fallback to default webcam (desktops or when front not available)
          setNote('front camera not available, using default webcam…');
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false,
          });
        }

        if (cancelled) return;
        if (!videoRef.current) return;
        if (!stream) return;

        // Important for autoplay on iOS Safari
        videoRef.current.muted = true;
        videoRef.current.setAttribute('playsinline', 'true');

        videoRef.current.srcObject = stream;
        await videoRef.current.play();

        if (!cancelled) setNote('camera live');
      } catch (err: any) {
        console.error('Camera error:', err);
      }
    })();

    // No cleanup (prototype = always-on). We only stop the effect’s pending work.
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="space-y-2">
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
    </div>
  );
}
