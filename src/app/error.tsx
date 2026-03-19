'use client';

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
      <section className="w-full max-w-xl rounded-2xl border border-emerald-700/35 bg-zinc-950/75 p-6 text-center shadow-[0_20px_80px_rgba(16,185,129,0.12)]">
        <p className="text-xs uppercase tracking-[0.24em] text-emerald-300/80">Playlitr</p>
        <h1 className="mt-3 text-2xl font-semibold">Something went wrong</h1>
        <p className="mt-3 text-sm text-zinc-400">
          An unexpected error happened while loading this page.
        </p>
        {process.env.NODE_ENV === 'development' && (
          <p className="mt-3 rounded-lg bg-zinc-900/80 p-3 text-left text-xs text-zinc-300">
            {error.message}
          </p>
        )}
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-full border border-emerald-300/70 bg-emerald-400 px-6 py-2 text-sm font-semibold text-black transition hover:bg-emerald-300"
        >
          Try again
        </button>
      </section>
    </main>
  );
}