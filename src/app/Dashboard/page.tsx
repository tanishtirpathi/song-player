'use client';
import { useState } from 'react';
import { useYoutubeSearch } from '@/hooks/useYoutubeSearch';
import RelatedVideos from '@/components/RelatedVideos';
import SelectedVideo from '@/components/SelectedVideo';
import Player from '@/components/Player';
import SearchBar from '@/components/SearchBar';
import { Meteors } from "@/components/ui/meteors"

export default function Dashboard() {
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [isVideoMode, setIsVideoMode] = useState(false);
  const { videos, loading, search } = useYoutubeSearch();
  const activeVideoId = videos.some((video) => video.id === selectedVideoId)
    ? selectedVideoId
    : videos[0]?.id ?? null;
  const activeVideo = videos.find((video) => video.id === activeVideoId) ?? null;

  return (
    <main className="mx-auto max-w-7xl px-3 py-4 md:px-5 md:py-6">
       <Meteors number={40} />
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-zinc-400">Playlistr</p>
        </div>
      </div>

      <SearchBar onSearch={search} />
      {loading && <p className="mt-2 text-sm text-zinc-300">Loading results...</p>}

      <section className="flex items-center justify-between gap-6">
        <div className="w-full">
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIsVideoMode((previous) => !previous)}
              className={`rounded-md px-3 py-1.5 text-xs font-light font-serif transition ${
                isVideoMode
                  ? 'bg-green-600 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:bg-green-400'
                  : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
              }`}
            >
              {isVideoMode ? 'Video Mode' : 'Audio Mode'}
            </button>
          </div>

          <SelectedVideo
            activeVideoId={activeVideoId}
            activeVideo={activeVideo}
            isVideoMode={isVideoMode}
          />
          <Player videos={videos} activeVideoId={activeVideoId} onSelectVideo={setSelectedVideoId} />
        </div>
        <div className="w-[40%]">
          <RelatedVideos
            videos={videos}
            selectedVideoId={activeVideoId}
            onSelectVideo={setSelectedVideoId}
          />
        </div>
      </section>
    </main>
  );
}