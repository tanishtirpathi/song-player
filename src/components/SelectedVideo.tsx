"use client";
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Video } from '@/types/Video';

type SelectedVideoProps = {
  activeVideoId: string | null;
  activeVideo: Video | null;
  isVideoMode: boolean;
};

export default function SelectedVideo({ activeVideoId, activeVideo, isVideoMode }: SelectedVideoProps) {
  const [placeholderSrc, setPlaceholderSrc] = useState('/img.png');
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const embedSrc = useMemo(() => {
    if (!activeVideoId) return '';

    const origin =
      typeof window !== 'undefined'
        ? encodeURIComponent(window.location.origin)
        : '';

    return `https://www.youtube.com/embed/${activeVideoId}?&autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=${origin}`;
  }, [activeVideoId]);

  useEffect(() => {
    if (!activeVideoId) return;

    const t = setTimeout(() => {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: 'playVideo', args: [] }),
        'https://www.youtube.com'
      );
    }, 400);

    return () => clearTimeout(t);
  }, [activeVideoId]);

  return (
    <div className="w-full max-w-md mx-auto">
      
      <div className="group relative aspect-square bg-black border border-zinc-800 overflow-hidden 
      shadow-[0_20px_60px_rgba(0,0,0,0.6)] transition-all duration-300 hover:scale-[1.01]">

        {/* Video Layer */}
        {activeVideoId && (
          <iframe
            id="selected-youtube-player"
            data-youtube-player="true"
            ref={iframeRef}
            key={activeVideoId}
            src={embedSrc}
            className={`absolute inset-0 w-full h-full transition-all duration-500 ${
              isVideoMode
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-105 pointer-events-none'
            }`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            title="YouTube player"
          />
        )}

        {/* Image Layer */}
        {activeVideo?.thumbnail ? (
          <Image
            src={activeVideo.thumbnail}
            alt={activeVideo.title}
            fill
            className={`object-cover transition-all duration-500 ${
              isVideoMode ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
            }`}
          />
        ) : (
          <Image
            src={placeholderSrc}
            onError={() => setPlaceholderSrc('/file.svg')}
            alt="placeholder"
            fill
            className="object-contain opacity-80"
          />
        )}

        {/* Dark overlay for depth */}

      </div>
    </div>
  );
}