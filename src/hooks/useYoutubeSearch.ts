import { useState } from 'react';

export function useYoutubeSearch() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  const search = async (query: string) => {
    setLoading(true);
    const res = await fetch(`/api/youtube/search?q=${encodeURIComponent(query)}`);
    console.log('API Response:', res);
    console.log('API Response Status:', res.status);
    if(res.status !== 200) { 
      setLoading(false);
      console.error('Failed to fetch videos:', res.statusText);
      return;
    }
    const data = await res.json();
    console.log('Parsed Data:', data);
    setVideos(data);
    setLoading(false);
  };

  return { videos, loading, search };
}