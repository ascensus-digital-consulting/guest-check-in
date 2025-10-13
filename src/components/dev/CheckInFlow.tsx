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
import { Checkbox } from '@/src/components/ui/checkbox';
import { Input } from '@/src/components/ui/input';
import { Button } from '@/src/components/ui/button';
import {
  BrowserMultiFormatReader,
  BarcodeFormat,
  DecodeHintType,
  type Result,
} from '@zxing/library';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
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

export function CheckInFlow() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hit, setHit] = useState(false);
  const [guestId, setGuestId] = useState('');
  const [needsToAcceptWaiver, setNeedsToAcceptWaiver] = useState(false);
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
          reader.reset(); // stop scanning

          if (!postedRef.current) {
            postedRef.current = true;
            try {
              // Extract name from PDF417
              const { firstName, lastName } = extractNameFromPdf417(text);
              form.setValue('firstName', firstName || '');
              form.setValue('lastName', lastName || '');

              // Generate hash
              const { hash } = await createHashFromData(text);
              form.setValue('hash', hash || '');
            } catch (error: any) {
              console.error(error?.message || 'Save error');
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

  async function checkForWaiver() {
    const { guestId, needsToAcceptWaiver } = await isWaiverRequired({
      firstName: form.getValues('firstName'),
      lastName: form.getValues('lastName'),
      hash: form.getValues('hash'),
    });

    setGuestId(guestId);
    setNeedsToAcceptWaiver(needsToAcceptWaiver);
  }

  async function submitHandler() {
    const { guestId, needsToAcceptWaiver } = await isWaiverRequired({
      firstName: form.getValues('firstName'),
      lastName: form.getValues('lastName'),
      hash: form.getValues('hash'),
    });

    setGuestId(guestId);
    setNeedsToAcceptWaiver(needsToAcceptWaiver);
  }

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

      {hit && guestId && (
        <div>
          <p>Guest id: {guestId}</p>
          {needsToAcceptWaiver && (
            <p>
              <b>Waiver required</b>
            </p>
          )}
        </div>
      )}

      {hit && (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(submitHandler)}>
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
            {needsToAcceptWaiver && (
              <div>
                <FormField
                  control={form.control}
                  name="hash"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Accept waiver</FormLabel>
                      <FormControl>
                        <Checkbox {...field} checked />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}
            <div>
              <Button onClick={checkForWaiver}>Check for waiver record</Button>
            </div>
            <div>
              {guestId && (
                <Button type="submit" disabled>
                  Submit
                </Button>
              )}
            </div>
          </form>
        </Form>
      )}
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

async function isWaiverRequired({
  firstName,
  lastName,
  hash,
}: {
  firstName: string;
  lastName: string;
  hash: string;
}) {
  const res = await fetch('/api/check-waiver', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ firstName, lastName, hash }),
  });

  const data = await res.json();
  return data; // { ok: true, guest: { ...record } }
}

async function createHashFromData(rawData: string) {
  const response = await fetch('/api/create-hash', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rawData }),
  });
  const json = await response.json().catch(() => ({}));
  return json;
}
