import Image from 'next/image';

export function WelcomeScreen() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-(--canvas-width) flex-col items-center justify-center gap-8 px-(--page-gutter-x) py-(--page-gutter-y)">
      <Image
        src="/brand/rrgc-logo.svg"
        alt="Richmond Rod and Gun Club"
        width={192}
        height={192}
        className="h-48 w-48"
        preload
        unoptimized
      />
      <h1 className="text-center text-4xl font-semibold">
        Welcome to Richmond Rod and Gun Club
      </h1>
    </main>
  );
}
