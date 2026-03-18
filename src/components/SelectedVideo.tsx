"use client";
import Image from 'next/image';
import { useMemo, useState } from 'react';
import type { Video } from '@/types/Video';

type SelectedVideoProps = {
  activeVideoId: string | null;
  activeVideo: Video | null;
};

export default function SelectedVideo({ activeVideoId, activeVideo }: SelectedVideoProps) {
  const [placeholderSrc, setPlaceholderSrc] = useState('/img.png');

  const embedSrc = useMemo(() => {
    if (!activeVideoId) return '';

    const origin = typeof window !== 'undefined' ? encodeURIComponent(window.location.origin) : '';
    return `https://www.youtube.com/embed/${activeVideoId}?&controls=0&autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1&origin=${origin}`;
  }, [activeVideoId]);

  return (
    <div className="bg-black rounded-lg overflow-hidden min-h-[220px] border border-zinc-800">
      {activeVideoId ? (
        <div>
          <div
            className="relative w-[100%] aspect-video bg-cover bg-center"
            style={activeVideo?.thumbnail ? { backgroundImage: `url(${activeVideo.thumbnail})` } : undefined}
          >
            <div className="absolute inset-0 bg-black/20" />
            <iframe
              id="selected-youtube-player"
              src={embedSrc}
              title="YouTube player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              data-youtube-player="true"
              className="absolute inset-0 z-10 h-full w-full opacity-10"
            />
          </div>
        </div>
      ) : (
        <div className="h-full min-h-[220px] flex items-center justify-center px-4 py-6">
          <div className="relative h-[220px] w-[220px]">
            <Image
              src={placeholderSrc}
              onError={() => setPlaceholderSrc('/file.svg')}
              alt="img.png"
              fill
              className="object-contain opacity-90"
            />
          </div>
        </div>
      )}
    </div>
  );
}