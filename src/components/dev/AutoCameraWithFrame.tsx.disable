'use client';
import { useEffect, useRef, useState } from 'react';

export default function AutoCameraWithFrame() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [note, setNote] = useState('starting…');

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

  // 2) Copy a frame to canvas every 2s
  useEffect(() => {
    const id = setInterval(() => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video) return;
      if (!canvas) return;
      if (video.readyState < 2) return; // HAVE_CURRENT_DATA

      const w = video.videoWidth || 640;
      const h = video.videoHeight || 360;
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, w, h);
    }, 2000);

    return () => clearInterval(id);
  }, []);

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
    </div>
  );
}
