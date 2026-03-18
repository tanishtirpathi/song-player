// src/app/page.tsx
'use client';
import { useState } from 'react';
import { useYoutubeSearch } from '@/hooks/useYoutubeSearch';
import RelatedVideos from '@/components/RelatedVideos';
import SelectedVideo from '@/components/SelectedVideo';
import Player from '@/components/Player';
import Search from '@/components/Search';
export default function Dashboard() {
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const { videos, loading, search } = useYoutubeSearch();
  const activeVideoId = videos.some((video) => video.id === selectedVideoId)
    ? selectedVideoId
    : videos[0]?.id ?? null;
  const activeVideo = videos.find((video) => video.id === activeVideoId) ?? null;

  return (
    <main className="max-w-6xl mx-auto px-3 pt-4 pb-6">
      <Search onSearch={search} />
      {loading && <p className="text-center">Loading...</p>}

      <section className="mt-4 grid grid-cols-1 lg:grid-cols-[2fr_1fr] items-start gap-4">
        <div className="w-full">
          <SelectedVideo activeVideoId={activeVideoId} activeVideo={activeVideo} />
          <Player videos={videos} activeVideoId={activeVideoId} onSelectVideo={setSelectedVideoId } />
        </div>
        <div className="w-full">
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