import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center">
      <p className="eyebrow">Lost in Space</p>
      <h1 className="display-lg">This card was never printed.</h1>
      <p className="max-w-md text-mist">
        The page you&rsquo;re chasing doesn&rsquo;t exist in this universe —
        but the vault is full of things that do.
      </p>
      <Link href="/" className="btn-primary">
        <span className="sheen" aria-hidden="true" />
        Return Home
      </Link>
    </div>
  );
}
