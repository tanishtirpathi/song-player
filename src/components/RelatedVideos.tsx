"use client";

import VideoCard from "./VideoCard";
import {  RelatedVideosProps } from "@/types/Video";
export default function RelatedVideos({
  videos,
  selectedVideoId,
  onSelectVideo,
}: RelatedVideosProps) {
  return (
    <div className="rounded-xl w-full border border-zinc-800/80 bg-zinc-900/70 p-3 text-white shadow-lg shadow-black/25 backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">Related Videos</p>
      </div>

      <div className="grid max-h-[70vh] grid-cols-1 gap-2 overflow-y-auto pr-1 w-full">
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            isActive={video.id === selectedVideoId}
            onSelect={onSelectVideo}
          />
        ))}

        {videos.length === 0 && (
          <p className="rounded-lg border border-dashed border-zinc-700 bg-zinc-900/60 px-3 py-6 text-center text-sm text-zinc-400">
            Search results will appear here.
          </p>
        )}
      </div>
    </div>
  );
}