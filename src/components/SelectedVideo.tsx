"use client";
import { useMemo } from 'react';

type SelectedVideoProps = {
  activeVideoId: string | null;
};

export default function SelectedVideo({ activeVideoId }: SelectedVideoProps) {
  const embedSrc = useMemo(() => {
    if (!activeVideoId) return '';

    const origin = typeof window !== 'undefined' ? encodeURIComponent(window.location.origin) : '';
    return `https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1&origin=${origin}`;
  }, [activeVideoId]);

  return (
    <div className="lg:col-span-2 bg-black rounded-lg overflow-hidden min-h-[240px]">
      {activeVideoId ? (
        <div className="relative w-[100%] aspect-video">
          <iframe
            id="selected-youtube-player"
            src={embedSrc}
            title="YouTube player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            data-youtube-player="true"
            className="absolute inset-0 h-full w-full"
          />
        </div>
      ) : (
        <div className="h-full min-h-[240px] flex items-center justify-center text-gray-300 px-4 text-center">
          Search videos and select one to play it here.
        </div>
      )}
    </div>
  );
}