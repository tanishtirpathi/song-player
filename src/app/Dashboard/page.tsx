'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useYoutubeSearch } from '@/hooks/useYoutubeSearch';
import RelatedVideos from '@/components/RelatedVideos';
import SelectedVideo from '@/components/SelectedVideo';
import Player from '@/components/Player';
import SearchBar from '@/components/SearchBar';
import { Meteors } from '@/components/ui/meteors';
import Link  from "next/link";

const DEFAULT_STARTUP_QUERY = 'Top Spotify vibes 2026 playlist';

export default function Dashboard() {
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [isVideoMode, setIsVideoMode] = useState(false);
  const { videos, loading, search } = useYoutubeSearch();
  const activeVideoId = videos.some((video) => video.id === selectedVideoId)
    ? selectedVideoId
    : videos[0]?.id ?? null;
  const activeVideo = videos.find((video) => video.id === activeVideoId) ?? null;

  useEffect(() => {
    void search(DEFAULT_STARTUP_QUERY);
  }, [search]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030806] text-zinc-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-48 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-emerald-900/30 blur-3xl" />
        <div className="absolute -right-28 bottom-8 h-80 w-80 rounded-full bg-zinc-900/70 blur-3xl" />
      </div>
      <Meteors number={24} className="bg-emerald-300/45" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-3 py-5 md:px-6 md:py-8">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-5"
        >
          <Link href="/" className="text-xs uppercase tracking-[0.26em] text-emerald-300/80">
            Playlitr
          </Link>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
        >
          <SearchBar onSearch={search} />
        </motion.div>

        {loading && <p className="mt-2 text-sm text-zinc-300">Loading results...</p>}

        <section className="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIsVideoMode((previous) => !previous)}
                className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition ${
                  isVideoMode
                    ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100 shadow-[0_0_18px_rgba(16,185,129,0.18)] hover:bg-emerald-500/30'
                    : 'border-zinc-700 bg-zinc-900/70 text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800/70'
                }`}
              >
                {isVideoMode ? 'Video Mode' : 'Audio Mode'}
              </button>
              <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-emerald-300/90">
                Auto Next On
              </span>
            </div>

            <SelectedVideo
              activeVideoId={activeVideoId}
              activeVideo={activeVideo}
              isVideoMode={isVideoMode}
            />

            <Player
              videos={videos}
              activeVideoId={activeVideoId}
              onSelectVideo={setSelectedVideoId}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="w-full"
          >
            <RelatedVideos
              videos={videos}
              selectedVideoId={activeVideoId}
              onSelectVideo={setSelectedVideoId}
            />
          </motion.div>
        </section>
      </div>
    </main>
  );
}