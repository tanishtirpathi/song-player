"use client";

import VideoCard from "./VideoCard";

type Video = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
  publishedAt?: string;
};

type RelatedVideosProps = {
  videos: Video[];
  selectedVideoId: string | null;
  onSelectVideo: (videoId: string) => void;
};

export default function RelatedVideos({
  videos,
  selectedVideoId,
  onSelectVideo,
}: RelatedVideosProps) {
  return (
    <div className="p-4 bg-black text-white rounded-lg h-screen overflow-y-scroll">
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