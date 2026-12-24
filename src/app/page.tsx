import Image from 'next/image';
import { MemberNumberForm } from './MemberNumberForm';

export default function Home() {
  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-(--canvas-width) grid-cols-2 items-center gap-16 px-(--page-gutter-x) py-(--page-gutter-y)">
      <section className="flex flex-col gap-8">
        <Image
          src="/brand/rrgc-logo.svg"
          alt="RRGC"
          width={64}
          height={64}
          className="h-20 w-auto self-start"
          unoptimized
        />
        <h1 className="text-4xl font-semibold">Guest check-in</h1>
      </section>
      <MemberNumberForm />
    </main>
  );
}
