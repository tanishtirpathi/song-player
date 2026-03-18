// app/page.tsx
'use client';
import { useState } from 'react';
import { useYoutubeSearch } from '@/hooks/useYoutubeSearch';
import VideoCard from '@/components/VideoCard';

export default function Home() {
  const [query, setQuery] = useState('');
  const { videos, loading, search } = useYoutubeSearch();

  return (
    <main className="max-w-6xl mx-auto p-6">
      {/* Search Bar */}
      <div className="flex gap-3 mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && search(query)}
          placeholder="Search YouTube..."
          className="flex-1 border rounded-lg px-4 py-2"
        />
        <button
          onClick={() => search(query)}
          className="bg-red-500 text-white px-6 py-2 rounded-lg"
        >
          Search
        </button>
      </div>

      {/* Results */}
      {loading && <p className="text-center">Loading...</p>}

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-4">
        {videos.map((video: any) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </main>
  );
}
