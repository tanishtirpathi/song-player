"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-emerald-50 to-white px-6 py-12 md:px-10">
      <section className="mx-auto flex w-full max-w-3xl flex-col gap-6 rounded-3xl border border-emerald-200 bg-white p-6 shadow-[0_20px_50px_-24px_rgba(6,95,70,0.4)] md:p-10">
        <div className="space-y-3">
          <p className="inline-flex rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-800">
            Playlitr
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-emerald-950 md:text-4xl">
            Spotify Playlist Tester
          </h1>
          <p className="text-sm text-emerald-900/80 md:text-base">
            Login with Spotify and test playlist access from your app.
          </p>
        </div>

        {status === "loading" ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
            Checking your session...
          </div>
        ) : !session ? (
          <button
            onClick={() => signIn("spotify")}
            className="h-12 w-full rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/25 md:w-fit"
          >
            Login with Spotify
          </button>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
              Logged in successfully.
            </p>
            <button
              onClick={() => signOut()}
              className="h-11 rounded-xl border border-emerald-300 bg-white px-5 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-emerald-500/20"
            >
              Logout
            </button>
          </div>
        )}
      </section>
    </main>
  );
}