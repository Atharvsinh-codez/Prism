import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#090a0d] text-white">
      <h2 className="text-xl font-medium">Page Not Found</h2>
      <Link href="/" className="mt-4 text-sm text-neutral-400 hover:text-white">
        Return to Prism
      </Link>
    </div>
  );
}
