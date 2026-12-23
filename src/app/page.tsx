import Image from 'next/image';
import { MemberNumberForm } from './MemberNumberForm';

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-8 px-6 py-12">
      <Image
        src="/brand/rrgc-logo.svg"
        alt="RRGC"
        width={64}
        height={62}
        className="h-16 w-auto self-start"
        unoptimized
      />
      <h1 className="text-2xl font-semibold">Guest check-in</h1>
      <MemberNumberForm />
    </main>
  );
}
