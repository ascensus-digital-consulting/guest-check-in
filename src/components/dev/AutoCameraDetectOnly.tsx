'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/src/components/ui/form';
import { Input } from '@/src/components/ui/input';
import {
  BrowserMultiFormatReader,
  BarcodeFormat,
  DecodeHintType,
  type Result,
} from '@zxing/library';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../ui/button';
import { zodResolver } from '@hookform/resolvers/zod';

const formSchema = z.object({
  memberId: z
    .string()
    .min(4, {
      message: 'Member id must be at least 4 characters.',
    })
    .max(8, {
      message: 'Membber id must be at most 8 characters.',
    }),
  firstName: z.string(),
  lastName: z.string(),
  hash: z.string(),
});

export function Pdf417DetectZXing() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hit, setHit] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const foundRef = useRef(false);
  const postedRef = useRef(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      memberId: '', // controlled from the start
      firstName: '',
      lastName: '',
      hash: '',
    },
    mode: 'onChange',
  });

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
      const videoStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      });
      if (cancelled || !videoRef.current) return;

      const video = videoRef.current;
      video.muted = true;
      video.setAttribute('playsinline', 'true');
      video.srcObject = videoStream;
      await video.play();

      // Continuous decode; stop after first detection
      await reader.decodeFromVideoDevice(
        null,
        video,
        async (result: Result | null) => {
          if (!result || foundRef.current) return;
          const text = result.getText?.() || '';
          if (!text) return;

          foundRef.current = true;
          setHit(true);

          const { firstName, lastName } = extractNameFromPdf417(text);
          form.setValue('firstName', firstName || '');
          form.setValue('lastName', lastName || '');

          console.log('[TEST] Name', firstName, lastName);
          reader.reset(); // stop scanning

          if (!postedRef.current) {
            postedRef.current = true;
            try {
              setSaveMsg('Hashing…');
              const res = await fetch('/api/guest-id', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ rawData: text }),
              });
              const json = await res.json().catch(() => ({}));

              const { hash } = json;
              form.setValue('hash', hash || '');

              console.log('[TEST] API Response', json);
              if (!res.ok) throw new Error(json?.error || 'Failed to save');
              setSaveMsg('Hashed.');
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
  }, [hints]);

  return (
    <div className="space-y-3">
      {!hit && (
        <video
          ref={videoRef}
          className="w-full h-64 bg-black"
          autoPlay
          playsInline
          muted
        />
      )}

      {hit && (
        <Form {...form}>
          <form onSubmit={form.handleSubmit((d) => console.log(d))}>
            <div>
              <FormField
                control={form.control}
                name="memberId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Member id</FormLabel>
                    <FormControl>
                      <Input placeholder="123456" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div>
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First name</FormLabel>
                    <FormControl>
                      <Input {...field} readOnly />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div>
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last name</FormLabel>
                    <FormControl>
                      <Input {...field} readOnly />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div>
              <FormField
                control={form.control}
                name="hash"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hash</FormLabel>
                    <FormControl>
                      <Input {...field} readOnly />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div>
              <Button type="submit">Submit</Button>
            </div>
          </form>
        </Form>

        // <Form>
        //   <form>
        //     <div className="p-2 mt-2 bg-green-100 text-green-800 rounded">
        //       ✅ PDF417 detected
        //     </div>
        //     <input
        //       type="text"
        //       readOnly
        //       value={firstName}
        //       placeholder="First name"
        //       className="w-full"
        //     />
        //     <input
        //       type="text"
        //       readOnly
        //       value={lastName}
        //       placeholder="Last name"
        //       className="w-full"
        //     />
        //     <input
        //       type="text"
        //       readOnly
        //       value={hash}
        //       placeholder="Hash"
        //       className="w-full"
        //     />
        //   </form>
        // </Form>
      )}

      {/* {saveMsg && <p className="text-xs text-gray-600">{saveMsg}</p>} */}
      {/* 
      {apiResp && (
        <div className="mt-2">
          <h3 className="text-sm font-medium mb-1">API response</h3>
          <pre className="text-xs whitespace-pre-wrap break-all p-2 border rounded-md">
            {JSON.stringify(apiResp, null, 2)}
          </pre>
        </div>
      )} */}
    </div>
  );
}

/**
 * Extracts first and last name from a raw PDF417 barcode payload.
 * Returns { firstName, lastName } or nulls if not found.
 */
export function extractNameFromPdf417(raw: string) {
  if (!raw) return { firstName: null, lastName: null };

  const lastName = get('DCS', raw);
  const firstName = get('DAC', raw);

  if (!firstName || !lastName) {
    throw new Error('Unable to extract name from PDF417');
  }

  return {
    firstName,
    lastName,
  };
}

// AAMVA fields: DAA (full name), DCS (last), DCT (first+middle), DAC (first)
const get = (code: string, raw: string) => {
  const re = new RegExp(`${code}([^\n\r]+)`);
  const m = re.exec(raw);
  return m ? m[1].trim() : null;
};
