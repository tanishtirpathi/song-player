'use client';

export default function GlobalError() {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <section className="w-full max-w-xl rounded-2xl border border-emerald-700/35 bg-zinc-950/75 p-6 text-center shadow-[0_20px_80px_rgba(16,185,129,0.12)]">
          <p className="text-xs uppercase tracking-[0.24em] text-emerald-300/80">Playlitr</p>
          <h1 className="mt-3 text-2xl font-semibold">Critical error</h1>
          <p className="mt-3 text-sm text-zinc-400">
            The application encountered a critical error. Please refresh the page.
          </p>
        </section>
      </body>
    </html>
  );
}