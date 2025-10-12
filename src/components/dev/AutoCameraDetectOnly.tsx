'use client';
import { useEffect, useRef, useState } from 'react';

export default function AutoCameraDetectOnly() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [detected, setDetected] = useState(false);

  useEffect(() => {
    let stop = false;
    (async () => {
      // start camera
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } }, // rear camera on iPhone/iPad
        audio: false,
      });
      if (stop || !videoRef.current) return;
      const v = videoRef.current;
      v.muted = true;
      v.setAttribute('playsinline', 'true');
      v.srcObject = stream;
      await v.play();

      // native detector (assumes pdf417 support on iOS Safari / modern Chrome)
      const detector = new (window as any).BarcodeDetector({
        formats: ['pdf417'],
      });

      const tick = async () => {
        if (stop || !videoRef.current || detected) return;
        if (videoRef.current.readyState >= 2) {
          try {
            const codes = await detector.detect(videoRef.current);
            if (
              codes?.some(
                (c: any) => (c.format || '').toLowerCase() === 'pdf417'
              )
            ) {
              setDetected(true);
              return; // stop polling
            }
          } catch {
            /* ignore and keep polling */
          }
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    })();

    // prototype: no stream cleanup (always-on)
    return () => {
      stop = true;
    };
  }, [detected]);

  return (
    <div className="space-y-2">
      <video
        ref={videoRef}
        className="w-full h-64 bg-black object-cover"
        autoPlay
        playsInline
        muted
      />
      {detected && (
        <div className="p-3 bg-green-100 text-green-800 rounded text-center">
          ✅ PDF417 detected
        </div>
      )}
    </div>
  );
}
