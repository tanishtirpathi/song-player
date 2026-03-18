"use client";

import VideoCard from "./VideoCard";
import {  RelatedVideosProps } from "@/types/Video";
export default function RelatedVideos({
  videos,
  selectedVideoId,
  onSelectVideo,
}: RelatedVideosProps) {
  return (
    <div className="p-2 bg-black text-white rounded-lg border border-zinc-800 max-h-[80vh] overflow-y-auto">
      <div className="grid grid-cols-1 gap-1">
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            isActive={video.id === selectedVideoId}
            onSelect={onSelectVideo}
          />
        ))}
      </div>
    </div>
  );
}