import Link from 'next/link';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-[clamp(44px,9vw,96px)] leading-none font-medium tracking-tight">404</h1>
      <p className="text-mute">This page doesn’t exist.</p>
      <Link href="/" className="rounded-full bg-fg px-5 py-2.5 text-14 font-medium text-bg">Back to home</Link>
    </main>
  );
}
