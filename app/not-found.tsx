import Link from 'next/link';
import { ArrowRightIcon } from '@/components/icons';

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col justify-center gap-6 py-20">
      <p aria-hidden="true" className="font-heading text-7xl font-semibold leading-none tracking-tight text-accent md:text-8xl">
        404
      </p>
      <h1 className="font-heading text-4xl tracking-tight md:text-5xl">This page does not exist.</h1>
      <p className="max-w-[55ch] text-lg leading-relaxed text-muted">
        The link might be wrong or the page moved. Head back home, or start a project instead.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link href="/" className="btn-primary">
          Back to home
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <Link href="/contact" className="btn-ghost">
          Start a project
        </Link>
      </div>
    </div>
  );
}
