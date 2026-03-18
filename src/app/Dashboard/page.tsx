// src/app/page.tsx
'use client';
import { useState } from 'react';
import { useYoutubeSearch } from '@/hooks/useYoutubeSearch';
import RelatedVideos from '@/components/RelatedVideos';
import SelectedVideo from '@/components/SelectedVideo';
import Player from '@/components/Player';
export default function Dashboard() {
  const [query, setQuery] = useState('');
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const { videos, loading, search } = useYoutubeSearch();
  const activeVideoId = videos.some((video) => video.id === selectedVideoId)
    ? selectedVideoId
    : videos[0]?.id ?? null;

  return (
    <main className="max-w-6xl mx-auto p-16 pb-28">
      <div className="flex gap-3 mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && query.trim() && search(query)}
          placeholder="Search YouTube..."
          className="flex-1 border rounded-lg px-4 py-2"
        />
        <button
          onClick={() => query.trim() && search(query)}
          className="bg-red-500 text-white px-6 py-2 rounded-lg"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-center">Loading...</p>}

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>

          <SelectedVideo activeVideoId={activeVideoId} />
        </div>


        <RelatedVideos
          videos={videos}
          selectedVideoId={activeVideoId}
          onSelectVideo={setSelectedVideoId}
        />
      </section>

      <Player
        videos={videos}
        activeVideoId={activeVideoId}
        onSelectVideo={setSelectedVideoId}
      />
    </main>
  );
}