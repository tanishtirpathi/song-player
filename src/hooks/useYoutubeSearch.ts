// src/hooks/useYoutubeSearch.ts
import { useCallback, useState } from 'react';
import { Video } from '@/types/Video';

export function useYoutubeSearch() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async (query: string) => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const res = await fetch(`/api/youtube/search?q=${encodeURIComponent(query)}`);
      if (!res.ok) {
        console.error('Failed to fetch videos:', res.status, res.statusText);
        setVideos([]);
        return;
      }

      const data = await res.json();
      setVideos(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Search request failed:', err);
      setVideos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { videos, loading, search };
}