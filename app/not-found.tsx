import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="container-page grid min-h-[100svh] place-content-center py-32 text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Error 404</p>
        <h1 className="mt-6 text-[clamp(4rem,14vw,9rem)] leading-none font-semibold tracking-[-0.05em]">
          404<span className="text-accent">.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted">This route isn&apos;t deployed. The page may have moved, or the link is wrong.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-md bg-accent px-5 py-3 text-sm font-medium text-on-accent shadow-card transition-all hover:-translate-y-px hover:shadow-lift">
            Back to home
          </Link>
          <Link href="/#work" className="rounded-md border border-line-strong px-5 py-3 text-sm font-medium transition-colors hover:border-ink">
            View projects
          </Link>
        </div>
      </main>
    </>
  );
}
