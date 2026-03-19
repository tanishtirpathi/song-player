"use client";
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Video } from '@/types/Video';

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
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="mx-auto w-[50%] max-w-2xl"
    >
      <div className="group relative aspect-square overflow-hidden rounded-2xl border border-emerald-900/50 bg-black shadow-[0_24px_80px_rgba(0,0,0,0.58)]">

        {/* Video Layer */}
        {activeVideoId && (
          <iframe
            id="selected-youtube-player"
            data-youtube-player="true"
            ref={iframeRef}
            key={activeVideoId}
            src={embedSrc}
            className={`absolute inset-0 h-full w-full transition-all duration-500 ${
              isVideoMode
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-105 pointer-events-none'
            }`}
            allow="autoplay"
            title="YouTube player"
            allowFullScreen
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

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,10,0.08)_0%,rgba(2,5,4,0.82)_78%,rgba(2,5,4,0.96)_100%)]" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="line-clamp-2 text-sm font-medium text-zinc-100 md:text-base">{activeVideo?.title ?? 'Start by searching your next track'}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-400">{activeVideo?.channel ?? 'Playlitr Discovery'}</p>
        </div>
      </div>
    </motion.div>
  );
}